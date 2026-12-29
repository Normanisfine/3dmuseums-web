# Web design log

## 2026-12-29 · WP-3 · Finding and restoring collections

The companion platform log covers decisions 01–09, including parent visibility,
permissions and the OpenAPI contract.

| Decision | Why |
| --- | --- |
| 10 · Add Active and Archived links to the existing Projects and Artifacts pages. | Curators can recover records where they already look for them. The existing sidebar, mobile navigation, project cards and artifact rows stay familiar. |
| 11 · Keep active URLs unchanged and add `status=archived` for recovery. | Bookmarks keep working. Search and project filters survive a status change. Resetting the page avoids requesting an empty later page. |
| 12 · Use real links with `aria-current`, the existing teal accent, Geist and 40px controls. | They work with the keyboard and browser history. The selected view has a distinct background and accessible state. Narrow screens stack filters. |
| 13 · Hide creation controls in archived views. Show archive dates and dedicated empty states. | A newly created record would disappear immediately in that view. The date helps identify which record to restore. |
| 14 · Show a read-only detail form with Restore above it. | The curator can verify the record before restoring. A successful restore reopens editing in place. A failed request keeps the record locked and shows the server message. |
| 15 · Keep archive confirmation and make restoration a single action. | Archiving removes a record from everyday work. Restoration is reversible and preserves metadata. The project confirmation explains the effect on children. |
| 16 · Filter both artifact lists to active projects. | The library reflects project visibility. Archived artifact views and direct links explain how to restore a parent first. |
| 17 · Share list navigation and separate cache entries by organization, status, search, project and page. | Both lists use the same pagination rules. A change to project visibility must refresh both projects and their artifacts without affecting another tenant. |
| 18 · Use typed, generated client operations behind feature hooks. | One source of truth covers request headers, filters and response fields. No component assembles a raw API request. |
| 19 · Link a project directly to its filtered artifact library. | After restoration, a curator can verify which objects returned and add to the selected project. |
| 20 · Load active project choices alphabetically, 100 at a time. | Reusing the first 12 gallery cards hid older projects. The API caps pages at 100. Load more makes the rest available without downloading an entire organization upfront. |
| 21 · Keep search forms keyed to the current URL and offer First page on later-page failures. | Browser navigation restores submitted filters. Archiving or restoring the final item on a page can make an old page number invalid. |
| 22 · Keep locked form controls in the existing layout and wrap long titles. | The recorded metadata stays visible in context, even on mobile. |
| 23 · Populate the four existing dashboard slots with live active and archived counts. | The asset, credit and storage services are deferred. The available counts link to verifiable lists and reuse cached requests in parallel. The summary explains the parent filter. |
| 24 · Show the organization name and its five most recently updated active projects. | A fixed greeting and empty placeholder concealed real data. Project links let curators confirm a restoration. Each count can retry independently. |
| 25 · Show the organization selector on phones and remount workspace content on a switch. | Mobile users need to identify the destination for a restore. A pending confirmation or draft from one tenant must never follow the user into another. |
| 26 · Hide the Next.js development badge and label dates in stacked rows. | In browser review the badge covered the mobile Dashboard link and desktop account icon. Mobile rows have no date column heading. Framework errors remain visible. |
| 27 · Exercise recovery in the real browser workflow. | Dialog-scoped actions avoid ambiguous empty-state buttons. Waiting for the current link before search checks the actual route transition. |
| 28 · Use the brand mark alone below 640px and a single-line organization selector. | The 320px review showed a compressed bell icon and clipped organization text. The header now reserves control space and retains accessible names. |
| 29 · Fetch a selected project outside the loaded options and offer more choices inside the creation dialog. | A deep link can target a later page. The curator should be able to use that project without manually finding its page first. |
| 30 · Remember only the chosen organization UUID in this browser tab. | A full reload during QA reverted to the first museum. The app checks the stored choice against current memberships before using it. Blocked storage falls back to memory. |
| 31 · Clean up rendered components after each test. | The test runner retained a previous confirmation dialog, so queries could target controls from the wrong test. |
