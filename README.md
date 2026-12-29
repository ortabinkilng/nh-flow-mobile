# NHentai Flow (Mobile)

A mobile-first userscript for nhentai that adds a full reading queue, smart reader modes, instant grid filtering, blacklist controls, local ratings/bookmarks/notes, privacy tools, offline/export/power tools, and quality-of-life upgrades—all stored locally in your browser.

---

## Install

1. Install a userscript manager:
   - **Android:** Violentmonkey (recommended) or Tampermonkey
   - **iOS:** A userscript-capable browser/app that supports user scripts
2. Install from Greasy Fork (recommended):
   - https://greasyfork.org/en/scripts/610039-nhentai-flow-heavy
   - Or install/update directly from the raw script URL: https://raw.githubusercontent.com/ortabinkilng/nh-flow-mobile/main/Nhentai.user.js
3. Open nhentai and tap the **Flow** button/menu item to configure settings.

---

## Features

### Home / Listing Cards
- **Card page flipping / previews:** Flip through a gallery's pages directly on its card (hover or touch preview), with touch swipe-to-flip controls.
- **Card badges & metadata:** Page-count, language (`EN`/`JP`/`CN`/`KR`), resume/progress, visited, similar-already-read, series-match, duplicate/re-upload, read-time estimate, and tag-affinity % match badges.
- **One-tap `#ID` copy pill:** Copy a gallery code from the card with one tap.
- **Quick-Peek sheet:** Compact card info button showing full title, notes, ratings, and quick actions.
- **Clean titles:** Optionally strip `[Artist]`, `(Parody)`, `(Event)`, `[Language]`, and credit tags from card captions.
- **Accent themes & visual polish:** Accent color themes/custom color, card caption size, cover quality (thumbnail/full), UI density, UI font size, UI font (default/dyslexia-friendly), high-contrast mode, reduced-motion mode, and optional haptics/haptic strength.
- **Image watchdog:** Auto-retry a hung/failed cover or reader image from another nhentai image host.
- **Direct resume on tap:** Optionally open an in-progress card straight to the saved page.
- **Open in new tab:** Optionally open gallery cards and queue items in a new tab.
- **Hide Read pill:** Dedicated one-tap **Hide Read** toggle beside the quick filter.
- **For You rail:** Personalized tag-chip rail on home based on your history/favorites (optional).

### Grid Quick Filter, Sort & Batch
- **Instant quick-filter bar:** Filter loaded cards live by keyword, min/max page count, language (`EN`/`JP`/`CN`), and status (`All / Unvisited / In Progress / Completed / In Queue / Favorited / Has Pages`).
- **Sort loaded cards:** `Default / Pages High→Low / Pages Low→High / Unread First`.
- **Global page-count limits:** Dim out-of-range cards on every grid by global min/max page count.
- **Batch select mode:** Tap **Batch** to multi-select cards and queue or favorite them all at once (Quick Peek still works in batch mode).
- **Inline Load Next Page:** Append the next page of cards onto listing/search grids without a full reload.
- **Back to Top:** Floating scroll-to-top button after scrolling down listing pages.
- **Scroll position memory:** Restore your scroll spot when returning to listing/search pages.
- **Continue Reading shelf:** Compact horizontal row of in-progress galleries above listing grids.

### Search & Discovery
- **Saved searches:** Keep favorite searches one click away under the search bar, with organization/delete support.
- **Recent search chips:** Last searches shown as tappable chips under the search bar.
- **Search query chips:** Tappable include/exclude/remove tag chips on search result pages.
- **Default search suffix:** Automatically append terms when submitting from the search bar.
- **Watchlist:** Follow artists/groups/queries from gallery pages; get a background new-upload dot on the Flow button and check instantly from the Watchlist modal. Optional daily auto-open digest.
- **Drop-pattern suggester:** Suggests blacklist candidates from patterns in your dropped/avoided reading.
- **Filter profiles:** Save/apply named quick-filter profiles.

