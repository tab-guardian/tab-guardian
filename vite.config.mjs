import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import tailwindcss from '@tailwindcss/vite'
import fs from 'fs'
import path from 'path'
import { viteStaticCopy } from 'vite-plugin-static-copy'
import { getReleaseNotes } from './releaseNotes.mjs'

const manifestPath = fs.existsSync(path.resolve(__dirname, 'public/manifest2.json'))
    ? path.resolve(__dirname, 'public/manifest2.json')
    : path.resolve(__dirname, 'public/manifest.json')

const manifestContent = JSON.parse(fs.readFileSync(manifestPath, 'utf-8'))

const releaseNotes = getReleaseNotes(
    path.resolve(__dirname, 'CHANGELOG.md'),
    manifestContent.version,
)

export default defineConfig({
    logLevel: 'silent',

    plugins: [
        vue({
            template: {
                compilerOptions: {
                    isCustomElement: tag => ['emoji-picker'].includes(tag),
                },
                transformAssetUrls: {
                    base: null,
                    includeAbsolute: false,
                },
            },
        }),
        viteStaticCopy({
            targets: [
                {
                    src: 'src/_locales',
                    dest: '',
                },
            ],
        }),
        tailwindcss(),
    ],

    build: {
        sourcemap: true,

        rollupOptions: {
            input: {
                background: './src/background/background.ts',
                popup: './index.html',
                settings: './settings.html',
            },
            output: {
                entryFileNames: `assets/[name].js`,
                assetFileNames: `assets/[name].[ext]`,
                chunkFileNames: `assets/[name].js`,
            },
        },
    },

    resolve: {
        alias: {
            '@': '/src/popup',
            '@bg': '/src/background',
            '@settings': '/src/settings',
            '@common': '/src/common',
            '@locales': '/src/_locales',
        },
    },

    define: {
        __APP_VERSION__: JSON.stringify(manifestContent.version),
        __RELEASE_NOTES__: JSON.stringify(releaseNotes),
        __CHANGELOG_URL__: JSON.stringify(
            'https://github.com/tab-guardian/tab-guardian/blob/master/CHANGELOG.md',
        ),
    },
})
