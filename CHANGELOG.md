# Release Notes

## 1.20.0 (2026-12-14)

- ✨ Added "What's new" button to the sidebar that contains latest release notes for the current version.
- 🐛 Creating a group with an empty name now continues the flow and uses the default name instead of closing the popup. Closes [#107](https://github.com/tab-guardian/tab-guardian/issues/107).
- 🐛 Folders no longer disappear after clicking the fast-restore button during search. Search now resets and keeps folders intact. Closes [#133](https://github.com/tab-guardian/tab-guardian/issues/133).
- 🎨 Popup modals and overlays now stay within the popup container in web view instead of spanning the whole screen. Settings page modals still use full-screen positioning.

## 1.19.16 (2026-11-18)

- 🧑‍💻 Moved project from Codeberg back to GitHub. Codeberg was unreliable and slow.

## 1.19.15 (2026-10-22)

- 🧑‍💻 Improve functionality around saving data to the storage and hitting quota errors. Now, system is more smarter at quota error detection and prevents data loss.
- 🧑‍💻 Improve toast functionality. If 2 identical message appear within 1 second, only 1 is shown.
- 🧑‍💻 Refactored toast notification system. Nothing changes for users. It's internal only change.

## 1.19.14 (2026-10-21)

- 🐛 Firefox no longer stops halfway when opening groups with `file:`, `data:`, `javascript:`, `view-source:` or `resource:` tabs. These URLs are treated as forbidden, and any tab that still fails is skipped and reported, so the rest open and private groups still get re-locked.
- 🐛 The password prompt no longer keeps spinning if opening tabs fails.
- 🐛 Creating a private group now ignores extra "Create" button clicks and "Enter" key presses while it is still encrypting, so only one group is saved.
- 🐛 The select tabs screen now saves tabs in the order you see after dragging them, instead of the original order. Deselecting and reselecting a tab no longer moves it to the end.

## 1.19.13 (2026-10-20)

- 🐛 New password form can no longer be submitted with mismatched passwords after a paste, autofill, or drag-and-drop.
- 🐛 Renaming a folder to an already taken name now adds a `(Copy n)` suffix instead of creating a duplicate folder. Closes [#176](https://codeberg.org/tab-guardian/tab-guardian/issues/176).
- 🐛 Search no longer matches the encrypted contents of locked groups, so typing random letters can't surface an unrelated locked group and open its password prompt. Locked groups now match by name only. Closes [#178](https://codeberg.org/tab-guardian/tab-guardian/issues/178).
- 🐛 The import success message now shows how many groups were actually imported or replaced, instead of counting duplicates that were skipped. Closes [#175](https://codeberg.org/tab-guardian/tab-guardian/issues/175).
- 🐛 Opening a private group with `encrypt after restore` on now keeps the updated `open count`, instead of re-locking it with the old count from memory. Closes [#177](https://codeberg.org/tab-guardian/tab-guardian/issues/177).

## 1.19.12 (2026-10-19)

- 🧑‍💻 Added description to "Lock the group back after restoring the tabs" setting to make it more clear.
- 🐛 Setting `If the new group name matches an existing one, override it` now only applies to public groups. Private groups are never replaced, and creating a private group with a matching name no longer removes the public one.
- 🐛 Wrong passwords for groups still using the old CryptoJS encryption format are now rejected instead of unlocking the group with junk data and overwriting its links.

## 1.19.11 (2026-10-19)

- 🐛 Fixed issue where Firefox was opening empty tabs in addition to settings page when you hit the Settings button in the sidebar, not in navbar. Closes [#169](https://codeberg.org/tab-guardian/tab-guardian/issues/169)

## 1.19.10 (2026-10-19)

- 🐛 Removing a URL lock from an already unlocked private group no longer re-encrypts it with whatever password was typed. If a password is remembered, it must match, otherwise the lock is removed and the group stays unlocked, so a typo or a stray password can't silently re-lock the group under an unknown password.

## 1.19.9 (2026-10-18)

- 🐛 Creating a new group or folder can no longer reuse the id of an existing one, which could silently overwrite it. Closes [#112](https://codeberg.org/tab-guardian/tab-guardian/issues/112).
- 🐛 Groups hidden by the "show private groups only in incognito" setting no longer show up in search results, so pressing Enter can't open a group you cannot see. Closes [#113](https://codeberg.org/tab-guardian/tab-guardian/issues/113).
- 🐛 Pressing Enter after "Add more tabs" no longer creates a brand new group. It now adds the selected tabs to the group you came from, matching the Add button. Closes [#114](https://codeberg.org/tab-guardian/tab-guardian/issues/114).

## 1.19.8 (2026-10-17)

- 🐛 Creating a private group with an unused name no longer adds an unnecessary `(Copy 1)` suffix. Genuine name collisions still get the normal copy suffix. Closes [#155](https://codeberg.org/tab-guardian/tab-guardian/issues/155).

## 1.19.7 (2026-10-17)

- 🧑‍💻 When you delete a group, it used to show an error for half a second that group doesn't exist. Now it's fixed.
- 🐛 "Restore tabs and delete group" no longer deletes the group when at least 1 tab fails to open. The group is kept with only the links that failed to restore, so you don't lose them. Closes [#117](https://codeberg.org/tab-guardian/tab-guardian/issues/117).
- 🐛 Opening an unlocked private group with "Lock the group back after restoring the tabs" on and "Remember my password after unlock" off did nothing. It now asks for a password before opening any tab. Closes [#116](https://codeberg.org/tab-guardian/tab-guardian/issues/116).
- 🐛 Pressing Enter in search asked for the password of an already unlocked private group and failed with "Unexpected error occurred". Opening a group now shares one code path between search and the open button. Closes [#115](https://codeberg.org/tab-guardian/tab-guardian/issues/115).
- 🐛 Opening a group from search with Enter hid every folder until the popup was reopened. The full list now comes back once the group opens. Closes [#153](https://codeberg.org/tab-guardian/tab-guardian/issues/153).

## 1.19.6 (2026-10-16)

- 🎨 Fixed styles for toast popup being too wide on the settings page.
- 🧑‍💻 Rephrase 2 tooltips for saving tabs into a group and saving tabs into the current group and closing them. Closes [#125](https://codeberg.org/tab-guardian/tab-guardian/issues/125).
- 🐛 Fixed imported single group disappearing when its folder doesn't exist on the target profile. Groups with an unknown folder now land at the top level. Closes [#118](https://codeberg.org/tab-guardian/tab-guardian/issues/118).

## 1.19.5 (2026-10-16)

- 🧑‍💻 Moved group encoding/decoding out of group storage into a standalone `group-codec` module. The URL encoding and the legacy `bindURL` field mapping now live there with dedicated tests. Closes [#132](https://codeberg.org/tab-guardian/tab-guardian/issues/132).
- 🐛 Fixed issue where after closing password modal on private group export you would see an infinite loading spinner. Closes [#121](https://codeberg.org/tab-guardian/tab-guardian/issues/121)
- 🐛 Fixed decrypting a private group with WebCrypto fields but missing `algo` field silently returning corrupted links. It now throws instead.
- 🐛 Fixed incorrect error message for storage quota. Closes [#122](https://codeberg.org/tab-guardian/tab-guardian/issues/122).

## 1.19.4 (2026-10-16)

- 🐛 Fixed re-saving a group deleting it before writing the update, which could lose the group if the popup closed mid-save. Storage `remove` calls are now awaited so ordering stays correct. Closes [#130](https://codeberg.org/tab-guardian/tab-guardian/issues/130).

## 1.19.3 (2026-10-16)

- 🐛 Fixed issue where drag events didn't work in Chromium browsers. Things like drag group into and out of folder. Closes [#120](https://codeberg.org/tab-guardian/tab-guardian/issues/120).
- 🛡️ "Remember my password after unlock" now keeps passwords in session storage (memory only, gone when the browser closes) instead of writing them to disk. Previously cached passwords are cleaned up automatically and the "Clear Cache" section is removed. Closes [#126](https://codeberg.org/tab-guardian/tab-guardian/issues/126).
- 🧑‍💻 The remember password option is disabled with an upgrade warning on browsers without session storage support (Firefox older than 115).
- 🐛 Fixed toast notifications rendering at inconsistent widths across browsers. They now always take 90% of the popup width.

## 1.19.2 (2026-10-15)

- 🐛 Fixed issue where 'Group details' button wasn't showing up in the group menu. Closes [#144](https://codeberg.org/tab-guardian/tab-guardian/issues/144).
- 🛡️ Improved security for `Remove URL lock from a private group` section. Now, it will always show the same error to prevent guessing which group exists and which doesn't. Closes [#143](https://codeberg.org/tab-guardian/tab-guardian/issues/143).
- 🐛 Fixed incorrect message in `Remove URL lock` section. Closes [#141](https://codeberg.org/tab-guardian/tab-guardian/issues/141).
- 🐛 Fixed progress bar is visible with 0% progress in "Import Tab Groups" section. Closes [#142](https://codeberg.org/tab-guardian/tab-guardian/issues/142).
- 🐛 Fixed issue where the `If the new group name matches an existing one, override it (overrideWithSameName)` setting was not used anywhere. Closes [#145](https://codeberg.org/tab-guardian/tab-guardian/issues/145).
- 🐛 Improve Forgejo Actions workflow. Closes [#129](https://codeberg.org/tab-guardian/tab-guardian/issues/129).

## 1.19.1 (2026-10-14)

- 🐛 Fixed issue "Hide tabs in folders in private window". Closes [#107](https://codeberg.org/tab-guardian/tab-guardian/issues/107).

## 1.19.0 (2026-10-14)

- 🐛 Fixed "Erase all groups" also wiping settings, folders and saved passwords. [#119](https://codeberg.org/tab-guardian/tab-guardian/issues/119).
- ✨ Export file now has a versioned format with groups, folders, and extension metadata. Old single-group and groups-array files still import. [#104](https://codeberg.org/tab-guardian/tab-guardian/issues/104).
- 🐛 Fixed exporting issue which doesn't include folders and their content to export file. [#111](https://codeberg.org/tab-guardian/tab-guardian/issues/111).
- 🐛 Fixed replacing a group on import deleting its saved password. Matching groups are now updated in place instead of deleted and recreated.
- 🧑‍💻 Declining the duplicate prompt on import now skips matching groups instead of importing them as copies.
- 🧑‍💻 Creating a group with a duplicate name now saves it as `<name> (Copy n)` instead of silently ignoring it. [#127](https://codeberg.org/tab-guardian/tab-guardian/issues/127).
- 🧑‍💻 Creating a folder with a duplicate name now saves it as `<name> (Copy n)` instead of silently ignoring it.
- 🧑‍💻 Split confusing `save`/`saveMany` group functions into `create`, `update`, `createMany`, and `importMany` with a single responsibility each.
- 🧑‍💻 Improved id generation for groups and folders. Ids now use cryptographic randomness instead of `Math.random`, making collisions across devices and backups far less likely.
- 🧑‍💻 Change Codeberg icon in sidebar to black and white to match other icons in the sidebar

## 1.18.2 (2026-10-09)

- 🐛 Fixed importing a password-protected export wiping out your locked group. It was getting encrypted a second time on import, after which neither the export password nor the original one worked.
- 🐛 Fixed issue where previous password wasn't cleared from cache. [#110](https://codeberg.org/tab-guardian/tab-guardian/issues/110).

## 1.18.1 (2026-10-08)

- 🛡️ Fixed the weakness where saved link (tab) fields shared encryption randomness. Re-saving private groups re-encrypts them securely.
- 🐛 Fixed infinite loading on a "Lock" button when you are trying to lock your private group, and it gives you the error that the password needs to be more than 6 characters.

## 1.18.0 (2026-08-11)

- 🧑‍💻 Moved from GitHub to Codeberg.

## 1.17.1 (2026-01-19)

- 🧑‍💻 Updated all dependencies to the latest versions.
- 🧑‍💻 Instead of checking if tab with the specific URL can be restored, we now do these checks when we save tabs into groups. Because the previous implementation could creates bugs where you cannot fast open a private group from main screen if it contains a tab like `about:privatebrowsing`. [#94](https://codeberg.org/tab-guardian/tab-guardian/issues/94).
- 🐛 Fixed bug where group would be removed from folder when restoring it.
- 🧑‍💻 Filtering groups on the main page now works for groups that are inside of folders.
- 🧑‍💻 When you use filtering on the main page, it temporary hides folders.

## 1.17.0 (2025-12-25)

- 🐛 Fixed not excepting some emojies when trying to select it for a group icon [#98](https://codeberg.org/tab-guardian/tab-guardian/issues/98).
- ✨ Changed the way you create private and public groups. We used to have 2 seperate buttons, but now it was replaced with a single button and step-like creation process.
- ✨ Added the ability to create folders with groups. You can drag and drop existing groups to folders or create groups inside folders [#47](https://codeberg.org/tab-guardian/tab-guardian/issues/47).

## 1.16.6 (2025-11-17)

- 🐛 Fixed bug with password cache issue where password would not delete itself from storage after locking the group back [#96](https://codeberg.org/tab-guardian/tab-guardian/issues/96).

## 1.16.5 (2025-11-09)

- 🐛 Fixed issue where you couldn't restore tabs for groups that contain chrome links like `chrome://extensions`. Now, these types of links are skipped for Firefox-based browsers because it's impossible to open them. For Chrome browsers, the behavior didn't change.

## 1.16.4 (2025-11-07)

- 🧑‍💻 Changed tooltip from `?` to `!`.
- 🧑‍💻 Added more tests to the codebase.
- ✨ Added ability to pin/unpin tabs [#91](https://codeberg.org/tab-guardian/tab-guardian/issues/91).

## 1.16.3 (2025-10-29)

- 🐛 Fixed bug where tabs would not close.

## 1.16.2 (2025-10-29)

- 🐛 Fixed bug when creating a private group with attached URL. Sometimes, the `Select` button would be disabled and you couldn't proceed with creation.
- 🐛 Fixed bug with tab duplications when adding and sorting them [#37](https://codeberg.org/tab-guardian/tab-guardian/issues/37).

## 1.16.1 (2025-10-27)

- 🧑‍💻 Added more tests to the codebase.
- 🚀 Improved performance of fetching groups from storage.
- 🐛 Fixed bug which was deleting multiple duplicate tabs when you wanted to remove only 1 [#87](https://codeberg.org/tab-guardian/tab-guardian/issues/87).
- 🐛 Fixed bug when you try to use quick open button for private groups.

## 1.16.0 (2025-10-23)

- 🧑‍💻 Improved performance for the main (home) page with loading groups.
- 🧑‍💻 Improved "Add tabs" and "Create" buttons visibility [#84](https://codeberg.org/tab-guardian/tab-guardian/issues/84).
- 🧑‍💻 Added showing small pin icon on the tab icon in a group if the tab is pinned [#83](https://codeberg.org/tab-guardian/tab-guardian/issues/83).
- 🧑‍💻 Improve styles for tab icons in a group.
- 🧑‍💻 Added 1 more "Pin" icon to choose for a group.
- 🧑‍💻 Added more tests to the codebase.
- 🐛 Fixed validation error message text when password is empty. It was `password_empty`.
- 🐛 Fixed not working "Cancel" button when choosing group icon.
- ✨ Added "Detach URL Lock" functionality to settings [#61](https://codeberg.org/tab-guardian/tab-guardian/issues/61).

## 1.15.0 (2025-10-19)

- ✨ Group icon on a group page is now clickable. It will open "Choose Icon" interface [#53](https://codeberg.org/tab-guardian/tab-guardian/issues/53).
- ✨ Private groups can now be bound to any URL that you provide for additional security [#65](https://codeberg.org/tab-guardian/tab-guardian/issues/65).
- ✨ Public groups can now be changed into private groups with a simple button click in group modal menu [#73](https://codeberg.org/tab-guardian/tab-guardian/issues/73).
- 🐛 Fixed issue where you couldn't use 👎️ and 👍️ emojis as your group icon.
- 🐛 Fixed the font contrast on a lock/unlock group button.
- 🐛 Fixed not working tooltip helper on the `Paste tabs here` button.
- 🐛 When you make a private group open, cached password now will be deleted as well.
- 🐛 Fixed bug where tabs would not open for private locked groups when you try to do it on the main screen with all the groups listed.
- 🧑‍💻 The "Bound URL" can now be modified when you create a new private group.
- 🧑‍💻 The `about:home` Firefox's page will be also closed when you restore tabs from a group.
- 🧑‍💻 Refactoring of the codebase.
- 🧑‍💻 Added a shield icon to private groups when you open them. It's on the left of the group name.

## 1.14.1 (2025-10-16)

- 🐛 Fixed development environment. App wasn't working on Chrome-based browsers.
- 🐛 Fixed incorrect implementation of modal functionality.
- 🧑‍💻 Replaced `Sweetalert 2` confirmation modals with custom modal for consistency.
- 🧑‍💻 Removed `sweetalert2` dependency.
- 🧑‍💻 When you export a private group, it will now will be encrypted with 2 layers. First layer encrypts only JSON fields, the second encryption layer encrypts the whole JSON export file.
- 🧑‍💻 Changed named of exported files to not include `.json` extension, since we don't use JSON for exports anymore.

## 1.14.0 (2025-10-14)

- 🐛 Fixed potential bugs with encryption/decryption.
- 🐛 Fixed showing password validation error when password and confirmation passwords are empty. Now, it doesn't show error.
- 🐛 Fixed restoring tabs would not recalculate showing notification that you have unlocked groups [#79](https://codeberg.org/tab-guardian/tab-guardian/issues/79).
- ✨ Improved export/import functionality. Now, you can export all groups with a password protection [#77](https://codeberg.org/tab-guardian/tab-guardian/issues/77).
- ✨ Exported files are now compressed with Gzip.
- ✨ Add Gzip compression when exporting individual groups.
- 🚀 Improve performance of "Erase all groups" functionality.

## 1.13.2 (2025-10-03)

- 🐛 Fixed a bug where tabs would not close when you create a new group or adding more tabs to existing group

## 1.13.1 (2025-10-02)

- 🐛 Fixed Chromium error for using badge on extension icon
- 🐛 Fixed bug where you couldn't create a new open (public) group

## 1.13.0 (2025-10-02)

- 🚀 Fixed issue with creating private group and it wouldn't remember the password the user entered. Plus, this change improved the performance of creating a private group
- 🐛 Fixed incorrect bytes calculation on Firefox-based browsers. It was showing used space a little bit more than it really was
- 🐛 Fixed wrong groups sort order when you import all groups. Now, groups will be in the same order that they were when you exported them
- 🧑‍💻 Remove "import" button from importing groups on settings page [#60](https://codeberg.org/tab-guardian/tab-guardian/issues/60)
- 🧑‍💻 When you add a new tab to a group, it will be appended to the end instead of the list
- 🧑‍💻 Now, when you open tabs, additional empty pages like `about:blank` and `about:privatebrowsing` will be automatically closed [#64](https://codeberg.org/tab-guardian/tab-guardian/issues/64)
- 🧑‍💻 Remove `Import` buttom from settings page. Now, when you select a file, it will be automatically uploaded [#60](https://codeberg.org/tab-guardian/tab-guardian/issues/60)
- 🧑‍💻 Now, you cannot rename private groups without unlocking them [#56](https://codeberg.org/tab-guardian/tab-guardian/issues/56)
- 🧑‍💻 Change enter password max attempts to 5 and lock duration to 10 minutes. It means you have 5 attempts to enter the correct password, after which you will be unable to enter a password for 10 minutes
- 🧑‍💻 Refactored settings page into a different design
- 🧑‍💻 Added "Clear Cache" section to settings which only appears if you have any useless data in your cache that can be safely deleted to free up the space
- ✨ Added 3 more black and white icons for groups
- ✨ Added a spinner to the main (home) page where groups are loaded [#70](https://codeberg.org/tab-guardian/tab-guardian/issues/70)
- ✨ Added a spinner when you export all groups in settings, which indicates that groups are being exported [#68](https://codeberg.org/tab-guardian/tab-guardian/issues/68)
- ✨ Added a spinner to the "Export a group" button in group modal menu [#66](https://codeberg.org/tab-guardian/tab-guardian/issues/66)
- ✨ Added a spinner to the "Create" button when you create a group or add more links to it [#67](https://codeberg.org/tab-guardian/tab-guardian/issues/67)
- ✨ Added functionality that prevents from overloading storage. It will give you an error message that you used all of your quota [#58](https://codeberg.org/tab-guardian/tab-guardian/issues/58)
- ✨ Added "Remember my password after unlock" option to settings, which you can toggle [#62](https://codeberg.org/tab-guardian/tab-guardian/issues/62)
- ✨ Added minimum password length requirement with `6` characters [#63](https://codeberg.org/tab-guardian/tab-guardian/issues/63)
- ✨ Added the ability to make your private groups open [#69](https://codeberg.org/tab-guardian/tab-guardian/issues/69)
- ✨ Extension icon shows a red warning square when you have at least 1 private group unlocked. It also adds a bell icon to the navbar that tells you that you have a private group unlocked [#52](https://codeberg.org/tab-guardian/tab-guardian/issues/52)

## 1.12.0 (2025-09-24)

- 🛡️ Added improved encryption algoriphm `AES-GCM` with WEB Crypto API without breaking backward compatibility [#54](https://codeberg.org/tab-guardian/tab-guardian/issues/54)
- ✨ Added showing a warning message on private groups that use the old encryption implementation to suggest them to re-encrypt for improved security
- ✨ Added a loading spinner that appears when you unlock and lock the private group [#55](https://codeberg.org/tab-guardian/tab-guardian/issues/55)
- ✨ Added a progress bar that shows progress on encryption and decryption of groups
- 🧑‍💻 Change password attempts from 2 to 3 for incorrect password because 3 is a sweet spot
- 🧑‍💻 Change keybind from `command + k` to `control+command+k` on macos

## 1.11.0 (2025-09-10)

- 🧑‍💻 Improve helping messages in settings
- 🐛 Fixed type in "Erase all groups" message
- 🐛 Fixed displaying message after wrong password attempts [#46](https://codeberg.org/tab-guardian/tab-guardian/issues/46)
- ✨ When you lock a private group, you can now change its password to a new one [#41](https://codeberg.org/tab-guardian/tab-guardian/issues/41)

## 1.10.0 (2025-09-05)

- ✨ Added copy and cut tabs from a group into a different group [#39](https://codeberg.org/tab-guardian/tab-guardian/issues/39)
- ✨ Added 3 more black and white icons for groups
- ✨ Added emoji picker when you choose an emoji for your group as an icon
- ✨ Added preview for the image group icon when you choose it [#38](https://codeberg.org/tab-guardian/tab-guardian/issues/38)
- 🧑‍💻 Changed: when you export a group, it will have a slugifying version of the group name. For example, 'Test Group' will have the name 'test-group.json'
- 🐛 Fixed not visible version number in the right bottom of the sidebar
- 🐛 Fixed a small style issue on a sidebar where the amount of bytes used were showing [#40](https://codeberg.org/tab-guardian/tab-guardian/issues/40) [#42](https://codeberg.org/tab-guardian/tab-guardian/issues/42)

## 1.9.3 (2025-08-13)

- Fixed wrong "Release Notes" link in the sidebar

## 1.9.2 (2025-08-13)

- Fixed issue with Chinese language not showing up in extension settings in Chrome developer dashboard

## 1.9.1 (2025-08-05)

- Fixes for Firefox-based browsers:
    - 🐛 Fixed "Move tabs into group" button not working properly. Tabs weren't closing
    - 🐛 Some links caused errors when opening them. Links like `about:debugging`, `about:config`, etc.
    - 🐛 You couldn't change group icons to some favicon icons before

## 1.9.0 (2025-07-23)

- ✨ Added support for Firefox based browsers
- 🧑‍💻 Added build script to `scripts` directory

## 1.8.1 (2025-07-05)

- 🧑‍💻 Added container engine support like Podman and Docker

## 1.8.0 (2025-05-19)

- ✨ To the "Last saved" and "Created at" fields on group details page added a tooltip `Date format is DD.MM.YYYY HH:SS` to let people know the format
- ✨ Storage usage number in the sidebar is now also formatted. Instead of a number like 34553 it will now show 34 553 with a space separator
- ✨ Added clearing search field after pressing Enter key
- 🧑‍💻 When you now open any tab (link) from the group, it will update the "Last updated" field on the group

## 1.7.4 (2025-05-17)

- 🐛 Fixed missing URL displayed when you hover over the "Bind to URL" select switch while creating a private group

## 1.7.3 (2025-02-04)

- 🐛 Fixed a bug where you after creating a private group, it was unlocked. Plus, you couldn't lock it because it was giving you an error `Something went wrong! Cannot remember your password`
- ✨ If, for some reason, the extension forgot the group password when you private group is unlocked, you'll be able to create a new password for the group

## 1.7.2 (2025-01-11)

- 🐛 Fixed a bug where we couldn't export any groups in settings, were getting an error "No groups to export"

## 1.7.1 (2025-01-08)

- 🧑‍💻 Remove 'Group views' stats from groups that was updated each time when we view the group

## 1.7.0 (2025-01-05)

- ✨ When you filter groups, you can press `Enter` to open the first group in the list
- 🐛 Bug fix. Sometimes, when you create a new group, it wasn't showing up immediately. The modal needed to be reloaded to see a new group. Now it fixed

## 1.6.0 (2024-12-02)

- ✨ Added 1 more icon for groups
- ✨ When the group is opened, it will show the number of tabs in the group
- ✨ Added "Details" page for the group where you can see all the details of the particular group
- ✨ Added the statistics of how many times the user opened tabs and viewed the group. You can access it on the group "Details" page

## 1.5.1 (2024-11-30)

- 🧑‍💻 Change internalization to match [Chrome i18n API](https://developer.chrome.com/docs/extensions/reference/api/i18n#concepts_and_usage)

## 1.5.0 (2024-11-29)

- 🧑‍💻 Added `Settings` button to the sidebar
- ✨ Added support for the Russian language 🇷🇺
- ✨ Added the ability to choose the language of the extension on the settings page
- ✨ When you open an extension, it will choose the language based on your browser language. If you chose a different language in the extension settings, it will use that language instead
- ✨ When renaming the group, you can now press `Enter` to save the new name
- ✨ Added support for the Chinese language 🇨🇳
- 🐛 Fix typos

## 1.4.4 (2024-10-31)

- ✨ Restore tabs button is now disabled if the group is empty
- 🐛 Bug fix [#7](https://codeberg.org/tab-guardian/tab-guardian/issues/7). If you restore tabs from an empty group, it would error out
- 🐛 Bug fix [#8](https://codeberg.org/tab-guardian/tab-guardian/issues/8). Reproduce by filtering groups, entering one, go back to main screen and you see only those groups that were visible when filtering. Other groups would not be visible

## 1.4.3 (2024-10-05)

- 🐛 Bug fix where you couldn't delete a group

## 1.4.2 (2024-09-19)

- 🐛 Additional group search fix following changes in the previous patch

## 1.4.1 (2024-09-19)

- 🐛 Bug fix. When you try to give a name to a group, it's not letting you to do that

## 1.4.0 (2024-09-18)

- 🐛 Fixed not working sorting of groups. When you change the group icon, the group should be first in the list since it's last edited group
- ✨ Added a new icon for groups Magnifying Glass
- ✨ Added the ability to search for a group on the main screen by typing the group name or tab title in the search box

## 1.3.0 (2024-09-15)

- ✨ Added the ability to set a custom group icon by providing a URL to an image. You can use any image you like
- ✨ Added a new icon for groups Face Smile
- 🧑‍💻 Added showing group icon on the group screen on the left side of the group name
- 🐛 Fixed overflowing text inside tip modals

## 1.2.0 (2024-09-12)

- ✨ Added 25 more icons that you can use for your groups
- 🐛 Fixed resorting groups when you open it. Recently opened group should be the first in the list
- ✨ Added the ability to set a custom emoji icon for your groups. You can use any emoji you like

## 1.1.0 (2024-08-22)

- 🐛 Removed showing error toast when restoring tabs from the main screen if the group is private. The error was "Group is already locked". It was happening because it was trying to encrypt the group twice. Now it will just encrypt once
- ✨ Added the ability to rebind a private group to a different URL in the dropdown menu. You can enter a new URL and click `Rebind` to bind the group to the new URL

## 1.0.0 (2024-08-20)

- Updated `README.md` with the latest information
- ✨ Added `Rate Us` link to the extension sidebar menu
- ✨ Added the ability to sort tabs when you are creating a new group
- ✨ Added the ability to sort tabs on the group screen where you can delete or add more tabs

## 0.1.0 (2024-08-08)

- ✨ You can save tabs and restore them later
- ✨ You can edit a group including adding and removing tabs from it
- ✨ You can create encrypted (locked) groups that require password to unlock
- ✨ All the pinned tabs are saved and restored as pinned tabs
- ✨ Tabs restored in the same order as they were saved
- ✨ Supports all the modern browsers: Brave, Edge, and Chrome
- ✨ Tab Guardian is very configurable to suit your needs
- ✨ You can privately export individual private tab group into an encrypted file and import it later or on another device or browser
- ✨ You can export all of your open tab groups into a file and import them later or on another device or browser
- ✨ You can set an icon for each group to make it easier to recognize
- ✨ You can bind a Tab Group to a specific URL so that it visible in the group list only when you are on that URL. This is useful if you want to hide a group and access it only when you are on a specific web page