### Gallery Page
- **More by This Artist / Parody / Character strips:** Horizontal shelves of related works on gallery pages.
- **Series & Chapter Auto-Linker:** Finds next chapters/parts on gallery pages and the reader end prompt (with optional next-chapter auto-advance).
- **Tag Select:** Multi-select tags on a gallery page to search or block straight to blacklist.
- **+ Watch pills:** Follow artist/group tags from gallery pages.
- **Private note, 1–5 star rating, custom tags, reading status:** Save local note/rating/tags/status per gallery (shown in queue/history/stats where relevant).
- **Variants / other languages:** “Same work, other languages” lookup.
- **Offline / export actions:** Save offline, export CBZ/PDF/EPUB, copy info.
- **Read-time badge / code pill:** Read-time estimate by gallery ID and quick code copy.

### Reader
- **Core navigation:** Prev/next buttons, tap zones (LTR/RTL/handedness presets), horizontal swipe turn, pull-next to jump to next in queue, swipe-down-to-exit, edge double-tap skip, hold-to-flip, and optional volume-key page turns.
- **One-hand reader toolbar:** Thumb-reachable Prev / Menu / Next bar at the bottom of the reader.
- **Compact burger tools drawer (`☰`):** Keeps reader controls in a collapsible drawer while preserving a clean bottom bar.
- **Fit & layout:** Auto/Fit Height/Fit Width/Original (1:1) fit, orientation-specific portrait/landscape fit profiles, max image width, double-page spread on wide landscape screens, portrait two-page join, long-strip vertical mode with adjustable page gap and page dividers.
- **Auto-advance & scrolling:** Hands-free auto-advance (3–60s), long-strip smooth auto-scroll (Slow/Medium/Fast), adaptive auto-scroll pace, hold-to-pause auto-scroll, and sleep timer.
- **Preload & caching:** Configurable preload pages ahead, Cache All with live progress, prefetch budget pill, offline cache budget with auto-eviction, and broken-image retry/report.
- **Display comfort:** AMOLED true-black background, brightness dimmer, left-edge brightness swipe, night-schedule auto-dim & warmth (with smooth sunset curve and optional auto-warm), color filters (grayscale/sepia/soft contrast), ambient letterbox tint, background dim, page-turn transition, and idle privacy blur.
- **Progress & HUD:** Top-edge thin progress bar, remaining-time HUD, reader corner watermark, orientation/rotation indicator, now-reading widget on listing pages, and auto-hide reader UI.
- **Gestures & zoom:** Double-tap center action (theater/zoom/bookmark/tags), single-tap theater toggle, double-tap zoom, hold-to-zoom loupe with scale control, two-finger tap bookmark, tap-zone ghost overlay, tap-zone editor, draggable 4-way gesture pad with assignable actions, and configurable long-press duration.
- **Image pro tools:** WebGL real-time sharpening, auto-crop white/black margins, auto-split wide landscape scans, auto-skip cover, and tap-to-translate speech bubbles (configurable API URL/key/language).
- **Reader utilities:** Page jump, bookmark page / bookmarks list, scene/page notes, gallery tags panel, share, copy link, report broken images, per-gallery display profile save, remember rotation/flip, orientation lock, ambience sound (rain/ocean/fan), reader screenshot watermark, and Wake Lock.
- **End-of-gallery prompt:** Final-page next action (next in queue / random favorite / stay), rich end card actions (mark finished / remove from queue), series next-chapter link with optional auto-advance countdown, and confirm-before-exit on long unfinished galleries.

### Queue & Reading Log
- **Queue dock + full Queue view:** Sticky queue dock on listings and full `/?view=queue` page.
- **Queue organization:** Add/remove, pin/unpin, manual reorder/move, sort (newest/oldest/shuffle/shortest/longest), folders (including custom folders), folder colors/icons, folder goal, cluster series, and smart status lanes (`All / Reading / Paused / Finished`).
- **Queue filters & search:** Status chips (`All / Reading / Almost Done / Unread / Finished / Pages`), folder filter, queue search/jump to match, and bulk select actions.
- **Queue actions:** Resume next, Random Pick / weighted “Pick for me”, snooze/unsnooze with editable presets, bookmarks modal, copy queued IDs, copy titles & links/export links, remove finished, clear queue (with undo/restore safeguards), and move to top.
- **Queue health tools:** Queue Doctor (health score/report), duplicate cleanup / dedupe wizard, find-similar cleanup, triage deck swipe mode, auto-archive finished, auto-remove completed, undo snackbar, and pre-import snapshot restore.
- **Reading memory:** Continue-reading memory/resume, direct resume on card tap, continue shelf, recently viewed history (searchable), notes search, private notes/ratings/custom tags/reading status, collection snapshots, and reading goals (daily/weekly galleries + daily page goal) with streak/goal stats.
- **Automation:** Auto-folder rules (including snooze/pin actions), queue automation rules, quiet hours, and optional spoiler shield for queued sequels.

