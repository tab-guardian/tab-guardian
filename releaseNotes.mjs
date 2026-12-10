import fs from 'fs'
import { marked } from 'marked'

/**
 * Finds the section of the changelog for the given version and returns it
 * as HTML. The section starts at the "## <version>" heading and ends right
 * before the next "## " heading, so everything in between is included:
 * bullet points, migration guides, notes and so on.
 *
 * Throws an error when the changelog has no section for the given version.
 */
export function getReleaseNotes(changelogPath, version) {
    const lines = fs.readFileSync(changelogPath, 'utf-8').split(/\r?\n/)

    const startIndex = lines.findIndex(line => isVersionHeading(line, version))

    if (startIndex === -1) {
        throw new Error(
            `Current version ${version} is not present in ${changelogPath}`,
        )
    }

    const nextHeadingIndex = lines.findIndex(
        (line, index) => index > startIndex && line.startsWith('## '),
    )

    // The last section in the file has no heading after it
    const endIndex = nextHeadingIndex === -1 ? lines.length : nextHeadingIndex

    const section = lines.slice(startIndex, endIndex).join('\n')

    return marked.parse(section)
}

/**
 * Matches headings like "## 1.19.16 (2026-11-18)" or "## 1.19.16"
 */
function isVersionHeading(line, version) {
    return line === `## ${version}` || line.startsWith(`## ${version} `)
}
