<script setup lang="ts">
import Modal from '@/components/Modals/Modal.vue'
import Button from '@common/components/Form/Button.vue'
import { trans } from '@common/modules'
import { useModalStore } from '@/stores/modal'

const modalStore = useModalStore()
const releaseNotes = __RELEASE_NOTES__
const changelogUrl = __CHANGELOG_URL__
</script>

<template>
    <Modal
        :title="trans('whats_new')"
        @cancel="modalStore.hide('releaseNotes', {})"
    >
        <div
            id="release-notes-content"
            class="max-h-80 overflow-y-auto text-sm [&_h2]:mb-2 [&_h2]:text-base [&_h2]:font-semibold [&_ul]:list-disc [&_ul]:pl-5 [&_li]:mb-2 [&_a]:text-primary [&_a]:underline"
            v-html="releaseNotes"
        />

        <a
            :href="changelogUrl"
            target="_blank"
            rel="noopener noreferrer"
            class="mt-3 inline-block text-sm text-primary underline"
        >
            {{ trans('full_changelog') }}
        </a>

        <template #buttons>
            <Button @clicked="modalStore.hide('releaseNotes', {})">
                {{ trans('close') }}
            </Button>
        </template>
    </Modal>
</template>