### Blacklist & Safety Controls
- **Flexible rules:** Plain terms, typed rules (`tag:`, `artist:`, `group:`, `parody:`, `character:`, `language:`, `category:`, `title:`), and `/regex/` patterns.
- **Actions:** Dim, hide, or hide-with-tap-to-reveal placeholder.
- **Management:** Mute/unmute rules, remove rules, add from gallery tags or card action sheet, export/import rules with backups.

### Privacy, Data, Offline & Power Tools
- **Privacy:** Thumbnail blur (covers/thumbnails across site, not active reader pages), auto-blur trigger tags, stealth tab title/favicon, optional 4-digit PIN lock, shake-to-hide, safe-mode URL (`?nfSafeMode=1`), and Save-Data/low-battery lean mode.
- **Backup & restore:** Export/import full local backup (`Merge` or `Replace`) including settings, queue, folders, bookmarks, ratings, saved searches, favorites, progress/history, page counts, and notes; automatic validation/migration; backup reminder; backup rotation.
- **Data tools:** Stats/Data Summary modal, sync favorites, copy favorites, diagnostics export, debug logging, and broken-image report.
- **Offline:** Offline library modal, IndexedDB offline cache with configurable budget/auto-eviction, reading packs, offline save from batch actions, and CBZ/offline export helpers.
- **Power tools / modals:** Config Profiles, Deep Multi-Page Crawler (Deep Search), Watchlist, Automations, Session Builder, Drop Suggester, P2P WebRTC Sync, Mihon/Tachiyomi Bridge, copy/paste backup, encrypted backup copy/decrypt, settings code copy/apply, and QR scan/apply for settings codes.
- **Context menu / action sheet:** Right-click or long-press a card for quick actions (preview info, copy full info, queue/favorite, jump/block artist or group, etc.).

### Global Shortcuts & Gestures
- **Keyboard shortcuts:** `/` focus search, `?` open shortcuts help, `Esc` blur/close, `Q` queue/unqueue hovered gallery (when queue enabled), `← / →` flip hovered card preview (when preview nav enabled), reader shortcuts including `T` fullscreen, `C` copy current reader page link, `Enter / →` use final-page next prompt, and `Esc` dismiss prompt/exit theater.
- **Gestures:** Reader tap/swipe/edge/hold/double-tap/two-finger gestures, left-edge brightness swipe, optional swipe-down exit, optional gesture pad, and optional shake-to-hide.

---

## Flow Settings (complete)

Open **Flow** → **Settings**. Settings are grouped by category (with search, presets, per-section reset/default controls, and Save/Cancel). The script currently includes **188 settings keys** (183 configurable controls in the settings UI, plus 5 internal/managed keys).

### Quick presets
- **⚡ Speed & Clean**
- **🌙 Night Reader**
- **🛡️ Privacy Max**

### Navigation & Paging (8)
- Scroll to next page (`smartNav`)
- Scroll distance (`smartNavScroll`)
- Swipe distance (`smartNavSwipe`)
- Pagination on the right (`paginationRight`)
- Remember scroll position on Back (`rememberListingScroll`)
- Inline Load Next Page button (`enableInlineLoadMore`)
- Floating Back to Top button (`enableBackToTop`)
- Open in new tab (`openInNewTab`)

