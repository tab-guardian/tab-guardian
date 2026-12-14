// @vitest-environment happy-dom

import { describe, expect, it } from 'vitest'
import { mount } from '@vue/test-utils'
import { trans } from '@common/modules'
import { useFreshPinia } from '@common/modules/testUtils'
import { useModalStore } from '@/stores/modal'
import Overlay from '@/components/Navbar/Sidebar/Overlay.vue'
import ReleaseNotesModal from '@/components/Modals/ReleaseNotesModal.vue'

function mountModal(): ReturnType<typeof mount> {
    const pinia = useFreshPinia()
    const modalStore = useModalStore()

    void modalStore.show('releaseNotes', {})

    return mount(ReleaseNotesModal, {
        global: { plugins: [pinia] },
    })
}

describe('ReleaseNotesModal', () => {
    it('renders title, release notes HTML, changelog link, and close button', () => {
        const wrapper = mountModal()

        expect(wrapper.isVisible()).toBeTruthy()
        expect(wrapper.text()).toContain(trans('whats_new'))

        const heading = wrapper.find('#release-notes-content h2')
        expect(heading.exists()).toBeTruthy()
        expect(heading.text()).toContain(__APP_VERSION__)
        expect(wrapper.find('#release-notes-content li').exists()).toBeTruthy()

        const changelogLink = wrapper.find(`a[href="${__CHANGELOG_URL__}"]`)
        expect(changelogLink.exists()).toBeTruthy()
        expect(changelogLink.text()).toBe(trans('full_changelog'))

        expect(wrapper.find('button').text()).toBe(trans('close'))
    })

    it('hides modal when close button is clicked', async () => {
        const wrapper = mountModal()
        const modalStore = useModalStore()

        expect(modalStore.isModalVisible('releaseNotes')).toBeTruthy()

        await wrapper.find('button').trigger('click')

        expect(modalStore.isModalVisible('releaseNotes')).toBeFalsy()
    })

    it('hides modal when overlay is clicked', async () => {
        const wrapper = mountModal()
        const modalStore = useModalStore()

        expect(modalStore.isModalVisible('releaseNotes')).toBeTruthy()

        await wrapper.findComponent(Overlay).trigger('click')

        expect(modalStore.isModalVisible('releaseNotes')).toBeFalsy()
    })

    it('keeps modal visible when clicking inside content', async () => {
        const wrapper = mountModal()
        const modalStore = useModalStore()

        await wrapper.find('#release-notes-content').trigger('click')

        expect(modalStore.isModalVisible('releaseNotes')).toBeTruthy()
    })
})
