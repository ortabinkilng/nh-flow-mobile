# NHentai Flow (Mobile)

A mobile-first userscript for nhentai that adds a full reading queue, smart reader modes, instant grid filtering, blacklist controls, local ratings/bookmarks/notes, privacy tools, and quality-of-life upgrades—all stored locally in your browser.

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

### Queue & Organization
- **Reading Queue Dock & Full View:** Add galleries to your queue, pin favorites to the top, manually reorder items, or sort by newest, oldest, shuffle, shortest, or longest.
- **Custom Queue Folders:** Organize queued items into folders (`Top Picks`, `Read Later`, `Series`, or create custom folders) and filter the dock by folder.
- **Status Filtering & Prune:** Filter by **All / Reading / Almost Done / Unread / Finished / Pages**, jump straight in with **Resume Next**, or pick a **Random Pick** from the queue.
- **Duplicate Cleanup:** **Clean Series Dups** removes entries with the same series + chapter, and **Find Similar** flags likely re-uploads/translations by title similarity (always asks before removing).
- **Batch Queue Mode:** Tap **Batch** in the grid quick-filter bar to multi-select cards on any listing page and queue or favorite them all at once.
- **Quick Exports:** Copy all queued IDs, page counts, or formatted `Title — URL` links for the current queue/folder.