### Cards & Visuals (30)
- Flow accent color theme (`accentTheme`)
- Clean card titles (`cleanCardTitles`)
- Card page flipping (`previewNav`)
- Touch preview (`touchPreview`)
- Tag overlay (`showTagOverlay`)
- Page count badge (`showPageCount`)
- Auto-load page counts (`autoPageCount`)
- Language badge (EN/JP/CN) (`showLanguageBadge`)
- One-tap #ID copy pill (`showCodeCopyPill`)
- Estimated read-time badges (`showReadTimeEstimate`)
- Smart Tag Affinity match badges (`showTagAffinityBadge`)
- Smart Duplicate / Re-Upload detector (`detectDuplicateCards`)
- Flag similar already-read galleries (`showSimilarBadge`)
- Card "Series" match indicator pill (`showCardSeriesPill`)
- Mobile Card Quick-Peek sheet (`enableCardQuickPeek`)
- Highlight visited (`highlightVisited`)
- Context menu (`enableContextMenu`)
- Mobile haptic vibration (`enableHaptics`)
- Haptic strength (`hapticStrength`)
- Card caption text size (`cardCaptionScale`)
- Card cover image quality (`cardCoverQuality`)
- Image watchdog auto-retry (`enableImgWatchdog`)
- UI font (`uiFont`)
- High contrast UI (`nfHighContrast`)
- Reduce motion (`nfReduceMotion`)
- For You rail on home (`enableForYouRail`)
- UI density (`uiDensity`)
- Custom accent color (`uiAccentColor`)
- UI font size (`uiFontSizePct`)
- Color-blind-safe status colors (`colorBlindSafeColors`)

### Gallery Page & Series (4)
- Gallery "More by This Artist" strip (`showArtistWorksStrip`)
- Gallery "More in Parody / Character" strip (`showParodyWorksStrip`)
- Series & Chapter Auto-Linker (`enableSeriesAutoLink`)
- Tag Select (`enableTagSelect`)

### Reader Controls & Gestures (29)
- Reader tap & swipe direction (`readerTapDirection`)
- Tap-zone handedness preset (`readerTapPreset`)
- Left/right tap-zone width (`readerTapZonePct`)
- Horizontal swipe turn + pull-next (`readerSwipe`)
- Swipe down at top to exit reader (`readerSwipeDownExit`)
- Double-tap edge skip (pages) (`readerDoubleTapEdgeSkip`)
- Hold-to-flip & auto-scroll pause (`readerHoldSpeedScroll`)
- Double-tap center for theater mode (`readerDoubleTapTheater`)
- Double-tap center for 2x zoom (`readerDoubleTapZoom`)
- Double-tap center action (`readerDoubleTapCenter`)
- Tap-zone ghost overlay (`enableTapZoneGhost`)
- Long-press duration (`longPressMs`)
- Confirm exit on long unfinished galleries (`readerSafeExitConfirm`)
- Single-tap center exits theater (`readerSingleTapTheaterToggle`)
- Two-finger tap to bookmark (`readerTwoFingerBookmark`)
- Left-edge vertical brightness swipe (`readerBrightnessSwipe`)
- Floating 4-way thumb gesture pad (`enableGesturePad`)
- Gesture Pad: Swipe Up (`gesturePadUp`)
- Gesture Pad: Swipe Down (`gesturePadDown`)
- Gesture Pad: Swipe Left (`gesturePadLeft`)
- Gesture Pad: Swipe Right (`gesturePadRight`)
- Resume toast (`readerResumeToast`)
- Double-tap action (`readerDoubleTapAction`)
- Hold-to-zoom loupe (`enableReaderLoupe`)
- Hold-to-zoom loupe scale (`readerLoupeScale`)
- One-hand reader toolbar (`oneHandMode`)
- Haptics master (`hapticsMaster`)
- Haptic pulse on page turn (`readerHapticsOnTurn`)
- Tap-zone editor tool (`enableTapZoneEditor`)

