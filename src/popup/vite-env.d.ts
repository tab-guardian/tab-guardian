/// <reference types="vite/client" />

declare module '*.vue' {
    import { defineComponent } from 'vue'
    const Component: ReturnType<typeof defineComponent>
    export default Component
}

declare const __APP_VERSION__: string

// HTML of the current version's section from CHANGELOG.md
declare const __RELEASE_NOTES__: string
