<script setup lang="ts">
import { useSearchStore } from '@/stores/search'
import { useOpenGroup } from '@/composables/useOpenGroup'
import { ref, onMounted, onUnmounted } from 'vue'
import { logger, trans } from '@common/modules'
import { showToast } from '@common/modules/toast'
import MagnifyingGlassIcon from '@common/components/Icons/MagnifyingGlassIcon.vue'

const searchStore = useSearchStore()
const { open } = useOpenGroup()

const placeholder =
    navigator.userAgent.indexOf('Mac OS X') != -1 ? '⌃⌘k' : 'ctrl+alt+k'

const inpElem = ref<HTMLInputElement | null>(null)

onMounted(() => {
    document.addEventListener('keydown', focusOnSearch)
    document.addEventListener('keydown', openFirstGroup)
})

onUnmounted(() => {
    document.removeEventListener('keydown', focusOnSearch)
    document.removeEventListener('keydown', openFirstGroup)
    searchStore.clear()
})

async function openFirstGroup(e: KeyboardEvent): Promise<void> {
    const firstGroup = searchStore.filteredGroups[0]
    const inpIsFocused = inpElem.value === document.activeElement

    if (e.key !== 'Enter' || !firstGroup || !searchStore.isActive || !inpIsFocused) {
        return
    }

    // Clear the search after Enter so the full list comes back
    searchStore.clear()

    const toastMsgs = await open(firstGroup)

    for (const toastMsg of toastMsgs) {
        showToast(toastMsg)
    }
}

function focusOnSearch(e: KeyboardEvent): void {
    if (!inpElem.value) {
        logger().warn('Input element is not defined')
        return
    }

    if (e.key === 'Escape') {
        inpElem.value.blur()
    }

    // 🍏 Mac (cmd + control + k)
    if (e.key === 'k' && e.ctrlKey && e.metaKey) {
        inpElem.value.focus()
    }

    // 🐧 Linux / 🪟 Windows (ctrl + alt + k)
    if (e.key === 'k' && e.altKey && e.ctrlKey) {
        inpElem.value.focus()
    }
}
</script>

<template>
    <div class="flex items-center gap-2 mt-2 relative">
        <MagnifyingGlassIcon class="size-5" />

        <input
            ref="inpElem"
            v-model="searchStore.query"
            type="text"
            :class="[
                'w-full py-1 px-2 border border-border rounded-lg text-sm',
                'ring-0 focus:ring-2 ring-border focus:outline-hidden bg-transparent',
            ]"
            :placeholder="trans('enter_group_name')"
        />

        <div
            :class="[
                'absolute right-1 text-xs font-mono bg-gray-600/10',
                'dark:bg-gray-600/50 px-2 py-0.5 rounded-md tracking-widest opacity-80',
            ]"
        >
            {{ placeholder }}
        </div>
    </div>
</template>