### Reader Display & Fit (31)
- Reader image fit mode (`readerFitMode`)
- Orientation-specific reader fit (`readerOrientationProfiles`)
- Portrait fit mode (`readerPortraitFit`)
- Landscape fit mode (`readerLandscapeFit`)
- Reader max image width (`readerMaxWidthPct`)
- AMOLED true-black background (`readerAmoledBlack`)
- Reader image color filter (`readerColorFilter`)
- Reader screen brightness (`readerBrightness`)
- Night-schedule auto-dim & warmth (`readerNightDimEnabled`)
- Night schedule start hour (`readerNightStartHour`)
- Night schedule end hour (`readerNightEndHour`)
- Night schedule brightness (`readerNightBrightness`)
- Ambient letterbox edge tint (`readerAmbientTint`)
- Top-edge thin progress bar (`enableReaderProgressBar`)
- Reader remaining-time HUD (`showReaderRemainingTime`)
- Keep screen awake while reading (`enableReaderWakeLock`)
- Remember display per gallery (`enablePerGalleryDisplay`)
- Auto-lean on Save-Data / low battery (`enableSaveDataLean`)
- Page turn transition (`readerTransition`)
- Auto warm filter at night (`readerAutoWarm`)
- Idle privacy blur in reader (`enableReaderIdleBlur`)
- Volume keys turn pages (`enableReaderVolumeKeys`)
- Reader auto-hide UI (sec) (`readerAutoHideUiSec`)
- End prompt next action (`readerEndNextAction`)
- Background dim (`readerBgDimPct`)
- Now-reading widget (`enableNowReadingWidget`)
- Remember rotation & flip per gallery (`readerRotateMemory`)
- Reader corner watermark (`enableReaderScreenshotWatermark`)
- Prefetch budget pill (`enablePrefetchPill`)
- Orientation indicator (`enableOrientationIndicator`)
- Rich end card actions (`enableRichEndCard`)

### Long-Strip & Image Pro (23)
- Vertical Long-Strip mode (`readerLongStrip`)
- Long-Strip page dividers (`readerStripPageDividers`)
- Long-Strip page gap (`readerLongStripGap`)
- Long-Strip auto-scroll speed (`longStripAutoScrollSpeed`)
- Double-page Spread mode (Landscape) (`readerSpreadMode`)
- Auto-skip cover page (start on p.2) (`readerAutoSkipCover`)
- Reader preload pages ahead (`readerPreloadCount`)
- Reader auto-advance interval (`readerAutoAdvanceSec`)
- Reader sleep timer (minutes) (`readerSleepTimerMin`)
- Final-page next gallery prompt (`readerEndPrompt`)
- Next-Chapter auto-advance (sec) (`readerNextChapterAutoSec`)
- WebGL real-time sharpening (`readerWebglSharpen`)
- Auto-crop white/black margins (`readerAutoCrop`)
- Auto-split wide landscape scans (`readerSplitWide`)
- Portrait two-page join (`readerPortraitJoin`)
- Reader orientation lock button (`enableOrientationLock`)
- Focus session timer (minutes) (`readerPomodoroMin`)
- Smooth night-dim curve (`readerSunsetCurve`)
- Bubble Translate API URL (`translateApiUrl`)
- Bubble Translate API Key (`translateApiKey`)
- Bubble Translate target language (`translateTargetLang`)
- Adaptive auto-scroll pace (`readerAdaptiveScroll`)
- Reader ambience sound (`readerAmbience`)

### Queue & Reading Log (31)
- Reading queue (`enableQueue`)
- Auto-remove completed from queue (`autoRemoveCompletedQueue`)
- Cluster series in Queue (`queueClusterSeries`)
- Auto-folder rules (`autoFolderRules`)
- Continue reading memory (`enableReadProgress`)
- Direct resume on card tap (`directResumeOnTap`)
- Continue reading shelf (`enableContinueShelf`)
- Recently viewed log (`enableReadHistory`)
- Spoiler shield for queue sequels (`enableSpoilerShield`)
- Reading break reminder (`enableBreakReminder`)
- Automation quiet hours (`quietHoursEnabled`)
- Quiet hours start (`quietStartHour`)
- Quiet hours end (`quietEndHour`)
- Left-handed queue dock (`enableLeftHandDock`)
- Queue dock layout (`queueDockDensity`)
- Dock & list text size (`uiTextScale`)
- Queue undo snackbar (`queueUndoEnabled`)
- Auto-archive finished queue items (`queueAutoArchiveFinished`)
- Queue health score (`queueHealthScore`)
- Snooze presets (days) (`queueSnoozePresets`)
- Bulk select mode (`queueBulkSelect`)
- Folder colors & icons (`queueFolderStyles`)
- Dedupe wizard (`queueDedupeWizard`)
- Smart lanes in queue (`enableSmartLanes`)
- Custom tags (`enableCustomTags`)
- Reading status (`enableReadingStatus`)
- Notes search (`enableNotesSearch`)
- Collection snapshots (`enableCollectionSnapshots`)
- Daily page goal (`readingPageGoal`)
- Reading packs (`enableOfflinePacks`)
- Pick for me (weighted) (`queuePickWeighted`)