### Reader Experience
- **Compact Burger Tools Drawer (`☰`):** Keeps the bottom reader bar a clean, aligned single row (`[↩]  << < page > >>  [☰]`) with all extra tools tucked inside a collapsible drawer.
- **Image Fit & Spread Modes:** Cycle **Auto / Fit Height / Fit Width / 1:1 Original** (`Z` shortcut) or toggle **Double-Page Spread** on wide landscape screens (respecting LTR / Manga RTL direction).
- **Vertical Long-Strip Mode:** Stack remaining pages vertically inside the reader with adjustable **page gap** (`0px`–`24px`) and smooth **Auto-Scroll** (Slow / Medium / Fast).
- **Hands-Free Auto-Advance:** Flip pages automatically at a configurable interval (`3s`–`60s`), pausing automatically on tap, tab hide, or final page.
- **Preloading & Offline Caching:** Configurable **Preload Pages Ahead** (`1`–`10` pages), a **Cache All** button to preload an entire gallery with live progress, plus automatic **broken-image retry** with a tap-to-reload fallback.
- **Visual Comfort & Display:** **AMOLED True-Black** background, **Screen Brightness Dimmer** (`30%`–`100%`) with left-edge brightness swipe, **Night-Schedule Auto-Dim**, **Color Filters** (`Grayscale`, `Warm Sepia`, `Soft Contrast`), **2px top-edge progress bar**, **remaining-time HUD**, **Ambient Tint** letterboxing, **Wake Lock** (keeps screen awake), adjustable **tap-zone widths** (`20%`–`45%`), **max image width**, and **orientation-specific fit profiles** (separate portrait/landscape fit).
- **Gestures:** LTR/RTL tap direction with handedness presets, edge double-tap page skip, hold-to-flip, two-finger-tap bookmark, magnifier loupe (hold center), swipe-down-to-exit (optional), a draggable **Gesture Pad** with assignable swipe actions, double-tap theater/zoom, and optional **confirm-before-exit** on long unfinished galleries.
- **Image Pro Tools (optional):** **WebGL sharpening**, **auto-crop** of scanner margins, **split wide scans** into halves on portrait screens, **auto-skip cover**, and **tap-to-translate** speech bubbles (configure your API endpoint/key in settings).
- **Page Bookmarks & Final-Page Prompt:** Bookmark specific `(gallery, page)` spots from the reader menu (accessible from gallery pages and the Queue dock's Bookmarks modal), and jump to **Next in Queue**, a **Random Favorite**, or the **next chapter** (with optional auto-advance countdown) on the final page. The reader drawer also offers Tags, a Filter cycle, per-page **Pin Note**, and per-gallery **reader profiles**.

### Browsing, Cards & Search
- **Card Badges & Previews:** Inline hover/swipe page previews with seek scrubbing, **Page Count**, **Language** (`EN` / `JP` / `CN` / `KR`), **Resume**, **Visited**, **Similar Already-Read**, **Series**, **Duplicate**, **Read-Time**, and **Tag-Affinity %** badges, a one-tap **#ID copy pill**, a **Quick-Peek** sheet (full title, notes, ratings, quick actions), **Clean Titles**, **accent color themes**, and optional **haptics**.
- **Gallery Page Tools:** **More by This Artist** and **More in Parody/Character** shelves, **Series & Chapter Auto-Linker** with sequel banners, **+ Watch** pills on artist/group tags, a read-time badge by the gallery ID, and **Offline / CBZ / PDF / EPUB / Copy Info** download buttons.
- **Direct Resume on Tap:** Optional toggle so tapping an in-progress card opens straight to your saved page instead of the overview page.
- **Continue Reading Shelf:** Compact horizontal row of in-progress galleries above listing grids.
- **Grid Quick-Filter & Sort:** Filter loaded cards live by keyword, page count range, language (`EN` / `JP` / `CN`), or status (**All / Unvisited / In Progress / Completed / In Queue / Favorited / Has Pages**), and sort by **Default / Pages High→Low / Pages Low→High / Unread First**. A standalone **Hide Read** pill toggles visited-card hiding, and **global min/max page-count limits** dim out-of-range cards on every grid.
- **Inline Load Next Page:** Append the next page's cards directly onto listing and search grids without a full page reload, plus a floating **Back to Top** button and **Scroll Position Memory** on Back.
- **Saved Searches & Query Chips:** Save/organize searches into groups, recent-search chips on input focus, a **language cycle pill** (ALL/EN/JP) beside the search bar, auto-append a **Default Search Suffix** on submit, and tap query chips on `/search/` pages to flip `-exclude` or remove terms.
- **Watchlist:** Follow artists/groups/queries from gallery pages and get a **new-upload dot** on the Flow button when fresh results appear (also checkable instantly from the Watchlist modal).
- **Tag Select & Action Sheet:** Multi-select tags on gallery pages to search or **Block (N)** straight to your blacklist; long-press/right-click any card to preview info, copy **Full Info**, or jump to/block the artist or group.

### Blacklist
- **Flexible Rules:** Supports plain terms, typed rules (`tag:`, `artist:`, `group:`, `parody:`, `character:`, `language:`, `category:`, `title:`), and `/regex/` patterns.
- **Actions & Reveal:** Dim, hide, or show a tap-to-reveal placeholder on matching cards.
- **Quick Management:** Mute/unmute individual rules without deleting them, block directly from gallery tags or the card action sheet, and rules travel with your full backup export/import.

### Privacy, Notes, Ratings & Backups
- **Privacy Thumbnail Blur:** Blur covers and thumbnails across grids, Queue, History, Continue Reading, and gallery thumbnails (unblurs on hover/tap while keeping active reader pages clear).
- **Stealth & PIN Lock:** Mask the tab as “Notes” with a notes-app favicon, auto-blur cards matching trigger tags, and optionally require a **4-digit PIN** to unlock the page.
- **Private Notes & 1–5 Star Ratings:** Save local notes and star ratings on gallery pages, shown in Queue and History.
- **Searchable History & Stats:** Filter your **Recently Viewed** history by title, ID, or note, track daily/weekly reading goals, and view backup health + debug info.
- **Full Local Backup & Restore:** Export and import (`Merge` or `Replace`) all settings, queue, folders, bookmarks, ratings, saved searches, favorites, progress/history, page counts, and notes—with automatic validation/migration and a 14-day backup reminder (enable it in Privacy settings).
- **Power Tools (Flow Settings → Data):** **Session Builder** (queue picks that fit your available minutes), **Deep Multi-Page Crawler** with boolean filters, **Automation Rules** (auto-folder / remove from queue on queue-add or high ratings), and an offline-cache budget.

---

## Tips

- **Continue shelf missing?** If you tapped **Hide** on the shelf, it turns the setting off — re-enable **Continue reading shelf** in **Flow Settings → Queue & Reading Log**.
- **Want crisp reader pages with Privacy Blur on?** Privacy Blur intentionally blurs covers and thumbnails only, leaving active reader pages clear.
- **Force-update in Violentmonkey/Tampermonkey:** If an update doesn't appear right away, trigger a manual update check from your userscript manager dashboard.

---

## Links

- **Greasy Fork:** https://greasyfork.org/en/scripts/610039-nhentai-flow-heavy
- **GitHub:** https://github.com/ortabinkilng/nh-flow-mobile
- **Raw Install/Update:** https://raw.githubusercontent.com/ortabinkilng/nh-flow-mobile/main/Nhentai.user.js

---

## License

Personal-use userscript project. nhentai is a third-party site; this script is not affiliated with or endorsed by nhentai.
