<script setup lang="ts">
import { useSidebarStore } from '@/stores/sidebar'
import { useModalStore } from '@/stores/modal'
import { trans } from '@common/modules'
import { openSettingsPage } from '@/modules/openSettingsPage'
import { runtime } from '@common/modules/runtime'
import { isRuntime } from '@common/modules/runtime/utils'
import Control from '@/components/Control.vue'
import RightSlideTransition from '@common/components/Transitions/RightSlideTransition.vue'
import Overlay from '@/components/Navbar/Sidebar/Overlay.vue'
import StarIcon from '@common/components/Icons/StarIcon.vue'
import BookOpenIcon from '@common/components/Icons/BookOpenIcon.vue'
import CogIcon from '@common/components/Icons/CogIcon.vue'
import MenuIcon from '@common/components/Icons/MenuIcon.vue'
import SidebarLink from '@/components/Navbar/Sidebar/SidebarLink.vue'
import Heading from '@/components/Navbar/Sidebar/Heading.vue'
import GitHubIcon from '@common/components/Icons/GitHubIcon.vue'

const sidebarStore = useSidebarStore()
const modalStore = useModalStore()
const rateUsLink = isRuntime('firefox')
    ? 'https://addons.mozilla.org/firefox/addon/tab-guardian/'
    : 'https://chromewebstore.google.com/detail/tab-guardian/kjdklkfpliphcbnphmfhalllclfieojp'

const links = [
    {
        href: 'https://github.com/tab-guardian/tab-guardian',
        label: trans('contribute'),
        icon: GitHubIcon,
    },
    {
        href: undefined,
        label: trans('whats_new'),
        icon: BookOpenIcon,
        callback: () => {
            sidebarStore.toggle()
            void modalStore.show('releaseNotes', {})
        },
    },
    {
        href: rateUsLink,
        label: trans('rate_us'),
        icon: StarIcon,
    },
    {
        href: undefined,
        label: trans('settings'),
        icon: CogIcon,
        callback: openSettingsPage,
    },
]
</script>

<template>
    <Control @click="sidebarStore.toggle()" class="absolute! left-2">
        <MenuIcon />
    </Control>

    <Teleport to="body">
        <Overlay v-if="sidebarStore.isOpen" @click="sidebarStore.toggle()" />

        <RightSlideTransition>
            <aside
                v-if="sidebarStore.isOpen"
                :class="[
                    'z-30 absolute w-64 bg-secondary inset-y-0 left-0 shadow-md',
                    'flex flex-col justify-between',
                ]"
            >
                <div class="flex flex-col divide-y divide-border">
                    <Heading />

                    <SidebarLink
                        v-for="link in links"
                        :key="link.label"
                        :href="link.href"
                        :label="link.label"
                        :icon="link.icon"
                        :callback="link.callback"
                    />
                </div>

                <small
                    class="justify-end pr-2 mb-2 text-font-gray text-xs flex gap-2 w-full"
                >
                    <img
                        :src="runtime.getUrl('images/icons/icon-32.png')"
                        class="size-4"
                    />

                    {{ trans('ext_name') }} {{ __APP_VERSION__ }}
                </small>
            </aside>
        </RightSlideTransition>
    </Teleport>
</template>
