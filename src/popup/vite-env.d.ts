/// <reference types="vite/client" />

declare module '*.vue' {
    import { defineComponent } from 'vue'
    const Component: ReturnType<typeof defineComponent>
    export default Component
}

declare const __APP_VERSION__: string
declare const __RELEASE_NOTES__: string
declare const __CHANGELOG_URL__: string
