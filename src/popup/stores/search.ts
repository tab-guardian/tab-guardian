import type { Folder, Group } from '@common/types'
import { computed, ref } from 'vue'
import { defineStore } from 'pinia'
import { useGroupStore } from '@/stores/group'
import { useFolderStore } from '@/stores/folder'

export const useSearchStore = defineStore('search', () => {
    const groupStore = useGroupStore()
    const folderStore = useFolderStore()

    const query = ref<string>('')
    const isActive = computed(() => query.value !== '')

    const filteredGroups = computed<Group[]>(() => {
        if (!isActive.value) {
            return groupStore.rootGroups
        }

        return groupStore.allGroups.filter(group =>
            matchesSearchQuery(group, query.value),
        )
    })

    const filteredFolders = computed<Folder[]>(() => {
        if (isActive.value) {
            return []
        }

        return folderStore.folders
    })

    function clear(): void {
        query.value = ''
    }

    return {
        query,
        isActive,
        filteredGroups,
        filteredFolders,
        clear,
    }
})

function matchesSearchQuery(group: Group, query: string): boolean {
    // Hidden groups are not visible, so they should not be searchable either
    if (group.hide) {
        return false
    }

    const normalizedQuery = query.toLowerCase()

    if (group.name.toLowerCase().includes(normalizedQuery)) {
        return true
    }

    // Encrypted links hold ciphertext in their titles,
    // so matching them would give random results
    if (group.isEncrypted) {
        return false
    }

    return group.links.some(link =>
        link.title.toLowerCase().includes(normalizedQuery),
    )
}
