// @vitest-environment happy-dom

import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest'
import { createPinia, setActivePinia } from 'pinia'
import { fakeGroup, fakeLinks } from '@common/modules/fake'
import { restoreTabs } from '@common/modules/tabs/restoreTabs'
import { passwordStorage } from '@common/modules/storage/password'
import { createLockedGroup, waitUntil } from '@common/modules/testUtils'
import { useGroupStore } from '@/stores/group'
import { useModalStore } from '@/stores/modal'
import { useSearchStore } from '@/stores/search'
import { useSettingsStore } from '@/stores/settings'
import { useOpenGroup } from '@/composables/useOpenGroup'

const { push } = vi.hoisted(() => ({ push: vi.fn() }))

vi.mock('vue-router', () => ({
    useRouter: () => ({ push }),
}))

vi.mock('@common/modules/tabs/restoreTabs', () => ({
    restoreTabs: vi.fn(),
}))

const groupPass = 'i-love-linux'

describe('useOpenGroup', () => {
    beforeEach(() => {
        localStorage.clear()
        sessionStorage.clear()
        setActivePinia(createPinia())
        useSettingsStore().resetToDefaults()
        vi.mocked(restoreTabs).mockResolvedValue([])
    })

    afterEach(() => {
        vi.clearAllMocks()
    })

    it('opens an already unlocked private group without a password prompt', async () => {
        const groupStore = useGroupStore()
        const modalStore = useModalStore()
        const { open } = useOpenGroup()
        const group = fakeGroup({ isPrivate: true, links: fakeLinks(2) })
        const unlockSpy = vi.spyOn(groupStore, 'unlock')

        await groupStore.create(group)
        await passwordStorage.save(group.id, groupPass)

        await open(group)

        expect(modalStore.isModalVisible('password')).toBeFalsy()
        expect(unlockSpy).not.toHaveBeenCalled()
        expect(restoreTabs).toHaveBeenCalledWith(group.links)
        expect(push).not.toHaveBeenCalled()
    })

    it('asks for the password before opening tabs of a locked group', async () => {
        const modalStore = useModalStore()
        const { open } = useOpenGroup()

        const lockedGroup = await createLockedGroup(
            { isPrivate: true, links: fakeLinks(2) },
            groupPass,
        )

        const opening = open(lockedGroup)

        await waitUntil(() => {
            expect(modalStore.isModalVisible('password')).toBeTruthy()
        })

        expect(restoreTabs).not.toHaveBeenCalled()

        modalStore.hide('password', {})
        await opening
    })

    it('opens tabs, re-locks and goes to main after a correct password', async () => {
        const groupStore = useGroupStore()
        const modalStore = useModalStore()
        const { open } = useOpenGroup()

        const lockedGroup = await createLockedGroup(
            { isPrivate: true, links: fakeLinks(2) },
            groupPass,
        )

        const opening = open(lockedGroup)

        await waitUntil(() => {
            expect(modalStore.isModalVisible('password')).toBeTruthy()
        })

        const data = modalStore.getSharedData('password')!
        const result = await data.decrypting(groupPass)

        expect(result.success).toBeTruthy()
        expect(result.toastMsg).toEqual(expect.objectContaining({ type: 'info' }))

        modalStore.hide('password', {})
        await opening

        expect(restoreTabs).toHaveBeenCalled()
        expect(push).toHaveBeenCalledWith({ name: 'main' })
        expect(groupStore.get(lockedGroup.id)?.isEncrypted).toBeTruthy()
    })

    it('does not open tabs on a wrong password', async () => {
        const modalStore = useModalStore()
        const { open } = useOpenGroup()
        const lockedGroup = await createLockedGroup(
            { isPrivate: true, links: fakeLinks(2) },
            groupPass,
        )

        const opening = open(lockedGroup)

        await waitUntil(() => {
            expect(modalStore.isModalVisible('password')).toBeTruthy()
        })

        const data = modalStore.getSharedData('password')!
        const result = await data.decrypting('wrong-pass')

        expect(result.success).toBeFalsy()
        expect(result.toastMsg).toEqual(expect.objectContaining({ type: 'error' }))

        modalStore.hide('password', {})
        await opening

        expect(restoreTabs).not.toHaveBeenCalled()
        expect(push).not.toHaveBeenCalled()
    })

    it('does not open tabs when the password prompt is cancelled', async () => {
        const modalStore = useModalStore()
        const { open } = useOpenGroup()
        const lockedGroup = await createLockedGroup(
            { isPrivate: true, links: fakeLinks(2) },
            groupPass,
        )

        const opening = open(lockedGroup)

        await waitUntil(() => {
            expect(modalStore.isModalVisible('password')).toBeTruthy()
        })

        modalStore.hide('password', {})
        await opening

        expect(restoreTabs).not.toHaveBeenCalled()
        expect(push).not.toHaveBeenCalled()
    })

    it('opens a public group directly', async () => {
        const groupStore = useGroupStore()
        const modalStore = useModalStore()
        const { open } = useOpenGroup()
        const group = fakeGroup({ links: fakeLinks(2) })

        await groupStore.create(group)
        await open(group)

        expect(modalStore.isModalVisible('password')).toBeFalsy()
        expect(restoreTabs).toHaveBeenCalledWith(group.links)
        expect(push).not.toHaveBeenCalled()
    })

    it('clears active search after opening a locked group', async () => {
        const modalStore = useModalStore()
        const searchStore = useSearchStore()
        const { open } = useOpenGroup()

        const lockedGroup = await createLockedGroup(
            { name: 'secret', isPrivate: true, links: fakeLinks(2) },
            groupPass,
        )

        searchStore.query = 'secret'

        const opening = open(lockedGroup)

        await waitUntil(() => {
            expect(modalStore.isModalVisible('password')).toBeTruthy()
        })

        const data = modalStore.getSharedData('password')!
        await data.decrypting(groupPass)

        modalStore.hide('password', {})
        await opening

        expect(searchStore.query).toBe('')
    })

    it('keeps active search when locked group password prompt is cancelled', async () => {
        const modalStore = useModalStore()
        const searchStore = useSearchStore()
        const { open } = useOpenGroup()

        const lockedGroup = await createLockedGroup(
            { name: 'secret', isPrivate: true, links: fakeLinks(2) },
            groupPass,
        )

        searchStore.query = 'secret'

        const opening = open(lockedGroup)

        await waitUntil(() => {
            expect(modalStore.isModalVisible('password')).toBeTruthy()
        })

        modalStore.hide('password', {})
        await opening

        expect(searchStore.query).toBe('secret')
    })
})
