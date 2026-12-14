<script setup lang="ts">
import type { Component } from 'vue'

type Props = {
    label: string
    href: string | undefined
    icon: Component
    callback?: () => void
}

defineProps<Props>()

const linkClass = 'flex items-center gap-3 bg-page hover:bg-page-hover transition-colors px-4 py-2 cursor-pointer'
</script>

<template>
    <a
        v-if="href"
        :href target="_blank"
        :class="linkClass"
    >
        <component :is="icon" class="size-5" />
        <span class="text-sm">{{ label }}</span>
    </a>

    <button
        v-else type="button"
        @click="callback"
        :class="[linkClass, 'text-left']"
    >
        <component :is="icon" class="size-5" />
        <span class="text-sm">{{ label }}</span>
    </button>
</template>
