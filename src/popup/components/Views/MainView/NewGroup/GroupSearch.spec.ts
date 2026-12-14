// @vitest-environment happy-dom

import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest'
import { createPinia, setActivePinia } from 'pinia'
import { mount } from '@vue/test-utils'
import { fakeGroup, fakeLink, fakeLinks } from '@common/modules/fake'
import { restoreTabs } from '@common/modules/tabs/restoreTabs'
import { waitUntil } from '@common/modules/testUtils'
import { useFolderStore } from '@/stores/folder'
import { useGroupStore } from '@/stores/group'
import { useSearchStore } from '@/stores/search'
import { useSettingsStore } from '@/stores/settings'
import { runtime } from '@common/modules/runtime'
import { useOpenGroup } from '@/composables/useOpenGroup'
import GroupSearch from '@/components/Views/MainView/NewGroup/GroupSearch.vue'

vi.mock('vue-router', () => ({
    useRouter: () => ({ push: vi.fn() }),
}))

vi.mock('@common/modules/tabs/restoreTabs', () => ({
    restoreTabs: vi.fn(),
}))

vi.mock('@common/modules/toast', () => ({
    showToast: vi.fn(),
}))

describe('GroupSearch', () => {
    beforeEach(() => {
        localStorage.clear()
        setActivePinia(createPinia())
        vi.mocked(restoreTabs).mockResolvedValue([])
    })

    afterEach(() => {
        vi.clearAllMocks()
    })

    it('restores folders after opening a group with Enter', async () => {
        const folderStore = useFolderStore()
        const groupStore = useGroupStore()
        const searchStore = useSearchStore()

        await folderStore.create('work')
        await groupStore.create(fakeGroup({ name: 'nice' }))

        expect(searchStore.filteredFolders).toHaveLength(1)

        const wrapper = mount(GroupSearch, { attachTo: document.body })
        const input = wrapper.find('input')

        await input.setValue('nice')

        expect(searchStore.filteredFolders).toHaveLength(0)
        expect(folderStore.folders).toHaveLength(1)
        ;(input.element as HTMLInputElement).focus()

        expect(document.activeElement).toBe(input.element)

        document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter' }))

        await waitUntil(() => {
            expect(searchStore.filteredFolders).toHaveLength(1)
        })

        wrapper.unmount()
    })

    it('restores folders after fast-restoring a group during search', async () => {
        const folderStore = useFolderStore()
        const groupStore = useGroupStore()
        const searchStore = useSearchStore()
        const { open } = useOpenGroup()
        const group = fakeGroup({ name: 'nice', links: fakeLinks(2) })

        await folderStore.create('work')
        await groupStore.create(group)

        const wrapper = mount(GroupSearch, { attachTo: document.body })
        const input = wrapper.find('input')

        await input.setValue('nice')

        expect(searchStore.filteredFolders).toHaveLength(0)

        await open(group)

        expect(folderStore.folders).toHaveLength(1)
        expect(searchStore.filteredFolders).toHaveLength(1)
        expect((input.element as HTMLInputElement).value).toBe('')

        wrapper.unmount()
    })

    it('restores full list of groups after opening a group with Enter', async () => {
        const groupStore = useGroupStore()
        const searchStore = useSearchStore()

        await groupStore.createMany([
            fakeGroup({ name: 'nice' }),
            fakeGroup({ name: 'other' }),
        ])

        expect(searchStore.filteredGroups).toHaveLength(2)

        const wrapper = mount(GroupSearch, { attachTo: document.body })
        const input = wrapper.find('input')

        await input.setValue('nice')

        expect(searchStore.filteredGroups).toHaveLength(1)
        ;(input.element as HTMLInputElement).focus()

        document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter' }))

        await waitUntil(() => {
            expect(searchStore.filteredGroups).toHaveLength(2)
        })

        wrapper.unmount()
    })

    it('matches encrypted group by its name', async () => {
        const groupStore = useGroupStore()
        const searchStore = useSearchStore()

        await groupStore.create(
            fakeGroup({
                name: 'secret',
                isPrivate: true,
                isEncrypted: true,
                links: [fakeLink({ title: 'c2VjcmV0IGxpbmsgdGl0bGU=' })],
            }),
        )

        const wrapper = mount(GroupSearch, { attachTo: document.body })
        const input = wrapper.find('input')

        await input.setValue('secret')

        expect(searchStore.filteredGroups).toHaveLength(1)
        expect(searchStore.filteredGroups[0]?.name).equal('secret')

        wrapper.unmount()
    })

    it('does not match encrypted group by its link title when locked', async () => {
        const groupStore = useGroupStore()
        const searchStore = useSearchStore()

        await groupStore.create(
            fakeGroup({
                name: 'secret',
                isPrivate: true,
                isEncrypted: true,
                links: [fakeLink({ title: 'c2VjcmV0IGxpbmsgdGl0bGU=' })],
            }),
        )

        const wrapper = mount(GroupSearch, { attachTo: document.body })
        const input = wrapper.find('input')

        await input.setValue('c2Vj')

        expect(searchStore.filteredGroups).toHaveLength(0)

        wrapper.unmount()
    })

    it('matches unlocked private group by its link title', async () => {
        const groupStore = useGroupStore()
        const searchStore = useSearchStore()

        await groupStore.create(
            fakeGroup({
                name: 'secret',
                isPrivate: true,
                isEncrypted: false,
                links: [fakeLink({ title: 'Decrypted link title' })],
            }),
        )

        const wrapper = mount(GroupSearch, { attachTo: document.body })
        const input = wrapper.find('input')

        await input.setValue('decrypted')

        expect(searchStore.filteredGroups).toHaveLength(1)
        expect(searchStore.filteredGroups[0]?.name).equal('secret')

        wrapper.unmount()
    })

    it('skips encrypted groups but still matches public link titles', async () => {
        const groupStore = useGroupStore()
        const searchStore = useSearchStore()

        await groupStore.createMany([
            fakeGroup({
                name: 'public group',
                links: [fakeLink({ title: 'Read about apples' })],
            }),
            fakeGroup({
                name: 'encrypted group',
                isPrivate: true,
                isEncrypted: true,
                links: [fakeLink({ title: 'YXBwbGU=' })],
            }),
        ])

        const wrapper = mount(GroupSearch, { attachTo: document.body })
        const input = wrapper.find('input')

        await input.setValue('appl')

        expect(searchStore.filteredGroups).toHaveLength(1)
        expect(searchStore.filteredGroups[0]?.name).equal('public group')

        wrapper.unmount()
    })

    it('hides private groups from search when private groups are incognito only', async () => {
        vi.spyOn(runtime.windows, 'getCurrent').mockResolvedValue(null)

        const groupStore = useGroupStore()
        const searchStore = useSearchStore()
        const settingsStore = useSettingsStore()

        settingsStore.settings.showPrivateGroupsOnlyInIncognito = true

        await groupStore.create(fakeGroup({ name: 'secret', isPrivate: true }))

        expect(groupStore.rootGroups[0]?.hide).toBeTruthy()

        const wrapper = mount(GroupSearch, { attachTo: document.body })
        const input = wrapper.find('input')

        await input.setValue('secret')

        expect(searchStore.filteredGroups).toHaveLength(0)

        wrapper.unmount()
    })

    it('shows private groups in search inside an incognito window', async () => {
        vi.spyOn(runtime.windows, 'getCurrent').mockResolvedValue({
            incognito: true,
        } as any)

        const groupStore = useGroupStore()
        const searchStore = useSearchStore()
        const settingsStore = useSettingsStore()

        settingsStore.settings.showPrivateGroupsOnlyInIncognito = true

        await groupStore.create(fakeGroup({ name: 'secret', isPrivate: true }))

        expect(groupStore.rootGroups).toHaveLength(1)

        const wrapper = mount(GroupSearch, { attachTo: document.body })
        const input = wrapper.find('input')

        await input.setValue('secret')

        expect(searchStore.filteredGroups).toHaveLength(1)
        expect(searchStore.filteredGroups[0]?.name).equal('secret')

        wrapper.unmount()
    })
})