### Search & Blacklist (14)
- Saved searches (`enableSavedSearch`)
- Recent search history chips (`enableRecentSearchChips`)
- Search query tag chips (`enableSearchQueryChips`)
- Grid instant quick-filter bar (`enableGridQuickFilter`)
- 1-tap "Hide Read" pill (`enableStandaloneHideRead`)
- Background Watchlist update dot (`enableWatchlistBadge`)
- Auto-open watchlist digest daily (`enableDigestAutoOpen`)
- Default search suffix (`defaultSearchSuffix`)
- Global minimum page count (`globalMinPages`)
- Global maximum page count (`globalMaxPages`)
- Card blacklist filter (`enableBlacklist`)
- Blacklist action (`blacklistMode`)
- Show placeholder on hidden cards (`blacklistPlaceholderReveal`)
- Blocked terms / tags (`blacklistRules`, custom rule manager; stored as `blacklistTerms` internally)

### Privacy & Stealth (13)
- Privacy thumbnail blur (`privacyBlur`)
- Auto-blur trigger tags (`autoBlurTags`)
- Stealth tab title & favicon (`stealthTabMode`)
- 4-digit Privacy PIN lock (`privacyPin`)
- Periodic backup reminder (`enableBackupReminder`)
- Debug logging (`debugLogs`)
- Diagnostics export (`diagnosticsExport`)
- Config profiles (`enableConfigProfiles`)
- Backup rotation (`backupRotationCount`)
- Network mode (`networkMode`)
- Shake to hide (privacy) (`enableShakeHide`)
- Safe mode URL (?nfSafeMode=1) (`safeModeBoot`)
- Broken image report (`brokenImageReport`)

### Data, Offline & Power Tools (settings section)
- Offline IndexedDB budget (MB) (`offlineCacheBudgetMB`)
- Buttons/tools: Sync Favs, Export, Import, Copy Favs, Stats, Offline Library, Reading Packs, Config Profiles, Deep Search, Watchlist, Automations, Session Builder, Drop Suggester, P2P WebRTC Sync, Mihon Bridge, Copy Backup, Copy Encrypted Backup, Decrypt Backup (paste), Paste Restore, Copy Settings Code, Apply Settings Code, Scan Code (QR)

### Internal/managed keys (not shown as normal toggles)
- `readingDailyGoal` / `readingWeeklyGoal` (managed via Stats/Data Summary goal controls)
- `readerMagnifierLoupe` / `queueActionUndo` (legacy/internal keys kept for compatibility)

---

## Tips

- **Continue shelf missing?** If you tapped **Hide** on the shelf, it turns the setting off — re-enable **Continue reading shelf** in **Flow Settings → Queue & Reading Log**.
- **Want crisp reader pages with Privacy Blur on?** Privacy Blur intentionally blurs covers and thumbnails only, leaving active reader pages clear.
- **Force-update in Violentmonkey/Tampermonkey:** If an update doesn't appear right away, trigger a manual update check from your userscript manager dashboard.
- **Safe mode:** If you need to troubleshoot, open with `?nfSafeMode=1` (when Safe Mode is enabled) to disable visual mods for that load.

---

## Links

- **Greasy Fork:** https://greasyfork.org/en/scripts/610039-nhentai-flow-heavy
- **GitHub:** https://github.com/ortabinkilng/nh-flow-mobile
- **Raw Install/Update:** https://raw.githubusercontent.com/ortabinkilng/nh-flow-mobile/main/Nhentai.user.js

---

## License

Personal-use userscript project. nhentai is a third-party site; this script is not affiliated with or endorsed by nhentai.
