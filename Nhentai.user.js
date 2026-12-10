// ==UserScript==
// @name         Nhentai Flow Heavy
// @namespace    NEnhanced
// @version      4.6.2 Mobile
// @description  Flip through gallery pages directly on a card, save galleries to your reading queue, scroll to the next results page, and more. Optimized & mobile-friendly build.
// @author       ortabinkilng
// @homepageURL  https://greasyfork.org/en/scripts/610039-nhentai-flow-heavy
// @supportURL   https://greasyfork.org/en/scripts/610039-nhentai-flow-heavy/feedback
// @downloadURL  https://raw.githubusercontent.com/ortabinkilng/nh-flow-mobile/main/Nhentai.user.js
// @updateURL    https://raw.githubusercontent.com/ortabinkilng/nh-flow-mobile/main/Nhentai.user.js
// @match        *://nhentai.net/*
// @match        *://*.nhentai.net/*
// @grant        GM_addStyle
// @grant        GM_openInTab
// @grant        GM_info
// @grant        GM_xmlhttpRequest
// @connect      *
// @grant        unsafeWindow
// @run-at       document-start
// @icon         data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAABABAMAAABYR2ztAAAAIVBMVEXs2f/EuNqbl7Vzdo9KVWoiNEXtJ1TEKlGcLE5zL0tLMUj1ki+/AAABvklEQVR42u2TPU/jQBCGn3Wc+myjq8hJFsp1FOai6ygC4gdQwK+koUc6It11HFGQKHMkQqJLnEWii5Ol2I/YziZIiAbpXOzsrB/tzL4zI87Z/gX8Bz4NEAJwNprFyZUXEOfQ3B8DiM6VP0TYGgOg/v70As1v0jrD7z7gUK68yfodQTOcvfxw7rDrSxJCF0bkXh2KR+urr36hFpk9KLp+JX+7k3ufklBkA7NrTbTN5Yw4iYQdnOCLtg39f9rXaSeuWA1jDwG4+WWelTtgHumQlwA3Y0+5UwB2ASZjXz/0ABgA6trbMMItky0dJQDVY/MNAIttPamAUfmgEVT+oUyeAMQRJGEVIBvYCDvHkN+mqxtOAXgyIOExkJyUAK1tcTrT7pHJfAUY9f5oG0T1V4SmOgtZqR2rJE9Qt9KFitaA4sKNGMDyAYC90g3A/L4l53o7nQKIvZqS88e10tSkXqRqO8Bd9Aaw7L0BIMtO9BGA0+Ffn/aBLboHKPowFJkF2mkduAZ4cEAc18dfmlVRrZUFcpvhJkBaI6sjUAd4PxBZ824gNa289ggL6CbeYSMQZEDQ9QBW6vbzKOmA6JQiAvAKQdeDdXzGPvIAAAAASUVORK5CYII=
// @license      MIT
// ==/UserScript==

(function() {
    'use strict';

    // ==========================================================================
    // 0. SETTINGS & CONFIGURATION MANAGER
    // ==========================================================================

    const DEFAULT_SETTINGS = {
        previewNav: true,
        highlightVisited: true,
        openInNewTab: false,
        showTagOverlay: true,
        enableQueue: true,
        enableTagSelect: true,
        enableSavedSearch: true,
        smartNav: true,
        paginationRight: false,
        enableContextMenu: true,
        touchPreview: true,
        readerSwipe: true,
        smartNavScroll: 1500,
        smartNavSwipe: 400,
        enableReadProgress: true,
        showPageCount: true,
        autoPageCount: false,
        autoRemoveCompletedQueue: false,
        enableBlacklist: false,
        blacklistMode: 'dim',
        blacklistTerms: '',
        blacklistPlaceholderReveal: true,
        readerDoubleTapTheater: true,
        readerTapDirection: 'ltr',
        readerSingleTapTheaterToggle: false,
        readerEndPrompt: true,
        readerFitMode: 'default',
        readerAutoAdvanceSec: 10,
        readerPreloadCount: 3,
        readerLongStrip: false,
        readerSpreadMode: false,
        readerAmoledBlack: false,
        enableReaderProgressBar: true,
        readerColorFilter: 'none',
        readerTapZonePct: 32,
        readerMaxWidthPct: 100,
        readerSwipeDownExit: false,
        enableHaptics: false,
        accentTheme: 'pink',
        globalMinPages: 0,
        globalMaxPages: 0,
        readerLongStripGap: 6,
        readerBrightness: 100,
        defaultSearchSuffix: '',
        enableBackupReminder: true,
        showSimilarBadge: true,
        enableInlineLoadMore: true,
        enableReaderWakeLock: true,
        directResumeOnTap: false,
        showLanguageBadge: true,
        privacyBlur: false,
        enableSearchQueryChips: true,
        enableBackToTop: true,
        rememberListingScroll: true,
        enableGridQuickFilter: true,
        enableReadHistory: true,
        enableContinueShelf: true,
        readingDailyGoal: 0,
        readingWeeklyGoal: 0,
        readerTwoFingerBookmark: true,
        readerBrightnessSwipe: true,
        readerAmbientTint: false,
        readerAutoSkipCover: false,
        longStripAutoScrollSpeed: 2,
        readerWebglSharpen: false,
        readerAutoCrop: false,
        readerSplitWide: false,
        cleanCardTitles: false,
        showCodeCopyPill: true,
        showReadTimeEstimate: true,
        enableRecentSearchChips: true,
        stealthTabMode: false,
        privacyPin: '',
        offlineCacheBudgetMB: 500,
        enableGesturePad: false,
        translateApiUrl: '',
        translateApiKey: '',
        translateTargetLang: 'en',
        autoFolderRules: '',
        autoBlurTags: '',
        queueClusterSeries: false,
        gesturePadUp: 'top',
        gesturePadDown: 'bottom',
        gesturePadLeft: 'prev',
        gesturePadRight: 'next',
        enableSeriesAutoLink: true,
        readerHoldSpeedScroll: true,
        showTagAffinityBadge: true,
        readerMagnifierLoupe: false,
        enableWatchlistBadge: true,
        showArtistWorksStrip: true,
        detectDuplicateCards: true,
        readerDoubleTapEdgeSkip: 5,
        readerOrientationProfiles: false,
        readerPortraitFit: 'width',
        readerLandscapeFit: 'height',
        showReaderRemainingTime: true,
        readerNextChapterAutoSec: 0,
        readerNightDimEnabled: false,
        readerNightStartHour: 22,
        readerNightEndHour: 6,
        readerNightBrightness: 65,
        readerDoubleTapZoom: false,
        readerTapPreset: 'default',
        readerSafeExitConfirm: false,
        readerStripPageDividers: false,
        showCardSeriesPill: true,
        enableCardQuickPeek: true,
        enableStandaloneHideRead: true,
        showParodyWorksStrip: false,
        debugLogs: false,
        enableBreakReminder: true,
        enableSpoilerShield: false,
        enableSaveDataLean: true,
        readerSleepTimerMin: 0,
        enableTapZoneGhost: false,
        readerDoubleTapCenter: 'theater',
        cardCaptionScale: 'm',
        hapticStrength: 'light',
        longPressMs: 450,
        enableLeftHandDock: false
    };

    const NUM_LIMITS = {
        smartNavScroll: [300, 6000, 100],
        smartNavSwipe: [100, 900, 25],
        readingDailyGoal: [0, 200, 1],
        readingWeeklyGoal: [0, 200, 1],
        readerAutoAdvanceSec: [3, 60, 1],
        readerPreloadCount: [1, 10, 1],
        readerTapZonePct: [20, 45, 2],
        readerMaxWidthPct: [60, 100, 5],
        globalMinPages: [0, 1000, 5],
        globalMaxPages: [0, 1000, 5],
        readerLongStripGap: [0, 24, 2],
        readerBrightness: [30, 100, 5],
        longStripAutoScrollSpeed: [1, 3, 1],
        offlineCacheBudgetMB: [50, 2000, 50],
        readerDoubleTapEdgeSkip: [0, 15, 1],
        readerNextChapterAutoSec: [0, 10, 1],
        readerNightStartHour: [18, 23, 1],
        readerNightEndHour: [4, 9, 1],
        readerNightBrightness: [30, 90, 5],
        readerSleepTimerMin: [0, 120, 1],
        longPressMs: [200, 900, 50]
    };

    function numSetting(key) {
        const lim = NUM_LIMITS[key];
        const v = Number(settings[key]);
        if (!lim || !Number.isFinite(v)) return DEFAULT_SETTINGS[key];
        return Math.min(lim[1], Math.max(lim[0], v));
    }

    function readJSON(key, fallback) {
        try {
            const raw = localStorage.getItem(key);
            return raw === null ? fallback : JSON.parse(raw);
        } catch (e) {
            return fallback;
        }
    }

    function readList(key) {
        const v = readJSON(key, []);
        return Array.isArray(v) ? v : [];
    }

    const ENUM_SETTINGS = {
        blacklistMode: new Set(['dim', 'hide']),
        readerTapDirection: new Set(['ltr', 'rtl']),
        readerFitMode: new Set(['default', 'fit-height', 'fit-width', 'original']),
        readerColorFilter: new Set(['none', 'grayscale', 'sepia', 'soft-contrast']),
        accentTheme: new Set(['pink', 'purple', 'cyan', 'emerald', 'amber']),
        readerDoubleTapCenter: new Set(['theater', 'zoom', 'bookmark', 'tags']),
        cardCaptionScale: new Set(['s', 'm', 'l']),
        hapticStrength: new Set(['light', 'strong'])
    };

    function loadSettings(stored) {
        const out = { ...DEFAULT_SETTINGS };
        if (stored && typeof stored === 'object') {
            Object.keys(DEFAULT_SETTINGS).forEach(k => {
                if (!(k in stored) || typeof stored[k] !== typeof DEFAULT_SETTINGS[k]) return;
                if (ENUM_SETTINGS[k] && !ENUM_SETTINGS[k].has(stored[k])) return;
                if (typeof DEFAULT_SETTINGS[k] === 'number' && !Number.isFinite(stored[k])) return;
                out[k] = stored[k];
            });
        }
        Object.keys(NUM_LIMITS).forEach(k => {
            if (typeof out[k] !== 'number' || !Number.isFinite(out[k])) { out[k] = DEFAULT_SETTINGS[k]; return; }
            const [min, max] = NUM_LIMITS[k];
            out[k] = Math.min(max, Math.max(min, out[k]));
        });
        return out;
    }

    let settings = loadSettings(readJSON('nhentai_flow_settings', {}));

    let _lastStorageErrorToast = 0;
    let nfLastError = '';
    function nfCaptureError(msg) {
        nfLastError = String(msg || 'Unknown error').slice(0, 300);
    }
    window.addEventListener('error', (e) => nfCaptureError(e?.error?.message || e?.message), true);
    window.addEventListener('unhandledrejection', (e) => nfCaptureError(e?.reason?.message || e?.reason), true);
    function nfDebug(message, ...args) {
        if (settings?.debugLogs) console.debug('[NHentai Flow]', message, ...args);
    }
    function reportStorageError(action, err) {
        const now = Date.now();
        if (now - _lastStorageErrorToast < 15000) return;
        _lastStorageErrorToast = now;
        console.warn('[NHentai Flow] Storage write failed:', action, err);
        if (typeof showToast === 'function') showToast('Storage full or unavailable — some data may not save');
    }

    function saveSettings() {
        try {
            localStorage.setItem('nhentai_flow_settings', JSON.stringify(settings));
        } catch (e) { reportStorageError('settings', e); }
        applySettings();
    }

    // ==========================================================================
    // 0b. READING PROGRESS, HISTORY & SMART BLACKLIST HELPERS
    // ==========================================================================
    const QUEUE_FOLDERS_KEY = 'nhentai_flow_qfolders_v1';
    const PAGE_BOOKMARKS_KEY = 'nhentai_flow_bookmarks_v1';
    const GALLERY_RATINGS_KEY = 'nhentai_flow_ratings_v1';
    let galleryRatingsMap = readJSON(GALLERY_RATINGS_KEY, {});
    if (!galleryRatingsMap || typeof galleryRatingsMap !== 'object' || Array.isArray(galleryRatingsMap)) galleryRatingsMap = {};

    function saveGalleryRatingsMap() {
        try { localStorage.setItem(GALLERY_RATINGS_KEY, JSON.stringify(galleryRatingsMap)); } catch (e) { reportStorageError('gallery ratings', e); }
    }
    function getGalleryRating(id) {
        const v = Number(galleryRatingsMap[String(id)]);
        return (Number.isInteger(v) && v >= 1 && v <= 5) ? v : 0;
    }
    function setGalleryRating(id, rating) {
        const sid = String(id || '');
        if (!/^[1-9]\d*$/.test(sid)) return;
        const r = parseInt(rating, 10);
        if (!Number.isInteger(r) || r < 1 || r > 5) delete galleryRatingsMap[sid];
        else galleryRatingsMap[sid] = r;
        saveGalleryRatingsMap();
    }
    let queueFoldersMap = readJSON(QUEUE_FOLDERS_KEY, {});
    if (!queueFoldersMap || typeof queueFoldersMap !== 'object' || Array.isArray(queueFoldersMap)) queueFoldersMap = {};
    let pageBookmarksList = readList(PAGE_BOOKMARKS_KEY);

    function saveQueueFoldersMap() {
        try { localStorage.setItem(QUEUE_FOLDERS_KEY, JSON.stringify(queueFoldersMap)); } catch (e) { reportStorageError('queue folders', e); }
    }
    function savePageBookmarksList() {
        try { localStorage.setItem(PAGE_BOOKMARKS_KEY, JSON.stringify(pageBookmarksList)); } catch (e) { reportStorageError('page bookmarks', e); }
    }
    function getQueueFolder(id) {
        const f = queueFoldersMap[String(id)];
        return typeof f === 'string' ? f : '';
    }
    function setQueueFolder(id, folder) {
        const sid = String(id || '');
        if (!sid) return;
        const clean = String(folder || '').trim().slice(0, 32);
        if (!clean) delete queueFoldersMap[sid];
        else queueFoldersMap[sid] = clean;
        saveQueueFoldersMap();
    }
    const QUEUE_FOLDER_GOALS_KEY = 'nhentai_flow_qfolders_goals_v1';
    function nfGetFolderGoals() {
        try { const g = JSON.parse(localStorage.getItem(QUEUE_FOLDER_GOALS_KEY) || '{}'); return (g && typeof g === 'object' && !Array.isArray(g)) ? g : {}; } catch (_) { return {}; }
    }
    function nfSetFolderGoal(name, target) {
        const g = nfGetFolderGoals();
        const n = Math.max(0, parseInt(target, 10) || 0);
        if (n > 0) g[String(name)] = n;
        else delete g[String(name)];
        try { localStorage.setItem(QUEUE_FOLDER_GOALS_KEY, JSON.stringify(g)); } catch (_) {}
    }

    function getKnownQueueFolders() {
        const defaults = ['Top Picks', 'Read Later', 'Series'];
        const set = new Set(defaults);
        Object.values(queueFoldersMap).forEach(v => { if (typeof v === 'string' && v.trim()) set.add(v.trim()); });
        return [...set];
    }
    function isPageBookmarked(gid, page) {
        const sid = String(gid || '');
        const pg = parseInt(page, 10) || 1;
        return pageBookmarksList.some(b => b && String(b.id) === sid && Number(b.page) === pg);
    }
    function togglePageBookmark(gid, page, total = 0, title = '', coverUrl = '') {
        const sid = String(gid || '');
        const pg = parseInt(page, 10) || 1;
        if (!sid) return false;
        const idx = pageBookmarksList.findIndex(b => b && String(b.id) === sid && Number(b.page) === pg);
        if (idx > -1) {
            pageBookmarksList.splice(idx, 1);
            savePageBookmarksList();
            return false;
        }
        const known = getKnownGalleryInfo(sid);
        pageBookmarksList.unshift({
            id: sid,
            page: pg,
            total: total || getCachedPageCount(sid) || 0,
            title: title || known.title || `#${sid}`,
            coverUrl: coverUrl || known.coverUrl || '',
            ts: Date.now()
        });
        if (pageBookmarksList.length > 300) pageBookmarksList.length = 300;
        savePageBookmarksList();
        nfHaptic(14);
        return true;
    }

    const READ_PROGRESS_KEY = 'nhentai_read_progress_v1';
    const READ_HISTORY_KEY = 'nhentai_read_history_v1';
    const READ_PROGRESS_MAX = 400;
    const READ_HISTORY_MAX = 120;
    const GALLERY_NOTES_KEY = 'nhentai_gallery_notes_v1';
    const GALLERY_NOTES_MAX = 300;
    const BACKUP_META_KEY = 'nhentai_flow_backup_meta_v1';

    let readProgressMap = readJSON(READ_PROGRESS_KEY, {});
    if (!readProgressMap || typeof readProgressMap !== 'object' || Array.isArray(readProgressMap)) {
        readProgressMap = {};
    }

    let readHistoryList = readList(READ_HISTORY_KEY);
    let readHistoryIdSet = new Set(readHistoryList.map(h => String(h?.id || '')).filter(Boolean));
    function rebuildReadHistorySet() {
        readHistoryIdSet = new Set(readHistoryList.map(h => String(h?.id || '')).filter(Boolean));
    }
    let galleryNotesMap = readJSON(GALLERY_NOTES_KEY, {});
    if (!galleryNotesMap || typeof galleryNotesMap !== 'object' || Array.isArray(galleryNotesMap)) {
        galleryNotesMap = {};
    }
    let backupMeta = readJSON(BACKUP_META_KEY, {});
    if (!backupMeta || typeof backupMeta !== 'object' || Array.isArray(backupMeta)) backupMeta = {};

    let nfProgSaveTimer = null;
    let nfHistSaveTimer = null;
    function flushReadStorageNow() {
        if (nfProgSaveTimer) { clearTimeout(nfProgSaveTimer); nfProgSaveTimer = null; }
        if (nfHistSaveTimer) { clearTimeout(nfHistSaveTimer); nfHistSaveTimer = null; }
        try {
            const entries = Object.entries(readProgressMap);
            if (entries.length > READ_PROGRESS_MAX) {
                entries.sort((a, b) => (b[1]?.ts || 0) - (a[1]?.ts || 0));
                readProgressMap = Object.fromEntries(entries.slice(0, READ_PROGRESS_MAX));
            }
            localStorage.setItem(READ_PROGRESS_KEY, JSON.stringify(readProgressMap));
        } catch (e) { reportStorageError('read progress', e); }
        try {
            if (readHistoryList.length > READ_HISTORY_MAX) {
                readHistoryList = readHistoryList.slice(0, READ_HISTORY_MAX);
                rebuildReadHistorySet();
            }
            localStorage.setItem(READ_HISTORY_KEY, JSON.stringify(readHistoryList));
        } catch (e) { reportStorageError('read history', e); }
    }
    window.addEventListener('pagehide', flushReadStorageNow);
    document.addEventListener('visibilitychange', () => { if (document.hidden) flushReadStorageNow(); });

    function saveReadProgressMap() {
        if (isReader) {
            clearTimeout(nfProgSaveTimer);
            nfProgSaveTimer = setTimeout(flushReadStorageNow, 650);
            return;
        }
        flushReadStorageNow();
    }

    function saveReadHistoryList() {
        rebuildReadHistorySet();
        if (isReader) {
            clearTimeout(nfHistSaveTimer);
            nfHistSaveTimer = setTimeout(flushReadStorageNow, 650);
            return;
        }
        flushReadStorageNow();
    }

    function saveGalleryNotesMap() {
        try {
            const entries = Object.entries(galleryNotesMap)
                .filter(([, v]) => v && typeof v.note === 'string' && v.note.trim())
                .sort((a, b) => (b[1]?.ts || 0) - (a[1]?.ts || 0))
                .slice(0, GALLERY_NOTES_MAX);
            galleryNotesMap = Object.fromEntries(entries);
            localStorage.setItem(GALLERY_NOTES_KEY, JSON.stringify(galleryNotesMap));
        } catch (e) { reportStorageError('gallery notes', e); }
    }

    function getGalleryNote(id) {
        const entry = galleryNotesMap[String(id)];
        return entry && typeof entry.note === 'string' ? entry.note : '';
    }

    function setGalleryNote(id, note) {
        const sid = String(id);
        if (!/^[1-9]\d*$/.test(sid)) return;
        const text = String(note || '').slice(0, 500).trim();
        if (!text) {
            if (galleryNotesMap[sid]) {
                delete galleryNotesMap[sid];
                saveGalleryNotesMap();
            }
            return;
        }
        galleryNotesMap[sid] = { note: text, ts: Date.now() };
        saveGalleryNotesMap();
    }

    function saveBackupMeta() {
        try { localStorage.setItem(BACKUP_META_KEY, JSON.stringify(backupMeta)); } catch (e) { reportStorageError('backup metadata', e); }
    }

    function recordReadHistory(id, page = 1, total = 0, title = '', coverUrl = '') {
        if (!settings.enableReadHistory) return;
        const sid = String(id);
        if (!/^[1-9]\d*$/.test(sid)) return;
        const pg = Math.max(1, parseInt(page, 10) || 1);
        const idx = readHistoryList.findIndex(item => String(item.id) === sid);
        const prev = idx > -1 ? readHistoryList[idx] : null;
        const newTotal = total || prev?.total || metaCache.get(sid)?.total || 0;
        const canEnrichTitle = !!(title && (!prev?.title || prev.title === `#${sid}`));
        const canEnrichCover = !!(coverUrl && !prev?.coverUrl);
        if (idx === 0 && prev && prev.page === pg && prev.total === newTotal && Date.now() - (prev.ts || 0) < 60000 && !canEnrichTitle && !canEnrichCover) return;
        const entry = {
            id: sid,
            title: title || prev?.title || metaCache.get(sid)?.title || `#${sid}`,
            coverUrl: coverUrl || prev?.coverUrl || metaCache.get(sid)?.cover || '',
            galleryUrl: `${location.origin}/g/${sid}/`,
            page: pg,
            total: newTotal,
            ts: Date.now()
        };
        if (idx > -1) readHistoryList.splice(idx, 1);
        readHistoryList.unshift(entry);
        saveReadHistoryList();
        bumpContinueShelfVersion();
        if (typeof checkReadingGoalToast === 'function') checkReadingGoalToast();
        if (typeof updateAllMarkers === 'function') updateAllMarkers(sid);
    }

    function getReadProgress(id) {
        const entry = readProgressMap[String(id)];
        if (!entry || typeof entry.page !== 'number' || entry.page < 1) return null;
        return entry;
    }

    function setReadProgress(id, page, total = 0, title = '', coverUrl = '', skipHistory = false) {
        const sid = String(id);
        const pg = parseInt(page, 10);
        if (!sid || !Number.isFinite(pg) || pg < 1) return;
        const prev = readProgressMap[sid];
        const knownTotal = total || prev?.total || 0;
        if (!(prev && prev.page === pg && prev.total === knownTotal)) {
            readProgressMap[sid] = { page: pg, total: knownTotal, ts: Date.now() };
            saveReadProgressMap();
            bumpContinueShelfVersion();
        }
        const isEdge = pg === 1 || (knownTotal > 0 && pg >= knownTotal);
        if (!skipHistory || isEdge) recordReadHistory(sid, pg, knownTotal, title, coverUrl);
        if (!skipHistory && typeof updateAllMarkers === 'function') updateAllMarkers(sid);
    }

    function getKnownGalleryInfo(id) {
        const sid = String(id);
        let meta = null;
        try { meta = metaCache.get(sid) || metaStoreGet(sid); } catch (e) {}
        const hist = readHistoryList.find(item => String(item.id) === sid);
        const q = readingQueue.find(item => String(item.id) === sid);
        let title = (hist && hist.title) || (meta && meta.title) || (q && q.title) || '';
        let titleSel = 'h1.title';
        let coverSel = '#cover img';
        try { if (typeof SEL !== 'undefined' && SEL) { titleSel = SEL.galleryTitle || titleSel; coverSel = SEL.bigCover || coverSel; } } catch (e) {}
        if (!title || title === `#${sid}`) {
            let domTitle = '';
            try {
                domTitle = document.querySelector(titleSel)?.textContent?.trim()
                    || document.querySelector('#info-block h1, #info h1, h1.title, h1')?.textContent?.trim()
                    || '';
            } catch (e) {}
            if (domTitle && domTitle !== 'Reading Queue') title = domTitle;
        }
        let coverUrl = (hist && hist.coverUrl) || (meta && meta.cover) || (q && q.coverUrl) || '';
        if (!coverUrl) {
            try {
                coverUrl = document.querySelector(coverSel)?.dataset?.src
                    || document.querySelector(coverSel)?.src
                    || '';
            } catch (e) {}
        }
        return { title: title || '', coverUrl: coverUrl || '' };
    }

    let parsedBlacklistCacheKey = null;
    let parsedBlacklistRules = [];
    const BLACKLIST_TYPES = new Set(['any', 'tag', 'artist', 'group', 'parody', 'character', 'language', 'category', 'title']);

    function parseBlacklistTerms(raw) {
        return String(raw || '')
            .split(/[,\n]+/)
            .map(entry => entry.trim())
            .filter(Boolean)
            .map(entry => {
                let disabled = false;
                let working = entry;
                if (working.startsWith('!')) {
                    disabled = true;
                    working = working.slice(1).trim();
                }
                const rm = working.match(/^\/(.+)\/([gimsuy]*)$/);
                if (rm) {
                    try {
                        const safeFlags = rm[2].replace(/[gy]/g, '');
                        const regex = new RegExp(rm[1].slice(0, 120), safeFlags.includes('i') ? safeFlags : safeFlags + 'i');
                        return { type: 'regex', term: working, regex, disabled, raw: entry };
                    } catch (_) {}
                }
                const lower = working.toLowerCase();
                const m = lower.match(/^(tag|artist|group|parody|character|language|category|title):\s*(.+)$/);
                if (m) return { type: m[1], term: m[2].replace(/^["']|["']$/g, '').trim(), disabled, raw: entry };
                return { type: 'any', term: lower.replace(/^["']|["']$/g, '').trim(), disabled, raw: entry };
            })
            .filter(r => r.term.length > 0);
    }

    function getBlacklistRules() {
        if (!settings.enableBlacklist || !settings.blacklistTerms) return [];
        const raw = String(settings.blacklistTerms);
        if (raw === parsedBlacklistCacheKey) return parsedBlacklistRules;
        parsedBlacklistCacheKey = raw;
        parsedBlacklistRules = parseBlacklistTerms(raw).filter(r => !r.disabled);
        return parsedBlacklistRules;
    }

    function getRawBlacklistEntries() {
        return String(settings.blacklistTerms || '')
            .split(/[,\n]+/)
            .map(entry => entry.trim())
            .filter(Boolean);
    }

    function normalizeBlacklistEntry(type, term) {
        const kind = BLACKLIST_TYPES.has(type) ? type : 'any';
        const clean = String(term || '')
            .replace(/^["']|["']$/g, '')
            .replace(/[,\n]+/g, ' ')
            .replace(/\s+/g, ' ')
            .trim();
        if (!clean) return '';
        if (/^\/(.+)\/([gimsuy]*)$/.test(clean)) return clean;
        return kind === 'any' ? clean : `${kind}:${clean}`;
    }

    function addBlacklistRule(type, term) {
        const entry = normalizeBlacklistEntry(type, term);
        if (!entry) return false;
        const list = getRawBlacklistEntries();
        const entryKey = entry.toLowerCase();
        const idx = list.findIndex(existing => {
            const e = String(existing || '').trim().toLowerCase();
            return e === entryKey || e === `!${entryKey}`;
        });
        if (idx > -1) {
            const existing = String(list[idx] || '').trim();
            if (existing.startsWith('!')) {
                list[idx] = existing.slice(1).trim();
                settings.blacklistTerms = list.join(', ');
                parsedBlacklistCacheKey = null;
                saveSettings();
                return true;
            }
            return false;
        }
        list.push(entry);
        settings.blacklistTerms = list.join(', ');
        parsedBlacklistCacheKey = null;
        saveSettings();
        return true;
    }

    function removeBlacklistRule(entry) {
        const key = String(entry || '').trim().toLowerCase();
        if (!key) return false;
        const list = getRawBlacklistEntries();
        const next = list.filter(existing => existing.toLowerCase() !== key);
        if (next.length === list.length) return false;
        settings.blacklistTerms = next.join(', ');
        parsedBlacklistCacheKey = null;
        saveSettings();
        return true;
    }

    function blacklistEntryLabel(entry) {
        const parsed = parseBlacklistTerms(entry)[0];
        if (!parsed) return String(entry || '').replace(/^!\s*/, '');
        return (parsed.type === 'any' || parsed.type === 'regex') ? parsed.term : `${parsed.type}:${parsed.term}`;
    }

    function isBlacklistEntryDisabled(entry) {
        return String(entry || '').trim().startsWith('!');
    }

    function toggleBlacklistRule(entry) {
        const key = String(entry || '').trim().toLowerCase();
        if (!key) return false;
        const list = getRawBlacklistEntries();
        const idx = list.findIndex(existing => existing.toLowerCase() === key);
        if (idx < 0) return false;
        const cur = list[idx].trim();
        list[idx] = cur.startsWith('!') ? cur.slice(1).trim() : `!${cur}`;
        settings.blacklistTerms = list.join(', ');
        parsedBlacklistCacheKey = null;
        saveSettings();
        return true;
    }

    function renderBlacklistRuleManager(container) {
        if (!container) return;
        const entries = getRawBlacklistEntries();
        const typeOptions = [
            ['any', 'Any word/tag'],
            ['tag', 'Tag'],
            ['artist', 'Artist'],
            ['group', 'Group'],
            ['parody', 'Parody'],
            ['character', 'Character'],
            ['language', 'Language'],
            ['category', 'Category'],
            ['title', 'Title']
        ];
        container.innerHTML = `
            <div class="nf-bl-manager">
                <div class="nf-bl-rules">
                    ${entries.length
                        ? entries.map(entry => {
                            const label = blacklistEntryLabel(entry);
                            const disabled = isBlacklistEntryDisabled(entry);
                            return `<span class="nf-bl-rule${disabled ? ' is-disabled' : ''}">
                                <button type="button" class="nf-bl-rule-toggle" data-rule="${escHtml(entry)}" title="${disabled ? 'Enable rule' : 'Temporarily disable rule'}" aria-label="${disabled ? 'Enable' : 'Disable'} ${escHtml(label)}" aria-pressed="${disabled ? 'false' : 'true'}"><i class="fa ${disabled ? 'fa-toggle-off' : 'fa-toggle-on'}"></i></button>
                                <span class="nf-bl-rule-label">${escHtml(label)}</span>
                                <button type="button" class="nf-bl-rule-remove" data-rule="${escHtml(entry)}" title="Remove rule" aria-label="Remove ${escHtml(label)}"><i class="fa fa-times"></i></button>
                            </span>`;
                        }).join('')
                        : '<span class="nf-bl-empty">No blocked terms yet. Add one below, or use the block button on a tag.</span>'}
                </div>
                <div class="nf-bl-add-row">
                    <select class="nf-bl-type" aria-label="Rule type">
                        ${typeOptions.map(([value, label]) => `<option value="${value}">${label}</option>`).join('')}
                    </select>
                    <input type="text" class="nf-bl-term" placeholder="Tag, artist, word, or /regex/..." autocomplete="off" spellcheck="false" aria-label="Blocked term">
                    <button type="button" class="nf-btn nf-bl-add-btn"><i class="fa fa-plus"></i> Add</button>
                </div>
                <div class="nf-bl-io-row" style="display:flex;gap:6px;flex-wrap:wrap;margin-top:6px;">
                    <button type="button" class="nf-btn nf-bl-export-btn"><i class="fa fa-copy"></i> Export Rules</button>
                    <button type="button" class="nf-btn nf-bl-import-btn"><i class="fa fa-paste"></i> Import Rules</button>
                    ${entries.length ? '<button type="button" class="nf-bl-clear-all">Clear all rules</button>' : ''}
                </div>
            </div>
        `;

        const addRule = () => {
            const typeSel = container.querySelector('.nf-bl-type');
            const termInput = container.querySelector('.nf-bl-term');
            if (!typeSel || !termInput) return;
            const term = termInput.value.trim();
            if (!term) { termInput.focus(); return; }
            const added = addBlacklistRule(typeSel.value, term);
            if (!added) showToast('That rule is already on the list');
            renderBlacklistRuleManager(container);
            container.querySelector('.nf-bl-term')?.focus();
        };

        const addBtn = container.querySelector('.nf-bl-add-btn');
        if (addBtn) addBtn.onclick = addRule;
        const termInput = container.querySelector('.nf-bl-term');
        if (termInput) {
            termInput.addEventListener('keydown', (e) => {
                if (e.key === 'Enter') {
                    e.preventDefault();
                    e.stopPropagation();
                    addRule();
                }
            });
        }
        container.querySelectorAll('.nf-bl-rule-toggle').forEach(btn => {
            btn.onclick = () => {
                toggleBlacklistRule(btn.dataset.rule);
                renderBlacklistRuleManager(container);
            };
        });
        container.querySelectorAll('.nf-bl-rule-remove').forEach(btn => {
            btn.onclick = () => {
                removeBlacklistRule(btn.dataset.rule);
                renderBlacklistRuleManager(container);
            };
        });
        const exportBtn = container.querySelector('.nf-bl-export-btn');
        if (exportBtn) {
            exportBtn.onclick = async () => {
                const raw = getRawBlacklistEntries().join('\n');
                if (!raw) { showToast('No blacklist rules to export'); return; }
                await copyToClipboard(raw);
                showToast('Blacklist rules copied');
            };
        }
        const importBtn = container.querySelector('.nf-bl-import-btn');
        if (importBtn) {
            importBtn.onclick = () => {
                const pasted = window.prompt('Paste blacklist rules (comma or newline separated; supports /regex/):');
                if (!pasted) return;
                const incoming = pasted.split(/[,\n]+/).map(s => s.trim()).filter(Boolean);
                const cur = getRawBlacklistEntries();
                const seen = new Set(cur.map(s => s.toLowerCase()));
                let added = 0;
                incoming.forEach(r => {
                    if (!seen.has(r.toLowerCase())) {
                        seen.add(r.toLowerCase());
                        cur.push(r);
                        added++;
                    }
                });
                settings.blacklistTerms = cur.join(', ');
                parsedBlacklistCacheKey = null;
                saveSettings();
                renderBlacklistRuleManager(container);
                showToast(`Imported ${added} rule${added === 1 ? '' : 's'}`);
            };
        }
        const clearBtn = container.querySelector('.nf-bl-clear-all');
        if (clearBtn) {
            clearBtn.onclick = () => {
                if (!confirm('Remove all blacklist rules?')) return;
                settings.blacklistTerms = '';
                parsedBlacklistCacheKey = null;
                saveSettings();
                renderBlacklistRuleManager(container);
            };
        }
    }

    function matchBlacklistReason(caption, meta, rules) {
        if (!rules.length) return null;
        const capLower = String(caption || '').toLowerCase();
        const tags = (meta && Array.isArray(meta.tags)) ? meta.tags : [];

        for (let i = 0; i < rules.length; i++) {
            const { type, term, regex } = rules[i];
            if (type === 'regex' && regex) {
                if (regex.test(String(caption || '')) || tags.some(t => t && t.name && regex.test(String(t.name)))) return term;
            } else if (type === 'title') {
                if (capLower.includes(term)) return `title:${term}`;
            } else if (type === 'any') {
                if (capLower.includes(term)) return term;
                if (tags.some(t => t && t.name && String(t.name).toLowerCase().includes(term))) return term;
            } else {
                if (tags.some(t => t && t.type === type && t.name && String(t.name).toLowerCase().includes(term))) {
                    return `${type}:${term}`;
                }
            }
        }
        return null;
    }

    const PAGE_COUNT_CACHE_KEY = 'nhentai_page_counts_v1';
    const PAGE_COUNT_CACHE_MAX = 1500;
    let pageCountCache = readJSON(PAGE_COUNT_CACHE_KEY, {});
    if (!pageCountCache || typeof pageCountCache !== 'object' || Array.isArray(pageCountCache)) {
        pageCountCache = {};
    }
    let savePageCountTimer = null;
    let pageCountDirty = false;

    function trimPageCountCache() {
        const keys = Object.keys(pageCountCache);
        if (keys.length <= PAGE_COUNT_CACHE_MAX) return;
        const trimmed = {};
        keys.slice(keys.length - PAGE_COUNT_CACHE_MAX).forEach(k => { trimmed[k] = pageCountCache[k]; });
        pageCountCache = trimmed;
    }

    function flushPageCountCache() {
        clearTimeout(savePageCountTimer);
        savePageCountTimer = null;
        if (!pageCountDirty) return;
        trimPageCountCache();
        try {
            localStorage.setItem(PAGE_COUNT_CACHE_KEY, JSON.stringify(pageCountCache));
            pageCountDirty = false;
        } catch (e) { reportStorageError('page counts', e); }
    }

    function getCachedPageCount(id) {
        const sid = String(id);
        const m = metaCache.get(sid) || metaStoreGet(sid);
        if (m && m.total > 0) return m.total;
        const p = getReadProgress(sid);
        if (p && p.total > 0) return p.total;
        const v = pageCountCache[sid];
        return (typeof v === 'number' && v > 0) ? v : 0;
    }

    function setCachedPageCount(id, total) {
        const sid = String(id);
        const num = parseInt(total, 10);
        if (!sid || !Number.isFinite(num) || num <= 0 || pageCountCache[sid] === num) return;
        delete pageCountCache[sid];
        pageCountCache[sid] = num;
        pageCountDirty = true;
        clearTimeout(savePageCountTimer);
        savePageCountTimer = setTimeout(flushPageCountCache, 600);
    }

    window.addEventListener('pagehide', flushPageCountCache);
    document.addEventListener('visibilitychange', () => { if (document.hidden) flushPageCountCache(); });

    const blMetaQueue = [];
    const blMetaQueuedIds = new Set();
    let blMetaActive = 0;
    let blMetaPumpTimer = null;
    const BL_META_CONCURRENCY = 2;
    const PAGE_COUNT_META_LIMIT = 8;
    const QUEUE_SORT_META_LIMIT = 8;
    let pageCountMetaFetched = 0;

    function scheduleBlPump(delayMs = 150) {
        if (blMetaPumpTimer !== null) return;
        blMetaPumpTimer = setTimeout(() => {
            blMetaPumpTimer = null;
            pumpCardMetaQueue();
        }, delayMs);
    }

    function pumpCardMetaQueue() {
        while (blMetaActive < BL_META_CONCURRENCY && blMetaQueue.length > 0) {
            const id = blMetaQueue.shift();
            blMetaQueuedIds.delete(id);
            const needsFullMeta = settings.enableBlacklist && getBlacklistRules().some(r => r.type !== 'title');
            if (metaCache.has(id) || metaStoreGet(id) || (!needsFullMeta && getCachedPageCount(id) > 0)) {
                updateAllMarkers(id);
                continue;
            }
            const coolLeft = rlCooldownLeft();
            if (coolLeft > 0) {
                blMetaQueuedIds.add(id);
                blMetaQueue.unshift(id);
                scheduleBlPump(coolLeft + 250);
                return;
            }
            blMetaActive++;
            getMeta(id, false, { wait: true })
                .then(meta => {
                    if (!meta) {
                        if ((metaFail.get(id) || 0) <= Date.now()) {
                            blMetaQueuedIds.add(id);
                            blMetaQueue.push(id);
                        }
                        return;
                    }
                    updateAllMarkers(id);
                    if (QUEUE_PAGE_SORTS.has(currentSortMode)) scheduleQueueSortRefresh();
                })
                .catch(() => null)
                .finally(() => {
                    blMetaActive--;
                    if (blMetaQueue.length > 0) scheduleBlPump(250);
                });
        }
    }

    function scheduleCardMetaFetch(id) {
        const sid = String(id);
        if (!sid || blMetaQueuedIds.has(sid) || metaInflight.has(sid) || metaCache.has(sid) || metaStoreGet(sid)) return;
        blMetaQueuedIds.add(sid);
        blMetaQueue.push(sid);
        scheduleBlPump(80);
    }

    function schedulePageCountMetaFetch(id, force = false) {
        const sid = String(id);
        if (!sid) return;
        if (!settings.autoPageCount) return;
        if (isDataConstrained()) return;
        if (!force && !settings.showPageCount) return;
        if (getCachedPageCount(sid) > 0 || (metaFail.get(sid) || 0) > Date.now()) return;
        const limit = force ? QUEUE_SORT_META_LIMIT : PAGE_COUNT_META_LIMIT;
        if (pageCountMetaFetched >= limit) return;
        pageCountMetaFetched++;
        scheduleCardMetaFetch(sid);
    }

    // Explicit card tap (reveal controls) is allowed to load the page count even
    // when passive auto-load is off. A tap also clears an older failure cooldown.
    function requestRevealedPageCount(id) {
        const sid = String(id || '');
        if (!sid || !settings.showPageCount || isDataConstrained()) return;
        if (getCachedPageCount(sid) > 0) return;
        metaFail.delete(sid);
        scheduleCardMetaFetch(sid);
    }

    function nfHaptic(ms = 12) {
        if (!settings.enableHaptics) return;
        const scaled = settings.hapticStrength === 'strong' ? Math.round(Number(ms) * 2.2) : Number(ms);
        try { if (navigator.vibrate) navigator.vibrate(scaled); } catch (_) {}
    }

    function clearBlacklistPlaceholder(gallery) {
        const ph = gallery.querySelector('.nf-bl-placeholder');
        if (ph) ph.remove();
        gallery.classList.remove('nf-blacklisted-placeholder', 'nf-bl-revealed');
    }

    function applyBlacklistToCard(gallery, rules = getBlacklistRules()) {
        if (!gallery) return;
        gallery.classList.remove('nf-blacklisted-dim', 'nf-blacklisted-hide', 'nf-page-filtered-dim');
        const gMin = numSetting('globalMinPages');
        const gMax = numSetting('globalMaxPages');
        if (gMin > 0 || gMax > 0) {
            const pc = gallery.dataset.gid ? getCachedPageCount(gallery.dataset.gid) : 0;
            if (pc > 0 && ((gMin > 0 && pc < gMin) || (gMax > 0 && pc > gMax))) {
                gallery.classList.add('nf-page-filtered-dim');
            }
        }
        if (!settings.enableBlacklist || !rules.length) {
            clearBlacklistPlaceholder(gallery);
            return;
        }

        const id = gallery.dataset.gid;
        const caption = gallery.querySelector(SEL.caption)?.textContent || '';
        let meta = id ? metaCache.get(id) : null;
        if (!meta && id) {
            meta = metaStoreGet(id);
            if (meta) lruMapSet(metaCache, id, meta, META_CACHE_MAX);
        }

        const matchedRule = matchBlacklistReason(caption, meta, rules);
        if (matchedRule) {
            if (settings.blacklistMode === 'hide') {
                if (settings.blacklistPlaceholderReveal && !gallery.classList.contains('nf-bl-revealed')) {
                    gallery.classList.add('nf-blacklisted-placeholder');
                    let ph = gallery.querySelector('.nf-bl-placeholder');
                    if (!ph) {
                        ph = document.createElement('div');
                        ph.className = 'nf-bl-placeholder';
                        gallery.appendChild(ph);
                    }
                    ph.innerHTML = `<i class="fa fa-eye-slash"></i><span>Filtered (${escHtml(matchedRule)})</span><small>Tap to reveal</small>`;
                } else if (!gallery.classList.contains('nf-bl-revealed')) {
                    clearBlacklistPlaceholder(gallery);
                    gallery.classList.add('nf-blacklisted-hide');
                }
            } else {
                clearBlacklistPlaceholder(gallery);
                if (!gallery.classList.contains('nf-bl-revealed')) {
                    gallery.classList.add('nf-blacklisted-dim');
                }
            }
            return;
        }

        clearBlacklistPlaceholder(gallery);

        const needsTagCheck = rules.some(r => r.type !== 'title');
        if (id && !meta && needsTagCheck && gallery.dataset.init === '1') {
            scheduleCardMetaFetch(id);
        }
    }

    function applyBlacklistToAllCards(onlyUnprocessed = false) {
        const rules = getBlacklistRules();
        const selector = onlyUnprocessed
            ? `${SEL.gallery}[data-init="1"]:not([data-bl-checked="1"])`
            : SEL.gallery;
        document.querySelectorAll(selector).forEach(g => {
            g.dataset.blChecked = '1';
            applyBlacklistToCard(g, rules);
        });
    }

    const gridFilterState = {
        keyword: '',
        status: 'all',
        lang: 'all',
        minPages: '',
        maxPages: '',
        sort: 'default'
    };

    function detectCardLanguage(card, meta) {
        if (!card) return '';
        const rawTags = String(card.dataset.tags || '');
        if (rawTags) {
            const tt = rawTags.split(/\s+/);
            if (tt.includes('12227')) return 'EN';
            if (tt.includes('6346')) return 'JP';
            if (tt.includes('29963')) return 'CN';
        }
        if (meta && Array.isArray(meta.tags)) {
            const lt = meta.tags.find(t => t && t.type === 'language' && t.name !== 'translated');
            const lname = String(lt?.name || '').toLowerCase();
            if (lname === 'english') return 'EN';
            if (lname === 'japanese') return 'JP';
            if (lname === 'chinese') return 'CN';
            if (lname === 'korean') return 'KR';
        }
        const flagEls = card.querySelectorAll('img, svg, [class*="flag"], [class*="lang"]');
        for (let i = 0; i < flagEls.length; i++) {
            const el = flagEls[i];
            if (el.closest('.nf-lang-badge, .inline-preview-ui')) continue;
            const cls = typeof el.className === 'string' ? el.className : (el.className?.baseVal || '');
            const useEl = el.tagName === 'SVG' || el.tagName === 'svg' ? el.querySelector('use') : null;
            const useHref = useEl ? (useEl.getAttribute('href') || useEl.getAttribute('xlink:href') || '') : '';
            const hint = `${el.getAttribute('alt') || ''} ${el.getAttribute('title') || ''} ${el.getAttribute('aria-label') || ''} ${el.getAttribute('src') || ''} ${el.getAttribute('data-src') || ''} ${useHref} ${cls}`.toLowerCase();
            if (!hint.trim()) continue;
            if (/\b(english|gb|uk)\b|flag-gb|fi-gb|\/(?:gb|en)\.(?:svg|png|webp)/.test(hint)) return 'EN';
            if (/\b(japanese|japan)\b|flag-jp|fi-jp|\/(?:jp|ja)\.(?:svg|png|webp)/.test(hint)) return 'JP';
            if (/\b(chinese|china)\b|flag-cn|fi-cn|\/(?:cn|zh)\.(?:svg|png|webp)/.test(hint)) return 'CN';
            if (/\b(korean|korea)\b|flag-kr|fi-kr|\/(?:kr|ko)\.(?:svg|png|webp)/.test(hint)) return 'KR';
        }
        const cap = card.querySelector(SEL.caption)?.textContent || '';
        if (/\[english\]|\benglish\b/i.test(cap)) return 'EN';
        if (/\[chinese\]|\[中文\]|\[漢化\]|\[汉化\]/i.test(cap)) return 'CN';
        if (/\[japanese\]|\[日本語\]/i.test(cap)) return 'JP';
        if (/\[korean\]|\[한국어\]/i.test(cap)) return 'KR';
        const existingBadge = card.querySelector('.nf-lang-badge')?.textContent || '';
        return existingBadge;
    }

    function applyGridQuickFilter() {
        const bar = document.getElementById('nf-grid-filter-bar');
        const cards = document.querySelectorAll(`#content ${SEL.gallery}`);
        if (!cards.length) return;

        const kw = gridFilterState.keyword.trim().toLowerCase();
        const status = gridFilterState.status;
        const lang = gridFilterState.lang || 'all';
        const minP = parseInt(gridFilterState.minPages, 10);
        const maxP = parseInt(gridFilterState.maxPages, 10);
        const hasMin = Number.isFinite(minP) && minP > 0;
        const hasMax = Number.isFinite(maxP) && maxP > 0;
        const sortMode = gridFilterState.sort || 'default';
        const isFiltering = !!(kw || status !== 'all' || lang !== 'all' || hasMin || hasMax);
        const toggleBtn = document.querySelector('.nf-gf-toggle-btn');
        if (toggleBtn) toggleBtn.classList.toggle('has-active', isFiltering || sortMode !== 'default');

        const byContainer = new Map();
        let visibleCount = 0;
        cards.forEach(card => {
            const parent = card.parentElement;
            if (parent) {
                let arr = byContainer.get(parent);
                if (!arr) { arr = []; byContainer.set(parent, arr); }
                if (card.dataset.nfOrigIdx === undefined) {
                    const seq = parseInt(parent.dataset.nfOrigSeq || '0', 10) || 0;
                    card.dataset.nfOrigIdx = String(seq);
                    parent.dataset.nfOrigSeq = String(seq + 1);
                }
                arr.push(card);
            }
            if (!isFiltering) {
                if (card.classList.contains('nf-gf-hidden')) card.classList.remove('nf-gf-hidden');
                visibleCount++;
                return;
            }
            const id = card.dataset.gid
                || card.querySelector(SEL.cover)?.getAttribute('href')?.match(/\/g\/(\d+)/)?.[1]
                || card.querySelector(SEL.galleryLink)?.getAttribute('href')?.match(/\/g\/(\d+)/)?.[1]
                || '';
            const caption = (card.querySelector(SEL.caption)?.textContent || '').toLowerCase();
            const meta = id ? (metaCache.get(id) || metaStoreGet(id)) : null;
            const tagsText = meta && Array.isArray(meta.tags) ? meta.tags.map(t => t.name).join(' ').toLowerCase() : '';
            const prog = id ? getReadProgress(id) : null;

            let match = true;
            if (kw && !caption.includes(kw) && !id.includes(kw) && !tagsText.includes(kw)) {
                match = false;
            }
            if (match && status !== 'all') {
                if (status === 'queue' && !isQueued(id)) match = false;
                else if (status === 'fav' && !favCache.has(String(id))) match = false;
                else if (status === 'progress' && !(prog && prog.page > 1)) match = false;
                else if (status === 'completed') {
                    const tot = prog?.total || getCachedPageCount(id);
                    if (!(prog && tot > 0 && prog.page >= tot)) match = false;
                }
                else if (status === 'unvisited' && (isQueued(id) || favCache.has(String(id)) || (prog && prog.page > 0))) match = false;
                else if (status === 'known' && !getCachedPageCount(id)) match = false;
            }
            if (match && lang !== 'all') {
                const detectedLang = detectCardLanguage(card, meta);
                if (detectedLang !== lang) match = false;
            }
            if (match && (hasMin || hasMax)) {
                const pages = getCachedPageCount(id);
                if (pages > 0) {
                    if (hasMin && pages < minP) match = false;
                    if (hasMax && pages > maxP) match = false;
                } else if (settings.autoPageCount && id && card.dataset.init === '1') {
                    scheduleCardMetaFetch(id);
                }
            }

            const shouldHide = !match;
            if (card.classList.contains('nf-gf-hidden') !== shouldHide) {
                card.classList.toggle('nf-gf-hidden', shouldHide);
            }
            if (match) visibleCount++;
        });

        byContainer.forEach((arr, parent) => {
            if (arr.length < 2) return;
            if (sortMode === 'default' && parent.dataset.nfSorted !== '1') return;
            const sorted = arr.slice();
            const getCardId = (c) => c.dataset.gid || c.querySelector(SEL.cover)?.href?.match(/\/g\/(\d+)/)?.[1] || '';
            if (sortMode === 'pages-desc' || sortMode === 'pages-asc') {
                const desc = sortMode === 'pages-desc';
                sorted.sort((a, b) => {
                    const pa = getCachedPageCount(getCardId(a)) || 0;
                    const pb = getCachedPageCount(getCardId(b)) || 0;
                    if (pa === 0 && pb === 0) return Number(a.dataset.nfOrigIdx) - Number(b.dataset.nfOrigIdx);
                    if (pa === 0) return 1;
                    if (pb === 0) return -1;
                    return desc ? (pb - pa) : (pa - pb);
                });
            } else if (sortMode === 'unread') {
                sorted.sort((a, b) => {
                    const idA = getCardId(a), idB = getCardId(b);
                    const visA = (idA && (readHistoryIdSet.has(idA) || !!getReadProgress(idA))) ? 1 : 0;
                    const visB = (idB && (readHistoryIdSet.has(idB) || !!getReadProgress(idB))) ? 1 : 0;
                    if (visA !== visB) return visA - visB;
                    return Number(a.dataset.nfOrigIdx) - Number(b.dataset.nfOrigIdx);
                });
            } else {
                sorted.sort((a, b) => Number(a.dataset.nfOrigIdx) - Number(b.dataset.nfOrigIdx));
            }
            const changed = sorted.some((c, idx) => c !== arr[idx]);
            if (changed) {
                const anchor = arr[arr.length - 1]?.nextSibling || null;
                const frag = document.createDocumentFragment();
                sorted.forEach(c => frag.appendChild(c));
                if (anchor && anchor.parentNode === parent) parent.insertBefore(frag, anchor);
                else parent.appendChild(frag);
            }
            if (sortMode === 'default') delete parent.dataset.nfSorted;
            else parent.dataset.nfSorted = '1';
        });

        if (bar) {
            const countEl = bar.querySelector('.nf-gf-count');
            if (countEl) {
                const nextCountText = isFiltering ? `${visibleCount} / ${cards.length} shown` : `${cards.length} cards`;
                if (countEl.textContent !== nextCountText) countEl.textContent = nextCountText;
            }
        }
    }

    let gfGlobalsBound = false;
    function initGridQuickFilterBar() {
        const existingDock = document.getElementById('nf-gf-dock');
        const existing = document.getElementById('nf-grid-filter-bar');
        const shouldShow = settings.enableGridQuickFilter && !isReader && !isQueueView() && !/^\/g\/\d+/.test(window.location.pathname);
        if (!shouldShow) {
            if (existingDock) existingDock.remove();
            else if (existing) existing.remove();
            document.querySelectorAll('.gallery.nf-gf-hidden').forEach(c => c.classList.remove('nf-gf-hidden'));
            return;
        }
        const firstContainer = document.querySelector('#content .index-container:not(.index-popular)');
        if (!firstContainer) return;
        if (existingDock && existingDock.isConnected && existing && existing.isConnected) {
            applyGridQuickFilter();
            return;
        }

        const dock = existingDock || document.createElement('div');
        if (existingDock) dock.innerHTML = '';
        dock.id = 'nf-gf-dock';
        dock.className = 'nf-gf-dock';

        const toggleBtn = document.createElement('button');
        toggleBtn.type = 'button';
        toggleBtn.className = 'nf-gf-toggle-btn';
        toggleBtn.title = 'Quick Filter & Sort';
        toggleBtn.setAttribute('aria-label', 'Toggle Quick Filter');
        toggleBtn.setAttribute('aria-expanded', 'false');
        toggleBtn.innerHTML = '<i class="fa fa-filter"></i>';

        const bar = document.createElement('div');
        bar.id = 'nf-grid-filter-bar';
        bar.className = 'nf-grid-filter-bar';
        bar.innerHTML = `
            <div class="nf-grid-filter-input-wrap">
                <i class="fa fa-filter"></i>
                <input type="text" class="nf-grid-filter-input" placeholder="Quick-filter loaded cards (title, ID, cached tag)..." value="${escHtml(gridFilterState.keyword)}" autocomplete="off">
                <button type="button" class="nf-grid-filter-clear" title="Clear filter" aria-label="Clear filter"><i class="fa fa-times"></i></button>
            </div>
            <div class="nf-grid-filter-chips">
                <span class="nf-gf-chip ${gridFilterState.status === 'all' ? 'is-active' : ''}" data-status="all">All</span>
                <span class="nf-gf-chip ${gridFilterState.status === 'unvisited' ? 'is-active' : ''}" data-status="unvisited">Unvisited</span>
                <span class="nf-gf-chip ${gridFilterState.status === 'progress' ? 'is-active' : ''}" data-status="progress">In Progress</span>
                <span class="nf-gf-chip ${gridFilterState.status === 'completed' ? 'is-active' : ''}" data-status="completed">Completed</span>
                <span class="nf-gf-chip ${gridFilterState.status === 'queue' ? 'is-active' : ''}" data-status="queue">In Queue</span>
                <span class="nf-gf-chip ${gridFilterState.status === 'fav' ? 'is-active' : ''}" data-status="fav">Favorited</span>
                <span class="nf-gf-chip ${gridFilterState.status === 'known' ? 'is-active' : ''}" data-status="known" title="Only cards with a known page count">Has pages</span>
                <input type="number" min="1" class="nf-gf-pages" data-bound="min" placeholder="Min pg" title="Minimum page count (uses cached metadata)" value="${escHtml(gridFilterState.minPages)}">
                <input type="number" min="1" class="nf-gf-pages" data-bound="max" placeholder="Max pg" title="Maximum page count (uses cached metadata)" value="${escHtml(gridFilterState.maxPages)}">
                <select class="nf-gf-lang" aria-label="Filter by language" title="Filter by language">
                    <option value="all">Lang: All</option>
                    <option value="EN">EN</option>
                    <option value="JP">JP</option>
                    <option value="CN">CN</option>
                </select>
                <select class="nf-gf-sort" aria-label="Sort loaded cards" title="Sort loaded cards">
                    <option value="default">Sort: Default</option>
                    <option value="pages-desc">Pages: High → Low</option>
                    <option value="pages-asc">Pages: Low → High</option>
                    <option value="unread">Unread First</option>
                </select>
                <button type="button" class="nf-gf-reset" title="Clear all quick filters">Reset</button>
                <button type="button" class="nf-gf-batch" title="Batch select cards to queue or favorite"><i class="fa fa-check-square"></i> Batch</button>
                <span class="nf-gf-count"></span>
            </div>
        `;
        const hideReadPill = settings.enableStandaloneHideRead ? document.createElement('button') : null;
        if (hideReadPill) {
            hideReadPill.type = 'button';
            hideReadPill.className = `nf-hide-read-pill${gridFilterState.status === 'unvisited' ? ' is-active' : ''}`;
            hideReadPill.innerHTML = '<i class="fa fa-eye-slash"></i> Hide Read';
            hideReadPill.title = 'Toggle hiding already-visited/read cards';
            hideReadPill.onclick = (e) => {
                e.preventDefault();
                e.stopPropagation();
                gridFilterState.status = gridFilterState.status === 'unvisited' ? 'all' : 'unvisited';
                hideReadPill.classList.toggle('is-active', gridFilterState.status === 'unvisited');
                bar.querySelectorAll('.nf-gf-chip[data-status]').forEach(c => c.classList.toggle('is-active', c.dataset.status === gridFilterState.status));
                applyGridQuickFilter();
            };
            dock.replaceChildren(hideReadPill, bar, toggleBtn);
        } else {
            dock.replaceChildren(bar, toggleBtn);
        }
        document.body.appendChild(dock);

        const setGfOpen = (open) => {
            bar.classList.toggle('is-open', !!open);
            toggleBtn.classList.toggle('is-open', !!open);
            toggleBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
        };
        toggleBtn.onclick = (e) => {
            e.preventDefault();
            e.stopPropagation();
            setGfOpen(!bar.classList.contains('is-open'));
        };
        if (!gfGlobalsBound) {
            gfGlobalsBound = true;
            document.addEventListener('click', (e) => {
                const d = document.getElementById('nf-gf-dock');
                const b = document.getElementById('nf-grid-filter-bar');
                const t = document.querySelector('.nf-gf-toggle-btn');
                if (!d || !b || !b.classList.contains('is-open')) return;
                const el = e.target instanceof Element ? e.target : null;
                if (el && d.contains(el)) return;
                b.classList.remove('is-open');
                if (t) { t.classList.remove('is-open'); t.setAttribute('aria-expanded', 'false'); }
            });
            document.addEventListener('keydown', (e) => {
                if (e.key !== 'Escape') return;
                const b = document.getElementById('nf-grid-filter-bar');
                const t = document.querySelector('.nf-gf-toggle-btn');
                if (b && b.classList.contains('is-open')) {
                    b.classList.remove('is-open');
                    if (t) { t.classList.remove('is-open'); t.setAttribute('aria-expanded', 'false'); }
                }
            });
        }

        let gridFilterTimer = null;
        const scheduleGridFilter = () => {
            clearTimeout(gridFilterTimer);
            gridFilterTimer = setTimeout(applyGridQuickFilter, 75);
        };
        const kwInput = bar.querySelector('.nf-grid-filter-input');
        const clearBtn = bar.querySelector('.nf-grid-filter-clear');
        kwInput.addEventListener('input', () => {
            gridFilterState.keyword = kwInput.value;
            scheduleGridFilter();
        });
        clearBtn.onclick = () => {
            clearTimeout(gridFilterTimer);
            gridFilterState.keyword = '';
            kwInput.value = '';
            applyGridQuickFilter();
            kwInput.focus();
        };
        bar.querySelectorAll('.nf-gf-chip[data-status]').forEach(chip => {
            chip.onclick = () => {
                clearTimeout(gridFilterTimer);
                gridFilterState.status = chip.dataset.status;
                bar.querySelectorAll('.nf-gf-chip[data-status]').forEach(c => c.classList.toggle('is-active', c === chip));
                dock.querySelector('.nf-hide-read-pill')?.classList.toggle('is-active', gridFilterState.status === 'unvisited');
                applyGridQuickFilter();
            };
        });
        const langSelect = bar.querySelector('.nf-gf-lang');
        if (langSelect) {
            langSelect.value = gridFilterState.lang || 'all';
            langSelect.addEventListener('change', () => {
                clearTimeout(gridFilterTimer);
                gridFilterState.lang = langSelect.value || 'all';
                applyGridQuickFilter();
            });
        }
        const sortSelect = bar.querySelector('.nf-gf-sort');
        if (sortSelect) {
            sortSelect.value = gridFilterState.sort || 'default';
            sortSelect.addEventListener('change', () => {
                clearTimeout(gridFilterTimer);
                gridFilterState.sort = sortSelect.value || 'default';
                applyGridQuickFilter();
            });
        }
        bar.querySelector('.nf-gf-reset').onclick = () => {
            clearTimeout(gridFilterTimer);
            gridFilterState.keyword = '';
            gridFilterState.status = 'all';
            gridFilterState.lang = 'all';
            gridFilterState.minPages = '';
            gridFilterState.maxPages = '';
            gridFilterState.sort = 'default';
            kwInput.value = '';
            if (langSelect) langSelect.value = 'all';
            if (sortSelect) sortSelect.value = 'default';
            bar.querySelectorAll('.nf-gf-pages').forEach(inp => { inp.value = ''; });
            bar.querySelectorAll('.nf-gf-chip[data-status]').forEach(c => c.classList.toggle('is-active', c.dataset.status === 'all'));
            dock.querySelector('.nf-hide-read-pill')?.classList.remove('is-active');
            applyGridQuickFilter();
        };
        bar.querySelectorAll('.nf-gf-pages').forEach(inp => {
            inp.addEventListener('input', () => {
                if (inp.dataset.bound === 'min') gridFilterState.minPages = inp.value;
                else gridFilterState.maxPages = inp.value;
                scheduleGridFilter();
            });
        });

        const batchBtn = bar.querySelector('.nf-gf-batch');
        if (batchBtn) {
            batchBtn.classList.toggle('is-active', !!isBatchQueueMode);
            batchBtn.onclick = () => setBatchQueueMode(!isBatchQueueMode);
        }

        applyGridQuickFilter();
    }

    let isBatchQueueMode = false;
    const batchSelectedIds = new Set();

    function syncBatchBar() {
        let bar = document.getElementById('nf-batch-bar');
        if (!isBatchQueueMode) {
            if (bar) bar.remove();
            return;
        }
        if (!bar) {
            bar = document.createElement('div');
            bar.id = 'nf-batch-bar';
            bar.className = 'nf-batch-bar';
            bar.innerHTML = `
                <span class="nf-batch-count">0 selected</span>
                <button type="button" class="nf-btn nf-batch-queue"><i class="fa fa-clock"></i> Queue</button>
                <button type="button" class="nf-btn nf-batch-fav"><i class="fa fa-heart"></i> Fav</button>
                <button type="button" class="nf-btn nf-batch-off"><i class="fa fa-hdd"></i> +Offline</button>
                <button type="button" class="nf-btn nf-batch-read"><i class="fa fa-check"></i> Mark Read</button>
                <button type="button" class="nf-btn nf-batch-done">Done</button>
            `;
            document.body.appendChild(bar);
            bar.querySelector('.nf-batch-queue').onclick = () => {
                if (!batchSelectedIds.size) return;
                let added = 0;
                batchSelectedIds.forEach(gid => {
                    if (!isQueued(gid)) {
                        const card = document.querySelector(`${SEL.gallery}[data-gid="${gid}"]`);
                        const cover = card?.querySelector(SEL.cover);
                        const img = card?.querySelector(SEL.coverImage);
                        const title = card?.querySelector(SEL.caption)?.textContent?.trim() || `#${gid}`;
                        const coverUrl = img?.dataset?.originalSrc || img?.dataset?.src || img?.src || '';
                        toggleQueueItem(gid, title, coverUrl, cover?.href || `/g/${gid}/`);
                        added++;
                    }
                });
                setBatchQueueMode(false);
                showToast(`Queued ${added} galler${added === 1 ? 'y' : 'ies'}`);
            };
            bar.querySelector('.nf-batch-fav').onclick = () => {
                if (!batchSelectedIds.size) return;
                let added = 0;
                batchSelectedIds.forEach(gid => {
                    if (!favCache.has(String(gid))) {
                        addFav(gid);
                        added++;
                    }
                });
                setBatchQueueMode(false);
                showToast(`Favorited ${added} galler${added === 1 ? 'y' : 'ies'}`);
            };
            bar.querySelector('.nf-batch-off').onclick = async () => {
                const ids = [...batchSelectedIds];
                if (!ids.length) return;
                showToast(`Saving ${ids.length} gallery(ies) offline...`);
                for (const id of ids) {
                    await nfExportOrSaveGallery(id, 'offline');
                }
                setBatchQueueMode(false);
            };
            bar.querySelector('.nf-batch-read').onclick = () => {
                if (!batchSelectedIds.size) return;
                let marked = 0;
                batchSelectedIds.forEach(gid => {
                    const card = document.querySelector(`${SEL.gallery}[data-gid="${gid}"]`);
                    const img = card?.querySelector(SEL.coverImage);
                    const title = card?.querySelector(SEL.caption)?.textContent?.trim() || `#${gid}`;
                    const coverUrl = img?.dataset?.originalSrc || img?.dataset?.src || img?.src || '';
                    setReadProgress(gid, getCachedPageCount(gid) || 1, getCachedPageCount(gid) || 1, title, coverUrl);
                    marked++;
                });
                updateAllMarkers();
                setBatchQueueMode(false);
                showToast(`Marked ${marked} as read`);
            };
            bar.querySelector('.nf-batch-done').onclick = () => setBatchQueueMode(false);
        }
        const cntEl = bar.querySelector('.nf-batch-count');
        if (cntEl) cntEl.textContent = `${batchSelectedIds.size} selected`;
    }

    function setBatchQueueMode(active) {
        isBatchQueueMode = !!active;
        document.body.classList.toggle('nf-batch-mode', isBatchQueueMode);
        document.querySelectorAll('.nf-gf-batch').forEach(b => b.classList.toggle('is-active', isBatchQueueMode));
        if (!isBatchQueueMode) {
            batchSelectedIds.clear();
            document.querySelectorAll('.gallery.nf-batch-selected').forEach(g => g.classList.remove('nf-batch-selected'));
        }
        syncBatchBar();
    }

    const CONTINUE_SHELF_MAX = 6;
    let continueShelfDataVersion = 0;
    let continueShelfLastRenderSig = '';
    function bumpContinueShelfVersion() { continueShelfDataVersion++; }

    function getContinueShelfItems() {
        const historyById = new Map();
        readHistoryList.forEach(entry => {
            if (entry && entry.id != null) historyById.set(String(entry.id), entry);
        });
        const queueById = new Map();
        readingQueue.forEach(item => {
            if (item && item.id != null) queueById.set(String(item.id), item);
        });

        const items = [];
        Object.entries(readProgressMap).forEach(([id, prog]) => {
            if (!prog || typeof prog.page !== 'number' || prog.page <= 1) return;
            let meta = null;
            try { meta = metaCache.get(id) || metaStoreGet(id); } catch (e) {}
            const total = Number(prog.total) || (meta && meta.total) || getCachedPageCount(id) || 0;
            if (total > 0 && prog.page >= total) return;

            const sid = String(id);
            const hist = historyById.get(sid);
            const q = queueById.get(sid);
            const title = (hist && hist.title) || (meta && meta.title) || (q && q.title) || `#${sid}`;
            const coverUrl = (hist && hist.coverUrl) || (meta && meta.cover) || (q && q.coverUrl) || '';
            const galleryUrl = (hist && hist.galleryUrl) || (q && q.galleryUrl) || `${location.origin}/g/${sid}/`;
            items.push({
                id: sid,
                page: prog.page,
                total,
                ts: Number(prog.ts) || Number(hist && hist.ts) || 0,
                title,
                coverUrl,
                galleryUrl
            });
        });

        items.sort((a, b) => b.ts - a.ts);
        return items.slice(0, CONTINUE_SHELF_MAX);
    }

    function initContinueShelf() {
        const existing = document.getElementById('nf-continue-shelf');
        const shouldShow = settings.enableContinueShelf && settings.enableReadProgress &&
            !isReader && !isQueueView() && !/^\/g\/\d+/.test(window.location.pathname) &&
            !RE_FAV_PATH.test(window.location.pathname);
        if (!shouldShow) {
            continueShelfLastRenderSig = '';
            if (existing) existing.remove();
            return;
        }

        const stateSig = `${continueShelfDataVersion}|nt=${settings.openInNewTab ? 1 : 0}`;
        if (existing && existing.isConnected && continueShelfLastRenderSig === stateSig) {
            return;
        }

        const items = getContinueShelfItems();
        if (!items.length) {
            continueShelfLastRenderSig = '';
            if (existing) existing.remove();
            return;
        }

        const firstContainer = document.querySelector('#content .index-container:not(.index-popular)');
        if ((!firstContainer || !firstContainer.parentNode) && !(existing && existing.isConnected)) {
            return;
        }

        const shelfKey = items.map(i => `${i.id}:${i.page}:${i.total}:${i.coverUrl}:${i.title}`).join('|') + `|nt=${settings.openInNewTab ? 1 : 0}`;
        if (existing && existing.isConnected && existing.dataset.shelfKey === shelfKey) {
            continueShelfLastRenderSig = stateSig;
            const filterBar = document.getElementById('nf-grid-filter-bar');
            const anchor = (filterBar && filterBar.parentNode === firstContainer?.parentNode) ? filterBar : firstContainer;
            if (anchor && anchor.parentNode) {
                const shouldBeAfter = (filterBar && filterBar.parentNode === firstContainer.parentNode) ? filterBar : null;
                if (shouldBeAfter && existing.previousElementSibling !== shouldBeAfter) {
                    shouldBeAfter.insertAdjacentElement('afterend', existing);
                } else if (!shouldBeAfter && firstContainer && firstContainer.parentNode && existing.nextElementSibling !== firstContainer) {
                    firstContainer.parentNode.insertBefore(existing, firstContainer);
                }
            }
            return;
        }

        const shieldedShelfIds = nfComputeSpoilerShieldIds(items, it => (it.total > 0 && it.page >= it.total) ? 'completed' : 'progress');
        const shelfSeriesCounts = new Map();
        items.forEach(it => { const b = nfNormalizeSeriesTitle(it.title); if (b) shelfSeriesCounts.set(b, (shelfSeriesCounts.get(b) || 0) + 1); });

        const shelf = existing || document.createElement('section');
        shelf.id = 'nf-continue-shelf';
        shelf.className = 'nf-continue-shelf';
        shelf.dataset.shelfKey = shelfKey;
        continueShelfLastRenderSig = stateSig;
        shelf.innerHTML = `
            <div class="nf-cs-head">
                <span class="nf-cs-title"><i class="fa fa-play-circle"></i> Continue reading</span>
                <button type="button" class="nf-cs-hide" title="Hide this row for now">Hide</button>
            </div>
            <div class="nf-cs-track">
                ${items.map(item => {
                    const pct = item.total > 0 ? Math.max(2, Math.min(100, Math.round((item.page / item.total) * 100))) : 0;
                    const etaMins = (item.total > item.page) ? Math.max(1, Math.round(((item.total - item.page) * nfGetAvgSecPerPage()) / 60)) : 0;
                    const seriesBase = nfNormalizeSeriesTitle(item.title);
                    const seriesCount = seriesBase ? (shelfSeriesCounts.get(seriesBase) || 0) : 0;
                    const href = item.page > 1 ? `/g/${encodeURIComponent(item.id)}/${item.page}/` : item.galleryUrl;
                    const coverSrc = item.coverUrl ? escHtml(safeUrl(item.coverUrl)) : '';
                    const cover = coverSrc
                        ? `<img src="${coverSrc}" alt="" loading="lazy">`
                        : '<span class="nf-cs-cover-fallback"><i class="fa fa-book"></i></span>';
                    return `<a class="nf-cs-item${shieldedShelfIds.has(item.id) ? ' nf-spoiler-shield' : ''}" href="${escHtml(href)}"${settings.openInNewTab ? ' target="_blank" rel="noopener noreferrer"' : ''} title="${escHtml(item.title)}">
                        <span class="nf-cs-cover">${cover}</span>
                        <span class="nf-cs-info">
                            <span class="nf-cs-name">${escHtml(settings.cleanCardTitles && typeof nfCleanTitleText === "function" ? nfCleanTitleText(item.title) : item.title)}</span>
                            <span class="nf-cs-progress">Page ${item.page}${item.total ? ` / ${item.total}` : ''}${seriesCount > 1 ? ` · Series ×${seriesCount}` : ''}${etaMins ? ` · ~${etaMins}m left` : ''}</span>
                        </span>
                        <span class="nf-cs-bar"><span style="width:${pct}%"></span></span>
                        <button type="button" class="nf-cs-peek" data-peek-id="${escHtml(item.id)}" title="Quick peek" aria-label="Quick peek #${escHtml(item.id)}"><i class="fa fa-eye"></i></button>
                        ${shieldedShelfIds.has(item.id) ? '<span class="nf-spoiler-badge">Spoiler</span>' : ''}
                    </a>`;
                }).join('')}
            </div>
        `;

        if (!existing) {
            const filterBar = document.getElementById('nf-grid-filter-bar');
            if (filterBar && filterBar.parentNode === firstContainer.parentNode) {
                filterBar.insertAdjacentElement('afterend', shelf);
            } else {
                firstContainer.parentNode.insertBefore(shelf, firstContainer);
            }
        }

        shelf.querySelectorAll('.nf-cs-item.nf-spoiler-shield').forEach(el => {
            el.addEventListener('click', (e) => {
                if (!el.classList.contains('nf-spoiler-revealed')) {
                    e.preventDefault();
                    e.stopPropagation();
                    el.classList.add('nf-spoiler-revealed');
                }
            }, true);
        });

        shelf.querySelectorAll('.nf-cs-peek').forEach(btn => {
            btn.onclick = (e) => {
                e.preventDefault();
                e.stopPropagation();
                const peekItem = items.find(x => String(x.id) === String(btn.dataset.peekId));
                if (peekItem) nfOpenPeekForInfo({ gid: peekItem.id, title: peekItem.title, href: `/g/${peekItem.id}/`, coverUrl: peekItem.coverUrl });
            };
        });

        shelf.querySelectorAll('.nf-cs-cover img').forEach(img => {
            img.addEventListener('error', () => {
                const wrap = img.closest('.nf-cs-cover');
                if (wrap) wrap.innerHTML = '<span class="nf-cs-cover-fallback"><i class="fa fa-book"></i></span>';
            }, { once: true });
        });

        const hideBtn = shelf.querySelector('.nf-cs-hide');
        if (hideBtn) {
            hideBtn.title = 'Disable Continue reading shelf';
            hideBtn.onclick = () => {
                settings.enableContinueShelf = false;
                saveSettings();
                shelf.remove();
                showToast('Continue reading shelf disabled. Re-enable it in Flow Settings.');
            };
        }
    }

    const SEL = {
        content: '#content',
        nav: 'nav',
        favoritesLink: 'nav a[href*="favorites"]',
        searchForm: 'form.search',
        searchInput: 'input[name="q"]',
        navRight: '.menu.right',
        searchClear: 'button.ac-clear',

        gallery: '.gallery',
        cover: 'a.cover',
        coverImage: 'a.cover img',
        caption: '.caption',
        galleryLink: 'a[href*="/g/"]',

        sortBar: '.sort',
        popularBlock: '.index-popular',
        pagination: '.pagination',
        paginationLast: '.pagination .last',
        paginationPage: '.pagination .page',
        paginationNext: '.pagination a.next, a[rel="next"]',
        removeButton: '.remove-button',

        infoButtons: '#info-block .buttons, #info .buttons, #info-block .btn-group, #info .btn-group',
        galleryTitle: 'h1.title',
        bigCover: '#cover img',
        tags: '#tags, #info .tag-container',
        tagLink: 'a.tagchip, a.tag, .tagchip, a[href*="/tag/"], a[href*="/artist/"], a[href*="/group/"], a[href*="/parody/"], a[href*="/character/"], a[href*="/language/"], a[href*="/category/"]',
        tagLinkSelected: '.tag-selected',
        tagName: '.name',
        favoriteButton: '#favorite',
        favoriteLabel: '.text',
        commentList: '#comment-container',
        commentPost: '#comment-post-container',
        comment: '.comment',

        imageContainer: '#image-container',
        readerBar: '.reader-bar',
        readerButtonsRight: '.reader-buttons-right',
        readerNext: '.reader-pagination .next',
        readerPrev: '.reader-pagination .previous'
    };

    function syncNewTabLinks(root = document) {
        if (!root || !root.querySelectorAll) return;
        const newTab = !!settings.openInNewTab;
        const selector = newTab
            ? `${SEL.gallery} ${SEL.cover}:not([data-nf-new-tab="1"]), .queue-item a.cover-link:not([data-nf-new-tab="1"])`
            : `${SEL.gallery} ${SEL.cover}[data-nf-new-tab="1"], .queue-item a.cover-link[data-nf-new-tab="1"]`;

        root.querySelectorAll(selector).forEach(link => {
            if (newTab) {
                if (link.getAttribute('target') !== '_blank') {
                    link.setAttribute('target', '_blank');
                    link.setAttribute('rel', 'noopener noreferrer');
                }
                link.dataset.nfNewTab = '1';
            } else {
                link.removeAttribute('target');
                link.removeAttribute('rel');
                delete link.dataset.nfNewTab;
            }
        });
    }

    let lastAppliedNewTab = null;
    let lastAppliedPageCount = null;
    let lastAppliedLangBadge = null;

    function nfSyncBackupAgeDot() {
        const staleEdge = !!settings.enableBackupReminder && (readingQueue.length > 0 || readHistoryList.length > 0);
        const lastExp = Number(backupMeta?.lastExportAt) || 0;
        const backupStale = staleEdge && (!lastExp || (Date.now() - lastExp) > 14 * 86400000);
        document.getElementById('nf-settings-btn')?.classList.toggle('nf-backup-stale', backupStale);
    }

    function applySettings() {
        const cl = document.body?.classList;
        if (!cl) return;
        const newTab = !!settings.openInNewTab;
        const pageCount = !!settings.showPageCount;
        cl.toggle('f-visited', !!settings.highlightVisited);
        cl.toggle('f-new-tab', newTab);
        cl.toggle('f-pag-right', !!settings.paginationRight);
        cl.toggle('f-tags', !!settings.showTagOverlay);
        cl.toggle('f-queue', !!settings.enableQueue);
        cl.toggle('f-tag-select', !!settings.enableTagSelect);
        cl.toggle('f-saved-search', !!settings.enableSavedSearch);
        cl.toggle('f-read-progress', !!settings.enableReadProgress);
        cl.toggle('f-page-count', pageCount);
        cl.toggle('nf-reader-fit-height', settings.readerFitMode === 'fit-height');
        cl.toggle('nf-reader-fit-width', settings.readerFitMode === 'fit-width');
        cl.toggle('nf-reader-fit-original', settings.readerFitMode === 'original');
        cl.toggle('nf-privacy-blur', !!settings.privacyBlur);
        cl.toggle('nf-lang-badges', !!settings.showLanguageBadge);
        cl.toggle('nf-similar-badges', !!settings.showSimilarBadge);
        cl.toggle('nf-reader-amoled', !!settings.readerAmoledBlack);
        cl.toggle('nf-reader-filter-grayscale', settings.readerColorFilter === 'grayscale');
        cl.toggle('nf-reader-filter-sepia', settings.readerColorFilter === 'sepia');
        cl.toggle('nf-reader-filter-soft', settings.readerColorFilter === 'soft-contrast');
        cl.toggle('nf-cap-s', settings.cardCaptionScale === 's');
        cl.toggle('nf-cap-l', settings.cardCaptionScale === 'l');
        cl.toggle('nf-left-dock', !!settings.enableLeftHandDock);
        try { nfSyncBackupAgeDot(); } catch (_) {}
        document.documentElement?.style.setProperty('--nf-strip-gap', `${numSetting('readerLongStripGap')}px`);
        document.documentElement?.style.setProperty('--nf-reader-max-w', `${numSetting('readerMaxWidthPct')}%`);
        const ACCENTS = {
            pink: ['#ed2553', '#ff3b6a'],
            purple: ['#7c3aed', '#8b5cf6'],
            cyan: ['#0891b2', '#06b6d4'],
            emerald: ['#059669', '#10b981'],
            amber: ['#d97706', '#f59e0b']
        };
        const [acc, accHov] = ACCENTS[settings.accentTheme] || ACCENTS.pink;
        document.documentElement?.style.setProperty('--nf-accent', acc);
        document.documentElement?.style.setProperty('--nf-accent-hover', accHov);
        if (!settings.readerWebglSharpen && !settings.readerAutoCrop) {
            document.querySelectorAll('.nf-gl-view').forEach(v => v.remove());
            document.querySelectorAll('#image-container img').forEach(im => { im.style.display = ''; delete im.dataset.nfGpuProcessed; });
        }
        if ((!isReader || !settings.readerAmbientTint) && document.body && document.body.style.backgroundColor) {
            document.body.style.backgroundColor = '';
        }
        if (typeof syncReaderProgressBar === 'function') syncReaderProgressBar();
        cl.toggle('disable-preview-nav', !settings.previewNav);
        if (typeof syncReaderFitButtons === 'function') syncReaderFitButtons();
        if (typeof syncReaderAutoButtons === 'function') syncReaderAutoButtons();
        if (typeof syncReaderStripButtons === 'function') syncReaderStripButtons();
        if (typeof syncReaderSpreadButtons === 'function') syncReaderSpreadButtons();
        if (typeof syncReaderAutoScrollButtons === 'function') syncReaderAutoScrollButtons();
        if (typeof syncReaderBookmarkButtons === 'function') syncReaderBookmarkButtons();
        if (isReader) {
            const ic = document.querySelector(SEL.imageContainer);
            if (ic && typeof initReaderLongStrip === 'function') initReaderLongStrip(ic);
            if (ic && typeof initReaderSpread === 'function') initReaderSpread(ic);
        }
        if (typeof syncReaderDimmer === 'function') syncReaderDimmer();
        if (isReader && typeof preloadReaderNextPage === 'function') preloadReaderNextPage();
        if (typeof syncReaderWakeLock === 'function') syncReaderWakeLock();
        if (typeof syncPrivacyButtons === 'function') syncPrivacyButtons();
        if (typeof syncBackToTopButton === 'function') syncBackToTopButton();
        if (typeof applyBlacklistToAllCards === 'function') applyBlacklistToAllCards();
        if (lastAppliedNewTab !== newTab) {
            lastAppliedNewTab = newTab;
            syncNewTabLinks();
        }
        const langBadge = !!settings.showLanguageBadge;
        if (lastAppliedPageCount !== pageCount || lastAppliedLangBadge !== langBadge) {
            lastAppliedPageCount = pageCount;
            lastAppliedLangBadge = langBadge;
            if (typeof updateAllMarkers === 'function') updateAllMarkers();
        }
        parsedBlacklistCacheKey = null;
        if (typeof initGridQuickFilterBar === 'function') initGridQuickFilterBar();
        if (typeof initContinueShelf === 'function') initContinueShelf();
        if (typeof updateAllMarkers === 'function') updateAllMarkers();
        if (/^\/g\/\d+\/?$/.test(window.location.pathname) && typeof initGalleryPageFeatures === 'function') {
            initGalleryPageFeatures();
        }
    }

    const SITE_CLASS = { grid: 'container index-container' };

    // ==========================================================================
    // 1. SHARED UTILS & CSS
    // ==========================================================================
    const stopEvent = (e) => { e.preventDefault(); e.stopPropagation(); };
    const stopPropOnly = (e) => { e.stopPropagation(); };
    const sleep = (ms) => new Promise(r => setTimeout(r, ms));
    const isCoarsePointer = () => window.matchMedia && window.matchMedia('(hover: none), (pointer: coarse)').matches;

    async function copyToClipboard(text) {
        const value = String(text ?? '');
        try {
            if (!navigator.clipboard?.writeText) throw new Error('Clipboard API unavailable');
            await navigator.clipboard.writeText(value);
            return true;
        } catch (e) {
            try {
                const ta = document.createElement('textarea');
                ta.value = value;
                ta.setAttribute('readonly', '');
                ta.style.cssText = 'position:fixed;left:-9999px;top:0;opacity:0;';
                document.body.appendChild(ta);
                ta.select();
                const ok = document.execCommand('copy');
                ta.remove();
                if (ok) return true;
            } catch (_) {}
            window.prompt('Copy:', value);
            return false;
        }
    }

    function setInputValue(input, value) {
        if (!input) return;
        const setter = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value')?.set;
        if (setter) setter.call(input, value);
        else input.value = value;
        input.dispatchEvent(new Event('input', { bubbles: true, composed: true }));
        input.dispatchEvent(new Event('change', { bubbles: true, composed: true }));
    }

    function openUrlInNewTab(url, active = true) {
        const abs = safeUrl(url);
        if (!abs) return;
        if (typeof GM_openInTab !== 'undefined') {
            GM_openInTab(abs, { active, insert: true });
        } else {
            window.open(abs, '_blank', 'noopener,noreferrer');
        }
    }

    function flashButton(btn, html, ms = 1500) {
        if (!btn) return;
        const original = btn.innerHTML;
        btn.innerHTML = html;
        setTimeout(() => { if (btn.isConnected) btn.innerHTML = original; }, ms);
    }

    function lruSetAdd(set, val, max) {
        if (set.has(val)) {
            set.delete(val);
        } else if (set.size >= max) {
            set.delete(set.values().next().value);
        }
        set.add(val);
    }

    function lruMapSet(map, key, val, max) {
        if (map.has(key)) {
            map.delete(key);
        } else if (map.size >= max) {
            map.delete(map.keys().next().value);
        }
        map.set(key, val);
    }

    function isDataConstrained() {
        const conn = navigator.connection || navigator.mozConnection || navigator.webkitConnection;
        if (!conn) return false;
        if (conn.saveData) return true;
        const type = String(conn.effectiveType || '').toLowerCase();
        return type === 'slow-2g' || type === '2g';
    }

    const scrollLockOwners = new Set();
    let lockedScrollY = 0;
    let savedBodyTop = '';
    let scrollLockTouchBound = false;

    function onLockedTouchMove(e) {
        if (!scrollLockOwners.size) return;
        const target = e.target instanceof Element ? e.target : null;
        if (!target) {
            if (e.cancelable) e.preventDefault();
            return;
        }
        const scrollable = target.closest('.nf-modal-body, .nh-context-menu.is-sheet, .nh-cm-submenu, .queue-list, .nf-q-status-row, #image-container');
        if (!scrollable) {
            if (e.cancelable) e.preventDefault();
            return;
        }
        const canScrollY = scrollable.scrollHeight > scrollable.clientHeight + 1;
        const canScrollX = scrollable.scrollWidth > scrollable.clientWidth + 1;
        if (!canScrollY && !canScrollX && scrollable.id !== 'image-container') {
            if (e.cancelable) e.preventDefault();
        }
    }

    function setBodyScrollLock(owner, locked) {
        if (locked) scrollLockOwners.add(owner);
        else scrollLockOwners.delete(owner);

        if (!scrollLockTouchBound) {
            scrollLockTouchBound = true;
            document.addEventListener('touchmove', onLockedTouchMove, { passive: false });
        }

        const shouldLock = scrollLockOwners.size > 0;
        const isLocked = document.body.classList.contains('nf-scroll-locked');
        if (shouldLock && !isLocked) {
            lockedScrollY = window.scrollY || document.documentElement.scrollTop || 0;
            savedBodyTop = document.body.style.top;
            document.body.style.top = `-${lockedScrollY}px`;
            document.body.classList.add('nf-scroll-locked');
        } else if (!shouldLock && isLocked) {
            document.body.classList.remove('nf-scroll-locked');
            document.body.style.top = savedBodyTop;
            savedBodyTop = '';
            try {
                window.scrollTo({ top: lockedScrollY, behavior: 'instant' });
            } catch (_) {
                window.scrollTo(0, lockedScrollY);
            }
        }
    }

    function trapFocus(container) {
        if (!container) return () => {};
        const selectors = 'a[href],button:not([disabled]),input:not([disabled]),select:not([disabled]),textarea:not([disabled]),[tabindex]:not([tabindex="-1"])';
        const getFocusables = () => [...container.querySelectorAll(selectors)].filter(el => {
            if (el === container) return true;
            return el.getClientRects().length > 0 && getComputedStyle(el).visibility !== 'hidden';
        });
        const onKey = (e) => {
            if (e.key !== 'Tab') return;
            const items = getFocusables();
            if (!items.length) { e.preventDefault(); container.focus?.({ preventScroll: true }); return; }
            const first = items[0];
            const last = items[items.length - 1];
            if (e.shiftKey) {
                if (document.activeElement === first || document.activeElement === container) { e.preventDefault(); last.focus(); }
            } else if (document.activeElement === last) {
                e.preventDefault(); first.focus();
            }
        };
        container.addEventListener('keydown', onKey);
        return () => container.removeEventListener('keydown', onKey);
    }

    function attachSheetSwipeDismiss(sheetEl, getScrollEl, onDismiss) {
        if (!sheetEl || sheetEl.dataset.swipeDismissInit) return;
        sheetEl.dataset.swipeDismissInit = '1';
        let drag = null;

        sheetEl.addEventListener('touchstart', (e) => {
            if (e.touches.length !== 1) { drag = null; return; }
            if (sheetEl.classList.contains('nh-context-menu') && !sheetEl.classList.contains('is-sheet')) {
                drag = null;
                return;
            }
            const target = e.target instanceof Element ? e.target : null;
            if (target && target.closest('input[type="range"], select, textarea')) { drag = null; return; }
            const scrollEl = typeof getScrollEl === 'function' ? getScrollEl() : sheetEl;
            const nestedSub = target ? target.closest('.nh-cm-submenu') : null;
            if ((scrollEl && scrollEl.scrollTop > 2) || (nestedSub && nestedSub.scrollTop > 2)) {
                drag = null;
                return;
            }
            drag = {
                startX: e.touches[0].clientX,
                startY: e.touches[0].clientY,
                startTime: performance.now(),
                dy: 0,
                active: false
            };
        }, { passive: true });

        sheetEl.addEventListener('touchmove', (e) => {
            if (!drag || e.touches.length !== 1) return;
            const dx = e.touches[0].clientX - drag.startX;
            const dy = e.touches[0].clientY - drag.startY;
            if (!drag.active) {
                if (Math.abs(dx) > 10 && Math.abs(dx) > Math.abs(dy)) { drag = null; return; }
                if (dy > 8) {
                    const scrollEl = typeof getScrollEl === 'function' ? getScrollEl() : sheetEl;
                    if (scrollEl && scrollEl.scrollTop > 2) { drag = null; return; }
                    drag.active = true;
                    sheetEl.style.transition = 'none';
                } else {
                    return;
                }
            }
            drag.dy = Math.max(0, dy);
            sheetEl.style.transform = `translateY(${drag.dy}px)`;
            if (e.cancelable) e.preventDefault();
        }, { passive: false });

        const finishDrag = () => {
            if (!drag) return;
            const { active, dy, startTime } = drag;
            drag = null;
            if (!active) return;
            const elapsed = Math.max(1, performance.now() - startTime);
            const velocity = dy / elapsed;
            sheetEl.style.transition = '';
            if (dy > 85 || (dy > 45 && velocity > 0.45)) {
                sheetEl.style.transform = '';
                onDismiss();
            } else {
                sheetEl.style.transform = '';
            }
        };

        sheetEl.addEventListener('touchend', finishDrag, { passive: true });
        sheetEl.addEventListener('touchcancel', finishDrag, { passive: true });
    }

    const HTML_ESC_MAP = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };
    const HTML_ESC_RE = /[&<>"']/g;
    const escHtml = (t) => String(t == null ? '' : t).replace(HTML_ESC_RE, c => HTML_ESC_MAP[c]);

    const LGBT_TAGS = new Set([
        'yaoi', 'males only', 'bara', 'yuri', 'females only', 'lesbian',
        'futanari', 'tomgirl', 'otokonoko', 'dickgirl', 'shemale', 'bisexual'
    ]);
    const IGNORE_DISCOVER_TAGS = new Set([
        'sole female', 'sole male',
        ...LGBT_TAGS,
        'full color', 'full censorship', 'uncensored', 'mosaic censorship'
    ]);
    const RE_FAV_PATH = /^\/(?:user\/)?favorites\/?$/;
    const RE_GALLERY_ID = /\/g\/(\d+)/;
    function safeUrl(u) {
        try {
            const p = new URL(String(u || ''), location.origin);
            return (p.protocol === 'http:' || p.protocol === 'https:') ? p.href : '';
        } catch (e) { return ''; }
    }

    const metaCache = new Map();
    const META_CACHE_MAX = 80;
    const states = new Map();
    const prefetchedUrls = new Set();
    let hoveredGallery = null;
    let activeTouchCard = null;
    let openTagUi = null;
    let lastPointerType = isCoarsePointer() ? 'touch' : 'mouse';
    let suppressClickUntil = 0;

    let readingQueue = readList('nhentai_queue_v1');
    let queuedIdSet = new Set(readingQueue.map(i => String(i.id)));
    const pendingQueueDeletes = new Set();
    let favCache = new Set(readList('nhentai_flow_favs'));
    let saveQueueTimeout;
    let queueDirty = false;
    const QUEUE_SORT_MODES = new Set(['newest', 'oldest', 'manual', 'shuffle', 'shortest', 'longest']);
    const QUEUE_PAGE_SORTS = new Set(['shortest', 'longest']);
    let currentSortMode = 'newest';
    try {
        const storedSort = localStorage.getItem('nhentai_queue_sort');
        if (storedSort && QUEUE_SORT_MODES.has(storedSort)) currentSortMode = storedSort;
    } catch (e) {}
    let dockCurrentPage = 1;
    let dockFilterQuery = '';
    let dockFilterStatus = 'all';
    const DOCK_ITEMS_PER_PAGE = 12;
    function dockTotalPages() {
        return Math.max(1, Math.ceil(filterQueueList(readingQueue, dockFilterQuery, dockFilterStatus, dockFilterFolder).length / DOCK_ITEMS_PER_PAGE));
    }
    let isReader = false;

    function rebuildQueueSet() {
        queuedIdSet = new Set(readingQueue.map(i => String(i.id)));
    }

    function checkPage() {
        if (!document.body) return;
        const path = window.location.pathname;
        const currentlyReader = /^\/g\/\d+\/\d+/.test(path);
        const isTaxonomy = /^\/community\/taxonomy\/[0-9a-f]{8}(?:-[0-9a-f]{4}){3}-[0-9a-f]{12}\/?$/i.test(path);

        document.body.classList.toggle('is-gallery-page', !currentlyReader && !isTaxonomy);
        document.body.classList.toggle('nf-is-reader', currentlyReader);
        if (currentlyReader !== isReader || !document.body.dataset.checked) {
            isReader = currentlyReader;
            document.body.dataset.checked = "true";
            initQueueWidget();
        }
    }

    const css = `
        /* --- CORE PREVIEW STYLES --- */
        .gallery.touch-active, .gallery.is-previewing { z-index: 150; }
        @media (hover: hover) { .gallery:hover { z-index: 150; } }
        .gallery.is-previewing { display: inline-flex !important; flex-direction: column; justify-content: flex-start; }
        .gallery.is-previewing .cover { padding-bottom: 0 !important; height: auto !important; display: block; flex-grow: 0; }
        .gallery.is-previewing .cover img { position: relative !important; height: auto !important; width: 100% !important; max-height: none !important; object-fit: contain; }
        .inline-preview-ui { opacity: 0; pointer-events: none; position: absolute; inset: 0; z-index: 10; }
        .gallery.touch-active .inline-preview-ui { opacity: 1; pointer-events: auto; }
        @media (hover: hover) { .gallery:hover .inline-preview-ui { opacity: 1; pointer-events: auto; } }
        .card-overlay { right: 50px !important; z-index: 14 !important; }
        @media (min-width: 600px) { span.username { display: none; } }

        /* --- HIGHLIGHT VISITED --- */
        body.f-visited .gallery a:visited .caption,
        body.f-visited .gallery.nf-read .caption { background: #3d643f !important; }

        /* --- MARKERS SYSTEM --- */
        .reading-marker { position: absolute; top: -2px; left: 50%; transform: translateX(-50%); font-size: 14px; line-height: 1; white-space: nowrap; z-index: 5; pointer-events: none; filter: drop-shadow(0 0 1px #000); }
        .gallery.nf-two-markers .marker-queue { transform: translateX(calc(-100% - 1px)); }
        .gallery.nf-two-markers .marker-fav { transform: translateX(1px); }
        .marker-blue i { color: #5b26ed; }
        .marker-pink i { color: var(--nf-accent, #ed2553); }
        body.nf-scroll-locked { position: fixed; left: 0; right: 0; width: 100%; overflow: hidden !important; overscroll-behavior: none; }

        /* --- MOBILE-ONLY HELPERS (hidden by default) --- */
        .nh-cm-quick { display: none; }
        .nf-dock-backdrop { display: none; }
        .nh-ss-quickrail { display: none; }
        body:not(.nf-saved-search-open) .nh-ss-quickrail { display: none !important; }

        /* --- CONTEXT MENU & MOBILE ACTION SHEET --- */
        .nh-cm-backdrop { position: fixed; inset: 0; z-index: 9999; background: rgba(0,0,0,.6); opacity: 0; visibility: hidden; transition: opacity .15s; }
        .nh-cm-backdrop.is-visible { opacity: 1; visibility: visible; }
        .nh-context-menu { position: fixed; z-index: 10000; max-width: calc(100vw - 16px); width: 165px; background: #1f1f1f; border-radius: 6px; box-shadow: 0 4px 16px rgba(0,0,0,0.6); display: none; flex-direction: column; padding: 5px 0 0 0; font-size: 12px; }
        .nh-context-menu.is-visible { display: flex; }
        .nh-cm-sheet-header { display: none; padding: 12px 16px; border-bottom: 1px solid #333; font-size: 13px; font-weight: 700; color: #eaeaea; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
        .nf-cm-pages { color: var(--nf-accent, #ed2553); font-size: 11px; margin-left: 4px; }
        .nh-cm-item { padding: 8px 15px; cursor: pointer; display: flex; color: #ddd; text-decoration: none; align-items: center; }
        .nh-cm-item:hover { background: #4d4d4d; color: #fff; }
        .nh-cm-footer { margin-top: 5px; padding: 10px 12px; border-top: 1px solid #333; color: #777; font-size: 0.75em; cursor: pointer; border-radius: 0 0 6px 6px; text-align: center; }
        .nh-cm-separator { height: 1px; background: #333; margin: 5px; }
        .nh-cm-parent { justify-content: space-between; align-items: center; }
        .nh-cm-group button.nh-cm-item { width: 100%; box-sizing: border-box; border: 0; background: transparent; font: inherit; }
        .nh-cm-group button.nh-cm-item:hover:not(:disabled),
        .nh-cm-group button.nh-cm-item:focus-visible,
        .nh-cm-group.is-open > .nh-cm-parent { background: #4d4d4d; }
        .nh-cm-submenu { position: fixed; z-index: 10001; display: none; flex-direction: column; padding: 5px 0; background: #1f1f1f; border-radius: 6px; box-shadow: 0 4px 16px rgba(0,0,0,.6); }
        .nh-cm-group.is-open > .nh-cm-submenu { display: flex; }
        .nh-cm-group button.nh-cm-item:disabled { opacity: .45; cursor: default; }
        .nh-cm-explore-submenu { width: 150px; max-height: calc(35vh - 16px); max-height: calc(35dvh - 16px); overflow-y: auto; overscroll-behavior: contain; box-sizing: border-box; }
        .nh-cm-section { padding: 6px 15px 3px; color: #fff; font-size: 11px; font-weight: bold; text-transform: uppercase; text-align: left; }
        .nh-cm-status { padding: 8px 15px; color: #999; }
        .nh-cm-explore-link { white-space: normal; overflow-wrap: anywhere; text-align: left; }

        /* Mobile Bottom Sheet Mode for Context Menu */
        .nh-context-menu.is-sheet {
            left: calc(8px + env(safe-area-inset-left, 0px)) !important;
            right: calc(8px + env(safe-area-inset-right, 0px)) !important;
            top: auto !important;
            bottom: calc(8px + env(safe-area-inset-bottom, 0px)) !important;
            width: auto; max-width: 480px; margin: 0 auto;
            border-radius: 12px; font-size: 15px; padding: 0;
            max-height: 80vh; max-height: 80dvh; overflow-y: auto; overscroll-behavior: contain;
            transition: transform 0.18s ease-out;
        }
        .nh-context-menu.is-sheet::before {
            content: ''; display: block; width: 36px; height: 4px; border-radius: 999px;
            background: rgba(255,255,255,0.24); margin: 8px auto 0;
        }
        .nh-context-menu.is-sheet .nh-cm-sheet-header { display: block; padding-top: 8px; }
        .nh-context-menu.is-sheet .nh-cm-item { min-height: 46px; padding: 12px 16px; }
        .nh-context-menu.is-sheet .nh-cm-submenu {
            position: static; width: 100%; max-height: 32vh; max-height: 32dvh; box-shadow: none;
            background: #161616; border-radius: 0; padding: 4px 0; border-top: 1px solid #2a2a2a; border-bottom: 1px solid #2a2a2a;
        }
        .nh-context-menu.is-sheet .nh-cm-submenu .nh-cm-item { padding-left: 28px; min-height: 42px; font-size: 14px; }
        .nh-context-menu.is-sheet .nh-cm-group.is-open > .nh-cm-parent i { transform: rotate(90deg); }
        .nh-context-menu.is-sheet .nh-cm-footer { margin-top: 0; padding: 14px; font-size: 14px; font-weight: 600; color: #bbb; background: #262626; border-radius: 0 0 12px 12px; }

        /* --- UI ELEMENTS (Hotzones/Seek) --- */
        .hotzone { position: absolute; top: 0; height: calc(100% - 15px); width: 40%; cursor: default; z-index: 20; }
        .hotzone-left { left: 0; } .hotzone-right { right: 0; }
        .seek-container { position: absolute; bottom: 0; left: 0; width: 100%; height: 30px; z-index: 60; cursor: pointer; display: flex; align-items: flex-end; }
        .seek-bg { width: 100%; height: 15px; background: rgba(31,31,31,0.65); transform: scaleY(0.25); transform-origin: bottom; transition: transform 0.12s; position: relative; }
        .seek-container:hover .seek-bg, .seek-container.is-scrubbing .seek-bg { transform: scaleY(1); }
        .seek-fill { height: 100%; background: var(--nf-accent, #ed2553); width: 100%; transform: scaleX(0); transform-origin: left; transition: transform 0.08s linear; }
        .seek-tooltip { position: absolute; bottom: 18px; transform: translateX(-50%); background: var(--nf-accent, #ed2553); color: #fff; font-size: 10px; padding: 2px 5px; border-radius: .3em; opacity: 0; pointer-events: none; white-space: nowrap; font-weight: bold; transition: opacity 0.1s; }
        .seek-container:hover .seek-tooltip, .seek-container.is-scrubbing .seek-tooltip, .seek-container.is-flash .seek-tooltip { opacity: 1; }
        .touch-open-cue { display: none; }

        /* --- TOUCH SCREENS --- */
        .inline-preview-ui, .gallery a.cover { -webkit-touch-callout: none; -webkit-tap-highlight-color: transparent; }
        @media (hover: none), (pointer: coarse) {
            .hotzone { top: 40px; height: calc(100% - 84px); width: 24%; }
            .gallery.touch-active .touch-open-cue {
                display: inline-flex; align-items: center; gap: 5px;
                position: absolute; left: 50%; top: 50%; transform: translate(-50%, -50%);
                z-index: 25; pointer-events: none;
                background: rgba(20, 20, 20, 0.74); color: #fff;
                border: 1px solid rgba(255, 255, 255, 0.18); border-radius: 999px;
                padding: 6px 12px; font-size: 12px; font-weight: 700;
                box-shadow: 0 2px 10px rgba(0, 0, 0, 0.45);
            }
            .inline-preview-ui:has(.tag-popup.is-open) .touch-open-cue { display: none; }
            .seek-container { height: 44px; touch-action: none; }
            .seek-bg { height: 18px; transform: scaleY(.55); }
            .seek-tooltip { bottom: 26px; font-size: 12px; padding: 3px 7px; }
            .tag-trigger, .queue-trigger { min-width: 44px; min-height: 44px; padding: 8px 8px; font-size: 11px; display: flex; align-items: center; justify-content: center; }
            .tag-popup { top: 44px; -webkit-overflow-scrolling: touch; }
        }

        /* --- PREVIEW NAV SETTINGS --- */
        body.disable-preview-nav .hotzone,
        body.disable-preview-nav .seek-container { display: none !important; }

        /* --- TAGS & QUEUE TRIGGERS --- */
        .tag-trigger, .queue-trigger { width: 18%; position: absolute; top: 0; background: rgba(31,31,31,0.65); transition: background-color .13s; color: #fff; font-size: 10px; font-weight: 700; padding: 4px 0px; text-align: center; }
        .tag-trigger { left: 0; border-radius: .3em 0 .3em 0; z-index: 50; cursor: pointer; }
        .queue-trigger { right: 0; border-radius: 0 .3em 0 .3em; z-index: 50; cursor: pointer; }
        .queue-trigger:hover, .tag-trigger:hover { background: #404040; }
        .queue-trigger.in-queue { background: #5b26ed; }
        body:not(.f-tags) .tag-trigger { display: none !important; }
        body:not(.f-queue) .queue-trigger { display: none !important; }

        /* --- TAG POPUP --- */
        .tag-popup { opacity: 0; pointer-events: none; transition: opacity 0.18s; position: absolute; top: 22px; left: 0; width: 100%; max-height: 80%; overflow-y: auto; overscroll-behavior: contain; background: #1f1f1f; border-radius: 0 0 .3em .3em; padding: 4px 4px 10px; z-index: 60; cursor: default; font-weight: bold; text-align: left; }
        .tag-category { margin-bottom: 3px; margin-top: 6px; font-size: 10px; text-transform: uppercase; color: #aaa; }
        .tag-trigger.is-open { background: #404040; }
        .tag-popup.is-open { opacity: 1; pointer-events: auto; }
        .tag-pill, a.tag-pill { display: inline-block; background: #4d4d4d; color: #fff !important; text-decoration: none !important; padding: .15em .42em; margin: 1.5px; border-radius: .3em; font-size: 12px; cursor: pointer; transition: filter 0.12s, transform 0.1s; }
        .tag-pill:hover, a.tag-pill:hover { filter: brightness(1.22); color: #fff !important; text-decoration: none !important; }
        .tag-pill.tier-mythic { border: 1px solid #b655f7; color: #d6a0fb; text-shadow: 0 0 5px rgba(168, 85, 247, 0.8); }
        .tag-pill.tier-rare { border: 1px solid #eab308; color: #fef08a; }
        .tag-pill.tier-uncommon { border: 1px solid #0740EB; }
        .tag-pill.style-lgbt { border: none !important; background-image: linear-gradient(144deg, rgba(231, 0, 0, 1) 0%, rgba(255, 140, 0, 1) 20%, rgba(255, 239, 0, 1) 40%, rgba(0, 129, 31, 1) 60%, rgba(0, 68, 255, 1) 80%, rgba(118, 0, 137, 1) 100%); color: #000000 !important; font-weight: 900; text-shadow: 0 0 2px rgba(255,255,255,0.8); }
        @media (max-width: 600px) {
            .tag-pill { font-size: 11px; padding: 2px 5px; margin: 2px; }
            .tag-trigger, .queue-trigger { width: auto; min-width: 44px; padding: 8px 9px; }
        }

        /* --- READER STYLES --- */
        #image-container { cursor: default; touch-action: pan-y pinch-zoom; }
        .exit-fs-indicator { display: none; }
        :fullscreen .exit-fs-indicator,
        body.nf-reader-theater .exit-fs-indicator {
            display: flex; align-items: center; justify-content: center;
            position: fixed; top: calc(8px + env(safe-area-inset-top, 0px)); right: calc(12px + env(safe-area-inset-right, 0px));
            min-width: 44px; min-height: 44px; padding: 10px 14px; border-radius: 999px;
            background: rgba(24, 24, 24, 0.78); color: #fff; font-size: 20px; z-index: 99995;
            cursor: pointer; transition: transform 0.2s, opacity 0.2s, color 0.2s; opacity: 0.35;
        }
        :fullscreen .exit-fs-indicator:hover,
        body.nf-reader-theater .exit-fs-indicator:hover,
        body.nf-reader-theater .exit-fs-indicator.is-revealed { color: var(--nf-accent, #ed2553); opacity: 1; }
        body.nf-reader-theater nav,
        body.nf-reader-theater .reader-bar,
        body.nf-reader-theater .queue-dock,
        body.nf-reader-theater .comments-scroll-btn,
        body.nf-reader-theater footer { display: none !important; }
        body.nf-reader-theater #image-container {
            position: fixed !important; inset: 0 !important; width: 100vw !important; height: 100vh !important; height: 100dvh !important;
            max-width: none !important; margin: 0 !important;
            padding: env(safe-area-inset-top, 0px) env(safe-area-inset-right, 0px) env(safe-area-inset-bottom, 0px) env(safe-area-inset-left, 0px) !important;
            background: #0b0b0b !important; z-index: 99990 !important;
            display: flex !important; align-items: center; justify-content: center; overflow: auto;
        }
        body.nf-reader-theater #image-container img, body.nf-reader-theater #image-container .nf-gl-view {
            max-width: 100% !important; max-height: 100dvh !important; width: auto !important; height: auto !important; object-fit: contain;
        }
        .reader-bar .zoom-buttons, .reader-bar .reader-buttons-right .zoom-buttons, .reader-bar:last-of-type .reader-buttons-right .reader-settings { display: none !important; }
        @media (max-width: 600px) {
            .reader-bar:last-of-type .reader-buttons-right .btn { background: #4d4d4d; border-radius: 5px; min-height: 38px; padding: 6px 12px; display: inline-flex; align-items: center; gap: 5px; margin-right: 0 !important; }
        }

        /* --- SMART NAVIGATION & PAGINATION --- */
        body.is-gallery-page #content { padding-bottom: 200px !important; }
        @media (min-width: 1300px) {
            body.is-gallery-page .pagination.desktop-pagination { position: fixed !important; top: 50% !important; align-items: center !important; transform: translateY(-50%) !important; display: flex !important; flex-direction: column !important; z-index: 4; left: 8px !important; right: auto !important; }
            body.is-gallery-page a.first, body.is-gallery-page a.previous, body.is-gallery-page a.last, body.is-gallery-page a.next { transform: rotate(90deg); }
            body.f-pag-right.is-gallery-page .pagination { left: auto !important; right: 16px !important; }
        }

        /* --- SETTINGS MODAL STYLES --- */
        :root { --nf-accent: #ed2553; --nf-accent-hover: #ff3b6a; }
        .nf-modal-overlay { --nf-bg: #1b1b1b; --nf-bg-2: #232323; --nf-line: rgba(255,255,255,.08); --nf-text: #eaeaea; --nf-muted: #8c8c8c;
            position: fixed; inset: 0; z-index: 999999; display: flex; justify-content: center; align-items: center; padding: 16px; box-sizing: border-box;
            background: rgba(0,0,0,.72); opacity: 0; visibility: hidden; pointer-events: none; transition: opacity .15s, visibility 0s linear .15s; }
        .nf-modal-overlay.active { opacity: 1; visibility: visible; pointer-events: auto; transition: opacity .15s; }
        .nf-modal { display: flex; flex-direction: column; width: 100%; max-width: 530px; max-height: min(90vh, 760px); max-height: min(90dvh, 760px); box-sizing: border-box; overflow: hidden; contain: layout style;
            background: var(--nf-bg); color: var(--nf-text); border-radius: 6px; box-shadow: 0 24px 64px rgba(0,0,0,.6);
            font-size: 14px; line-height: 1.4; transform: translateY(8px) scale(.98); transition: transform .15s; outline: none; }
        .nf-modal-overlay.active .nf-modal { transform: none; }
        .nf-modal *, .nf-modal *::before, .nf-modal *::after { box-sizing: border-box; }
        .nf-modal-header { flex: none; display: flex; justify-content: space-between; align-items: center; padding: 16px 20px; background: var(--nf-bg-2); }
        .nf-modal-header h2 { margin: 0; font-size: 17px; font-weight: 700; display: flex; align-items: center; gap: 10px; color: var(--nf-text); }
        .nf-modal-header h2 i { color: var(--nf-accent); }
        .nf-modal-close { flex: none; width: 36px; height: 36px; display: inline-flex; align-items: center; justify-content: center; padding: 0; border: 0; border-radius: 4px; background: transparent; color: var(--nf-muted); font-size: 16px; cursor: pointer; transition: background .12s, color .12s; }
        .nf-modal-close:hover { background: rgba(255,255,255,.08); color: #fff; }
        .nf-modal-body { flex: 1 1 auto; min-height: 0; overflow-y: auto; overscroll-behavior: contain; padding: 4px 12px 16px; padding-left: calc(12px + var(--nf-sal)); padding-right: calc(12px + var(--nf-sar)); -webkit-overflow-scrolling: touch; }
        .nf-section-title { margin: 18px 8px 6px; font-size: 11px; text-align: left; font-weight: 700; letter-spacing: .09em; text-transform: uppercase; color: var(--nf-muted); }
        .nf-setting-row { display: flex; justify-content: space-between; align-items: center; gap: 16px; padding: 11px 8px; border-radius: 4px; cursor: pointer; transition: background .12s; min-height: 46px; }
        .nf-setting-row:hover { background: rgba(255,255,255,.04); }
        .nf-setting-text { display: flex; flex-direction: column; min-width: 0; }
        .nf-setting-name { font-size: 14px; font-weight: 600; color: var(--nf-text); }
        .nf-setting-desc { font-size: 12px; text-align: left; font-weight: normal; white-space: initial; color: var(--nf-muted); }
        .nf-setting-checkbox { -webkit-appearance: none; appearance: none; flex: none; position: relative; width: 42px; height: 24px; margin: 0; border: 0; border-radius: 12px; background: #3b3b3b; cursor: pointer; transition: background .15s; }
        .nf-setting-checkbox::after { content: ''; position: absolute; top: 3px; left: 3px; width: 18px; height: 18px; border-radius: 50%; background: #fff; transition: transform .15s; }
        .nf-setting-checkbox:checked { background: var(--nf-accent); }
        .nf-setting-checkbox:checked::after { transform: translateX(18px); }
        .nf-setting-checkbox:focus-visible, .nf-btn:focus-visible, .nf-modal-close:focus-visible { outline: 2px solid var(--nf-accent); outline-offset: 2px; }
        .nf-sub-row { margin: 2px 0 4px 14px; padding: 8px 8px 10px 14px; border-left: 2px solid var(--nf-line); border-radius: 0 8px 8px 0; }
        .nf-setting-row.nf-sub-row { padding: 9px 8px 9px 14px; min-height: 42px; }
        .nf-sub-row.is-disabled, .nf-range-row.is-disabled { display: none; }
        .nf-sub-row.is-appearing, .nf-range-row.is-appearing { animation: nf-range-appear 260ms ease-out; }
        .nf-range-row { margin: 2px 0 4px 14px; padding: 8px 8px 10px 14px; border-left: 2px solid var(--nf-line); border-radius: 0 8px 8px 0; }
        @keyframes nf-range-appear { from { opacity: 0; transform: translateY(-16px); } to { opacity: 1; transform: translateY(0); } }
        .nf-range-head { display: flex; justify-content: space-between; align-items: center; gap: 12px; }
        .nf-range-right { display: flex; align-items: center; gap: 6px; }
        .nf-range-value { font-size: 12px; font-weight: 700; color: var(--nf-accent); font-variant-numeric: tabular-nums; }
        .nf-range-reset { width: 30px; height: 30px; padding: 0; border: 0; border-radius: 4px; background: transparent; color: var(--nf-muted); font-size: 12px; cursor: pointer; transition: background .12s, color .12s; flex: none; }
        .nf-range-reset:hover { background: rgba(255,255,255,.08); color: #fff; }
        .nf-setting-range { display: block; width: 100%; height: 32px; margin: 6px 0 0; accent-color: var(--nf-accent); cursor: pointer; touch-action: pan-y; }
        .nf-setting-range:focus-visible, .nf-range-reset:focus-visible, .nf-setting-select:focus-visible, .nf-setting-input:focus-visible { outline: 2px solid var(--nf-accent); outline-offset: 2px; }
        .nf-setting-select { flex: none; min-width: 148px; height: 36px; padding: 0 10px; border: 1px solid rgba(255,255,255,.14); border-radius: 6px; background: #2a2a2a; color: var(--nf-text); font: inherit; font-size: 13px; font-weight: 600; cursor: pointer; }
        .nf-text-controls { display: flex; align-items: center; gap: 6px; margin-top: 8px; }
        .nf-setting-input { flex: 1 1 auto; min-width: 0; height: 36px; padding: 0 10px; border: 1px solid rgba(255,255,255,.14); border-radius: 6px; background: #2a2a2a; color: var(--nf-text); font: inherit; font-size: 13px; }
        .nf-setting-input.is-invalid { border-color: var(--nf-accent); }
        @media (max-width: 600px) {
            .nf-setting-select, .nf-setting-input { font-size: 16px; height: 40px; }
        }
        .nf-data-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 8px; padding: 0 8px; }
        .nf-stats-hero { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 8px; padding: 6px 2px 10px; }
        .nf-stats-grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 8px; padding: 0 2px 12px; }
        .nf-stat-card { background: #333; border: 1px solid #3f3f3f; border-radius: 10px; padding: 12px; min-width: 0; }
        .nf-stat-card.is-hero { background: linear-gradient(180deg, #363636 0%, #313131 100%); border-color: #454545; }
        .nf-stat-top { display: flex; align-items: center; justify-content: space-between; gap: 8px; margin-bottom: 8px; }
        .nf-stat-icon { width: 28px; height: 28px; border-radius: 8px; display: inline-flex; align-items: center; justify-content: center; background: rgba(237, 37, 83, 0.14); color: #ff6b8d; font-size: 12px; flex: none; }
        .nf-stat-value { font-size: 20px; line-height: 1.1; font-weight: 800; color: #fff; letter-spacing: -0.02em; word-break: break-word; }
        .nf-stat-card.is-hero .nf-stat-value { font-size: 22px; }
        .nf-stat-label { font-size: 11px; font-weight: 700; color: #b7b7b7; text-transform: uppercase; letter-spacing: 0.04em; line-height: 1.3; }
        .nf-stat-sub { margin-top: 4px; font-size: 12px; color: #949494; line-height: 1.35; }
        .nf-stats-goals { margin: 0 2px 12px; padding: 12px; background: #303030; border: 1px solid #3f3f3f; border-radius: 10px; }
        .nf-stats-goals-head { display: flex; align-items: baseline; justify-content: space-between; gap: 8px; margin-bottom: 10px; font-weight: 700; color: #eee; font-size: 13px; }
        .nf-stats-goals-sub { font-size: 11px; color: #999; font-weight: 500; }
        .nf-stats-goals-cards { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 8px; }
        .nf-goal-bar { height: 6px; background: #252525; border-radius: 999px; overflow: hidden; margin-top: 8px; }
        .nf-goal-fill { height: 100%; background: linear-gradient(90deg, var(--nf-accent, #ed2553), #ff6b8d); border-radius: 999px; }
        .nf-goal-meta { font-size: 10px; color: #aaa; margin-top: 4px; font-variant-numeric: tabular-nums; }
        .nf-goal-controls { display: flex; gap: 8px; align-items: end; flex-wrap: wrap; margin-top: 10px; }
        .nf-goal-control { display: flex; flex-direction: column; gap: 4px; font-size: 11px; color: #bbb; font-weight: 600; }
        .nf-goal-input { width: 96px; height: 34px; background: #262626; border: 1px solid #3a3a3a; border-radius: 6px; color: #fff; padding: 0 8px; font-size: 13px; }
        .nf-goal-input:focus { outline: none; border-color: var(--nf-accent, #ed2553); }
        .nf-goal-hint { font-size: 11px; color: #888; padding-bottom: 8px; }
        .nf-stats-note { font-size: 12px; color: #999; line-height: 1.5; margin: 0; padding: 2px 2px 0; }
        .nf-btn { -webkit-appearance: none; appearance: none; display: inline-flex; align-items: center; justify-content: center; gap: 8px; min-height: 40px; padding: 9px 14px; border: none; border-radius: 4px; background: #2a2a2a; color: var(--nf-text); font: inherit; font-size: 13px; font-weight: 600; cursor: pointer; transition: background .12s, border-color .12s; }
        .nf-btn:hover:not(:disabled) { background: #343434; }
        .nf-btn:disabled { opacity: .6; cursor: default; }
        .nf-btn-primary { background: var(--nf-accent); color: #fff; }
        .nf-btn-primary:hover:not(:disabled) { background: var(--nf-accent-hover); }
        .nf-modal-footer { flex: none; display: flex; justify-content: space-between; align-items: center; gap: 12px; padding: 14px 20px; background: var(--nf-bg-2); }
        .nf-footer-hint { font-size: 12px; color: var(--nf-muted); }
        .nf-footer-actions { display: flex; gap: 8px; }
        @media (max-width: 600px) {
            .nf-modal-overlay { padding: 0; align-items: flex-end; }
            .nf-modal { max-width: 100%; max-height: min(88vh, calc(100vh - var(--nf-sat) - 8px)); max-height: min(88dvh, calc(100dvh - var(--nf-sat) - 8px)); border-radius: 14px 14px 0 0; transform: translateY(20px); }
            .nf-modal::before {
                content: ''; display: block; flex: none; width: 36px; height: 4px; border-radius: 999px;
                background: rgba(255,255,255,0.24); margin: 8px auto -2px;
            }
            .nf-modal-footer { padding-bottom: calc(14px + env(safe-area-inset-bottom, 0px)); }
            .nf-data-grid { grid-template-columns: 1fr; }
            .nf-stats-hero { grid-template-columns: repeat(2, minmax(0, 1fr)); }
            .nf-stats-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); }
            .nf-stats-goals-cards { grid-template-columns: 1fr; }
            .nf-goal-input { width: 100%; min-height: var(--nf-touch); }
        }

        /* --- GALLERY PAGE BTN --- */
        @media (min-width: 1300px) { .btn-group { width: 580px; } }
        .btn-queue-add { background: #5b26ed !important; }
        .btn-queue-add:hover { background: #7f55f1 !important; }
        .btn-tag-selector.is-active { background: #3d643f !important; color: #fff !important; }
        .btn-tag-search { background: var(--nf-accent, #ed2553) !important; color: #fff !important; }
        .btn-tag-search:hover { background: var(--nf-accent-hover, #ff3b6a) !important; }
        .btn-tag-blacklist { background: #7f1d1d !important; color: #fff !important; }
        .btn-tag-blacklist:hover { background: #991b1b !important; }
        #tags .tag-selected,
        #info .tag-selected,
        .tag-container .tag-selected,
        .tag-container .tag-selected .name,
        #info .tag-selected .name,
        #tags .tag-selected .name { background: #3d643f !important; border-color: #5a945d !important; color: #fff !important; opacity: 1 !important; }
        #tags.tags-selecting-mode a:not(.tag-selected):not([href*="q=pages"]),
        .tags-selecting-mode a:not(.tag-selected):not([href*="q=pages"]) { opacity: .45; }
        body:not(.f-queue) .btn-queue-add, body:not(.f-queue) .btn-next-queue { display: none !important; }
        body:not(.f-tag-select) .btn-tag-selector,
        body:not(.f-tag-select) .btn-tag-search,
        body:not(.f-tag-select) .btn-tag-blacklist { display: none !important; }
        body.tag-select-active #info > :not(#tags):not(.buttons):not(.btn-group):not(.tag-container):not(:has(#tags)):not(:has(.buttons)):not(:has(.btn-group)):not(:has(.tag-container)):not(:has(.btn-tag-selector)),
        body.tag-select-active #info-block > :not(#info):not(#tags):not(.buttons):not(.btn-group):not(.tag-container):not(:has(#tags)):not(:has(.buttons)):not(:has(.btn-group)):not(:has(.tag-container)):not(:has(.btn-tag-selector)),
        body.tag-select-active #cover { display: none !important; }
        body.tag-select-active #info-block, body.tag-select-active #info { width: 100% !important; max-width: 100% !important; margin: 0 !important; padding: 0 !important; }
        .comments-scroll-btn { color: #d9d9d9; position: fixed; bottom: 20px; left: 20px; display: flex; padding: .7em; border-radius: 5px; min-width: 42px; min-height: 42px; background: #1a1a1a; cursor: pointer; align-items: center; justify-content: center; pointer-events: auto; z-index: 155; }
        .comments-count, .queue-count { position: absolute; top: -4px; right: -4px; background: var(--nf-accent, #ed2553); font-size: 10px; font-weight: bold; min-width: 18px; height: 18px; border-radius: 9px; display: flex; align-items: center; justify-content: center; padding: 0 4px; user-select: none; box-shadow: 0 2px 4px rgba(0,0,0,0.5); }

        /* --- QUEUE --- */
        .queue-dock { position: fixed; bottom: 20px; right: 20px; display: flex; flex-direction: column; align-items: flex-end; z-index: 160; pointer-events: none; }
        body:not(.f-queue) .queue-dock { display: none !important; }
        .queue-toggle-btn { color: #d9d9d9; padding: 0; border-radius: 50%; width: 44px; height: 44px; min-width: 44px; min-height: 44px; background: #1a1a1a; border: 1px solid #353545; box-shadow: 0 4px 14px rgba(0,0,0,.5); font-size: 17px; cursor: pointer; display: flex; align-items: center; justify-content: center; position: relative; pointer-events: auto; }
        .queue-toggle-btn:hover { background: #333; }
        .queue-toggle-btn.active { background: #2e2e2e; }
        .queue-count { background: #5b26ed; }
        .queue-panel { color: #d9d9d9; background: #1f1f1f; max-width: calc(100vw - 16px); width: 350px; border-radius: 6px; overflow: hidden; contain: layout style; margin-bottom: 10px; box-shadow: 0 4px 16px rgba(0,0,0,.6); display: block; visibility: hidden; opacity: 0; transform: translateX(100%); transition: transform 0.3s cubic-bezier(0.4, 0, 0.2, 1), opacity 0.2s; pointer-events: auto; }
        .queue-panel.is-visible { visibility: visible; opacity: 1; transform: translateX(0); }
        .queue-header { justify-content: flex-end !important; }
        .queue-header, .queue-dock-pagination { padding: 10px; background: #383838; display: flex; justify-content: space-between; user-select: none; align-items: center; font-weight: bold; }
        .queue-header-actions { display: flex; gap: 6px; flex-wrap: wrap; }
        .queue-header-actions .is-hidden { display: none !important; }
        .queue-btn-action, .queue-dock-btn { cursor: pointer; user-select: none; font-size: 12px; color: #fff !important; background: #4d4d4d; padding: 6px 10px; border-radius: 4px; text-decoration: none; display: inline-flex; align-items: center; }
        .queue-dock-btn { border: none; padding: 6px 18px; min-height: 32px; }
        .queue-btn-action:hover, .queue-dock-btn:hover:not(:disabled) { background: #595959; }
        .queue-done { background: var(--nf-accent, #ed2553); }
        .queue-done:hover { background: #f15478; }
        .queue-dock-btn:disabled { opacity: 0.3; cursor: not-allowed; }
        .queue-list { display: grid; grid-template-columns: repeat(4, 1fr); scrollbar-width: none; touch-action: pan-x; gap: 6px; padding: 8px; max-height: min(430px, 52vh); max-height: min(430px, 52dvh); overflow-y: auto; overscroll-behavior: contain; margin: 0; list-style: none; content-visibility: auto; contain-intrinsic-size: 430px; }
        .queue-item { border-radius: .3em; background: #404040; animation: queue-fade-in 0.25s cubic-bezier(0.4, 0, 0.2, 1) forwards; }
        .queue-item:hover { background: #3d643f; }
        .queue-image-wrapper { position: relative; display: block; border-radius: .3em .3em 0 0; overflow: hidden; }
        .queue-item img { width: 100%; aspect-ratio: 100/141; object-fit: cover; display: block; content-visibility: auto; contain-intrinsic-size: 111.38px; }
        .queue-id { color: #d9d9d9; font-size: 11px; padding: 3px; }
        .queue-remove { position: absolute; top: 0; right: 0; background: rgba(31, 31, 31, .5); width: 100%; height: 100%; display: flex; align-items: center; justify-content: center; cursor: pointer; z-index: 10; font-size: 24px; }
        .queue-list:not(.is-editing) .queue-remove { display: none; }
        .queue-list.is-editing .queue-item { background: #404040 !important; }
        .queue-list.is-editing .queue-item:hover { background: rgba(89, 38, 38, .9) !important; }
        .queue-list.is-editing .queue-item img { opacity: 0.6; filter: grayscale(40%); }
        .queue-list.is-editing .cover-link { pointer-events: none; }
        .queue-list.is-editing .queue-item.to-delete, .queue-list.is-editing .queue-item.to-delete:hover { background: #592626 !important; }
        .queue-list.is-editing .queue-item.to-delete .queue-remove { background: rgba(37, 24, 24, .65); }
        .queue-list.is-editing .queue-item.to-delete .queue-id { text-decoration: line-through; }
        .queue-item:not(.to-delete) .queue-remove .fa-undo, .queue-item.to-delete .queue-remove .fa-times { display: none; }
        @keyframes queue-fade-in {
            0% { transform: translateY(20px); }
            100% { transform: translateY(0); }
        }
        @media (max-width: 1200px) {
            .btn-q-tool, .q-discover, .q-sort-label { font-size: 16px; }
            .q-discover { min-width: 121px !important; }
            .queue-dock { bottom: calc(10px + var(--nf-sab)); right: calc(10px + var(--nf-sar)); padding-bottom: 0; }
            .queue-toggle-btn { font-size: 18px; border-radius: 50%; width: 44px; height: 44px; min-width: 44px; min-height: 44px; padding: 0; }
            .comments-scroll-btn { bottom: env(safe-area-inset-bottom, 0px); left: 0; font-size: 20px; border-radius: 0 8px 0 0; min-width: 54px; min-height: 46px; }
            .queue-count { right: 36px; top: 2px; }
            .queue-toggle-btn:hover, .queue-toggle-btn.active { background: #1a1a1a; }
            .queue-panel { margin-right: 8px; }
            .queue-btn-action { padding: 8px 12px; font-size: 13px; }
            .queue-dock-btn { padding: 8px 22px; min-height: 38px; }
            .queue-list.is-editing .queue-item:hover { background: #404040 !important; }
            @keyframes queue-fade-in {
                0% { transform: translateX(10px); }
                100% { transform: translateX(0); }
            }
        }

        /* --- QUEUE PAGE --- */
        .queue-toolbar { display: flex; flex-wrap: wrap; align-items: center; justify-content: center; margin-top: -15px; margin-bottom: -4px; }
        .queue-group { display: flex; margin: 10px; flex-wrap: wrap; }
        .queue-group.segmented { border-radius: 5px; overflow: hidden; }
        .queue-group.segmented .btn-q-tool { border-radius: 0; }
        .queue-group.segmented .btn-q-tool + .btn-q-tool { border-left: 1px solid #0d0d0d; }
        .queue-group.segmented .q-sort-label + .btn-q-tool { border-left: 1px solid #0d0d0d; }
        .btn-q-tool, .q-sort-label, .q-discover { background: #1a1a1a; color: #d9d9d9; border: none; border-radius: 5px; padding: .5em .65em; font-size: 20px; line-height: 1.42857143; cursor: pointer; display: inline-flex; flex-direction: column; align-items: center; justify-content: center; }
        .btn-q-tool::after { content: attr(data-text); font-weight: bold; height: 0; visibility: hidden; overflow: hidden; user-select: none; pointer-events: none; }
        .btn-q-tool.active { background: #2e2e2e; font-weight: bold; }
        .q-sort-label { border-radius: 0; cursor: default; }
        .q-discover { background: linear-gradient(90deg, #5b26ed, var(--nf-accent, #ed2553), #5b26ed); background-size: 200% 100%; background-position: 0% 50%; min-width: 151px; }
        @media (prefers-reduced-motion: no-preference) { .q-discover.is-processing { animation: q-discover-gradient 1.5s linear infinite; } }
        @keyframes q-discover-gradient { 0% { background-position: 0% 50%; } 100% { background-position: -200% 50%; } }
        .q-discover-info { position: relative; align-self: center; margin-left: 8px; }
        .q-discover-info > summary { box-sizing: border-box; width: 44px; height: 44px; display: inline-flex; align-items: center; justify-content: center; list-style: none; font-size: 18px; cursor: pointer; user-select: none; }
        .q-discover-info > p { position: absolute; top: calc(100% + 8px); right: 0; z-index: 200; box-sizing: border-box; width: min(260px, 75vw); padding: 10px 12px; border-radius: 5px; background: #383838; color: #f0e8ff; box-shadow: 0 4px 14px rgba(0,0,0,.5); text-align: left; }
        .btn-q-tool:hover { background: #333; }
        @media (max-width: 480px) {
            .queue-group { margin: 6px; }
            .btn-q-tool, .q-discover, .q-sort-label { font-size: 14px; padding: .45em .55em; }
        }

        /* --- SAVED SEARCHES STYLES --- */
        .search-saved-trigger { position: absolute; left: -5px; top: 0; height: 97%; width: 34px; display: flex; align-items: center; justify-content: center; cursor: pointer; color: #888; z-index: 5; }
        .search-saved-trigger:hover, .search-saved-trigger.is-active { color: #999; }
        .saved-search-extension { position: relative; width: 100%; background: #1f1f1f; box-sizing: border-box; z-index: 5; display: grid; grid-template-rows: 0fr; transition: grid-template-rows 0.22s ease-out; contain: layout paint; }
        .saved-search-extension.is-visible { grid-template-rows: 1fr; }
        .sse-inner { min-height: 0; overflow: hidden; padding: 0 20px; opacity: 0; transform: translateY(-5%); transition: opacity 0.25s, transform 0.25s cubic-bezier(0.4, 0, 0.2, 1); }
        .saved-search-extension.is-visible .sse-inner { opacity: 1; transform: translateY(0); }
        .sse-header { display: flex; align-items: center; margin-bottom: 12px; border-bottom: 1px solid #2e2e2e; padding: 8px 0; flex-wrap: wrap; gap: 6px; }
        .sse-actions { margin-left: auto; display: flex; gap: 6px; }
        .btn-sse-save, .btn-sse-edit { background: #4d4d4d; color: #fff; border: none; padding: 0 12px; border-radius: 3px; line-height: 38px; cursor: pointer; font-weight: bold; }
        .btn-sse-save:hover, .btn-sse-edit:hover { background: #595959; }
        #btn-confirm-del, #btn-finish-reorder { background: var(--nf-accent, #ed2553); }
        #btn-confirm-del:hover, #btn-finish-reorder:hover { background: #f15478; }
        .btn-sse-clear { background: #6b2b36; }
        .btn-sse-clear:hover { background: #8a3543; }
        .sse-empty { color: #999; font-style: italic; padding-bottom: 16px; }
        .sse-list { display: flex; flex-wrap: wrap; gap: 8px; padding-bottom: 20px; padding-right: 5px; overflow-y: auto; overscroll-behavior: contain; max-height: 40vh; max-height: 40dvh; -webkit-overflow-scrolling: touch; }
        .ss-pill { font-weight: 700; display: inline-flex; align-items: stretch; border-radius: .3em; overflow: hidden; user-select: none; border-left: 10px solid var(--ss-category-color, #888); }
        .ss-pill[data-category="tag"] { --ss-category-color: hsl(0, 0%, 22%); }
        .ss-pill[data-category="artist"] { --ss-category-color: #592673; }
        .ss-pill[data-category="parody"] { --ss-category-color: #20604a; }
        .ss-pill[data-category="character"] { --ss-category-color: #265973; }
        .ss-pill[data-category="group"] { --ss-category-color: #735926; }
        .ss-pill[data-category="language"] { --ss-category-color: #364563; }
        .ss-pill[data-category="category"] { --ss-category-color: #862d2d; }
        .ss-part { padding: .22em .45em; cursor: pointer; display: flex; align-items: center; background: #4d4d4d; }
        .ss-add { padding: .22em .72em; justify-content: center; background: #333; color: grey; box-shadow: inset 0 0 .4em #2b2b2b; min-width: 32px; }
        .ss-add:hover { background: #404040; color: #fff; }
        .ss-text:hover { background: #595959; color: #fff; }
        .ss-add.ss-add-positive { background: #6c6; color: #fff; }
        .ss-add.ss-add-positive:hover { background: #8cd98c; }
        .ss-add.ss-add-negative { background: #643d3d; color: #fff; }
        .ss-add.ss-add-negative:hover { background: #855151; }
        .sse-list.delete-mode .ss-add, .sse-list.reorder-mode .ss-add { display: none; }
        .ss-pill.to-delete .ss-text, .ss-separator.to-delete { background: #251818; opacity: .7; text-decoration: line-through; }
        .sse-list.reorder-mode .ss-pill { cursor: grab; }
        .sse-list.reorder-mode .ss-pill:active, .sse-list.reorder-mode .ss-separator:active { cursor: grabbing; }
        .sse-list.reorder-mode .ss-text { pointer-events: none; }
        .ss-pill.is-dragging, .ss-separator.is-dragging { opacity: 0.4; transform: scale(0.90); transition: transform 0.2s; }
        .ss-pill.is-pressing, .ss-separator.is-pressing { transform: scale(0.95); transition: transform 0.2s; opacity: 0.8; }
        .ss-pill.drag-over { box-shadow: 5px 5px var(--nf-accent, #ed2553); }
        .ss-separator { flex-basis: 100%; height: 2px; background: #2e2e2e; margin: 4px 0; position: relative; }
        .sse-list.reorder-mode .ss-separator { cursor: grab; height: 14px; background: transparent; border: 1px dashed #555; }
        .ss-separator.drag-over { border: 2px solid var(--nf-accent, #ed2553) !important; }
        .sse-list.delete-mode .ss-separator { cursor: pointer; height: 10px; }
        body:not(.f-saved-search) .search-saved-trigger,
        body:not(.f-saved-search) .saved-search-extension { display: none !important; }
        body.nf-saved-search-open .ac-dropdown { display: none !important; }
        .search input { padding-left: 2em; }
        @media (max-width: 600px) {
            .sse-inner { padding: 0 12px; }
            .sse-list { max-height: min(410px, 48vh); max-height: min(410px, 48dvh); }
            .ss-part { min-height: 44px; padding: 6px 10px; }
            .ss-add { min-width: 44px; min-height: 44px; }
        }

        /* --- QUEUE VIEW --- */
        body.nf-queue-view #content { display: none !important; }
        #nf-queue-root { padding-bottom: 200px !important; }

        /* --- QUEUE PAGINATION FALLBACK --- */
        .nf-pag-fallback { display: flex; justify-content: center; align-items: center; flex-wrap: wrap; gap: 4px; margin: 20px 0; }
        .nf-pag-fallback a { display: inline-block; min-width: 36px; padding: 8px 10px; text-align: center; border-radius: 3px; background: #1f1f1f; color: #d9d9d9; text-decoration: none; font-weight: bold; }
        .nf-pag-fallback a:hover { background: #383838; }
        .nf-pag-fallback a.current { background: var(--nf-accent, #ed2553); color: #fff; }

        /* --- SCROLL PROGRESS BAR --- */
        #nh-scroll-progress-wrap { position: fixed; left: 0; bottom: 0; width: 100%; height: 4px; background: transparent; z-index: 2147483647; pointer-events: none; opacity: 0; transition: opacity 0.2s; }
        #nh-scroll-progress-wrap.active { opacity: 1; }
        #nh-scroll-progress-bar { height: 100%; width: 0%; background: var(--nf-accent, #ed2553); box-shadow: 0 0 8px var(--nf-accent, #ed2553); border-radius: 0 2px 2px 0; }
        @media (pointer: coarse) { #nh-scroll-progress-wrap { height: 6px; bottom: env(safe-area-inset-bottom, 0px); } }

        /* --- SEARCH SHORTCUT HINT --- */
        .search-slash-hint { position: absolute; left: 30px; top: 50%; transform: translateY(-50%); color: #999; font-size: 12px; pointer-events: none; font-family: Consolas, monospace; }
        form.search input:focus ~ .search-slash-hint, form.search input:not(:placeholder-shown) ~ .search-slash-hint { opacity: 0; }
        form.search { position: relative; }
        @media (max-width: 1000px) { .search-slash-hint { opacity: 0; } }

        /* --- PAGE COUNT BADGE --- */
        .gallery.nf-tags-open .nf-page-count { opacity: 0; }
        .nf-page-count {
            position: absolute; bottom: 3px; right: 3px; z-index: 70;
            background: rgba(31, 31, 31, 0.86); color: #fff;
            font-size: 10px; font-weight: 800; padding: 3px 7px; border-radius: 4px 4px 0 0;
            pointer-events: none; box-shadow: 0 2px 6px rgba(0, 0, 0, 0.65);
            display: inline-flex; align-items: center;
            transition: opacity 0.15s ease;
        }
        body:not(.f-page-count) .nf-page-count { display: none !important; }

        /* --- CONTINUE READING / LAST-PAGE MEMORY --- */
        .gallery.nf-tags-open .nf-resume-badge { opacity: 0; pointer-events: none; }
        .nf-resume-badge {
            position: absolute; bottom: 3px; left: 3px; z-index: 70;
            background: var(--nf-accent, #ed2553); color: #fff !important;
            font-size: 10px; font-weight: 800; padding: 3px 7px; border-radius: 4px 4px 0 0;
            pointer-events: auto; cursor: pointer; box-shadow: 0 2px 6px rgba(0,0,0,0.65);
            letter-spacing: 0.02em; text-decoration: none !important;
            display: inline-flex; align-items: center; gap: 3px;
            transition: background 0.15s ease, transform 0.15s ease;
        }
        .nf-resume-badge:hover, .nf-resume-badge:active {
            background: var(--nf-accent-hover, #ff3b6a); transform: scale(1.04);
        }
        .queue-item .nf-q-resume {
            position: absolute; bottom: 3px; right: 3px; z-index: 4;
            background: var(--nf-accent, #ed2553); color: #fff;
            font-size: 9px; font-weight: 800; padding: 1px 4px; border-radius: 3px;
            pointer-events: none;
        }
        .queue-item .nf-q-note-badge {
            position: absolute; bottom: 3px; left: 3px; z-index: 4;
            background: rgba(40, 40, 40, 0.92); color: #f0c75e;
            font-size: 9px; padding: 2px 4px; border-radius: 3px; line-height: 1;
            pointer-events: none;
        }
        .btn-resume-read { background: var(--nf-accent, #ed2553) !important; color: #fff !important; }
        .btn-resume-read:hover { background: var(--nf-accent-hover, #ff3b6a) !important; }
        body:not(.f-read-progress) .nf-resume-badge,
        body:not(.f-read-progress) .nf-q-resume,
        body:not(.f-read-progress) .btn-resume-read { display: none !important; }

        .nf-gallery-note {
            margin-top: 10px; padding: 10px; border-radius: 8px;
            background: #2b2b2b; border: 1px solid #3a3a3a;
        }
        .nf-gallery-note-head { display: flex; justify-content: space-between; gap: 8px; align-items: center; font-size: 12px; font-weight: 700; color: #ddd; margin-bottom: 8px; }
        .nf-gallery-note-status { font-size: 11px; color: #999; font-weight: 500; }
        .nf-gallery-note-input {
            width: 100%; min-height: 64px; resize: vertical; background: #222; color: #eee;
            border: 1px solid #3a3a3a; border-radius: 6px; padding: 8px 10px; font: inherit; font-size: 13px; line-height: 1.4;
        }
        .nf-gallery-note-input:focus { outline: none; border-color: var(--nf-accent, #ed2553); }
        .nf-gallery-note-actions { display: flex; gap: 8px; margin-top: 8px; flex-wrap: wrap; }
        .nf-gallery-note-actions .nf-btn { min-height: 34px; padding: 6px 12px; font-size: 12px; }
        @media (pointer: coarse) {
            .nf-gallery-note-input { font-size: 16px; }
            .nf-gallery-note-actions .nf-btn { min-height: var(--nf-touch); font-size: 13px; }
        }

        /* --- BLACKLIST FILTER & PLACEHOLDER --- */
        .gallery.nf-blacklisted-dim { opacity: 0.16; filter: grayscale(85%); transition: opacity 0.18s, filter 0.18s; }
        .gallery.nf-blacklisted-dim:hover, .gallery.nf-blacklisted-dim.touch-active { opacity: 0.92; filter: none; }
        .gallery.nf-blacklisted-hide { display: none !important; }
        .gallery.nf-blacklisted-placeholder { position: relative; }
        .gallery.nf-blacklisted-placeholder > a.cover { opacity: 0.06; filter: blur(6px); pointer-events: none; }
        .nf-bl-placeholder {
            position: absolute; inset: 0; z-index: 45;
            display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 6px;
            background: rgba(24, 24, 24, 0.92); border: 1px dashed #444; border-radius: 4px;
            color: #aaa; font-size: 12px; text-align: center; padding: 10px; cursor: pointer;
            user-select: none;
        }
        .nf-bl-placeholder:hover { background: rgba(34, 34, 34, 0.96); color: #fff; border-color: var(--nf-accent, #ed2553); }
        .nf-bl-placeholder i { font-size: 18px; color: var(--nf-accent, #ed2553); }
        .nf-bl-placeholder small { font-size: 10px; color: #777; }
        .nf-tag-chip { display: inline-flex; align-items: stretch; margin: 1.5px; vertical-align: middle; max-width: 100%; }
        .nf-tag-chip .tag-pill { margin: 0; border-radius: .3em 0 0 .3em; max-width: 100%; overflow: hidden; text-overflow: ellipsis; }
        .nf-tag-block-mini {
            border: none; border-radius: 0 .3em .3em 0; background: #542424; color: #f0a6a6;
            font-size: 10px; width: 20px; min-width: 20px; cursor: pointer; padding: 0;
            display: inline-flex; align-items: center; justify-content: center;
            transition: background .12s, color .12s;
        }
        .nf-tag-block-mini:hover, .nf-tag-block-mini:focus-visible { background: #8a2b2b; color: #fff; }
        .nf-tag-block-standalone {
            border-radius: 4px; width: 22px; min-width: 22px; height: 22px;
            margin-left: 3px; vertical-align: middle;
        }
        @media (pointer: coarse) {
            .nf-tag-block-mini { width: 30px; min-width: 30px; font-size: 12px; }
            .nf-tag-block-standalone { height: 30px; }
        }
        .nf-bl-manager { margin-top: 8px; display: flex; flex-direction: column; gap: 8px; }
        .nf-bl-rules { display: flex; flex-wrap: wrap; gap: 6px; }
        .nf-bl-rule {
            display: inline-flex; align-items: stretch; border-radius: 4px; overflow: hidden;
            background: #3a2323; border: 1px solid #5c3030;
        }
        .nf-bl-rule.is-disabled { background: #2f2f2f; border-color: #444; opacity: 0.78; }
        .nf-bl-rule-label { padding: 4px 8px; font-size: 11px; color: #f0c0c0; display: inline-flex; align-items: center; }
        .nf-bl-rule.is-disabled .nf-bl-rule-label { color: #aaa; text-decoration: line-through; }
        .nf-bl-rule-toggle, .nf-bl-rule-remove {
            border: none; background: rgba(0,0,0,.2); color: #e08a8a; cursor: pointer;
            width: 26px; display: inline-flex; align-items: center; justify-content: center;
            font-size: 11px; padding: 0;
        }
        .nf-bl-rule-toggle { color: #9ad1a0; }
        .nf-bl-rule.is-disabled .nf-bl-rule-toggle { color: #888; }
        .nf-bl-rule-toggle:hover { background: #2f5a35; color: #fff; }
        .nf-bl-rule.is-disabled .nf-bl-rule-toggle:hover { background: #444; color: #fff; }
        .nf-bl-rule-remove:hover { background: #7a2c2c; color: #fff; }
        .nf-bl-empty { font-size: 11px; color: #888; font-style: italic; }
        .nf-bl-add-row { display: flex; gap: 6px; align-items: center; flex-wrap: wrap; }
        .nf-bl-type, .nf-bl-term {
            height: 34px; background: #262626; border: 1px solid #3a3a3a; border-radius: 4px;
            color: #eaeaea; font-size: 12px; padding: 0 8px;
        }
        .nf-bl-type { flex: 0 0 auto; max-width: 40%; }
        .nf-bl-term { flex: 1 1 120px; min-width: 100px; }
        .nf-bl-term:focus, .nf-bl-type:focus { outline: none; border-color: #5b26ed; }
        .nf-bl-add-btn { flex: 0 0 auto; height: 34px; padding: 0 12px; }
        .nf-bl-clear-all {
            align-self: flex-start; border: none; background: transparent; color: #b66;
            font-size: 11px; cursor: pointer; padding: 2px 0; text-decoration: underline;
        }
        .nf-bl-clear-all:hover { color: #f88; }
        @media (pointer: coarse) {
            .nf-bl-type, .nf-bl-term, .nf-bl-add-btn { height: var(--nf-touch); font-size: 14px; }
            .nf-bl-rule { min-height: var(--nf-touch); }
            .nf-bl-rule-label { padding: 8px 10px; font-size: 12px; }
            .nf-bl-rule-toggle, .nf-bl-rule-remove { width: var(--nf-touch); font-size: 13px; }
            .nf-bl-clear-all { min-height: var(--nf-touch); padding: 8px 0; }
        }

        /* --- SAVED SEARCH GROUPS --- */
        .ss-group-header {
            flex-basis: 100%; display: flex; align-items: center; gap: 8px;
            margin: 8px 0 2px; color: #aaa; font-size: 11px; font-weight: 800;
            letter-spacing: 0.06em; text-transform: uppercase;
        }
        .ss-group-header::after { content: ''; flex: 1; height: 1px; background: #2e2e2e; }
        .sse-list.reorder-mode .ss-group-header { cursor: grab; border: 1px dashed #555; padding: 4px 8px; border-radius: 4px; }
        .sse-list.delete-mode .ss-group-header { cursor: pointer; padding: 3px 6px; border-radius: 4px; }
        .ss-group-header.to-delete { background: #251818; opacity: .7; text-decoration: line-through; }
        .ss-group-header.drag-over { border: 2px solid var(--nf-accent, #ed2553) !important; }

        /* --- GRID INSTANT QUICK-FILTER DOCK (BOTTOM-LEFT CORNER) --- */
        .nf-gf-dock { position: fixed; bottom: calc(10px + var(--nf-sab)); left: calc(10px + var(--nf-sal)); z-index: 160; pointer-events: none; display: inline-flex; align-items: center; gap: 8px; }
        .nf-gf-toggle-btn {
            pointer-events: auto; display: inline-flex; align-items: center; justify-content: center;
            background: #1a1a1a; color: #d9d9d9; border: 1px solid #353545; cursor: pointer;
            font-size: 18px; border-radius: 50%; width: 44px; height: 44px; min-width: 44px; min-height: 44px;
            padding: 0; box-shadow: 0 4px 14px rgba(0,0,0,0.5);
        }
        .nf-gf-toggle-btn.is-open { background: #2e2e2e; color: #fff; }
        .nf-gf-toggle-btn.has-active { color: var(--nf-accent, #ed2553); }
        .nf-grid-filter-bar {
            pointer-events: auto; display: none; flex-direction: column; align-items: stretch; gap: 8px;
            position: fixed; bottom: calc(52px + var(--nf-sab)); left: calc(8px + var(--nf-sal));
            right: calc(8px + var(--nf-sar)); max-width: 540px; max-height: min(65dvh, 440px); overflow-y: auto;
            padding: 10px 12px; contain: layout style; z-index: 162;
            background: #1f1f1f; color: #eaeaea; border: 1px solid #353535; border-radius: 8px;
            box-shadow: 0 8px 28px rgba(0,0,0,0.75);
        }
        .nf-grid-filter-bar *, .nf-grid-filter-bar input, .nf-grid-filter-bar select, .nf-grid-filter-bar button { color: inherit; }
        .nf-grid-filter-bar option { background: #1f1f1f; color: #eaeaea; }
        .nf-grid-filter-bar.is-open { display: flex; }
        .nf-grid-filter-input-wrap { position: relative; flex: 1 1 200px; min-width: 170px; display: flex; align-items: center; }
        .nf-grid-filter-input-wrap i { position: absolute; left: 10px; color: #777; font-size: 12px; pointer-events: none; }
        .nf-grid-filter-input {
            width: 100%; height: 32px; padding: 0 28px 0 28px;
            background: #262626; border: 1px solid #383838; border-radius: 4px;
            color: #eaeaea; font-size: 13px;
        }
        .nf-grid-filter-input:focus { outline: none; border-color: var(--nf-accent, #ed2553); }
        .nf-grid-filter-clear {
            position: absolute; right: 6px; background: transparent; border: none; color: #888;
            cursor: pointer; font-size: 12px; padding: 4px; display: none;
        }
        .nf-grid-filter-input:not(:placeholder-shown) ~ .nf-grid-filter-clear { display: inline-block; }
        .nf-grid-filter-chips { display: flex; flex-wrap: wrap; align-items: center; gap: 5px; }
        .nf-gf-chip {
            background: #282828; color: #ccc; border: 1px solid #3a3a3a; border-radius: 4px;
            padding: 4px 9px; font-size: 11px; font-weight: 700; cursor: pointer; user-select: none;
        }
        .nf-gf-chip:hover { background: #343434; color: #fff; }
        .nf-gf-chip.is-active { background: var(--nf-accent, #ed2553); border-color: var(--nf-accent, #ed2553); color: #fff; }
        .nf-gf-reset { background: #333; color: #ddd; border: 1px solid #444; border-radius: 4px; padding: 4px 9px; font-size: 11px; font-weight: 700; cursor: pointer; }
        .nf-gf-reset:hover { background: #444; color: #fff; }
        .nf-gf-pages {
            width: 66px; height: 30px; padding: 0 6px; background: #262626; border: 1px solid #383838;
            border-radius: 4px; color: #eaeaea; font-size: 12px; text-align: center;
        }
        .nf-gf-sort, .nf-gf-lang {
            height: 30px; padding: 0 8px; background: #262626; border: 1px solid #383838;
            border-radius: 4px; color: #eaeaea; font-size: 12px; font-weight: 600; cursor: pointer;
        }
        .nf-gf-count { font-size: 11px; color: #8c8c8c; font-weight: 600; white-space: nowrap; }
        .gallery.nf-gf-hidden { display: none !important; }
        @media (max-width: 600px) {
            .nf-grid-filter-bar { padding: 10px; }
            .nf-grid-filter-input { font-size: 16px; height: 38px; }
            .nf-gf-pages { font-size: 16px; height: 36px; width: 72px; }
        }

        /* --- CONTINUE READING SHELF --- */
        .nf-continue-shelf { max-width: 1180px; margin: 10px auto 6px; padding: 0 12px; }
        .nf-cs-head { display: flex; align-items: center; justify-content: space-between; gap: 8px; margin-bottom: 6px; }
        .nf-cs-title { font-size: 12px; font-weight: 800; letter-spacing: .04em; text-transform: uppercase; color: #bbb; display: inline-flex; align-items: center; gap: 6px; }
        .nf-cs-title i { color: var(--nf-accent, #ed2553); }
        .nf-cs-hide { background: transparent; border: none; color: #888; font-size: 11px; cursor: pointer; padding: 4px 8px; border-radius: 4px; }
        .nf-cs-hide:hover { color: #fff; background: rgba(255,255,255,.06); }
        .nf-cs-track { display: flex; gap: 8px; overflow-x: auto; padding-bottom: 6px; scrollbar-width: none; overscroll-behavior-x: contain; scroll-snap-type: x proximity; -webkit-overflow-scrolling: touch; }
        .nf-cs-track::-webkit-scrollbar { display: none; }
        .nf-cs-item {
            flex: 0 0 176px; display: flex; flex-direction: column; background: #1e1e1e;
            border: 1px solid #2e2e2e; border-radius: 6px; overflow: hidden;
            text-decoration: none !important; color: #eaeaea !important; scroll-snap-align: start;
            transition: border-color .12s, background .12s;
        }
        .nf-cs-item:hover { border-color: #4a4a4a; background: #252525; }
        .nf-cs-cover { display: block; aspect-ratio: 100/60; background: #262626; overflow: hidden; }
        .nf-cs-cover img { width: 100%; height: 100%; object-fit: cover; display: block; }
        .nf-cs-cover-fallback { width: 100%; height: 100%; display: flex; align-items: center; justify-content: center; color: #555; font-size: 20px; }
        .nf-cs-info { display: flex; flex-direction: column; gap: 2px; padding: 6px 8px 7px; min-width: 0; }
        .nf-cs-name { font-size: 11px; font-weight: 700; line-height: 1.3; display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden; }
        .nf-cs-progress { font-size: 10px; color: #9a9a9a; font-variant-numeric: tabular-nums; }
        .nf-cs-bar { display: block; height: 3px; background: #2c2c2c; }
        .nf-cs-bar > span { display: block; height: 100%; background: var(--nf-accent, #ed2553); }
        @media (max-width: 600px) {
            .nf-continue-shelf { padding: 0 8px; margin: 8px auto 4px; }
            .nf-cs-item { flex-basis: 150px; }
            .nf-cs-hide { min-height: var(--nf-touch); }
        }

        /* --- QUEUE QUICK ACTIONS, FILTER, PIN & HISTORY --- */
        .nf-q-search-row { display: flex; gap: 6px; padding: 6px 8px; background: #262626; border-bottom: 1px solid #181818; align-items: center; }
        .nf-q-search-input {
            flex: 1; min-width: 0; height: 28px; padding: 0 8px; background: #1a1a1a;
            border: 1px solid #3a3a3a; border-radius: 4px; color: #eaeaea; font-size: 12px;
        }
        .nf-q-search-input:focus { outline: none; border-color: #5b26ed; }
        .nf-q-extra-actions { display: flex; gap: 6px; padding: 6px 8px; background: #2b2b2b; border-bottom: 1px solid #1f1f1f; justify-content: space-between; flex-wrap: wrap; }
        .nf-q-mini-btn { cursor: pointer; font-size: 11px; color: #ddd !important; background: #3f3f3f; padding: 4px 8px; border-radius: 4px; border: none; display: inline-flex; align-items: center; gap: 4px; }
        .nf-q-mini-btn:hover { background: #525252; color: #fff !important; }
        .nf-q-status-row { display: flex; gap: 5px; padding: 7px 8px; overflow-x: auto; scrollbar-width: none; background: #222; border-bottom: 1px solid #181818; align-items: center; }
        .nf-q-status-row::-webkit-scrollbar { display: none; }
        .nf-q-status-chip { flex: none; display: inline-flex; align-items: center; gap: 4px; padding: 4px 8px; }
        .nf-q-status-count {
            display: inline-flex; align-items: center; justify-content: center;
            min-width: 15px; height: 15px; padding: 0 3px; border-radius: 999px;
            background: rgba(255,255,255,.14); color: inherit; font-size: 9px; font-weight: 800;
            font-variant-numeric: tabular-nums;
        }
        .nf-q-status-chip.is-active .nf-q-status-count { background: rgba(0,0,0,.25); }
        .nf-q-pin-btn {
            position: absolute; top: 3px; right: 3px; z-index: 6;
            background: rgba(24, 24, 24, 0.82); color: #fff; border: none; border-radius: 3px;
            width: 22px; height: 22px; display: flex; align-items: center; justify-content: center;
            font-size: 10px; cursor: pointer; opacity: 0; transition: opacity 0.14s, background 0.14s;
        }
        .queue-item:hover .nf-q-pin-btn, .queue-item:focus-within .nf-q-pin-btn { opacity: 1; }
        @media (hover: none), (pointer: coarse) { .nf-q-pin-btn { opacity: 0.88; width: 26px; height: 26px; } }
        .nf-q-pin-btn:hover { background: #b8860b; }
        .nf-q-pin-btn.is-pinned { opacity: 1; background: rgba(184, 134, 11, 0.92); color: #fff; }
        .queue-item.is-pinned .queue-id { color: #f0c75e; }
        .nf-q-top-btn {
            position: absolute; top: 3px; left: 3px; z-index: 6;
            background: rgba(24, 24, 24, 0.82); color: #fff; border: none; border-radius: 3px;
            width: 22px; height: 22px; display: flex; align-items: center; justify-content: center;
            font-size: 10px; cursor: pointer; opacity: 0; transition: opacity 0.14s, background 0.14s;
        }
        .queue-item:hover .nf-q-top-btn, .queue-item:focus-within .nf-q-top-btn { opacity: 1; }
        @media (hover: none), (pointer: coarse) { .nf-q-top-btn { opacity: 0.88; width: 26px; height: 26px; } }
        .nf-q-top-btn:hover { background: #5b26ed; }
        .nf-q-card-top-btn {
            position: absolute; top: 6px; left: 6px; z-index: 25;
            background: rgba(91, 38, 237, 0.9); color: #fff; border: none; border-radius: 4px;
            padding: 4px 7px; font-size: 11px; font-weight: 700; cursor: pointer;
            box-shadow: 0 2px 6px rgba(0,0,0,0.5);
        }
        .nf-q-card-top-btn:hover { background: #7f55f1; }
        .nf-q-page-status-row {
            background: transparent; border-bottom: none; overflow: visible;
            justify-content: center; flex-wrap: wrap;
            max-width: 820px; margin: 0 auto; padding: 2px 10px 8px;
        }
        .nf-q-card-controls {
            position: absolute; top: 6px; right: 6px; z-index: 26;
            display: flex; align-items: center; gap: 4px; flex-wrap: wrap;
            justify-content: flex-end; max-width: calc(100% - 12px);
        }
        .nf-q-card-note {
            position: absolute; left: 6px; bottom: 42px; z-index: 24;
            background: rgba(40,40,40,.92); color: #f0c75e; border-radius: 4px;
            padding: 3px 6px; font-size: 11px; line-height: 1; pointer-events: none;
            box-shadow: 0 2px 6px rgba(0,0,0,.35);
        }
        .nf-q-card-pin-btn, .nf-q-card-move-btn {
            background: rgba(24, 24, 24, 0.88); color: #fff; border: none;
            border-radius: 4px; min-width: 26px; height: 26px; padding: 0 6px;
            display: inline-flex; align-items: center; justify-content: center;
            font-size: 11px; cursor: pointer; box-shadow: 0 2px 6px rgba(0,0,0,0.5);
        }
        .nf-q-card-pin-btn:hover, .nf-q-card-move-btn:hover { background: #5b26ed; }
        .nf-q-card-pin-btn.is-pinned { background: #b8860b; }
        .gallery.nf-q-is-pinned .caption { color: #f0c75e; }

        /* --- READER LAST-PAGE AUTO-ADVANCE PROMPT --- */
        .nf-reader-end-prompt {
            position: fixed; left: 50%; bottom: calc(18px + env(safe-area-inset-bottom, 0px));
            transform: translateX(-50%); z-index: 99996;
            width: min(460px, calc(100vw - 24px)); box-sizing: border-box;
            background: rgba(24, 24, 24, 0.96); border: 1px solid #3d3d3d; border-radius: 10px;
            box-shadow: 0 12px 32px rgba(0,0,0,0.75); padding: 12px 14px; color: #eaeaea;
            display: flex; flex-direction: column; gap: 10px;
            animation: nf-range-appear 0.2s ease-out;
        }
        .nf-rep-head { display: flex; justify-content: space-between; align-items: center; gap: 8px; min-width: 0; }
        .nf-rep-head > div { flex: 1 1 auto; min-width: 0; }
        .nf-rep-title { font-size: 13px; font-weight: 800; color: #fff; display: flex; align-items: center; gap: 6px; }
        .nf-rep-sub { font-size: 12px; color: #aaa; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; max-width: 100%; }
        .nf-rep-close { flex: 0 0 auto; background: transparent; border: none; color: #888; cursor: pointer; font-size: 14px; padding: 4px; }
        .nf-rep-actions { display: flex; flex-wrap: wrap; gap: 6px; }
        .nf-rep-btn {
            flex: 1 1 auto; min-height: 36px; padding: 7px 10px; border-radius: 5px; border: none;
            background: #333; color: #fff !important; font-size: 12px; font-weight: 700;
            text-decoration: none !important; display: inline-flex; align-items: center; justify-content: center; gap: 6px; cursor: pointer;
        }
        .nf-rep-btn:hover { background: #444; }
        .nf-rep-btn-primary { background: #5b26ed; }
        .nf-rep-btn-primary:hover { background: #7446f5; }
        .nf-rep-btn-accent { background: var(--nf-accent, #ed2553); }
        .nf-rep-btn-accent:hover { background: var(--nf-accent-hover, #ff3b6a); }

        /* --- TOAST NOTIFICATION --- */
        .nf-toast {
            position: fixed; left: 50%; bottom: calc(24px + env(safe-area-inset-bottom, 0px));
            transform: translateX(-50%) translateY(16px); z-index: 1000000;
            background: #232323; color: #fff; border: 1px solid #444; border-left: 4px solid var(--nf-accent, #ed2553);
            border-radius: 6px; padding: 10px 16px; font-size: 13px; font-weight: 600;
            box-shadow: 0 8px 24px rgba(0,0,0,0.65); opacity: 0; pointer-events: none;
            transition: opacity 0.18s ease, transform 0.18s ease; max-width: calc(100vw - 24px);
        }
        .nf-toast.is-visible { opacity: 1; transform: translateX(-50%) translateY(0); }

        /* --- UNDO / BREAK BARS --- */
        #nf-undo-bar, #nf-break-bar {
            position: fixed; left: 50%; bottom: calc(78px + env(safe-area-inset-bottom, 0px));
            transform: translateX(-50%); z-index: 1000001; display: flex; align-items: center; gap: 10px;
            background: #23232b; color: #fff; border: 1px solid var(--nf-accent, #ed2553); border-radius: 8px;
            padding: 8px 10px 8px 14px; font-size: 13px; max-width: calc(100vw - 24px); box-sizing: border-box;
            box-shadow: 0 8px 24px rgba(0,0,0,0.65);
        }
        #nf-undo-bar .nf-btn, #nf-break-bar .nf-btn { min-height: 32px; padding: 4px 12px; white-space: nowrap; }

        /* --- PEEK BUTTONS (queue / history / shelf) --- */
        .nf-q-peek-btn {
            position: absolute; left: 6px; top: 32px; z-index: 15; width: 26px; height: 26px; min-height: 26px; padding: 0;
            display: inline-flex; align-items: center; justify-content: center; border: none; border-radius: 50%;
            background: rgba(16,16,22,.85); color: #fff; font-size: 11px; cursor: pointer;
        }
        .nf-q-card-peek-btn {
            background: rgba(24, 24, 24, 0.88); color: #fff; border: none; border-radius: 4px;
            min-width: 26px; height: 26px; padding: 0 6px; display: inline-flex; align-items: center; justify-content: center;
            font-size: 11px; cursor: pointer; box-shadow: 0 2px 6px rgba(0,0,0,0.5);
        }
        .nf-q-card-peek-btn:hover { background: #5b26ed; }
        .nf-hist-peek-btn {
            flex: 0 0 auto; width: 32px; height: 32px; min-height: 32px; padding: 0; border: none; border-radius: 6px;
            background: #333; color: #fff; display: inline-flex; align-items: center; justify-content: center; cursor: pointer; font-size: 13px;
        }
        .nf-hist-peek-btn:hover { background: #5b26ed; }
        .nf-cs-item { position: relative; }
        .nf-cs-peek {
            position: absolute; right: 4px; top: 4px; z-index: 5; width: 26px; height: 26px; min-height: 26px; padding: 0;
            display: inline-flex; align-items: center; justify-content: center; border: none; border-radius: 50%;
            background: rgba(16,16,22,.85); color: #fff; font-size: 11px; cursor: pointer;
        }

        /* --- SPOILER SHIELD --- */
        .queue-item.nf-spoiler-shield:not(.nf-spoiler-revealed) .cover-link img { filter: blur(7px) saturate(.55); }
        .gallery.nf-spoiler-shield:not(.nf-spoiler-revealed) .cover img { filter: blur(7px) saturate(.55); }
        .gallery.nf-spoiler-shield:not(.nf-spoiler-revealed) .caption { filter: blur(4px); }
        .nf-cs-item.nf-spoiler-shield:not(.nf-spoiler-revealed) img,
        .nf-cs-item.nf-spoiler-shield:not(.nf-spoiler-revealed) .nf-cs-name { filter: blur(4px) saturate(.6); }
        .nf-spoiler-badge {
            position: absolute; left: 6px; bottom: 6px; z-index: 20; pointer-events: none;
            background: rgba(16,16,22,.88); color: #ffd166; border: 1px solid rgba(255,209,102,.5);
            font-size: 10px; font-weight: 700; padding: 2px 7px; border-radius: 999px; letter-spacing: .04em;
        }
        .nf-cs-item .nf-spoiler-badge { bottom: auto; top: 32px; }

        /* --- FILMSTRIP BOOKMARK MARKERS --- */
        .nf-fs-thumb { position: relative; }
        .nf-fs-thumb.is-bookmarked { box-shadow: inset 0 0 0 2px var(--nf-accent, #ed2553); }
        .nf-fs-bm { position: absolute; top: 1px; right: 3px; color: #ffd166; font-size: 11px; text-shadow: 0 1px 3px #000; z-index: 2; }

        /* --- SLEEP TIMER DIM --- */
        #image-container { transition: filter .4s ease; }
        body.nf-sleep-dim #image-container { filter: brightness(.55); }

        /* --- CAPTION SCALE / LEFT DOCK / BACKUP DOT --- */
        body.nf-cap-s .gallery .caption { font-size: 12px !important; }
        body.nf-cap-l .gallery .caption { font-size: 16px !important; }
        body.nf-left-dock .queue-dock { right: auto; left: 20px; align-items: flex-start; }
        @media (max-width: 644px) { body.nf-left-dock .queue-dock { left: calc(10px + var(--nf-sar)); } }
        #nf-settings-btn { position: relative; }
        #nf-settings-btn.nf-backup-stale::after {
            content: ''; position: absolute; top: 2px; right: 2px; width: 8px; height: 8px;
            border-radius: 50%; background: #f0c75e; box-shadow: 0 0 0 2px rgba(0,0,0,.35); z-index: 3;
        }

        /* --- TAP-ZONE GHOST --- */
        #nf-tapzones { position: fixed; inset: 0; z-index: 99995; pointer-events: none; display: flex; }
        #nf-tapzones .nf-tz {
            flex: 1; display: flex; align-items: flex-start; justify-content: center; padding-top: 76px;
            font-size: 12px; font-weight: 700; color: #fff; text-shadow: 0 1px 4px #000; background: rgba(91,38,237,.30);
        }
        #nf-tapzones .nf-tz-c { background: rgba(237,37,83,.22); align-items: flex-end; padding-top: 0; padding-bottom: 96px; }

        /* --- SLEEP RING + YEAR HEATMAP --- */
        #nf-autoflip-pill { background-image: conic-gradient(var(--nf-accent, #ed2553) calc(var(--nf-sleep-pct, 100) * 1%), transparent 0); }
        .nf-heatmap-grid { display: flex; flex-wrap: wrap; gap: 2px; width: 200px; max-width: 100%; }
        .nf-heat-cell { width: 11px; height: 11px; border-radius: 2px; background: #2a2a33; flex: 0 0 auto; }

        /* --- HISTORY LIST IN MODAL --- */
        .nf-hist-item {
            display: flex; align-items: center; gap: 8px; padding: 8px;
            border-radius: 6px; background: #232323; margin-bottom: 6px; color: #eaeaea;
        }
        .nf-hist-item:hover { background: #2e2e2e; }
        .nf-hist-main {
            display: flex; align-items: center; gap: 10px; flex: 1; min-width: 0;
            text-decoration: none !important; color: inherit !important;
        }
        .nf-hist-thumb { width: 42px; height: 58px; object-fit: cover; border-radius: 4px; background: #141414; flex: none; }
        .nf-hist-meta { flex: 1; min-width: 0; }
        .nf-hist-title { font-size: 13px; font-weight: 700; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
        .nf-hist-sub { font-size: 11px; color: #999; margin-top: 2px; }
        .nf-hist-note { font-size: 11px; color: #c9b07a; margin-top: 4px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
        .nf-hist-note-btn {
            flex: none; width: 34px; height: 34px; border: none; border-radius: 6px;
            background: #3a3a3a; color: #ddd; cursor: pointer; display: inline-flex; align-items: center; justify-content: center;
        }
        .nf-hist-note-btn:hover { background: #4a4a4a; color: #fff; }
        @media (pointer: coarse) { .nf-hist-note-btn { width: var(--nf-touch); height: var(--nf-touch); } }

        .nf-page-filter-bar { display: inline-flex; align-items: center; gap: 4px; flex-wrap: wrap; }
        .nf-page-pill { background: #363636; color: #ddd; border: 1px solid #4d4d4d; border-radius: 4px; padding: 3px 7px; font-size: 11px; font-weight: 700; cursor: pointer; }
        .nf-page-pill:hover, .nf-page-pill.is-active { background: var(--nf-accent, #ed2553); border-color: var(--nf-accent, #ed2553); color: #fff; }
        .nf-index-random-btn { background: #262626; color: #eaeaea !important; border: 1px solid #3a3a3a; border-radius: 5px; padding: 7px 14px; font-size: 13px; font-weight: 700; cursor: pointer; display: inline-flex; align-items: center; gap: 6px; text-decoration: none !important; }
        .nf-index-random-btn:hover { background: #363636; color: #fff !important; }

        /* --- MOBILE ERGONOMICS V12 --- */
        :root {
            --nf-sat: env(safe-area-inset-top, 0px);
            --nf-sab: env(safe-area-inset-bottom, 0px);
            --nf-sal: env(safe-area-inset-left, 0px);
            --nf-sar: env(safe-area-inset-right, 0px);
            --nf-touch: 44px;
            /* Measured from the live nav so the hamburger stays centered if the
               site changes its native gutter width. */
            --nf-nav-gutter: 76px;
            --nf-hamburger-right: 16px;
            --nf-nav-control-y: 3px;
        }
        @media (pointer: coarse) {
            button, .btn-q-tool, .q-sort-label, .q-discover, .queue-btn-action, .queue-dock-btn,
            .btn-sse-save, .btn-sse-edit, .nf-gf-chip, .nf-gf-pages, .nf-page-pill,
            .nf-rep-btn, .ss-add, .ss-part, .nf-btn, .nf-modal-close {
                touch-action: manipulation;
                min-height: var(--nf-touch);
            }
            .queue-dock, .comments-scroll-btn { bottom: var(--nf-sab); }
            .nf-toast { bottom: calc(16px + var(--nf-sab)); }
            .nf-modal-footer {
                padding-left: calc(14px + var(--nf-sal));
                padding-right: calc(14px + var(--nf-sar));
                padding-bottom: calc(14px + var(--nf-sab));
            }
        }
        @media (max-width: 600px) {
            .nf-modal { border-radius: 14px 14px 0 0; padding-top: var(--nf-sat); }
            .nf-modal-header { padding-left: calc(16px + var(--nf-sal)); padding-right: calc(16px + var(--nf-sar)); }
            .nf-modal-footer { flex-wrap: wrap; }
            .nf-modal-footer > .nf-btn { flex: 1 1 auto; min-width: 120px; }
            .nf-footer-actions { flex: 1 1 100%; flex-wrap: wrap; justify-content: flex-end; }
            .nf-footer-actions .nf-btn { flex: 1 1 auto; min-width: 120px; }
            .nf-data-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); }
            .nf-data-grid .nf-btn { min-height: 44px; padding: 8px; font-size: 12px; gap: 5px; }
            .nf-setting-checkbox { width: 48px; height: 28px; }
            .nf-setting-checkbox::after { width: 22px; height: 22px; }
            .nf-setting-checkbox:checked::after { transform: translateX(20px); }
            .nf-setting-row { min-height: 48px; }

            .queue-toolbar { gap: 6px; }
            .queue-group { flex-wrap: nowrap; overflow-x: auto; max-width: 100%; scrollbar-width: none; }
            .btn-q-tool, .q-sort-label, .q-discover { min-height: 44px; min-width: 44px; font-size: 13px; }
            .q-discover { min-width: 120px !important; }
            #nf-qp-filter { height: 44px; font-size: 16px; }

            .nf-grid-filter-input-wrap { flex: 1 1 100%; }
            .nf-grid-filter-chips { flex-wrap: wrap; width: 100%; }
            .nf-gf-chip, .nf-gf-reset, .nf-gf-batch { flex: none; min-height: 38px; padding: 6px 10px; }
            .nf-gf-pages, .nf-gf-sort, .nf-gf-lang { flex: none; min-height: 38px; height: 38px; }
            .nf-grid-filter-clear { width: 44px; height: 44px; right: 0; }
            .nf-gf-count { flex: none; margin-left: auto; }

            body.nf-sheet-open .nf-toast,
            body.nf-queue-sheet-open .nf-toast,
            body.nf-end-prompt-open .nf-toast {
                top: calc(8px + var(--nf-sat));
                bottom: auto;
            }
        }
        @media (max-width: 360px) {
            .nf-data-grid { grid-template-columns: 1fr; }
            .nf-stats-hero, .nf-stats-grid, .nf-stats-goals-cards { grid-template-columns: 1fr; }
        }
        @media (max-width: 644px) {
            nav #hamburger {
                position: absolute !important;
                top: var(--nf-nav-control-y, 3px);
                right: var(--nf-hamburger-right, 16px);
                transform: none;
                float: none !important;
                margin: 0 !important;
                display: inline-flex !important;
                flex-direction: column;
                align-items: center;
                justify-content: center;
                box-sizing: border-box;
                width: var(--nf-touch);
                height: var(--nf-touch);
                padding: 0;
                border-radius: 8px;
                touch-action: manipulation;
            }
            nav #hamburger .line { width: min(22px, calc(var(--nf-touch) - 12px)); max-width: 70%; margin: 3px 0; }
            nav #hamburger:focus-visible { outline: 2px solid var(--nf-accent, #ed2553); outline-offset: 2px; }
        }
        @media (max-width: 600px), (pointer: coarse) {
            .nf-dock-backdrop {
                display: block; position: fixed; inset: 0; z-index: 159; background: rgba(0,0,0,.55);
                opacity: 0; visibility: hidden; transition: opacity .18s ease, visibility 0s linear .18s;
            }
            .nf-dock-backdrop.is-visible { opacity: 1; visibility: visible; transition: opacity .18s ease; }
            .queue-dock { bottom: 0; right: 0; left: 0; align-items: stretch; padding: 0; }
            .queue-panel {
                position: fixed; left: 0; right: 0; bottom: var(--nf-sab); margin: 0;
                width: auto; max-width: none; border-radius: 14px 14px 0 0; box-sizing: border-box;
                padding-left: var(--nf-sal); padding-right: var(--nf-sar);
                max-height: min(72dvh, 620px); display: flex; flex-direction: column;
                transform: translateY(105%); transition: transform .22s ease-out, opacity .18s ease;
            }
            .queue-panel::before { content: ''; width: 36px; height: 4px; border-radius: 999px; background: rgba(255,255,255,.24); margin: 8px auto 0; flex: none; }
            .queue-panel.is-visible { transform: translateY(0); }
            .queue-list { flex: 1 1 auto; min-height: 0; max-height: none; touch-action: pan-y; }
            .queue-toggle-btn { align-self: flex-end; margin: 0 calc(10px + var(--nf-sar)) calc(10px + var(--nf-sab)) 0 !important; padding: 0; z-index: 161; }

            .nh-context-menu.is-sheet {
                bottom: 8px !important;
                max-height: min(78dvh, calc(100dvh - var(--nf-sat) - 16px - var(--nf-sab)));
                padding-bottom: calc(8px + var(--nf-sab));
            }
            .nh-context-menu.is-sheet .nh-cm-sheet-header { position: sticky; top: 0; z-index: 2; background: #1f1f1f; }
            .nh-context-menu.is-sheet .nh-cm-footer { position: sticky; bottom: 0; z-index: 2; background: #1f1f1f; }
            .nh-cm-quick { display: none; }
            .nh-context-menu.is-sheet .nh-cm-quick {
                display: grid; grid-template-columns: repeat(3, 1fr); gap: 6px; padding: 8px 12px;
            }
            .nh-cm-quick button {
                min-height: 46px; border: 0; border-radius: 8px; background: #333;
                color: #fff; font-size: 13px; font-weight: 700; cursor: pointer;
            }
            .nh-cm-quick button:active { background: var(--nf-accent, #ed2553); }

            body.nf-sheet-open .nf-toast,
            body.nf-queue-sheet-open .nf-toast,
            body.nf-end-prompt-open .nf-toast {
                top: calc(8px + var(--nf-sat));
                bottom: auto;
            }

            body.nf-is-reader:not(.nf-reader-theater) .reader-bar:last-of-type {
                position: relative;
                display: flex; flex-wrap: wrap; align-items: center; row-gap: 0; column-gap: 8px;
                justify-content: flex-start;
            }
            body.nf-is-reader:not(.nf-reader-theater) .reader-bar:last-of-type .reader-buttons-left { order: 1; flex: 0 0 auto; align-self: center; }
            body.nf-is-reader:not(.nf-reader-theater) .reader-bar:last-of-type .reader-pagination { order: 2; position: static !important; left: auto !important; transform: none !important; flex: 1 1 auto; min-width: 0; justify-content: center; align-self: center; }
            body.nf-is-reader:not(.nf-reader-theater) .reader-bar:last-of-type .nf-reader-menu-toggle {
                order: 3; flex: 0 0 auto; align-self: center;
                display: inline-flex; align-items: center; justify-content: center;
                min-width: 36px; min-height: 0; padding: 6px 10px;
                border-radius: 6px; background: transparent; color: #eaeaea; font-size: 15px; cursor: pointer;
            }
            body.nf-is-reader:not(.nf-reader-theater) .reader-bar:last-of-type .nf-reader-menu-toggle.is-open {
                background: #2f2f2f; color: #fff;
            }
            body.nf-is-reader:not(.nf-reader-theater) .reader-bar:last-of-type .nf-reader-menu-toggle.has-auto {
                color: #4ade80;
            }
            body.nf-is-reader:not(.nf-reader-theater) .reader-bar:last-of-type .reader-buttons-right {
                order: 4; flex: 1 1 100% !important; width: auto !important; align-self: center;
                justify-content: center !important; padding-top: 6px; border-top: 1px solid #2e2e2e;
                gap: 6px; flex-wrap: wrap; display: none !important;
            }
            body.nf-is-reader:not(.nf-reader-theater) .reader-bar:last-of-type.nf-reader-tools-open .reader-buttons-right {
                display: flex !important;
            }

            .reader-bar:last-of-type .reader-buttons-right .btn { min-width: 44px; min-height: 44px; }
            .nf-reader-jump { display: inline-flex; align-items: center; gap: 4px; }
            .nf-reader-jump input {
                width: 64px; height: 44px; min-height: 44px; border-radius: 5px; border: 1px solid #555;
                background: #2b2b2b; color: #fff; text-align: center; font-size: 16px;
            }
            .nf-reader-jump button {
                height: 44px; min-height: 44px; min-width: 44px; border-radius: 5px; border: 0;
                background: #5b26ed; color: #fff; font-weight: 700; cursor: pointer;
            }

            .nh-ss-quickrail {
                display: flex; gap: 6px; overflow-x: auto; scrollbar-width: none;
                -webkit-overflow-scrolling: touch; padding: 6px 12px calc(6px + var(--nf-sab));
                padding-left: calc(12px + var(--nf-sal)); padding-right: calc(12px + var(--nf-sar));
                background: #181818;
            }
            .nh-ss-quickrail button {
                flex: none; min-height: 40px; padding: 0 12px; border: 0; border-radius: 999px;
                background: #333; color: #ddd; font-size: 12px; font-weight: 700; cursor: pointer;
            }
            .nh-ss-quickrail:empty { display: none; }
        }

        .nf-reader-menu-toggle {
            display: inline-flex; align-items: center; justify-content: center;
            min-width: 36px; min-height: 36px; padding: 0 8px; border-radius: 5px;
            background: transparent; color: #eaeaea; cursor: pointer; margin-left: auto;
        }
        .nf-reader-menu-toggle.is-open { background: #2f2f2f; color: #fff; }
        .nf-reader-menu-toggle.has-auto { color: #4ade80; }
        body.nf-is-reader .reader-bar:last-of-type.nf-reader-tools-open { flex-wrap: wrap !important; height: auto !important; padding-bottom: 8px !important; row-gap: 6px; }
        body.nf-is-reader .reader-bar:last-of-type:not(.nf-reader-tools-open) .reader-buttons-right { display: none !important; }
        .nf-reader-tools-drawer { display: none; }
        .reader-bar.nf-reader-tools-open .nf-reader-tools-drawer { display: flex; flex-wrap: wrap; gap: 6px; width: 100%; padding-top: 6px; }
        body.nf-is-reader .reader-bar:last-of-type.nf-reader-tools-open .reader-buttons-right { display: flex !important; flex-wrap: wrap; gap: 6px; justify-content: center; width: 100%; padding-top: 6px; border-top: 1px solid #2e2e2e; }
        /* --- QOL BUNDLE CSS --- */
        body.nf-privacy-blur .gallery a.cover img,
        body.nf-privacy-blur #cover img,
        body.nf-privacy-blur .queue-item img,
        body.nf-privacy-blur .nf-cs-cover img,
        body.nf-privacy-blur .nf-hist-thumb,
        body.nf-privacy-blur #thumbnail-container img,
        body.nf-privacy-blur .thumb-container img {
            filter: blur(16px); transition: filter 0.16s ease;
        }
        body.nf-privacy-blur .gallery:hover a.cover img,
        body.nf-privacy-blur .gallery.touch-active a.cover img,
        body.nf-privacy-blur #cover:hover img,
        body.nf-privacy-blur .queue-item:hover img,
        body.nf-privacy-blur .nf-cs-item:hover .nf-cs-cover img,
        body.nf-privacy-blur .nf-hist-item:hover .nf-hist-thumb,
        body.nf-privacy-blur #thumbnail-container .thumb-container:hover img,
        body.nf-privacy-blur .gallerythumb:hover img {
            filter: none;
        }
        .gallery { position: relative; }
        .nf-lang-badge {
            position: absolute; top: 6px; left: 6px; z-index: 65;
            padding: 2px 5px; border-radius: 3px; background: rgba(15, 15, 15, 0.84);
            color: #e5e5e5; font-size: 10px; font-weight: 800; letter-spacing: 0.03em;
            border: 1px solid rgba(255,255,255,0.16); pointer-events: none; line-height: 1.2;
        }
        body:not(.nf-lang-badges) .nf-lang-badge { display: none !important; }
        .nf-lang-badge.lang-en { color: #93c5fd; border-color: rgba(147,197,253,0.35); }
        .nf-lang-badge.lang-jp { color: #fda4af; border-color: rgba(253,164,175,0.35); }
        .nf-lang-badge.lang-cn { color: #fde047; border-color: rgba(253,224,71,0.35); }
        #nf-reader-dimmer {
            position: fixed; inset: 0; background: #000; pointer-events: none; z-index: 99990;
            display: none;
        }
        .nf-long-strip-img {
            display: block; max-width: 100%; height: auto; margin: var(--nf-strip-gap, 6px) auto 0;
            content-visibility: auto; contain-intrinsic-size: auto 900px;
        }
        body.nf-is-reader.nf-reader-amoled,
        body.nf-is-reader.nf-reader-amoled #content,
        body.nf-is-reader.nf-reader-amoled #image-container {
            background: #000 !important;
        }
        body.nf-is-reader.nf-reader-filter-grayscale #image-container img, body.nf-is-reader.nf-reader-filter-grayscale #image-container .nf-gl-view { filter: grayscale(100%); }
        body.nf-is-reader.nf-reader-filter-sepia #image-container img, body.nf-is-reader.nf-reader-filter-sepia #image-container .nf-gl-view { filter: sepia(65%) brightness(0.95); }
        body.nf-is-reader.nf-reader-filter-soft #image-container img, body.nf-is-reader.nf-reader-filter-soft #image-container .nf-gl-view { filter: contrast(0.88) brightness(0.95); }
        #nf-reader-progress-bar {
            position: fixed; top: 0; left: 0; height: 2px; width: 0%;
            background: var(--nf-accent, #ed2553); z-index: 99992; pointer-events: none;
            transition: width 0.2s ease; display: none;
        }
        .btn-reader-cache-all.is-caching { background: #1d4ed8 !important; color: #fff !important; }
        .btn-reader-cache-all.is-done { background: #166534 !important; color: #fff !important; }
        .nf-hist-search-wrap { padding: 10px 14px 4px; background: var(--nf-bg); border-bottom: 1px solid #2c2c2c; }
        .nf-hist-search {
            width: 100%; height: 34px; padding: 0 10px; border-radius: 5px;
            border: 1px solid #3c3c3c; background: #242424; color: #eee; font-size: 13px;
        }
        .nf-gallery-rating { display: inline-flex; align-items: center; gap: 3px; }
        .nf-star-btn {
            background: transparent; border: 0; color: #555; cursor: pointer;
            font-size: 15px; padding: 2px; line-height: 1;
        }
        .nf-star-btn.is-on { color: #facc15; }
        .nf-q-rating-badge {
            position: absolute; bottom: 4px; right: 4px; z-index: 6;
            padding: 1px 4px; border-radius: 3px; background: rgba(20,20,20,0.88);
            color: #facc15; font-size: 9px; font-weight: 800; pointer-events: none;
        }
        body.nf-is-reader:not(.nf-reader-theater):not(.nf-reader-fit-original) #image-container img:not(.nf-spread-companion), body.nf-is-reader:not(.nf-reader-theater):not(.nf-reader-fit-original) #image-container .nf-gl-view {
            max-width: var(--nf-reader-max-w, 100%) !important;
        }
        .gallery.nf-page-filtered-dim { opacity: 0.22; filter: grayscale(70%); transition: opacity 0.18s; }
        .gallery.nf-page-filtered-dim:hover { opacity: 0.92; filter: none; }
        #nf-reader-filmstrip {
            display: none; width: 100%; box-sizing: border-box; overflow-x: auto; gap: 6px; padding: 6px 4px;
            scrollbar-width: none; border-top: 1px solid #2e2e2e; order: 5;
            grid-column: 1 / -1; grid-row: 3;
        }
        #nf-reader-filmstrip.is-open { display: flex; }
        .nf-fs-thumb {
            flex: 0 0 auto; display: flex; flex-direction: column; align-items: center; gap: 2px;
            text-decoration: none !important; color: #bbb !important; font-size: 10px; font-weight: 700;
            padding: 2px; border-radius: 4px; border: 2px solid transparent;
        }
        .nf-fs-thumb.is-current { border-color: var(--nf-accent, #ed2553); color: #fff !important; }
        .nf-fs-thumb img { width: 44px; height: 62px; object-fit: cover; border-radius: 3px; background: #141414; }
        .btn-reader-filmstrip.is-active { background: var(--nf-accent, #ed2553) !important; color: #fff !important; }
        .nf-save-taxonomy-btn {
            display: inline-flex; align-items: center; gap: 5px; margin-left: 10px;
            padding: 4px 10px; border-radius: 6px; border: 1px solid #444;
            background: #252525; color: #eee; font-size: 12px; font-weight: 700; cursor: pointer; vertical-align: middle;
        }
        .nf-save-taxonomy-btn:hover { background: var(--nf-accent, #ed2553); border-color: var(--nf-accent, #ed2553); color: #fff; }
        .nf-q-tag-pick {
            height: 30px; padding: 0 8px; border-radius: 4px; border: 1px solid #3c3c3c;
            background: #262626; color: #eee; font-size: 12px; cursor: pointer;
        }
        .nf-q-tag-pick:hover { background: var(--nf-accent, #ed2553); border-color: var(--nf-accent, #ed2553); }
        .nf-stats-tags { display: flex; flex-wrap: wrap; gap: 6px; margin-top: 8px; }
        .nf-stats-tag-chip {
            display: inline-flex; align-items: center; gap: 5px; padding: 4px 9px;
            border-radius: 999px; background: #262626; border: 1px solid #3b3b3b;
            color: #eaeaea !important; font-size: 12px; font-weight: 600; text-decoration: none !important;
        }
        .nf-stats-tag-chip:hover { border-color: var(--nf-accent, #ed2553); color: #fff !important; }
        .nf-shortcut-row { display: flex; justify-content: space-between; align-items: center; padding: 7px 0; border-bottom: 1px solid #2b2b2b; font-size: 13px; }
        .nf-kbd {
            display: inline-block; padding: 2px 7px; border-radius: 4px; background: #2b2b2b;
            border: 1px solid #4a4a4a; color: #fff; font-family: monospace; font-size: 12px; font-weight: 700;
        }
        #image-container.nf-spread-active {
            display: flex !important; justify-content: center; align-items: center; gap: 6px; flex-wrap: nowrap;
        }
        #image-container.nf-spread-active.nf-spread-rtl { flex-direction: row-reverse; }
        #image-container.nf-spread-active img { max-width: 49% !important; max-height: 92vh !important; width: auto !important; height: auto !important; object-fit: contain; }
        .btn-reader-spread.is-active,
        .btn-reader-autoscroll.is-playing,
        .btn-reader-bookmark.is-saved,
        .nf-gf-batch.is-active { background: var(--nf-accent, #ed2553) !important; color: #fff !important; border-color: var(--nf-accent, #ed2553) !important; }
        .nf-gf-batch { background: #282828; color: #ccc; border: 1px solid #3a3a3a; border-radius: 4px; padding: 4px 9px; font-size: 11px; font-weight: 700; cursor: pointer; }
        .gallery.nf-batch-selected { outline: 3px solid var(--nf-accent, #ed2553) !important; outline-offset: -3px; }
        .gallery.nf-batch-selected::after {
            content: '✓'; position: absolute; top: 6px; right: 6px; z-index: 80;
            width: 22px; height: 22px; border-radius: 50%; background: var(--nf-accent, #ed2553); color: #fff;
            font-size: 13px; font-weight: 900; display: flex; align-items: center; justify-content: center;
        }
        .nf-batch-bar {
            position: fixed; left: 50%; bottom: calc(18px + env(safe-area-inset-bottom, 0px));
            transform: translateX(-50%); z-index: 99995;
            display: flex; align-items: center; gap: 8px; padding: 8px 12px;
            background: rgba(24,24,24,0.96); border: 1px solid #444; border-radius: 10px;
            box-shadow: 0 8px 24px rgba(0,0,0,0.7); color: #fff; font-size: 13px; font-weight: 700;
        }
        .nf-similar-badge {
            position: absolute; bottom: 3px; left: 3px; z-index: 65;
            padding: 2px 6px; border-radius: 4px; background: rgba(120, 53, 15, 0.9);
            color: #fde68a; font-size: 10px; font-weight: 800; pointer-events: none;
        }
        body:not(.nf-similar-badges) .nf-similar-badge { display: none !important; }
        .nf-q-folder-row { padding: 6px 10px 0; display: flex; gap: 6px; align-items: center; }
        .nf-q-folder-select { flex: 1; height: 30px; background: #262626; border: 1px solid #3c3c3c; border-radius: 4px; color: #eee; font-size: 12px; padding: 0 6px; }
        .nf-q-folder-pill {
            position: absolute; bottom: 4px; left: 4px; z-index: 6;
            padding: 1px 5px; border-radius: 3px; background: rgba(91, 38, 237, 0.9);
            color: #fff; font-size: 9px; font-weight: 800; cursor: pointer; border: 0;
        }
        .nh-cm-explore-row { display: flex; align-items: center; justify-content: space-between; gap: 4px; }
        .nh-cm-explore-row .nh-cm-explore-link { flex: 1; min-width: 0; }
        .nh-cm-blk-btn {
            flex: 0 0 auto; background: transparent; border: 0; color: #aaa; cursor: pointer;
            padding: 6px 8px; font-size: 12px; border-radius: 4px;
        }
        .nh-cm-blk-btn:hover { color: #f87171; background: rgba(248,113,113,0.12); }
        .nf-load-more-wrap { display: flex; justify-content: center; margin: 14px auto; }
        .nf-load-more-btn {
            padding: 10px 22px; border-radius: 8px; border: 1px solid #444;
            background: #252525; color: #fff; font-size: 14px; font-weight: 700; cursor: pointer;
        }
        .nf-load-more-btn:hover { background: var(--nf-accent, #ed2553); border-color: var(--nf-accent, #ed2553); }
        .nf-gallery-bookmarks { display: flex; flex-wrap: wrap; gap: 6px; margin-top: 8px; }
        .nf-gb-pill {
            display: inline-flex; align-items: center; gap: 5px; padding: 4px 9px;
            background: #262626; border: 1px solid #444; border-radius: 999px;
            color: #fde047 !important; font-size: 12px; font-weight: 700; text-decoration: none !important;
        }
        .nf-img-retry-btn {
            display: inline-flex; align-items: center; justify-content: center; gap: 8px;
            margin: 24px auto; padding: 12px 18px; border-radius: 8px; border: 1px solid #555;
            background: #2b2b2b; color: #fff; font-size: 14px; font-weight: 700; cursor: pointer;
        }
        .nf-img-retry-btn:hover { background: #3b3b3b; }
        .btn-reader-strip.is-active { background: #5b26ed !important; color: #fff !important; }
        .queue-privacy-btn.is-active { background: var(--nf-accent, #ed2553) !important; color: #fff !important; }
        .nf-search-chips-bar {
            display: flex; flex-wrap: wrap; align-items: center; gap: 6px;
            max-width: 1180px; margin: 6px auto 8px; padding: 6px 12px;
        }
        .nf-sq-chip {
            display: inline-flex; align-items: center; gap: 5px;
            background: #252525; border: 1px solid #3c3c3c; border-radius: 999px;
            padding: 3px 8px 3px 10px; font-size: 12px; color: #e5e5e5;
        }
        .nf-sq-chip.is-neg { background: #3b1c22; border-color: #7f1d1d; color: #fecaca; }
        .nf-sq-flip { background: transparent; border: 0; color: inherit; cursor: pointer; font-size: 12px; font-weight: 600; padding: 0; }
        .nf-sq-del { background: transparent; border: 0; color: #999; cursor: pointer; font-size: 12px; padding: 0 2px; line-height: 1; }
        .nf-sq-del:hover { color: #fff; }
        .nf-back-to-top {
            position: fixed; left: 12px; bottom: calc(58px + env(safe-area-inset-bottom, 0px));
            z-index: 154; width: 42px; height: 42px; border-radius: 50%; border: 1px solid #444;
            background: rgba(26, 26, 26, 0.92); color: #fff; font-size: 15px;
            display: none; align-items: center; justify-content: center; cursor: pointer;
            box-shadow: 0 4px 12px rgba(0,0,0,0.45);
        }
        .nf-back-to-top.is-visible { display: inline-flex; }
        .nf-back-to-top:hover { background: var(--nf-accent, #ed2553); border-color: var(--nf-accent, #ed2553); }
        .nf-reader-auto-wrap { display: inline-flex; align-items: center; gap: 4px; margin-right: 5px; }
        .btn-reader-auto.is-playing { background: #166534 !important; color: #fff !important; }
        .nf-reader-auto-sec {
            height: 30px; padding: 0 6px; border: 1px solid #555; border-radius: 5px;
            background: #2b2b2b; color: #eee; font-size: 12px; font-weight: 600;
        }
        body.nf-reader-fit-height #image-container img,
        body.nf-reader-fit-height section#image-container img, body.nf-reader-fit-height #image-container .nf-gl-view {
            max-height: calc(100vh - 56px) !important; max-height: calc(100dvh - 56px) !important;
            width: auto !important; max-width: 100% !important; object-fit: contain;
        }
        body.nf-reader-fit-width #image-container img,
        body.nf-reader-fit-width section#image-container img, body.nf-reader-fit-width #image-container .nf-gl-view {
            width: 100% !important; max-width: 100% !important; height: auto !important; max-height: none !important;
        }
        body.nf-reader-fit-original #image-container img,
        body.nf-reader-fit-original section#image-container img, body.nf-reader-fit-original #image-container .nf-gl-view {
            width: auto !important; max-width: none !important; height: auto !important; max-height: none !important;
        }

        /* --- MOBILE BUTTON POLISH V20 --- */
        @media (max-width: 600px), (pointer: coarse) {
            .reader-bar .reader-buttons-left { flex: 0 0 auto; align-self: center; }
            .reader-bar .reader-pagination {
                position: static !important; left: auto !important; transform: none !important;
                flex: 1 1 auto; min-width: 0; justify-content: center; align-self: center;
            }

            .reader-bar .reader-buttons-left a,
            .reader-bar .reader-pagination a,
            .reader-bar .page-number,
            .reader-bar .reader-buttons-right button,
            .reader-bar .reader-buttons-right a {
                display: inline-flex; align-items: center; justify-content: center;
                min-width: var(--nf-touch); min-height: var(--nf-touch);
            }
            .reader-bar .reader-buttons-right { align-self: center; gap: 6px; flex-wrap: wrap; }
            .reader-bar .btn { margin-right: 0 !important; }
            .reader-bar .nf-reader-jump input,
            .reader-bar .nf-reader-auto-sec { min-height: var(--nf-touch); font-size: 13px; }

            .search-saved-trigger { left: 0; top: var(--nf-nav-control-y, 3px); width: var(--nf-touch); height: var(--nf-touch); }
            form.search { padding-right: var(--nf-touch); position: relative !important; }
            form.search input { height: var(--nf-touch); margin-top: var(--nf-nav-control-y, 3px); padding-left: 3em; padding-right: calc(var(--nf-touch) + 8px); }
            form.search .btn.btn-square {
                display: inline-block; vertical-align: top;
                width: var(--nf-touch); height: var(--nf-touch);
                margin: var(--nf-nav-control-y, 3px) calc(-1 * var(--nf-touch)) 0 0; line-height: var(--nf-touch);
            }
            form.search .ac-clear {
                right: calc(var(--nf-touch) + 8px);
                top: var(--nf-nav-control-y, 3px);
                width: var(--nf-touch); height: var(--nf-touch);
                min-width: var(--nf-touch); min-height: var(--nf-touch);
                align-items: center; justify-content: center;
                transform: none;
            }
            nav.nf-has-lang-pill form.search .ac-clear { right: calc((var(--nf-touch) * 2) + 8px); }

            #info .buttons, #info-block .buttons,
            #info .btn-group, #info-block .btn-group {
                display: flex !important; flex-wrap: wrap; align-items: center;
                justify-content: flex-start; max-width: 100%;
            }
            .btn-resume-read, .btn-queue-add, .btn-tag-selector, .btn-tag-search, .btn-tag-blacklist,
            #info .buttons .btn, #info-block .buttons .btn,
            #info .btn-group .btn, #info-block .btn-group .btn {
                display: inline-flex; align-items: center; justify-content: center; gap: 5px;
                flex: 0 1 auto; box-sizing: border-box;
                width: auto; min-width: min(120px, 100%); max-width: 100%;
                min-height: var(--nf-touch); height: auto;
                padding: 6px 10px; margin: 3px; line-height: 1.15; font-size: 13px;
                white-space: normal; overflow: visible; overflow-wrap: anywhere; text-overflow: clip;
            }

            .nf-pag-fallback a,
            .nf-index-random-btn,
            .queue-btn-action {
                display: inline-flex; align-items: center; justify-content: center;
                min-height: var(--nf-touch); touch-action: manipulation;
            }
            .nf-pag-fallback a { min-width: var(--nf-touch); padding: 8px 10px; }
            .nf-index-random-btn { padding: 8px 14px; }
            .queue-btn-action { padding: 8px 12px; }
            .nf-hist-item { min-height: var(--nf-touch); touch-action: manipulation; }
            .nh-context-menu.is-sheet .nh-cm-submenu .nh-cm-item { min-height: var(--nf-touch); }
            .nh-ss-quickrail button { min-height: var(--nf-touch); }

            .nf-q-top-btn, .nf-q-pin-btn {
                width: var(--nf-touch); height: var(--nf-touch);
                border-radius: 8px; font-size: 13px; opacity: 0.92;
            }
            .nf-q-card-top-btn {
                display: inline-flex; align-items: center; justify-content: center;
                min-width: var(--nf-touch); min-height: var(--nf-touch);
                padding: 0 10px; font-size: 12px;
            }
            .nf-q-card-pin-btn, .nf-q-card-move-btn {
                min-width: var(--nf-touch); height: var(--nf-touch); font-size: 13px;
            }
            .nf-q-card-controls { top: 6px; right: 6px; }
            .nf-range-reset {
                width: var(--nf-touch); height: var(--nf-touch); min-width: var(--nf-touch);
            }
            .nf-setting-select, .nf-setting-input { height: var(--nf-touch); }

            body.nf-is-reader:not(.nf-reader-theater) .nf-dock-backdrop { z-index: 999960; }
            body.nf-is-reader:not(.nf-reader-theater) .queue-dock { z-index: 999961; }
        }
        @media (max-width: 380px) {
            .reader-bar .btn-fullscreen-custom,
            .reader-bar .btn-copy-page-link,
            .reader-bar .btn-next-queue,
            .reader-bar .btn-random-fav { font-size: 0; padding: 0 10px; }
            .reader-bar .btn-fullscreen-custom i,
            .reader-bar .btn-copy-page-link i,
            .reader-bar .btn-next-queue i,
            .reader-bar .btn-random-fav i { font-size: 14px; }
        }
        .nh-cm-backdrop { z-index: 999970; }
        .nh-context-menu { z-index: 999971; }
        .nh-cm-submenu { z-index: 999972; }
        @media (pointer: coarse) {
            .nf-btn:active:not(:disabled),
            .nf-gf-chip:active, .nf-gf-reset:active,
            .nf-page-pill:active, .nf-index-random-btn:active,
            .nf-rep-btn:active, .nf-q-mini-btn:active,
            .queue-btn-action:active, .queue-dock-btn:active:not(:disabled),
            .btn-q-tool:active, .q-discover:active,
            .btn-sse-save:active, .btn-sse-edit:active,
            .ss-part:active, .reader-bar .btn:active {
                filter: brightness(1.18);
            }
            .nf-gf-chip:focus-visible, .nf-gf-reset:focus-visible,
            .nf-page-pill:focus-visible, .nf-index-random-btn:focus-visible,
            .nf-pag-fallback a:focus-visible, .nh-cm-item:focus-visible,
            .nf-resume-badge:focus-visible, .queue-btn-action:focus-visible,
            .reader-bar a:focus-visible, .reader-bar button:focus-visible {
                outline: 2px solid var(--nf-accent, #ed2553); outline-offset: 2px;
            }
        }
        @media (max-width: 600px), (pointer: coarse) {
            body.nf-is-reader .reader-bar:first-of-type { position: relative !important; }
            body.nf-is-reader .reader-bar:first-of-type .reader-pagination {
                position: absolute !important; left: 50% !important; top: 50%;
                transform: translate(-50%, -50%) !important; flex: 0 0 auto !important;
                min-width: 0; justify-content: center;
            }
            body.nf-is-reader .reader-bar:first-of-type .reader-buttons-left,
            body.nf-is-reader .reader-bar:first-of-type .reader-buttons-right { flex: 0 0 auto; }

            body.nf-is-reader:not(.nf-reader-theater) .reader-bar:last-of-type {
                display: grid !important;
                grid-template-columns: 1fr auto 1fr;
                grid-template-rows: auto;
                align-items: center; justify-content: stretch;
                column-gap: 8px; row-gap: 0;
            }
            body.nf-is-reader:not(.nf-reader-theater) .reader-bar:last-of-type.nf-reader-tools-open {
                grid-template-rows: auto auto;
                row-gap: 6px;
                padding-bottom: 6px !important;
            }
            body.nf-is-reader:not(.nf-reader-theater) .reader-bar:last-of-type .reader-buttons-left {
                grid-column: 1; grid-row: 1; justify-self: start;
            }
            body.nf-is-reader:not(.nf-reader-theater) .reader-bar:last-of-type .reader-pagination {
                grid-column: 2; grid-row: 1; justify-self: center;
                flex: 0 0 auto !important; min-width: 0;
            }
            body.nf-is-reader:not(.nf-reader-theater) .reader-bar:last-of-type .nf-reader-menu-toggle {
                grid-column: 3; grid-row: 1; justify-self: end;
            }
            body.nf-is-reader:not(.nf-reader-theater) .reader-bar:last-of-type .reader-buttons-right {
                grid-column: 1 / -1; grid-row: 2; justify-self: center;
                width: auto !important;
            }
        }
        @media (prefers-reduced-motion: reduce) {
            .nf-toast, .nf-modal, .nf-modal-overlay, .queue-panel, .queue-list .queue-item,
            .nh-context-menu, .nh-cm-backdrop, .nf-dock-backdrop, .saved-search-extension,
            .nf-grid-filter-bar, .inline-preview-ui, .nf-reader-end-prompt,
            .nf-sub-row, .nf-range-row, .q-discover {
                animation-duration: 0.01ms !important;
                animation-iteration-count: 1 !important;
                transition-duration: 0.01ms !important;
                scroll-behavior: auto !important;
            }
        }

        /* === Light & Extreme Features CSS (v56) === */
        .nf-code-pill { position: absolute; bottom: 26px; left: 4px; z-index: 16; background: rgba(12,12,14,.86); color: #ddd; border: 1px solid rgba(255,255,255,.16); border-radius: 5px; font-size: 9.5px; font-weight: 700; padding: 1px 5px; cursor: pointer; line-height: 1.3; }
        .nf-code-pill:hover, .nf-code-pill:active { background: var(--nf-accent, #ed2553); color: #fff; border-color: transparent; }
        .nf-readtime-pill { position: absolute; bottom: 26px; right: 4px; z-index: 15; background: rgba(12,12,14,.82); color: #bbb; border-radius: 5px; font-size: 9px; font-weight: 700; padding: 1px 4px; pointer-events: none; }
        .nf-bl-reason { position: absolute; top: 50%; left: 50%; transform: translate(-50%,-50%); z-index: 18; background: rgba(18,18,22,.92); color: #ff8a9e; border: 1px solid rgba(237,37,83,.45); border-radius: 6px; padding: 4px 8px; font-size: 10.5px; font-weight: 700; max-width: 90%; text-align: center; pointer-events: none; }
        .nf-recent-searches { display: flex; flex-wrap: wrap; gap: 6px; padding: 6px 8px; background: rgba(20,20,24,.96); border: 1px solid #333; border-radius: 8px; margin-top: 6px; max-width: 560px; }
        .nf-recent-chip { background: #26262c; color: #ddd; border: 1px solid #3c3c44; border-radius: 999px; font-size: 11.5px; padding: 3px 10px; cursor: pointer; display: inline-flex; align-items: center; gap: 5px; }
        .nf-recent-chip:hover { border-color: var(--nf-accent, #ed2553); color: #fff; }
        .nf-scrubber-pop { position: fixed; left: 50%; bottom: 68px; transform: translateX(-50%); z-index: 99995; background: rgba(18,18,22,.96); color: #eee; border: 1px solid #383842; border-radius: 12px; padding: 10px 14px; width: min(92vw, 360px); box-shadow: 0 12px 30px rgba(0,0,0,.6); display: flex; flex-direction: column; gap: 6px; }
        .nf-scrubber-pop input[type="range"] { width: 100%; accent-color: var(--nf-accent, #ed2553); }
        .nf-brightness-hud { position: fixed; left: 18px; top: 50%; transform: translateY(-50%); z-index: 99996; background: rgba(16,16,20,.9); color: #fff; border: 1px solid #3a3a44; border-radius: 10px; padding: 10px 12px; font-size: 13px; font-weight: 800; pointer-events: none; }
        #nf-strip-page-pill { position: fixed; right: 14px; bottom: calc(70px + var(--nf-sab)); z-index: 99991; background: rgba(16,16,20,.86); color: #f0f0f0; border: 1px solid rgba(255,255,255,.15); border-radius: 999px; padding: 4px 10px; font-size: 11.5px; font-weight: 800; pointer-events: none; opacity: 0; transition: opacity .2s ease; }
        #nf-strip-page-pill.visible { opacity: 1; }
        .nf-rate-next-row { display: flex; align-items: center; justify-content: center; gap: 6px; margin: 8px 0 4px; flex-wrap: wrap; }
        .nf-rate-star-btn { background: #26262d; color: #bbb; border: 1px solid #3d3d46; border-radius: 8px; padding: 5px 9px; font-size: 13px; cursor: pointer; font-weight: 700; }
        .nf-rate-star-btn.is-lit { color: #fbbf24; border-color: #fbbf24; background: rgba(251,191,36,.12); }
        .nf-sequel-banner { display: flex; align-items: center; justify-content: space-between; gap: 10px; background: rgba(var(--nf-accent-rgb, 237,37,83), .12); border: 1px solid rgba(var(--nf-accent-rgb, 237,37,83), .45); color: #f2f2f2; border-radius: 10px; padding: 9px 12px; margin: 10px 0; font-size: 12.5px; flex-wrap: wrap; }
        .nf-sequel-banner a { color: var(--nf-accent, #ed2553); font-weight: 800; text-decoration: underline; }
        .nf-gf-preset-row { display: flex; flex-wrap: wrap; gap: 5px; width: 100%; align-items: center; }
        .nf-gf-chip.nf-gf-mini { padding: 3px 8px; font-size: 11px; }
        .nf-translate-bubble { position: absolute; z-index: 99994; background: rgba(16,16,20,.94); color: #fff; border: 1px solid var(--nf-accent, #ed2553); border-radius: 10px; padding: 8px 10px; font-size: 12px; max-width: 240px; box-shadow: 0 8px 24px rgba(0,0,0,.6); }
        .nf-split-wrap { overflow: hidden; display: inline-block; max-width: 100%; position: relative; }
        body.nf-is-reader { transition: background-color 0.25s ease; }
        .nf-split-wrap img.nf-split-left, .nf-split-wrap canvas.nf-split-left { width: 200% !important; max-width: none !important; transform: translateX(0); }
        .nf-split-wrap img.nf-split-right, .nf-split-wrap canvas.nf-split-right { width: 200% !important; max-width: none !important; transform: translateX(-50%); }
        .nf-affinity-pill { position: absolute; top: 4px; left: 4px; z-index: 16; background: rgba(var(--nf-accent-rgb, 237,37,83), .88); color: #fff; border-radius: 5px; font-size: 9.5px; font-weight: 800; padding: 1px 5px; pointer-events: none; line-height: 1.3; }
        .nf-loupe { position: fixed; width: 132px; height: 132px; border-radius: 50%; border: 2px solid var(--nf-accent, #ed2553); box-shadow: 0 8px 26px rgba(0,0,0,.75); pointer-events: none; z-index: 99997; background-repeat: no-repeat; background-color: #111; }
        .nf-translate-crop { display: block; max-width: 100%; max-height: 70px; border-radius: 6px; margin-bottom: 6px; border: 1px solid rgba(255,255,255,.15); }
        #nf-settings-btn.nf-wl-has-new::after { content: ''; position: absolute; top: 4px; right: 4px; width: 8px; height: 8px; border-radius: 50%; background: var(--nf-accent, #ed2553); box-shadow: 0 0 0 2px #141418; }
        .nf-dup-pill { position: absolute; top: 4px; right: 4px; z-index: 16; background: rgba(245,158,11,.92); color: #111; border-radius: 5px; font-size: 9.5px; font-weight: 800; padding: 1px 5px; pointer-events: none; line-height: 1.3; }
        .nf-artist-strip { margin: 14px 0; padding: 10px; background: rgba(24,24,30,.92); border: 1px solid #2e2e38; border-radius: 10px; }
        .nf-artist-strip-head { display: flex; justify-content: space-between; align-items: center; margin-bottom: 8px; font-size: 12.5px; font-weight: 800; color: #eee; }
        .nf-artist-strip-row { display: flex; gap: 8px; overflow-x: auto; padding-bottom: 4px; }
        .nf-artist-card { flex: 0 0 92px; display: flex; flex-direction: column; gap: 4px; text-decoration: none; color: #ddd; font-size: 10.5px; }
        .nf-artist-card img { width: 92px; height: 128px; object-fit: cover; border-radius: 6px; background: #1a1a20; }
        .nf-artist-card span { display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden; line-height: 1.25; }
        body.nf-batch-mode .gallery { cursor: pointer; }
        .gallery.nf-batch-selected { outline: 3px solid var(--nf-accent, #ed2553); outline-offset: -3px; border-radius: 6px; }
        .gallery.nf-batch-selected::after { content: '✓'; position: absolute; top: 6px; right: 6px; z-index: 80; width: 22px; height: 22px; border-radius: 50%; background: var(--nf-accent, #ed2553); color: #fff; font-weight: 900; font-size: 13px; display: flex; align-items: center; justify-content: center; }
        #nf-batch-bar { position: fixed; left: 50%; bottom: calc(14px + var(--nf-sab)); transform: translateX(-50%); z-index: 99994; display: flex; align-items: center; gap: 6px; flex-wrap: wrap; background: rgba(18,18,24,.97); border: 1px solid var(--nf-accent, #ed2553); border-radius: 12px; padding: 8px 12px; box-shadow: 0 10px 30px rgba(0,0,0,.75); color: #fff; font-size: 12px; max-width: 95vw; }
        #nf-reader-eta-pill { position: fixed; left: 14px; bottom: calc(70px + var(--nf-sab)); z-index: 99991; background: rgba(16,16,20,.86); color: #ddd; border: 1px solid rgba(255,255,255,.15); border-radius: 999px; padding: 4px 10px; font-size: 11px; font-weight: 700; pointer-events: none; opacity: 0; transition: opacity .25s ease; }
        #nf-reader-eta-pill.visible { opacity: 1; }
        .nf-cat-reset-bar { display: flex; justify-content: flex-end; margin-bottom: 8px; }
        .nf-cat-reset-btn { font-size: 11px; padding: 4px 10px; border-radius: 7px; border: 1px solid #353545; background: #1e1e28; color: #bbb; cursor: pointer; }
        .nf-cat-reset-btn:hover { color: #fff; border-color: var(--nf-accent, #ed2553); }
        #nf-autoflip-pill { position: fixed; right: 14px; bottom: calc(70px + var(--nf-sab)); z-index: 99991; background: rgba(16,16,20,.92); color: #fff; border: 1px solid var(--nf-accent, #ed2553); border-radius: 999px; padding: 5px 11px; font-size: 11px; font-weight: 700; cursor: pointer; display: inline-flex; align-items: center; gap: 6px; box-shadow: 0 4px 14px rgba(0,0,0,.5); }
        .nf-strip-divider { text-align: center; font-size: 11px; font-weight: 700; color: #8c92a8; padding: 4px 0; letter-spacing: .04em; }
        .nf-scrubber-pop .nf-scrub-num { width: 58px; background: #191920; color: #fff; border: 1px solid #3c3c48; border-radius: 6px; padding: 2px 6px; font-size: 12px; text-align: center; }
        .nf-scrub-bms { display: flex; flex-wrap: wrap; gap: 5px; margin-top: 6px; }
        .nf-scrub-bm-chip { font-size: 11px; padding: 2px 8px; border-radius: 999px; background: #262632; color: #f5c26b; border: 1px solid #3d3d4e; cursor: pointer; font-weight: 700; }
        .nf-hide-read-pill { pointer-events: auto; display: inline-flex; align-items: center; gap: 5px; height: 36px; padding: 0 12px; border-radius: 999px; border: 1px solid #353545; background: #1a1a1a; color: #d8dce8; font-size: 12px; font-weight: 700; cursor: pointer; margin: 0; box-shadow: 0 4px 14px rgba(0,0,0,0.45); }
        .nf-hide-read-pill.is-active { background: var(--nf-accent, #ed2553); border-color: var(--nf-accent, #ed2553); color: #fff; }
        .nf-sq-mute { background: transparent; border: none; color: #a5acc0; cursor: pointer; font-size: 11px; padding: 0 3px; }
        .nf-sq-mute:hover { color: #ff6b81; }
        .nf-watch-pill { margin-left: 6px; padding: 2px 8px; border-radius: 999px; border: 1px solid #3f3f4e; background: #20202a; color: #cfd5e6; font-size: 11px; font-weight: 700; cursor: pointer; }
        .nf-watch-pill.is-watching { background: #1f4d36; border-color: #2ea063; color: #9cf2bf; }
        .tag.tag-selected.tag-excluded { outline: 2px solid #ef4444 !important; background: rgba(239,68,68,.2) !important; }
        .tag.tag-selected.tag-excluded::before { content: '− '; font-weight: 900; color: #f87171; }
        .nf-series-card-pill { position: absolute; left: 6px; bottom: 6px; z-index: 65; background: rgba(24,24,34,.88); color: #93c5fd; border: 1px solid rgba(147,197,253,.4); border-radius: 5px; padding: 1px 5px; font-size: 10px; font-weight: 800; pointer-events: none; }
        .nf-card-peek-btn { position: absolute; right: 6px; bottom: 32px; z-index: 68; width: 24px; height: 24px; min-width: 0 !important; min-height: 0 !important; max-width: 24px; max-height: 24px; padding: 0 !important; margin: 0; line-height: 1; box-sizing: border-box; border-radius: 50%; border: 1px solid rgba(255,255,255,.28); background: rgba(16,16,22,.82); color: #fff; font-size: 11px; display: inline-flex; align-items: center; justify-content: center; cursor: pointer; }
        .nf-lang-cycle-pill { height: 32px; padding: 0 9px; border-radius: 8px; border: 1px solid #3a3a46; background: #22222c; color: #ddd; font-size: 11px; font-weight: 800; cursor: pointer; margin-left: 6px; flex: none; display: inline-flex; align-items: center; justify-content: center; box-sizing: border-box; }
        @media (max-width: 644px) {
            nav.nf-has-lang-pill form.search { padding-right: calc(var(--nf-touch, 44px) + 44px) !important; }
            nav .nf-lang-cycle-pill {
                position: absolute !important;
                top: var(--nf-nav-control-y, 3px);
                right: calc(var(--nf-hamburger-right, 16px) + var(--nf-touch, 44px) + 6px);
                height: var(--nf-touch, 44px);
                min-width: 38px;
                padding: 0 8px;
                margin: 0 !important;
                z-index: 20;
                touch-action: manipulation;
            }
        }
        .nf-rand-page-btn { margin-left: 6px; padding: 5px 10px; border-radius: 6px; border: 1px solid #3a3a46; background: #22222c; color: #eee; font-size: 12px; font-weight: 700; cursor: pointer; }
        .nf-quota-bar-wrap { width: 100%; height: 7px; background: #262632; border-radius: 999px; overflow: hidden; margin-bottom: 10px; }
        .nf-quota-bar-fill { height: 100%; background: var(--nf-accent, #ed2553); transition: width .25s ease; }
        .nf-q-meta-line { font-size: 11px; color: #f5c26b; margin-top: 3px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
        .nf-wrapup-card { background: #1b1b24; border: 1px solid #2e2e3d; border-radius: 12px; padding: 12px; margin-top: 12px; }
        .nf-wrapup-chips { display: flex; flex-wrap: wrap; gap: 6px; margin-top: 6px; }
        .nf-wrapup-chip { font-size: 11px; padding: 3px 8px; border-radius: 999px; background: #252532; color: #d6dbec; border: 1px solid #38384a; }
        .nf-gal-readtime-badge { display: inline-block; margin-left: 8px; font-size: 12px; color: #a7b0c8; font-weight: 600; }
        .nf-reader-zoomed { transform: scale(2); transition: transform .18s ease; cursor: zoom-out; }
        .nf-cat-home { display: flex; flex-direction: column; gap: 14px; }
        .nf-cat-group-label { font-size: 11px; font-weight: 800; letter-spacing: .08em; text-transform: uppercase; color: #7e859c; padding: 0 4px 5px; }
        .nf-cat-card { background: #16161d; border: 1px solid #262632; border-radius: 14px; overflow: hidden; }
        .nf-cat-row { width: 100%; display: flex; align-items: center; gap: 12px; padding: 12px 14px; background: transparent; border: none; border-bottom: 1px solid #22222c; color: #f0f0f5; cursor: pointer; text-align: left; font-size: 14px; font-weight: 600; transition: background .15s ease; }
        .nf-cat-row:last-child { border-bottom: none; }
        .nf-cat-row:hover, .nf-cat-row:active { background: rgba(255,255,255,.04); }
        .nf-cat-icon { width: 30px; height: 30px; border-radius: 8px; display: inline-flex; align-items: center; justify-content: center; color: #fff; font-size: 14px; flex: none; }
        .nf-cat-meta { flex: 1; display: flex; flex-direction: column; min-width: 0; }
        .nf-cat-sub { font-size: 11px; font-weight: 500; color: #8b92a8; margin-top: 1px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
        .nf-cat-chev { color: #6c738a; font-size: 13px; flex: none; }
        #nf-settings-back { display: none; align-items: center; justify-content: center; width: 32px; height: 32px; border-radius: 8px; border: 1px solid #2d2d3a; background: #1b1b24; color: #fff; cursor: pointer; margin-right: 8px; flex: none; }
        #nf-settings-back.is-visible { display: inline-flex; }
        .nf-set-hidden { display: none !important; }
        .nf-split-bar { display: flex; gap: 6px; justify-content: center; margin: 6px 0; }
        #nf-pin-lock-overlay { position: fixed; inset: 0; z-index: 2147483646; background: #0d0d10; color: #f2f2f2; display: flex; align-items: center; justify-content: center; flex-direction: column; gap: 14px; padding: 20px; }
        #nf-pin-lock-overlay input { width: 160px; text-align: center; font-size: 22px; letter-spacing: 6px; padding: 8px 12px; border-radius: 10px; border: 1px solid #3c3c46; background: #1a1a20; color: #fff; }
        #nf-gesture-pad { position: fixed; right: 16px; bottom: 130px; z-index: 99990; width: 58px; height: 58px; border-radius: 50%; background: rgba(var(--nf-accent-rgb, 237,37,83), .28); border: 2px solid rgba(255,255,255,.35); display: flex; align-items: center; justify-content: center; color: #fff; font-size: 18px; touch-action: none; user-select: none; cursor: grab; box-shadow: 0 6px 18px rgba(0,0,0,.45); }
        .nf-power-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(125px, 1fr)); gap: 8px; margin-top: 8px; }
        .nf-power-btn { display: flex; align-items: center; justify-content: center; gap: 6px; padding: 8px 10px; border-radius: 8px; background: #23232a; color: #eaeaea; border: 1px solid #383842; font-size: 12px; font-weight: 700; cursor: pointer; }
        .nf-power-btn:hover { border-color: var(--nf-accent, #ed2553); color: #fff; }
        .nf-offline-reader { position: fixed; inset: 0; z-index: 2147483645; background: #050507; color: #f0f0f0; display: flex; flex-direction: column; overflow-y: auto; }
        .nf-offline-reader-head { position: sticky; top: 0; z-index: 5; display: flex; align-items: center; justify-content: space-between; padding: 10px 14px; background: rgba(16,16,20,.94); border-bottom: 1px solid #2a2a32; }
        .nf-offline-reader-pages { display: flex; flex-direction: column; align-items: center; gap: 6px; padding: 10px 0 40px; }
        .nf-offline-reader-pages img { max-width: 100%; height: auto; display: block; }
        .nf-heatmap-box { margin-top: 14px; padding: 10px; background: #1a1a20; border: 1px solid #2e2e38; border-radius: 10px; }

        /* === Futuristic Flow Settings Cockpit === */
        #nf-settings-modal .nf-modal {
            background: linear-gradient(165deg, rgba(16, 18, 26, 0.97) 0%, rgba(10, 11, 16, 0.99) 100%);
            border: 1px solid rgba(var(--nf-accent-rgb, 237,37,83), 0.34);
            box-shadow: 0 20px 60px rgba(0,0,0,.78), 0 0 36px rgba(var(--nf-accent-rgb, 237,37,83), 0.14);
        }
        #nf-settings-modal .nf-modal-header {
            background: radial-gradient(circle at top left, rgba(var(--nf-accent-rgb, 237,37,83), 0.18), transparent 65%), rgba(18, 20, 28, 0.95);
            border-bottom: 1px solid rgba(255,255,255,0.08);
        }
        .nf-hud-badge {
            font-size: 10px; font-weight: 800; letter-spacing: .08em; text-transform: uppercase;
            padding: 2px 7px; border-radius: 999px;
            background: rgba(var(--nf-accent-rgb, 237,37,83), 0.16);
            color: var(--nf-accent, #ed2553); border: 1px solid rgba(var(--nf-accent-rgb, 237,37,83), 0.42);
        }
        .nf-settings-toolbar {
            flex: none; display: flex; flex-direction: column; gap: 8px; padding: 10px 16px;
            background: rgba(14, 16, 22, 0.94); border-bottom: 1px solid rgba(255,255,255,0.07);
        }
        .nf-settings-search-wrap { position: relative; display: flex; align-items: center; }
        .nf-settings-search-wrap i { position: absolute; left: 11px; color: #7f8699; font-size: 12.5px; pointer-events: none; }
        .nf-settings-search {
            width: 100%; padding: 8px 12px 8px 32px; border-radius: 10px;
            background: rgba(255,255,255,0.04); border: 1px solid rgba(255,255,255,0.12);
            color: #f0f2f8; font-size: 13px; outline: none; transition: border-color .15s, box-shadow .15s;
        }
        .nf-settings-search:focus { border-color: var(--nf-accent, #ed2553); box-shadow: 0 0 0 2px rgba(var(--nf-accent-rgb, 237,37,83), 0.2); }
        .nf-settings-tabs { display: flex; gap: 6px; overflow-x: auto; scrollbar-width: none; padding-bottom: 2px; }
        .nf-settings-tabs::-webkit-scrollbar { display: none; }
        .nf-stab {
            flex: none; padding: 5px 11px; border-radius: 999px; font-size: 11.5px; font-weight: 700;
            background: rgba(255,255,255,0.04); color: #a7aec2; border: 1px solid rgba(255,255,255,0.09);
            cursor: pointer; transition: all .15s ease;
        }
        .nf-stab.active, .nf-stab:hover {
            background: rgba(var(--nf-accent-rgb, 237,37,83), 0.2); color: #fff;
            border-color: var(--nf-accent, #ed2553); box-shadow: 0 0 12px rgba(var(--nf-accent-rgb, 237,37,83), 0.22);
        }
        .nf-presets-bar {
            display: flex; align-items: center; gap: 6px; flex-wrap: wrap;
            padding: 8px 10px; margin-bottom: 10px; border-radius: 10px;
            background: linear-gradient(90deg, rgba(var(--nf-accent-rgb, 237,37,83), 0.09), rgba(255,255,255,0.03));
            border: 1px solid rgba(255,255,255,0.08);
        }
        .nf-preset-btn {
            padding: 5px 10px; border-radius: 8px; font-size: 11.5px; font-weight: 700;
            background: rgba(24,26,35,0.92); color: #e6e9f2; border: 1px solid rgba(255,255,255,0.14);
            cursor: pointer; transition: border-color .15s, transform .1s;
        }
        .nf-preset-btn:hover { border-color: var(--nf-accent, #ed2553); color: #fff; }
        .nf-preset-btn:active { transform: scale(0.97); }
        #nf-settings-modal .nf-section-title {
            display: flex; align-items: baseline; justify-content: space-between; flex-wrap: wrap; gap: 6px;
            margin: 16px 4px 8px; padding-bottom: 5px;
            border-bottom: 1px solid rgba(var(--nf-accent-rgb, 237,37,83), 0.24);
            color: var(--nf-accent, #ed2553); font-size: 11.5px; letter-spacing: .1em;
        }
        .nf-section-sub { font-size: 11px; font-weight: 500; text-transform: none; letter-spacing: 0; color: #8c93a8; }
        #nf-settings-modal .nf-setting-row, #nf-settings-modal .nf-range-row, #nf-settings-modal .nf-sub-row {
            background: rgba(255,255,255,0.025); border: 1px solid rgba(255,255,255,0.055);
            border-radius: 10px; margin-bottom: 6px; padding: 10px 12px;
        }
        #nf-settings-modal .nf-setting-row:hover {
            background: rgba(var(--nf-accent-rgb, 237,37,83), 0.06);
            border-color: rgba(var(--nf-accent-rgb, 237,37,83), 0.28);
        }
        #nf-settings-modal .nf-setting-checkbox {
            background: #2b2f3c; box-shadow: inset 0 0 0 1px rgba(255,255,255,0.14);
            transition: background .18s, box-shadow .18s;
        }
        #nf-settings-modal .nf-setting-checkbox:checked {
            background: var(--nf-accent, #ed2553);
            box-shadow: 0 0 12px rgba(var(--nf-accent-rgb, 237,37,83), 0.48);
        }
        .nf-set-hidden { display: none !important; }
    `;

    (function injectBaseCss() {
        let injected = false;
        const inject = () => {
            if (injected || document.getElementById('nf-base-css')) {
                injected = true;
                return;
            }
            const target = document.head || document.documentElement;
            if (!target) return;
            const mv = document.querySelector('meta[name="viewport"]');
            if (mv && !/viewport-fit=cover/i.test(mv.content || '')) {
                mv.content = `${mv.content}, viewport-fit=cover`.replace(/,\s*,/g, ',');
            }
            if (typeof GM_addStyle !== 'undefined') {
                try {
                    const st = GM_addStyle(css);
                    if (st && st.id !== undefined) st.id = 'nf-base-css';
                    if (!st || st.isConnected !== false) {
                        injected = true;
                        return;
                    }
                } catch (e) {}
            }
            const st = document.createElement('style');
            st.id = 'nf-base-css';
            st.textContent = css;
            target.appendChild(st);
            injected = true;
        };
        inject();
        if (!injected) {
            document.addEventListener('DOMContentLoaded', inject, { once: true });
        }
    })();

    // ==========================================================================
    // 2. QUEUE LOGIC
    // ==========================================================================

    function flushQueue() {
        clearTimeout(saveQueueTimeout);
        try {
            localStorage.setItem('nhentai_queue_v1', JSON.stringify(readingQueue));
            queueDirty = false;
        } catch (e) {
            queueDirty = true;
            reportStorageError('queue', e);
        }
    }

    function saveQueue(targetId = null) {
        rebuildQueueSet();
        updateQueueWidget();
        updateAllQueueButtons(targetId);
        queueDirty = true;
        clearTimeout(saveQueueTimeout);
        saveQueueTimeout = setTimeout(flushQueue, 500);
    }

    window.addEventListener('pagehide', () => { if (queueDirty) flushQueue(); });
    document.addEventListener('visibilitychange', () => { if (document.hidden && queueDirty) flushQueue(); });

    function toggleQueueItem(id, title, coverUrl, galleryUrl) {
        const sid = String(id);
        const index = readingQueue.findIndex(i => String(i.id) === sid);

        if (index > -1) {
            readingQueue.splice(index, 1);
        } else {
            const item = { id, title, coverUrl, galleryUrl, addedAt: Date.now() };
            if (currentSortMode === 'newest') {
                const firstUnpinned = readingQueue.findIndex(i => !isQueueItemPinned(i));
                readingQueue.splice(firstUnpinned === -1 ? readingQueue.length : firstUnpinned, 0, item);
            } else {
                readingQueue.push(item);
                if (QUEUE_PAGE_SORTS.has(currentSortMode)) {
                    reorderQueueWithPins(currentSortMode);
                    schedulePageCountMetaFetch(sid, true);
                }
            }
        }

        nfHaptic(12);
        saveQueue(sid);
        if (index === -1 && typeof nfOnQueueAdded === 'function') nfOnQueueAdded(sid, title);
        if (index === -1 && typeof nfNormalizeSeriesTitle === 'function') {
            try {
                const vBase = nfNormalizeSeriesTitle(title);
                const vCh = typeof nfExtractChapterNum === 'function' ? nfExtractChapterNum(title) : 0;
                if (vBase) {
                    const dup = readingQueue.find(it => String(it.id) !== sid && nfNormalizeSeriesTitle(it.title) === vBase && (typeof nfExtractChapterNum !== 'function' || nfExtractChapterNum(it.title) === vCh));
                    if (dup) {
                        showUndoToast(`Similar already in queue: #${dup.id}`, () => {
                            if (isQueueView()) renderQueuePage();
                            else if (!document.querySelector('.queue-panel.is-visible')) document.querySelector('.queue-toggle-btn')?.click();
                        }, 6000, 'View');
                    }
                }
            } catch (_) {}
        }
    }

    function isQueued(id) {
        return queuedIdSet.has(String(id));
    }

    function updateAllQueueButtons(targetId = null) {
        if (!settings.enableQueue) return;

        const selector = targetId !== null
            ? `${SEL.gallery}[data-gid="${CSS.escape(String(targetId))}"]`
            : `${SEL.gallery}[data-gid]`;

        document.querySelectorAll(selector).forEach(gallery => {
            const id = gallery.dataset.gid;
            const queued = isQueued(id);
            const btn = gallery.querySelector('.queue-trigger');
            if (btn) {
                const wasQueued = btn.classList.contains('in-queue');
                if (queued !== wasQueued) {
                    btn.classList.toggle('in-queue', queued);
                    btn.innerHTML = queued ? '<i class="fa fa-check"></i>' : '<i class="fa fa-plus"></i>';
                }
            }
            if (gallery.updateMarkersFn) gallery.updateMarkersFn();
        });

        const pageBtn = document.querySelector('.btn-queue-add');
        if (pageBtn) {
            const id = window.location.pathname.match(/\/g\/(\d+)/)?.[1];
            if (id && isQueued(id)) {
                pageBtn.innerHTML = '<i class="far fa-clock"></i> Remove';
                pageBtn.classList.add('in-queue');
            } else {
                pageBtn.innerHTML = '<i class="fa fa-clock"></i> Queue';
                pageBtn.classList.remove('in-queue');
            }
        }
    }

    let toastTimer = null;
    function showToast(msg, duration = 2400) {
        if (!document.body) return;
        let toast = document.getElementById('nf-toast');
        if (!toast) {
            toast = document.createElement('div');
            toast.id = 'nf-toast';
            toast.className = 'nf-toast';
            toast.setAttribute('role', 'status');
            toast.setAttribute('aria-live', 'polite');
            document.body.appendChild(toast);
        }
        toast.textContent = String(msg || '');
        toast.classList.add('is-visible');
        clearTimeout(toastTimer);
        toastTimer = setTimeout(() => toast.classList.remove('is-visible'), duration);
    }

    let undoBarTimer = null;
    function showUndoToast(msg, onUndo, duration = 6000, actionLabel = 'Undo') {
        if (!document.body) return;
        let bar = document.getElementById('nf-undo-bar');
        if (!bar) {
            bar = document.createElement('div');
            bar.id = 'nf-undo-bar';
            bar.setAttribute('role', 'status');
            document.body.appendChild(bar);
        }
        bar.innerHTML = '';
        const label = document.createElement('span');
        label.textContent = String(msg || '');
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'nf-btn nf-btn-primary';
        btn.textContent = String(actionLabel || 'Undo');
        btn.onclick = () => {
            clearTimeout(undoBarTimer);
            bar.remove();
            try { onUndo && onUndo(); } catch (e) { console.error('[NHentai Flow] undo failed:', e); }
        };
        bar.append(label, btn);
        clearTimeout(undoBarTimer);
        undoBarTimer = setTimeout(() => { if (bar.isConnected) bar.remove(); }, duration);
    }

    function nfQueueSnapshot() {
        try { return JSON.parse(JSON.stringify(readingQueue || [])); } catch (_) { return Array.isArray(readingQueue) ? readingQueue.slice() : []; }
    }

    function nfRestoreQueueSnapshot(snapshot) {
        readingQueue = Array.isArray(snapshot) ? snapshot : [];
        rebuildQueueSet();
        saveQueue();
        if (isQueueView()) renderQueuePage();
    }

    const QUEUE_RESTORE_POINT_KEY = 'nhentai_flow_queue_restore_v1';
    function nfSaveQueueRestorePoint() {
        try { localStorage.setItem(QUEUE_RESTORE_POINT_KEY, JSON.stringify({ ts: Date.now(), items: nfQueueSnapshot(), folders: { ...queueFoldersMap } })); } catch (_) {}
    }
    function nfGetQueueRestorePoint() {
        try { const p = JSON.parse(localStorage.getItem(QUEUE_RESTORE_POINT_KEY) || 'null'); return (p && Array.isArray(p.items)) ? p : null; } catch (_) { return null; }
    }
    function nfRestoreQueueRestorePoint() {
        const p = nfGetQueueRestorePoint();
        if (!p) return false;
        queueFoldersMap = (p.folders && typeof p.folders === 'object' && !Array.isArray(p.folders)) ? p.folders : {};
        saveQueueFoldersMap();
        nfRestoreQueueSnapshot(p.items);
        return true;
    }

    function nfRemoveQueueItems(idSet, label) {
        const ids = new Set([...idSet].map(String));
        if (!ids.size) return 0;
        const snapshot = nfQueueSnapshot();
        const before = readingQueue.length;
        const nextQueue = readingQueue.filter(it => !ids.has(String(it.id)));
        const removed = before - nextQueue.length;
        if (removed <= 0) return 0;
        nfSaveQueueRestorePoint();
        readingQueue = nextQueue;
        rebuildQueueSet();
        saveQueue();
        if (isQueueView()) renderQueuePage();
        showUndoToast(`${label || 'Removed'} ${removed} item${removed === 1 ? '' : 's'}`, () => {
            nfRestoreQueueSnapshot(snapshot);
            showToast('Queue restored');
        });
        return removed;
    }

    let queuePageFilterQuery = '';
    let queuePageFilterStatus = 'all';
    let dockFilterFolder = 'all';
    let queuePageReorderMode = false;

    const QUEUE_STATUS_META = [
        ['all', 'All'],
        ['progress', 'Reading'],
        ['almost', 'Almost Done'],
        ['unread', 'Unread'],
        ['stale', 'Stale'],
        ['completed', 'Finished'],
        ['known', 'Pages']
    ];

    function isQueueItemPinned(item) {
        return !!(item && item.pinned);
    }

    function getQueueItemStatus(item) {
        const prog = getReadProgress(item?.id);
        const total = (prog && prog.total) || getCachedPageCount(item?.id) || 0;
        if (prog && total > 0 && prog.page >= total) return 'completed';
        if (prog && prog.page > 1) return 'progress';
        return 'unread';
    }

    function isQueueItemAlmostDone(item) {
        const prog = getReadProgress(item?.id);
        const total = (prog && prog.total) || getCachedPageCount(item?.id) || 0;
        return !!(prog && total > 0 && prog.page < total && (prog.page / total) >= 0.75);
    }

    function matchesQueueStatus(item, status) {
        if (!status || status === 'all') return true;
        if (status === 'known') return getCachedPageCount(item?.id) > 0;
        if (status === 'stale') return !!(item && Number.isFinite(item.addedAt) && (Date.now() - item.addedAt) > 30 * 86400000 && getQueueItemStatus(item) === 'unread');
        if (status === 'almost') return isQueueItemAlmostDone(item);
        return getQueueItemStatus(item) === status;
    }

    function queueStatusCounts(list = readingQueue) {
        const counts = { all: 0, progress: 0, almost: 0, unread: 0, stale: 0, completed: 0, known: 0 };
        list.forEach(item => {
            counts.all++;
            const status = getQueueItemStatus(item);
            if (status in counts) counts[status]++;
            if (matchesQueueStatus(item, 'stale')) counts.stale++;
            if (isQueueItemAlmostDone(item)) counts.almost++;
            if (getCachedPageCount(item.id) > 0) counts.known++;
        });
        return counts;
    }

    function queueStatusChipsKey(activeStatus, counts) {
        const c = counts || queueStatusCounts();
        return `${activeStatus}|${c.all}|${c.progress}|${c.almost}|${c.unread}|${c.stale || 0}|${c.completed}|${c.known}`;
    }

    function queueStatusChipsHtml(activeStatus, counts) {
        const c = counts || queueStatusCounts();
        return QUEUE_STATUS_META.map(([key, label]) => {
            const count = c[key] || 0;
            return `<button type="button" class="nf-gf-chip nf-q-status-chip${activeStatus === key ? ' is-active' : ''}" data-queue-status="${key}" aria-pressed="${activeStatus === key ? 'true' : 'false'}">${label}<span class="nf-q-status-count">${count}</span></button>`;
        }).join('');
    }

    function reorderQueueWithPins(mode = currentSortMode) {
        const pinned = readingQueue.filter(isQueueItemPinned);
        const rest = readingQueue.filter(item => !isQueueItemPinned(item));

        if (mode === 'newest') {
            rest.sort((a, b) => (b.addedAt || 0) - (a.addedAt || 0));
        } else if (mode === 'oldest') {
            rest.sort((a, b) => (a.addedAt || 0) - (b.addedAt || 0));
        } else if (mode === 'shuffle') {
            shuffleInPlace(rest);
        } else if (mode === 'shortest' || mode === 'longest') {
            sortReadingQueueByPages(mode, rest);
        }

        readingQueue = pinned.concat(rest);
    }

    function setQueueSortMode(mode) {
        if (!QUEUE_SORT_MODES.has(mode)) return;
        currentSortMode = mode;
        try { localStorage.setItem('nhentai_queue_sort', mode); } catch (e) {}
    }

    function toggleQueuePin(id) {
        const sid = String(id);
        const idx = readingQueue.findIndex(i => String(i.id) === sid);
        if (idx < 0) return false;
        const [item] = readingQueue.splice(idx, 1);
        const wasPinned = isQueueItemPinned(item);
        item.pinned = !wasPinned;

        if (item.pinned) {
            const firstUnpinned = readingQueue.findIndex(i => !isQueueItemPinned(i));
            readingQueue.splice(firstUnpinned === -1 ? readingQueue.length : firstUnpinned, 0, item);
        } else {
            let lastPinned = -1;
            readingQueue.forEach((entry, i) => { if (isQueueItemPinned(entry)) lastPinned = i; });
            readingQueue.splice(lastPinned + 1, 0, item);
            reorderQueueWithPins(currentSortMode);
        }

        saveQueue(sid);
        if (isQueueView()) renderQueuePage();
        showToast(item.pinned ? `Pinned #${sid} to the top of your queue` : `Unpinned #${sid}`);
        return true;
    }

    function moveQueueItemBy(id, delta) {
        const sid = String(id);
        const scope = (isQueueView() && (queuePageFilterQuery || queuePageFilterStatus !== 'all'))
            ? filterQueueList(readingQueue, queuePageFilterQuery, queuePageFilterStatus)
            : readingQueue;
        const scopeFrom = scope.findIndex(i => String(i.id) === sid);
        if (scopeFrom < 0) return false;
        const item = scope[scopeFrom];
        const pinned = isQueueItemPinned(item);
        const groupIndexes = [];
        scope.forEach((entry, idx) => {
            if (isQueueItemPinned(entry) === pinned) groupIndexes.push(idx);
        });
        const groupPos = groupIndexes.indexOf(scopeFrom);
        const targetPos = groupPos + (delta < 0 ? -1 : 1);
        if (targetPos < 0 || targetPos >= groupIndexes.length) return false;
        const targetItem = scope[groupIndexes[targetPos]];
        const from = readingQueue.indexOf(item);
        const to = readingQueue.indexOf(targetItem);
        if (from < 0 || to < 0) return false;
        readingQueue.splice(from, 1);
        readingQueue.splice(to, 0, item);
        setQueueSortMode('manual');
        saveQueue(sid);
        if (isQueueView()) renderQueuePage();
        return true;
    }

    function moveQueueItemToTop(id) {
        const sid = String(id);
        const idx = readingQueue.findIndex(i => String(i.id) === sid);
        if (idx < 0) return false;
        const [item] = readingQueue.splice(idx, 1);
        if (isQueueItemPinned(item)) {
            readingQueue.unshift(item);
        } else {
            const firstUnpinned = readingQueue.findIndex(i => !isQueueItemPinned(i));
            readingQueue.splice(firstUnpinned === -1 ? readingQueue.length : firstUnpinned, 0, item);
        }
        setQueueSortMode('manual');
        dockCurrentPage = 1;
        saveQueue(sid);
        if (isQueueView()) renderQueuePage();
        showToast(`Moved #${sid} to top of queue`);
        return true;
    }

    function removeCompletedFromQueue() {
        const before = readingQueue.length;
        if (!before) return 0;
        const completedIds = new Set();
        readingQueue.forEach(item => {
            const prog = getReadProgress(item.id);
            const meta = metaCache.get(String(item.id)) || metaStoreGet(String(item.id));
            const total = (prog && prog.total) || (meta && meta.total) || 0;
            if (prog && total > 0 && prog.page >= total) completedIds.add(String(item.id));
        });
        if (!completedIds.size) {
            showToast('No completed galleries found in queue');
            return 0;
        }
        return nfRemoveQueueItems(completedIds, 'Removed completed');
    }

    function openQueueDoctorModal() {
        if (!readingQueue.length) { showToast('Queue is empty'); return; }
        const finished = readingQueue.filter(it => getQueueItemStatus(it) === 'completed');
        const seenKey = new Map();
        const dupIds = [];
        readingQueue.forEach(it => {
            const base = typeof nfNormalizeSeriesTitle === 'function' ? nfNormalizeSeriesTitle(it.title) : '';
            if (!base) return;
            const ch = typeof nfExtractChapterNum === 'function' ? nfExtractChapterNum(it.title) : 0;
            const k = `${base}|${ch}`;
            if (seenKey.has(k) && seenKey.get(k) !== String(it.id)) dupIds.push(String(it.id));
            else seenKey.set(k, String(it.id));
        });
        let similarPairs = 0;
        const similarExamples = [];
        if (readingQueue.length <= 300 && typeof getTitleTokens === 'function' && typeof areTokenSetsSimilar === 'function') {
            const tl = readingQueue.map(it => ({ item: it, tokens: getTitleTokens(it.id, it.title || '') }));
            for (let i = 0; i < tl.length; i++) {
                if (tl[i].tokens.size < 2) continue;
                for (let j = i + 1; j < tl.length; j++) {
                    if (areTokenSetsSimilar(tl[i].tokens, tl[j].tokens)) {
                        similarPairs++;
                        if (similarExamples.length < 4) similarExamples.push(`#${tl[i].item.id} ≈ #${tl[j].item.id}`);
                    }
                }
            }
        }
        const missingCover = readingQueue.filter(it => !it.coverUrl);
        const missingTitle = readingQueue.filter(it => !it.title || !String(it.title).trim());
        const unknownPages = readingQueue.filter(it => !getCachedPageCount(it.id));
        const list = (arr, fmt) => arr.length
            ? `<div style="color:#999;font-size:11.5px;margin-top:2px;">${arr.slice(0, 6).map(fmt).join('<br>')}${arr.length > 6 ? `<br>…and ${arr.length - 6} more` : ''}</div>`
            : '';
        const section = (icon, label, count, inner) => `
            <div style="background:#202026;border-radius:8px;padding:10px;">
                <div style="display:flex;justify-content:space-between;align-items:center;">
                    <strong style="font-size:13px;"><i class="fa ${icon}"></i> ${label}</strong>
                    <span style="font-size:12px;color:${count ? '#ffd166' : '#7ee2a0'};">${count}</span>
                </div>${inner || ''}
            </div>`;
        const restorePoint = nfGetQueueRestorePoint();

        document.getElementById('nf-qdoctor-modal')?.remove();
        const modal = document.createElement('div');
        modal.id = 'nf-qdoctor-modal';
        modal.className = 'nf-modal-overlay active';
        modal.innerHTML = `
            <div class="nf-modal" role="dialog" aria-modal="true">
                <div class="nf-modal-header"><h2><i class="fa fa-stethoscope"></i> Queue Doctor</h2><button type="button" class="nf-modal-close"><i class="fa fa-times"></i></button></div>
                <div class="nf-modal-body" style="display:flex;flex-direction:column;gap:8px;">
                    <div style="color:#aaa;font-size:12px;">${readingQueue.length} queued galler${readingQueue.length === 1 ? 'y' : 'ies'}${readingQueue.length > 100 ? ' — <strong style="color:#ffd166;">over 100: consider pruning finished items</strong>' : ''}. Local checks only; nothing is fetched from the network.</div>
                    ${section('fa-check-circle', 'Finished but still queued', finished.length, list(finished, it => `#${escHtml(it.id)} ${escHtml(String(it.title || '').slice(0, 42))}`))}
                    ${section('fa-copy', 'Exact series/chapter duplicates', dupIds.length, list(dupIds, id => `#${escHtml(id)}`))}
                    ${section('fa-random', 'Similar-title pairs (translation/re-upload suspects)', similarPairs, similarExamples.length ? `<div style="color:#999;font-size:11.5px;margin-top:2px;">${similarExamples.map(escHtml).join('<br>')}</div>` : '')}
                    ${section('fa-image', 'Missing cover', missingCover.length, list(missingCover, it => `#${escHtml(it.id)}`))}
                    ${section('fa-font', 'Missing title', missingTitle.length, list(missingTitle, it => `#${escHtml(it.id)}`))}
                    ${section('fa-file-alt', 'No cached page count', unknownPages.length, '<div style="color:#999;font-size:11.5px;margin-top:2px;">Counts load on reveal; Doctor never fetches them.</div>')}
                    <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:2px;">
                        <button type="button" class="nf-btn nf-btn-primary nf-qdoc-finished" ${finished.length ? '' : 'disabled'}>Remove finished (${finished.length})</button>
                        <button type="button" class="nf-btn nf-btn-ghost nf-qdoc-archive" ${finished.length ? '' : 'disabled'}>Archive finished (${finished.length})</button>
                        <button type="button" class="nf-btn nf-btn-ghost nf-qdoc-dups" ${dupIds.length ? '' : 'disabled'}>Remove duplicates (${dupIds.length})</button>
                        <button type="button" class="nf-btn nf-btn-primary nf-qdoc-applyall" ${(finished.length || dupIds.length) ? '' : 'disabled'}>Apply all safe fixes</button>
                        <button type="button" class="nf-btn nf-btn-ghost nf-qdoc-restore" ${restorePoint ? '' : 'disabled'}>Restore snapshot${restorePoint ? ` (${restorePoint.items.length} items)` : ''}</button>
                        <button type="button" class="nf-btn nf-btn-ghost nf-qdoc-copy">Copy report</button>
                    </div>
                </div>
            </div>`;
        const close = () => modal.remove();
        modal.querySelector('.nf-modal-close').onclick = close;
        modal.onclick = (e) => { if (e.target === modal) close(); };
        modal.querySelector('.nf-qdoc-finished').onclick = () => { close(); removeCompletedFromQueue(); };
        const archiveBtn = modal.querySelector('.nf-qdoc-archive');
        if (archiveBtn) {
            archiveBtn.onclick = () => {
                const ids = new Set(finished.map(it => String(it.id)));
                if (!ids.size) return;
                const snapQ = nfQueueSnapshot();
                const snapF = { ...queueFoldersMap };
                nfSaveQueueRestorePoint();
                ids.forEach(id => setQueueFolder(id, 'Finished'));
                const before = readingQueue.length;
                readingQueue = readingQueue.filter(it => !ids.has(String(it.id)));
                const removed = before - readingQueue.length;
                rebuildQueueSet();
                saveQueue();
                if (isQueueView()) renderQueuePage();
                close();
                showUndoToast(`Archived ${removed} finished to "Finished"`, () => {
                    queueFoldersMap = snapF;
                    saveQueueFoldersMap();
                    nfRestoreQueueSnapshot(snapQ);
                    showToast('Queue restored');
                });
            };
        }
        const applyAllBtn = modal.querySelector('.nf-qdoc-applyall');
        if (applyAllBtn) {
            applyAllBtn.onclick = () => {
                const finIds = new Set(finished.map(it => String(it.id)));
                const remaining = readingQueue.filter(it => !finIds.has(String(it.id)));
                const seen = new Map();
                const dupSet = new Set();
                remaining.forEach(it => {
                    const base = typeof nfNormalizeSeriesTitle === 'function' ? nfNormalizeSeriesTitle(it.title) : '';
                    if (!base) return;
                    const k = `${base}|${typeof nfExtractChapterNum === 'function' ? nfExtractChapterNum(it.title) : 0}`;
                    if (seen.has(k) && seen.get(k) !== String(it.id)) dupSet.add(String(it.id));
                    else seen.set(k, String(it.id));
                });
                const all = new Set([...finIds, ...dupSet]);
                close();
                if (all.size) nfRemoveQueueItems(all, 'Removed finished + duplicates');
            };
        }
        const restoreBtn = modal.querySelector('.nf-qdoc-restore');
        if (restoreBtn) {
            restoreBtn.onclick = () => { close(); if (nfRestoreQueueRestorePoint()) showToast('Queue snapshot restored'); else showToast('No snapshot found'); };
        }
        modal.querySelector('.nf-qdoc-dups').onclick = () => { close(); nfRemoveQueueItems(new Set(dupIds), 'Removed duplicates'); };
        modal.querySelector('.nf-qdoc-copy').onclick = async () => {
            const report = [
                `Queue Doctor — ${readingQueue.length} items`,
                `Finished still queued: ${finished.length}${finished.length ? ' (' + finished.map(i => i.id).join(', ') + ')' : ''}`,
                `Exact duplicates: ${dupIds.length}${dupIds.length ? ' (' + dupIds.join(', ') + ')' : ''}`,
                `Similar-title pairs: ${similarPairs}${similarExamples.length ? ' (' + similarExamples.join('; ') + ')' : ''}`,
                `Missing cover: ${missingCover.length}`, `Missing title: ${missingTitle.length}`, `No cached page count: ${unknownPages.length}`
            ].join('\n');
            await copyToClipboard(report);
            showToast('Queue Doctor report copied');
        };
        document.body.appendChild(modal);
    }

    function nfComputeSpoilerShieldIds(items, statusOf) {
        const shielded = new Set();
        if (!settings.enableSpoilerShield || !Array.isArray(items)) return shielded;
        const byBase = new Map();
        items.forEach(it => {
            const base = typeof nfNormalizeSeriesTitle === 'function' ? nfNormalizeSeriesTitle(it?.title) : '';
            if (!base) return;
            const sid = String(it?.id || '');
            if (!sid) return;
            const ch = typeof nfExtractChapterNum === 'function' ? nfExtractChapterNum(it?.title) : 0;
            if (!byBase.has(base)) byBase.set(base, []);
            byBase.get(base).push({ id: sid, ch: ch || 1, status: statusOf(it) });
        });
        byBase.forEach(group => {
            if (group.length < 2) return;
            group.forEach(entry => {
                const hasEarlierUnfinished = group.some(o => o.id !== entry.id && o.ch < entry.ch && o.status !== 'completed');
                if (hasEarlierUnfinished) shielded.add(entry.id);
            });
        });
        return shielded;
    }

    function filterQueueList(list, query, status = 'all', folder = 'all') {
        const q = String(query || '').trim().toLowerCase();
        const out = list.filter(item => {
            if (!matchesQueueStatus(item, status)) return false;
            if (folder && folder !== 'all' && getQueueFolder(item?.id) !== folder) return false;
            if (!q) return true;
            const idStr = String(item?.id || '').toLowerCase();
            const titleStr = String(item?.title || '').toLowerCase();
            return idStr.includes(q) || titleStr.includes(q);
        });
        if (!settings.queueClusterSeries || out.length < 2) return out;
        const baseKey = (t) => String(t || '').toLowerCase()
            .replace(/\[[^\]]+\]|\([^)]+\)/g, ' ')
            .replace(/\b(?:vol\.?|ch\.?|part|ep\.?|episode|#)\s*\d+\b/gi, ' ')
            .replace(/\d+$/g, ' ')
            .replace(/[^a-z0-9\u3040-\u30ff\u4e00-\u9faf]+/g, ' ')
            .trim();
        const firstIdx = new Map();
        const clustered = out.map((item, idx) => {
            const k = baseKey(item?.title) || `id_${item?.id || idx}`;
            if (!firstIdx.has(k)) firstIdx.set(k, idx);
            return { item, idx, groupIdx: firstIdx.get(k) };
        });
        clustered.sort((a, b) => (a.groupIdx - b.groupIdx) || (a.idx - b.idx));
        return clustered.map(c => c.item);
    }

    function nfWeightedQueuePick(list) {
        const pool = Array.isArray(list) ? list.filter(Boolean) : [];
        if (!pool.length) return null;
        const weights = pool.map(it => {
            const st = getQueueItemStatus(it);
            return st === 'unread' ? 3 : (st === 'completed' ? 1 : 2);
        });
        const totalW = weights.reduce((a, b) => a + b, 0);
        let roll = Math.random() * totalW;
        for (let i = 0; i < pool.length; i++) {
            roll -= weights[i];
            if (roll <= 0) return pool[i];
        }
        return pool[pool.length - 1];
    }

    function getQueueResumeCandidate(list = readingQueue) {
        for (const item of list) {
            const status = getQueueItemStatus(item);
            if (status !== 'completed') return item;
        }
        return null;
    }

    function openQueueItem(item) {
        if (!item) return false;
        const sid = String(item.id);
        const prog = settings.enableReadProgress ? getReadProgress(sid) : null;
        const page = (prog && prog.page > 1) ? prog.page : 1;
        const url = `/g/${encodeURIComponent(sid)}/${page}/`;
        if (settings.openInNewTab) openUrlInNewTab(url, true);
        else window.location.assign(url);
        return true;
    }

    function resumeNextFromQueue(list = readingQueue) {
        const candidate = getQueueResumeCandidate(list);
        if (!candidate) {
            showToast('No in-progress or unread item in this queue view');
            return false;
        }
        return openQueueItem(candidate);
    }

    function openBookmarksModal() {
        document.getElementById('nf-bookmarks-modal')?.remove();
        const overlay = document.createElement('div');
        overlay.id = 'nf-bookmarks-modal';
        overlay.className = 'nf-modal-overlay active';
        const itemsHtml = pageBookmarksList.length
            ? pageBookmarksList.map((b, i) => {
                const cov = b.coverUrl || (typeof getKnownGalleryInfo === 'function' ? (getKnownGalleryInfo(b.id)?.coverUrl || '') : '') || (typeof metaStoreGet === 'function' ? (metaStoreGet(b.id)?.cover || '') : '');
                return `
                <div class="nf-hist-item">
                    <a class="nf-hist-main" href="/g/${escHtml(b.id)}/${Number(b.page) || 1}/">
                        ${cov ? `<img class="nf-hist-thumb" src="${escHtml(safeUrl(cov))}" loading="lazy">` : ''}
                        <div class="nf-hist-meta">
                            <div class="nf-hist-title">${escHtml(b.title || `#${b.id}`)}</div>
                            <div class="nf-hist-sub">Page ${Number(b.page) || 1}${b.total ? ` / ${b.total}` : ''} • #${escHtml(b.id)}</div>
                        </div>
                    </a>
                    <button type="button" class="nf-hist-note-btn nf-bm-del" data-idx="${i}" title="Remove bookmark"><i class="fa fa-trash"></i></button>
                    <button type="button" class="nf-hist-peek-btn nf-bm-peek" data-idx="${i}" title="Quick peek" aria-label="Quick peek bookmark"><i class="fa fa-eye"></i></button>
                </div>`;
            }).join('')
            : '<div class="nf-hist-empty">No page bookmarks yet. Open the reader tools menu (☰) and tap Bookmark!</div>';
        overlay.innerHTML = `
            <div class="nf-modal" role="dialog" aria-modal="true" aria-label="Page Bookmarks">
                <div class="nf-modal-header">
                    <h2><i class="fa fa-bookmark"></i> Page Bookmarks (${pageBookmarksList.length})</h2>
                    <button type="button" class="nf-modal-close" aria-label="Close"><i class="fa fa-times"></i></button>
                </div>
                <div class="nf-modal-body">${itemsHtml}</div>
            </div>`;
        document.body.appendChild(overlay);
        const prevBmFocus = document.activeElement instanceof HTMLElement ? document.activeElement : null;
        setBodyScrollLock('bookmarks-modal', true);
        const releaseBmFocus = trapFocus(overlay.querySelector('.nf-modal') || overlay);
        const onBmKey = (e) => { if (e.key === 'Escape') { e.preventDefault(); close(); } };
        const close = () => {
            document.removeEventListener('keydown', onBmKey, true);
            releaseBmFocus();
            setBodyScrollLock('bookmarks-modal', false);
            overlay.remove();
            if (prevBmFocus?.isConnected) prevBmFocus.focus({ preventScroll: true });
        };
        document.addEventListener('keydown', onBmKey, true);
        overlay.querySelector('.nf-modal-close').onclick = close;
        overlay.onclick = (e) => { if (e.target === overlay) close(); };
        overlay.querySelectorAll('.nf-bm-del').forEach(btn => {
            btn.onclick = () => {
                const idx = parseInt(btn.dataset.idx, 10);
                if (Number.isFinite(idx)) {
                    pageBookmarksList.splice(idx, 1);
                    savePageBookmarksList();
                    openBookmarksModal();
                }
            };
        });
        overlay.querySelectorAll('.nf-bm-peek').forEach(btn => {
            btn.onclick = (e) => {
                e.preventDefault();
                e.stopPropagation();
                const b = pageBookmarksList[parseInt(btn.dataset.idx, 10)];
                if (b) nfOpenPeekForInfo({ gid: b.id, title: b.title, href: `/g/${b.id}/${Number(b.page) || 1}/`, coverUrl: b.coverUrl || (typeof getKnownGalleryInfo === 'function' ? (getKnownGalleryInfo(b.id)?.coverUrl || '') : '') });
            };
        });
    }

    function openHistoryModal() {
        let overlay = document.getElementById('nf-history-modal');
        if (!overlay) {
            overlay = document.createElement('div');
            overlay.id = 'nf-history-modal';
            overlay.className = 'nf-modal-overlay';
            overlay.innerHTML = `
                <div class="nf-modal" role="dialog" aria-modal="true" aria-labelledby="nf-hist-title" tabindex="-1">
                    <div class="nf-modal-header">
                        <h2 id="nf-hist-title"><i class="fa fa-history"></i> Recently Viewed</h2>
                        <button type="button" class="nf-modal-close" aria-label="Close"><i class="fa fa-times"></i></button>
                    </div>
                    <div class="nf-hist-search-wrap"><input type="search" class="nf-hist-search" placeholder="Search history by title, ID, or note..." autocomplete="off"></div>
                    <div class="nf-modal-body" id="nf-hist-body"></div>
                    <div class="nf-modal-footer">
                        <button type="button" class="nf-btn" id="nf-hist-exp-md" title="Download history as Markdown"><i class="fa fa-file-alt"></i> MD</button>
                        <button type="button" class="nf-btn" id="nf-hist-exp-csv" title="Download history as CSV"><i class="fa fa-table"></i> CSV</button>
                        <button type="button" class="nf-btn" id="nf-hist-clear">Clear History</button>
                        <button type="button" class="nf-btn nf-btn-primary" id="nf-hist-close">Close</button>
                    </div>
                </div>
            `;
            document.body.appendChild(overlay);
            const onHistKey = (e) => {
                if (e.key === 'Escape' && overlay.classList.contains('active')) {
                    e.preventDefault();
                    e.stopImmediatePropagation();
                    closeHist();
                }
            };
            overlay._nfOnHistKey = onHistKey;
            let releaseHistFocusTrap = () => {};
            let prevHistFocus = null;
            const releaseHistFocus = () => { releaseHistFocusTrap(); releaseHistFocusTrap = () => {}; };
            overlay._nfReleaseHistFocus = releaseHistFocus;
            const closeHist = () => {
                overlay.classList.remove('active');
                document.removeEventListener('keydown', onHistKey, true);
                releaseHistFocus();
                setBodyScrollLock('history-modal', false);
                if (prevHistFocus?.isConnected) prevHistFocus.focus({ preventScroll: true });
                prevHistFocus = null;
            };
            overlay._nfOpenHist = () => {
                prevHistFocus = document.activeElement instanceof HTMLElement ? document.activeElement : prevHistFocus;
                overlay.classList.add('active');
                document.removeEventListener('keydown', onHistKey, true);
                document.addEventListener('keydown', onHistKey, true);
                setBodyScrollLock('history-modal', true);
                releaseHistFocusTrap();
                releaseHistFocusTrap = trapFocus(overlay.querySelector('.nf-modal'));
                overlay.querySelector('.nf-modal')?.focus({ preventScroll: true });
            };
            overlay.querySelector('.nf-modal-close').onclick = closeHist;
            overlay.querySelector('#nf-hist-close').onclick = closeHist;
            overlay.addEventListener('mousedown', (e) => { if (e.target === overlay) closeHist(); });
            const dlFile = (filename, mime, content) => {
                const blob = new Blob([content], { type: mime });
                const u = URL.createObjectURL(blob);
                const a = document.createElement('a');
                a.href = u;
                a.download = filename;
                document.body.appendChild(a);
                a.click();
                a.remove();
                setTimeout(() => URL.revokeObjectURL(u), 1000);
            };
            overlay.querySelector('#nf-hist-exp-md').onclick = () => {
                if (!readHistoryList.length) { showToast('History is empty'); return; }
                const md = '# NHentai Flow Reading History\n\n' + readHistoryList.map(it => {
                    const stars = getGalleryRating(it.id);
                    return `- [${it.title || `#${it.id}`}](${location.origin}/g/${it.id}/) (#${it.id}, p.${it.page || 1}${stars ? `, ★${stars}` : ''})`;
                }).join('\n');
                dlFile('nh-flow-history.md', 'text/markdown', md);
            };
            overlay.querySelector('#nf-hist-exp-csv').onclick = () => {
                if (!readHistoryList.length) { showToast('History is empty'); return; }
                const escCsv = s => `"${String(s || '').replace(/"/g, '""')}"`;
                const rows = ['id,title,page,total,rating,url'].concat(readHistoryList.map(it =>
                    [it.id, escCsv(it.title), it.page || 1, it.total || 0, getGalleryRating(it.id), `${location.origin}/g/${it.id}/`].join(',')
                ));
                dlFile('nh-flow-history.csv', 'text/csv', rows.join('\n'));
            };
            overlay.querySelector('#nf-hist-clear').onclick = () => {
                if (confirm('Clear your recently viewed reading history?')) {
                    readHistoryList = [];
                    saveReadHistoryList();
                    renderHistoryBody();
                    if (typeof updateAllMarkers === 'function') updateAllMarkers();
                }
            };
            overlay.querySelector('#nf-hist-body').addEventListener('click', (e) => {
                const peekBtn = e.target.closest('.nf-hist-peek-btn');
                if (peekBtn) {
                    e.preventDefault();
                    e.stopPropagation();
                    const it = readHistoryList.find(x => String(x.id) === String(peekBtn.dataset.peekId));
                    if (it) nfOpenPeekForInfo({ gid: it.id, title: it.title, href: `/g/${it.id}/`, coverUrl: it.coverUrl });
                    return;
                }
                const noteBtn = e.target.closest('.nf-hist-note-btn');
                if (noteBtn) {
                    e.preventDefault();
                    e.stopPropagation();
                    const id = noteBtn.dataset.noteId;
                    if (!id) return;
                    const current = getGalleryNote(id);
                    const next = window.prompt(`Private note for #${id} (leave empty to clear):`, current);
                    if (next === null) return;
                    setGalleryNote(id, next);
                    renderHistoryBody();
                    showToast(getGalleryNote(id) ? 'Note saved' : 'Note cleared');
                    return;
                }
                const mainLink = e.target.closest('.nf-hist-main');
                if (mainLink && !settings.openInNewTab && !e.ctrlKey && !e.metaKey && e.button === 0) {
                    closeHist();
                }
            });
            attachSheetSwipeDismiss(overlay.querySelector('.nf-modal'), () => overlay.querySelector('.nf-modal-body'), closeHist);
        }

        const histSearchInput = overlay.querySelector('.nf-hist-search');
        const applyHistSearch = () => {
            const q = (histSearchInput?.value || '').trim().toLowerCase();
            overlay.querySelectorAll('#nf-hist-body .nf-hist-item').forEach(el => {
                el.style.display = (!q || (el.dataset.search || '').includes(q)) ? '' : 'none';
            });
        };
        if (histSearchInput && !histSearchInput.dataset.bound) {
            histSearchInput.dataset.bound = '1';
            histSearchInput.addEventListener('input', applyHistSearch);
        }

        const renderHistoryBody = () => {
            const body = overlay.querySelector('#nf-hist-body');
            if (!readHistoryList.length) {
                body.innerHTML = '<div style="padding:20px;text-align:center;color:#999;">No recently viewed galleries recorded yet.</div>';
                return;
            }
            const newTabAttrs = settings.openInNewTab ? ' target="_blank" rel="noopener noreferrer"' : '';
            body.innerHTML = readHistoryList.map(item => {
                const prog = getReadProgress(item.id);
                const pg = (prog && prog.page) || item.page || 1;
                const tot = (prog && prog.total) || item.total || 0;
                const href = pg > 1 ? `/g/${escHtml(item.id)}/${pg}/` : `/g/${escHtml(item.id)}/`;
                const ago = new Date(item.ts || Date.now()).toLocaleDateString();
                const pgLabel = tot ? `Page ${pg} / ${tot}` : `Page ${pg}`;
                const note = getGalleryNote(item.id);
                const rStars = getGalleryRating(item.id);
                const starLabel = rStars ? ` &bull; <span style="color:#facc15;">★${rStars}</span>` : '';
                const noteHtml = note ? `<div class="nf-hist-note"><i class="fa fa-sticky-note"></i> ${escHtml(note)}</div>` : '';
                const searchBlob = `${item.id} ${item.title || ''} ${note || ''}`.toLowerCase();
                return `
                    <div class="nf-hist-item" data-search="${escHtml(searchBlob)}">
                        <a class="nf-hist-main" href="${href}"${newTabAttrs}>
                            <img class="nf-hist-thumb" src="${escHtml(safeUrl(item.coverUrl))}" loading="lazy">
                            <div class="nf-hist-meta">
                                <div class="nf-hist-title">${escHtml(item.title || `#${item.id}`)}</div>
                                <div class="nf-hist-sub">#${escHtml(item.id)} &bull; ${pgLabel} &bull; ${escHtml(ago)}${starLabel}</div>
                                ${noteHtml}
                            </div>
                        </a>
                        <button type="button" class="nf-hist-note-btn" data-note-id="${escHtml(item.id)}" title="${note ? 'Edit private note' : 'Add private note'}" aria-label="${note ? 'Edit' : 'Add'} note for ${escHtml(item.id)}"><i class="fa ${note ? 'fa-edit' : 'fa-sticky-note'}"></i></button>
                        <button type="button" class="nf-hist-peek-btn" data-peek-id="${escHtml(item.id)}" title="Quick peek" aria-label="Quick peek #${escHtml(item.id)}"><i class="fa fa-eye"></i></button>
                    </div>
                `;
            }).join('');
            applyHistSearch();
        };

        renderHistoryBody();
        overlay._nfOpenHist();
    }

    function updateQueueWidget() {
        if (!settings.enableQueue) return;

        const list = document.querySelector('.queue-list');
        const count = document.querySelector('.queue-count');
        const paginationContainer = document.querySelector('.queue-dock-pagination');
        if (!list || !count) return;

        for (const id of pendingQueueDeletes) {
            if (!queuedIdSet.has(id)) pendingQueueDeletes.delete(id);
        }

        const doneBtn = document.querySelector('.queue-done');
        if (doneBtn) {
            doneBtn.classList.toggle(
                'is-hidden',
                !list.classList.contains('is-editing') || pendingQueueDeletes.size === 0
            );
        }

        const totalAll = readingQueue.length;
        count.textContent = totalAll;
        count.style.display = totalAll > 0 ? 'flex' : 'none';

        const statusRow = list.closest('.queue-panel')?.querySelector('.nf-q-status-row') || null;
        if (statusRow) {
            statusRow.style.display = totalAll > 0 ? 'flex' : 'none';
            const counts = queueStatusCounts(readingQueue);
            const chipKey = queueStatusChipsKey(dockFilterStatus, counts);
            if (statusRow.dataset.chipKey !== chipKey) {
                statusRow.dataset.chipKey = chipKey;
                statusRow.innerHTML = queueStatusChipsHtml(dockFilterStatus, counts);
            }
        }

        const folderSel = document.querySelector('.queue-panel .nf-q-folder-select');
        if (folderSel) {
            const folders = getKnownQueueFolders();
            const extraFolderOpt = (dockFilterFolder && dockFilterFolder !== 'all' && !folders.includes(dockFilterFolder)) ? `<option value="${escHtml(dockFilterFolder)}">${escHtml(dockFilterFolder)}</option>` : '';
            const folderGoals = nfGetFolderGoals();
            folderSel.innerHTML = `<option value="all">All Folders</option>` + folders.map(f => { const n = readingQueue.filter(it => getQueueFolder(it.id) === f).length; const g = folderGoals[f]; return `<option value="${escHtml(f)}">${escHtml(f)} (${n}${g ? '/' + g : ''})</option>`; }).join('') + extraFolderOpt + `<option value="__new__">+ New Folder...</option>`;
            folderSel.value = (dockFilterFolder === 'all' || folders.includes(dockFilterFolder)) ? dockFilterFolder : 'all';
        }
        const filteredQueue = filterQueueList(readingQueue, dockFilterQuery, dockFilterStatus, dockFilterFolder);
        const totalItems = filteredQueue.length;

        if (totalItems === 0) {
            const emptyKey = totalAll === 0 ? 'empty' : `nomatch:${dockFilterQuery}:${dockFilterStatus}`;
            if (list.dataset.pageKey !== emptyKey) {
                list.dataset.pageKey = emptyKey;
                list.innerHTML = totalAll === 0
                    ? '<li style="grid-column: 1 / -1; padding: 20px; color: #999; font-size: 12px; font-style: italic;">Queue is empty.<p>Use the + on a gallery card to add it here.</p></li>'
                    : '<li style="grid-column: 1 / -1; padding: 16px; color: #999; font-size: 12px; font-style: italic;">No queued items match your filter.</li>';
            }
            if (paginationContainer) {
                paginationContainer.style.display = 'none';
                paginationContainer.dataset.pagKey = '';
            }
            return;
        }

        const totalPages = Math.ceil(totalItems / DOCK_ITEMS_PER_PAGE);
        if (dockCurrentPage > totalPages) dockCurrentPage = Math.max(1, totalPages);

        const startIdx = (dockCurrentPage - 1) * DOCK_ITEMS_PER_PAGE;
        const currentItems = filteredQueue.slice(startIdx, startIdx + DOCK_ITEMS_PER_PAGE);
        const pageKey = `${dockCurrentPage}:${dockFilterQuery}:${dockFilterStatus}:${currentItems.map(i => `${i.id}@${getReadProgress(i.id)?.page || 1}@${isQueueItemPinned(i) ? 1 : 0}@${getGalleryNote(i.id) ? 1 : 0}@${getQueueFolder(i.id) || ''}`).join(',')}:${settings.openInNewTab ? 1 : 0}`;

        if (list.dataset.pageKey === pageKey) {
            list.querySelectorAll('.queue-item').forEach(el => {
                el.classList.toggle('to-delete', pendingQueueDeletes.has(el.dataset.id));
            });
        } else {
            list.dataset.pageKey = pageKey;
            const newTabAttrs = settings.openInNewTab ? ' target="_blank" rel="noopener noreferrer" data-nf-new-tab="1"' : '';
            const shieldedIds = nfComputeSpoilerShieldIds(readingQueue, it => getQueueItemStatus(it));
            list.innerHTML = currentItems.map((item, idx) => {
                const prog = settings.enableReadProgress ? getReadProgress(item.id) : null;
                const resumeBadge = (prog && prog.page > 1) ? `<span class="nf-q-resume">p.${prog.page}</span>` : '';
                const noteText = getGalleryNote(item.id);
                const noteBadge = noteText ? `<span class="nf-q-note-badge" title="${escHtml(noteText)}"><i class="fa fa-sticky-note"></i></span>` : '';
                const targetHref = (prog && prog.page > 1) ? `/g/${escHtml(item.id)}/${prog.page}/` : escHtml(safeUrl(item.galleryUrl));
                const pinned = isQueueItemPinned(item);
                const showTopBtn = !(dockCurrentPage === 1 && idx === 0 && !dockFilterQuery && dockFilterStatus === 'all') && !pinned;
                const topBtnHtml = showTopBtn
                    ? `<button type="button" class="nf-q-top-btn" data-id="${escHtml(item.id)}" title="Move to top of queue" aria-label="Move to top of queue"><i class="fa fa-arrow-up"></i></button>`
                    : '';
                const curFolder = getQueueFolder(item.id);
                const folderPillHtml = `<button type="button" class="nf-q-folder-pill" data-folder-id="${escHtml(item.id)}" title="Assign queue folder">${escHtml(curFolder || '+Folder')}</button>`;
                const rStars = getGalleryRating(item.id);
                const ratingBadgeHtml = rStars ? `<span class="nf-q-rating-badge">★${rStars}</span>` : '';
                const pinBtnHtml = `<button type="button" class="nf-q-pin-btn${pinned ? ' is-pinned' : ''}" data-pin-id="${escHtml(item.id)}" title="${pinned ? 'Unpin from top' : 'Pin to top'}" aria-label="${pinned ? 'Unpin from top' : 'Pin to top'}" aria-pressed="${pinned ? 'true' : 'false'}"><svg viewBox="0 0 16 16" width="12" height="12" fill="currentColor" aria-hidden="true"><path d="M9.828.722a.5.5 0 0 1 .354.146l4.95 4.95a.5.5 0 0 1 0 .707c-.48.48-1.072.588-1.503.588-.177 0-.335-.018-.46-.039l-3.134 3.134a5.927 5.927 0 0 1 .16 1.013c.046.702-.032 1.687-.72 2.375a.5.5 0 0 1-.707 0l-2.829-2.828-3.182 3.182c-.195.195-1.219.902-1.414.707-.195-.195.512-1.22.707-1.414l3.182-3.182-2.828-2.829a.5.5 0 0 1 0-.707c.688-.688 1.673-.767 2.375-.72a5.922 5.922 0 0 1 1.013.16l3.134-3.133a2.772 2.772 0 0 1-.04-.461c0-.43.108-1.022.589-1.503a.5.5 0 0 1 .353-.146z"/></svg></button>`;
                const peekBtnHtml = `<button type="button" class="nf-q-peek-btn" data-peek-id="${escHtml(item.id)}" title="Quick peek" aria-label="Quick peek #${escHtml(item.id)}"><i class="fa fa-eye"></i></button>`;
                return `
                <li class="queue-item${pinned ? ' is-pinned' : ''}${pendingQueueDeletes.has(String(item.id)) ? ' to-delete' : ''}${shieldedIds.has(String(item.id)) ? ' nf-spoiler-shield' : ''}" data-id="${escHtml(item.id)}">
                  <div class="queue-image-wrapper">
                    <div class="queue-remove" data-id="${escHtml(item.id)}">
                        <i class="fa fa-times"></i>
                        <i class="fa fa-undo" style="color: #facc15;"></i>
                    </div>
                    ${topBtnHtml}
                    ${pinBtnHtml}
                    ${peekBtnHtml}
                    ${folderPillHtml}
                    ${ratingBadgeHtml}
                    ${resumeBadge}
                    ${noteBadge}
                    ${shieldedIds.has(String(item.id)) ? '<span class="nf-spoiler-badge">Spoiler</span>' : ''}
                    <a href="${targetHref}" class="cover-link"${newTabAttrs}>
                        <img src="${escHtml(safeUrl(item.coverUrl))}" loading="lazy">
                    </a>
                  </div>
                    <a title="${escHtml(item.title)}">
                        <div class="queue-id">#${escHtml(item.id)}</div>
                    </a>
                </li>
            `;
            }).join('');
        }

        if (paginationContainer) {
            if (totalPages > 1) {
                paginationContainer.style.display = 'flex';
                const pagKey = `${dockCurrentPage}/${totalPages}`;
                if (paginationContainer.dataset.pagKey !== pagKey) {
                    paginationContainer.dataset.pagKey = pagKey;
                    paginationContainer.innerHTML = `
                        <button class="queue-dock-btn queue-dock-prev" ${dockCurrentPage === 1 ? 'disabled' : ''} aria-label="Previous queue page"><i class="fa fa-chevron-left"></i></button>
                        <span class="queue-page-info">${dockCurrentPage} / ${totalPages}</span>
                        <button class="queue-dock-btn queue-dock-next" ${dockCurrentPage === totalPages ? 'disabled' : ''} aria-label="Next queue page"><i class="fa fa-chevron-right"></i></button>
                    `;
                }
            } else {
                paginationContainer.style.display = 'none';
                paginationContainer.dataset.pagKey = '';
            }
        }
    }

    function initQueueWidget() {
        const queueDock = document.querySelector('.queue-dock');
        if (!settings.enableQueue) {
            if (queueDock) queueDock.style.display = 'none';
            return;
        }
        if (queueDock) {
            queueDock.style.display = isReader ? 'none' : 'flex';
            return;
        }

        const dock = document.createElement('div');
        dock.className = 'queue-dock';
        dock.style.display = isReader ? 'none' : 'flex';

        dock.innerHTML = `
            <div class="queue-panel">
                <div class="queue-header">
                    <div class="queue-header-actions">
                        <span class="queue-btn-action queue-edit-mode">Delete Mode</span>
                        <span class="queue-btn-action queue-resume-next" title="Resume next in-progress or unread item"><i class="fa fa-play"></i> Resume</span>
                        <a href="/?view=queue" class="queue-btn-action queue-view-full">View Page</a>
                        <span class="queue-btn-action queue-random-pick" title="Open a random gallery from your queue"><i class="fa fa-dice"></i></span>
                        <span class="queue-btn-action queue-privacy-btn" title="Toggle thumbnail/cover blur"><i class="fa fa-eye-slash"></i></span>
                        <span class="queue-btn-action queue-bookmarks-btn" title="Saved page bookmarks"><i class="fa fa-bookmark"></i></span>
                        <span class="queue-btn-action queue-history-btn" title="Recently viewed galleries"><i class="fa fa-history"></i></span>
                        <span class="queue-btn-action queue-copy-ids" title="Copy all queued IDs"><i class="fa fa-copy"></i> IDs</span>
                        <span class="queue-btn-action queue-export-links" title="Copy queue titles & links"><i class="fa fa-share-alt"></i> Links</span>
                        <span class="queue-btn-action queue-doctor-btn" title="Scan queue health (duplicates, finished, missing covers)"><i class="fa fa-stethoscope"></i> Doctor</span>
                        <span class="queue-btn-action queue-done is-hidden">Save Changes</span>
                        <span class="queue-btn-action queue-cancel is-hidden">Cancel</span>
                        <span class="queue-btn-action queue-clear is-hidden">Select All</span>
                    </div>
                </div>
                <div class="nf-q-search-row">
                    <input type="text" class="nf-q-search-input" placeholder="Filter queue by ID or title..." autocomplete="off">
                    <button type="button" class="nf-q-mini-btn queue-prune-completed" title="Remove galleries already read to final page"><i class="fa fa-check-double"></i> Prune Read</button>
                </div>
                <div class="nf-q-folder-row">
                    <select class="nf-q-folder-select" aria-label="Filter queue by folder"></select>
                    <button type="button" class="nf-q-folder-goal" title="Set target count for the selected folder"><i class="fa fa-bullseye"></i></button>
                    <button type="button" class="nf-q-tag-pick" title="Pick a random queued gallery by tag or artist"><i class="fa fa-filter"></i> Tag Pick</button>
                </div>
                <div class="nf-q-status-row" role="group" aria-label="Filter queue by status"></div>
                <ul class="queue-list"></ul>
                <div class="queue-dock-pagination" style="display: none;"></div>
            </div>
            <div class="queue-toggle-btn" title="Toggle Queue" role="button" aria-label="Toggle Reading Queue">
                <i class="fa fa-clock"></i>
                <div class="queue-count">0</div>
            </div>
        `;

        document.body.appendChild(dock);

        let dockBackdrop = document.querySelector('.nf-dock-backdrop');
        if (!dockBackdrop) {
            dockBackdrop = document.createElement('div');
            dockBackdrop.className = 'nf-dock-backdrop';
            document.body.appendChild(dockBackdrop);
        }

        const toggle = dock.querySelector('.queue-toggle-btn');
        const panel = dock.querySelector('.queue-panel');
        const list = dock.querySelector('.queue-list');
        const paginationContainer = dock.querySelector('.queue-dock-pagination');

        const viewBtn = dock.querySelector('.queue-view-full');
        const editBtn = dock.querySelector('.queue-edit-mode');
        const clearBtn = dock.querySelector('.queue-clear');
        const doneBtn = dock.querySelector('.queue-done');
        const cancelBtn = dock.querySelector('.queue-cancel');

        let isEditingQueue = false;
        const toggleEditMode = (forceState = null) => {
            isEditingQueue = forceState !== null ? forceState : !isEditingQueue;
            pendingQueueDeletes.clear();

            list.classList.toggle('is-editing', isEditingQueue);
            editBtn.classList.toggle('is-hidden', isEditingQueue);
            viewBtn.classList.toggle('is-hidden', isEditingQueue);
            clearBtn.classList.toggle('is-hidden', !isEditingQueue);
            cancelBtn.classList.toggle('is-hidden', !isEditingQueue);
            doneBtn.classList.add('is-hidden');

            list.querySelectorAll('.queue-item.to-delete').forEach(item => item.classList.remove('to-delete'));
        };

        editBtn.onclick = () => toggleEditMode(true);
        cancelBtn.onclick = () => toggleEditMode(false);

        doneBtn.onclick = () => {
            if (!isEditingQueue || pendingQueueDeletes.size === 0) return;
            readingQueue = readingQueue.filter(item => !pendingQueueDeletes.has(String(item.id)));
            toggleEditMode(false);
            saveQueue();
            if (isQueueView()) renderQueuePage();
        };

        const copyIdsBtn = dock.querySelector('.queue-copy-ids');
        if (copyIdsBtn) {
            copyIdsBtn.onclick = async () => {
                if (!readingQueue.length) return;
                const text = readingQueue.map(i => i.id).join(', ');
                await copyToClipboard(text);
                flashButton(copyIdsBtn, '<i class="fa fa-check"></i> Copied');
            };
        }

        clearBtn.onclick = () => {
            if (!isEditingQueue) return;
            readingQueue.forEach(item => pendingQueueDeletes.add(String(item.id)));
            doneBtn.classList.toggle('is-hidden', pendingQueueDeletes.size === 0);
            updateQueueWidget();
        };

        const qSearchInput = dock.querySelector('.nf-q-search-input');
        if (qSearchInput) {
            qSearchInput.addEventListener('input', () => {
                dockFilterQuery = qSearchInput.value;
                dockCurrentPage = 1;
                updateQueueWidget();
            });
        }

        const dockStatusRow = dock.querySelector('.nf-q-status-row');
        if (dockStatusRow) {
            dockStatusRow.addEventListener('click', (e) => {
                const chip = e.target.closest('[data-queue-status]');
                if (!chip) return;
                const next = chip.dataset.queueStatus;
                if (!next || next === dockFilterStatus) return;
                dockFilterStatus = next;
                dockCurrentPage = 1;
                updateQueueWidget();
            });
        }

        const pruneBtn = dock.querySelector('.queue-prune-completed');
        if (pruneBtn) {
            pruneBtn.onclick = () => removeCompletedFromQueue();
        }

        const doctorBtn = dock.querySelector('.queue-doctor-btn');
        if (doctorBtn) {
            doctorBtn.onclick = () => openQueueDoctorModal();
        }

        const resumeBtn = dock.querySelector('.queue-resume-next');
        if (resumeBtn) {
            resumeBtn.onclick = () => resumeNextFromQueue(filterQueueList(readingQueue, dockFilterQuery, dockFilterStatus, dockFilterFolder));
        }
        const randQBtn = dock.querySelector('.queue-random-pick');
        if (randQBtn) {
            randQBtn.onclick = () => {
                if (!readingQueue.length) { showToast('Queue is empty'); return; }
                const pick = nfWeightedQueuePick(readingQueue);
                if (!pick) return;
                const prog = getReadProgress(pick.id);
                const url = `/g/${pick.id}/${prog && prog.page > 1 ? prog.page : 1}/`;
                if (settings.openInNewTab) openUrlInNewTab(url, true);
                else window.location.assign(url);
            };
        }
        const privBtn = dock.querySelector('.queue-privacy-btn');
        if (privBtn) {
            privBtn.classList.toggle('is-active', !!settings.privacyBlur);
            privBtn.onclick = () => {
                settings.privacyBlur = !settings.privacyBlur;
                saveSettings();
                applySettings();
                showToast(settings.privacyBlur ? 'Privacy blur ON' : 'Privacy blur OFF');
            };
        }
        const folderSelEl = dock.querySelector('.nf-q-folder-select');
        if (folderSelEl) {
            folderSelEl.addEventListener('change', () => {
                if (folderSelEl.value === '__new__') {
                    const name = window.prompt('New folder name:');
                    if (name && name.trim()) {
                        dockFilterFolder = name.trim().slice(0, 32);
                    } else {
                        folderSelEl.value = dockFilterFolder || 'all';
                    }
                } else {
                    dockFilterFolder = folderSelEl.value || 'all';
                }
                dockCurrentPage = 1;
                updateQueueWidget();
            });
        }
        const folderGoalBtn = dock.querySelector('.nf-q-folder-goal');
        if (folderGoalBtn) {
            folderGoalBtn.onclick = () => {
                if (!dockFilterFolder || dockFilterFolder === 'all') { showToast('Pick a folder first, then set its goal'); return; }
                const cur = nfGetFolderGoals()[dockFilterFolder] || '';
                const val = window.prompt(`Target count for folder "${dockFilterFolder}" (0 = clear):`, String(cur));
                if (val === null) return;
                const n = parseInt(val, 10) || 0;
                nfSetFolderGoal(dockFilterFolder, n);
                updateQueueWidget();
                showToast(n > 0 ? `Folder goal set: ${dockFilterFolder} (${n})` : 'Folder goal cleared');
            };
        }

        const expLinksBtn = dock.querySelector('.queue-export-links');
        if (expLinksBtn) {
            expLinksBtn.onclick = async () => {
                const list = filterQueueList(readingQueue, dockFilterQuery, dockFilterStatus, dockFilterFolder);
                if (!list.length) { showToast('No items to copy'); return; }
                const out = list.map(it => `${it.title || `#${it.id}`} — ${location.origin}/g/${it.id}/`).join('\n');
                await copyToClipboard(out);
                showToast(`Copied ${list.length} link${list.length === 1 ? '' : 's'}`);
            };
        }
        const tagPickBtn = dock.querySelector('.nf-q-tag-pick');
        if (tagPickBtn) {
            tagPickBtn.onclick = () => {
                if (!readingQueue.length) { showToast('Queue is empty'); return; }
                const counts = new Map();
                readingQueue.forEach(it => {
                    const m = metaCache.get(String(it.id)) || metaStoreGet(String(it.id));
                    if (!m || !Array.isArray(m.tags)) return;
                    m.tags.forEach(t => {
                        if (t && t.name && (t.type === 'tag' || t.type === 'artist' || t.type === 'parody')) {
                            counts.set(t.name.toLowerCase(), (counts.get(t.name.toLowerCase()) || 0) + 1);
                        }
                    });
                });
                const topTags = [...counts.entries()].sort((a, b) => b[1] - a[1]).slice(0, 8).map(([n, c]) => `${n} (${c})`).join(', ');
                const kw = window.prompt(`Enter tag, artist, or title keyword to roll from queue:${topTags ? `\nTop cached: ${topTags}` : ''}`);
                if (!kw || !kw.trim()) return;
                const needle = kw.trim().toLowerCase();
                const matches = readingQueue.filter(it => {
                    if (String(it.title || '').toLowerCase().includes(needle)) return true;
                    const m = metaCache.get(String(it.id)) || metaStoreGet(String(it.id));
                    return !!(m && Array.isArray(m.tags) && m.tags.some(t => t && t.name && String(t.name).toLowerCase().includes(needle)));
                });
                if (!matches.length) { showToast(`No queued gallery matches "${kw.trim()}"`); return; }
                const pick = matches[Math.floor(Math.random() * matches.length)];
                const prog = getReadProgress(pick.id);
                const url = `/g/${pick.id}/${prog && prog.page > 1 ? prog.page : 1}/`;
                if (settings.openInNewTab) openUrlInNewTab(url, true);
                else window.location.assign(url);
            };
        }
        const bmBtn = dock.querySelector('.queue-bookmarks-btn');
        if (bmBtn) {
            bmBtn.onclick = () => openBookmarksModal();
        }
        const histBtn = dock.querySelector('.queue-history-btn');
        if (histBtn) {
            histBtn.onclick = () => openHistoryModal();
        }

        list.addEventListener('click', (e) => {
            const shieldEl = e.target.closest('.nf-spoiler-shield');
            if (shieldEl && !shieldEl.classList.contains('nf-spoiler-revealed') && e.target.closest('.cover-link')) {
                e.preventDefault();
                e.stopPropagation();
                shieldEl.classList.add('nf-spoiler-revealed');
                return;
            }
            const peekBtn = e.target.closest('.nf-q-peek-btn');
            if (peekBtn && !isEditingQueue) {
                e.preventDefault();
                e.stopPropagation();
                const it = readingQueue.find(x => String(x.id) === String(peekBtn.dataset.peekId));
                if (it) nfOpenPeekForInfo({ gid: it.id, title: it.title, href: it.galleryUrl || `/g/${it.id}/`, coverUrl: it.coverUrl });
                return;
            }
            const folderBtn = e.target.closest('.nf-q-folder-pill');
            if (folderBtn && !isEditingQueue) {
                e.preventDefault();
                e.stopPropagation();
                const gid = folderBtn.dataset.folderId;
                const folders = getKnownQueueFolders();
                const cur = getQueueFolder(gid);
                const idx = cur ? folders.indexOf(cur) : -1;
                const next = idx === -1 ? folders[0] : (idx + 1 < folders.length ? folders[idx + 1] : '');
                setQueueFolder(gid, next);
                updateQueueWidget();
                showToast(next ? `Folder: ${next}` : 'Removed from folder');
                return;
            }
            const pinBtn = e.target.closest('.nf-q-pin-btn');
            if (pinBtn && !isEditingQueue) {
                e.preventDefault();
                e.stopPropagation();
                toggleQueuePin(pinBtn.dataset.pinId);
                return;
            }
            const topBtn = e.target.closest('.nf-q-top-btn');
            if (topBtn && !isEditingQueue) {
                e.preventDefault();
                e.stopPropagation();
                moveQueueItemToTop(topBtn.dataset.id);
                return;
            }
            if (!isEditingQueue) return;
            const itemEl = e.target.closest('.queue-item');
            if (!itemEl) return;

            e.preventDefault();
            e.stopPropagation();

            const id = itemEl.dataset.id;
            if (pendingQueueDeletes.has(id)) pendingQueueDeletes.delete(id);
            else pendingQueueDeletes.add(id);

            itemEl.classList.toggle('to-delete', pendingQueueDeletes.has(id));
            doneBtn.classList.toggle('is-hidden', pendingQueueDeletes.size === 0);
        });

        paginationContainer.addEventListener('click', (e) => {
            if (e.target.closest('.queue-dock-prev')) {
                if (dockCurrentPage > 1) {
                    dockCurrentPage--;
                    updateQueueWidget();
                    list.scrollTop = 0;
                }
            } else if (e.target.closest('.queue-dock-next')) {
                const totalPages = dockTotalPages();
                if (dockCurrentPage < totalPages) {
                    dockCurrentPage++;
                    updateQueueWidget();
                    list.scrollTop = 0;
                }
            }
        });

        let isScrollOnCooldown = false;
        list.addEventListener('wheel', (e) => {
            e.preventDefault();
            if (isScrollOnCooldown) return;
            const totalPages = dockTotalPages();
            if (totalPages <= 1) return;

            isScrollOnCooldown = true;
            if (e.deltaY > 0 && dockCurrentPage < totalPages) {
                dockCurrentPage++;
                updateQueueWidget();
            } else if (e.deltaY < 0 && dockCurrentPage > 1) {
                dockCurrentPage--;
                updateQueueWidget();
            }
            setTimeout(() => { isScrollOnCooldown = false; }, 150);
        }, { passive: false });

        let touchStartX = 0, touchStartY = 0;
        list.addEventListener('touchstart', (e) => {
            touchStartX = e.changedTouches[0].screenX;
            touchStartY = e.changedTouches[0].screenY;
        }, { passive: true });

        list.addEventListener('touchend', (e) => {
            const deltaX = e.changedTouches[0].screenX - touchStartX;
            const deltaY = e.changedTouches[0].screenY - touchStartY;

            if (Math.abs(deltaX) > Math.abs(deltaY) && Math.abs(deltaX) > 40) {
                const totalPages = dockTotalPages();
                if (deltaX < 0 && dockCurrentPage < totalPages) {
                    dockCurrentPage++;
                    updateQueueWidget();
                } else if (deltaX > 0 && dockCurrentPage > 1) {
                    dockCurrentPage--;
                    updateQueueWidget();
                }
            }
        }, { passive: true });

        window.addEventListener('storage', (e) => {
            if (e.key === 'nhentai_queue_v1') {
                clearTimeout(saveQueueTimeout);
                queueDirty = false;
                let parsed = [];
                if (e.newValue) {
                    try { parsed = JSON.parse(e.newValue); } catch (err) { return; }
                    if (!Array.isArray(parsed)) return;
                }
                readingQueue = parsed.filter(item => item && /^[1-9]\d*$/.test(String(item.id)));
                rebuildQueueSet();
                pendingQueueDeletes.clear();
                if (isEditingQueue) toggleEditMode(false);
                dockCurrentPage = 1;
                updateQueueWidget();
                updateAllQueueButtons();
                if (isQueueView()) renderQueuePage();
                return;
            }
            if (e.key === 'nhentai_queue_sort' && e.newValue && QUEUE_SORT_MODES.has(e.newValue)) {
                currentSortMode = e.newValue;
                updateQueueWidget();
                if (isQueueView()) renderQueuePage();
            }
        });

        const closeSheet = () => {
            panel.classList.remove('is-visible');
            panel.style.transform = '';
            panel.style.transition = '';
            dockBackdrop.classList.remove('is-visible');
            toggle.classList.remove('active');
            document.body.classList.remove('nf-queue-sheet-open');
            setBodyScrollLock('queue-sheet', false);
            toggleEditMode(false);
        };
        dockBackdrop.onclick = closeSheet;
        attachSheetSwipeDismiss(panel, () => panel.querySelector('.queue-list'), closeSheet);
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && panel.classList.contains('is-visible') && !document.querySelector('.nf-modal-overlay.active')) {
                closeSheet();
            }
        });

        toggle.onclick = () => {
            if (panel.classList.contains('is-visible')) {
                closeSheet();
                return;
            }
            panel.classList.add('is-visible');
            dockBackdrop.classList.add('is-visible');
            toggle.classList.add('active');
            document.body.classList.add('nf-queue-sheet-open');
            setBodyScrollLock('queue-sheet', true);

            const currentId = window.location.pathname.match(/\/g\/(\d+)/)?.[1];
            if (currentId) {
                const itemIndex = readingQueue.findIndex(item => String(item.id) === currentId);
                if (itemIndex > -1) {
                    const targetPage = Math.floor(itemIndex / DOCK_ITEMS_PER_PAGE) + 1;
                    if (dockCurrentPage !== targetPage) {
                        dockCurrentPage = targetPage;
                        updateQueueWidget();
                    }
                }
            }
        };

        updateQueueWidget();
    }

    const PAGTPL_KEY = 'nhentai_flow_pagtpl';
    let pagTpl = readJSON(PAGTPL_KEY, null);
    let lastCapturedPagKey = '';

    const PAG_ICON = {
        first: '<i class="fa fa-chevron-left"></i><i class="fa fa-chevron-left"></i>',
        previous: '<i class="fa fa-chevron-left"></i>',
        next: '<i class="fa fa-chevron-right"></i>',
        last: '<i class="fa fa-chevron-right"></i><i class="fa fa-chevron-right"></i>'
    };

    function pagSig() {
        return pagTpl && pagTpl.sections && pagTpl.sections.length
            ? pagTpl.sections.map(x => x.tag + '.' + x.className).join('|')
            : 'fallback';
    }

    let pagTplCapturedOnRoute = false;

    function captureNativePagination() {
        if (pagTplCapturedOnRoute && pagTpl && pagTpl.sections && pagTpl.sections.length) return;
        const secs = Array.from(document.querySelectorAll(SEL.pagination)).filter(el => !el.closest('#nf-queue-root'));
        if (!secs.length) return;
        pagTplCapturedOnRoute = true;
        const quickKey = secs.map(s => `${s.tagName}:${s.className}:${s.childElementCount}`).join('|');
        if (quickKey === lastCapturedPagKey && pagTpl && pagTpl.sections && pagTpl.sections.length) return;
        lastCapturedPagKey = quickKey;

        const tpl = { sections: [], roles: Object.assign({}, pagTpl && pagTpl.roles) };
        secs.forEach(sec => {
            tpl.sections.push({ tag: sec.tagName.toLowerCase(), className: sec.className });
            sec.querySelectorAll('a, span, button').forEach(el => {
                const c = el.classList;
                let role = null;
                if (c.contains('first')) role = 'first';
                else if (c.contains('previous')) role = 'previous';
                else if (c.contains('next')) role = 'next';
                else if (c.contains('last')) role = 'last';
                else if (c.contains('page')) role = c.contains('current') ? 'current' : 'page';
                if (!role) return;
                let cls = String(el.className);
                if (role === 'page') cls = cls.split(/\s+/).filter(t => t && t !== 'current').join(' ');
                tpl.roles[role] = {
                    tag: el.tagName.toLowerCase(),
                    cls,
                    html: (role === 'page' || role === 'current') ? null : el.innerHTML
                };
            });
        });

        const before = JSON.stringify(pagTpl);
        const after = JSON.stringify(tpl);
        if (before !== after) {
            pagTpl = tpl;
            try { localStorage.setItem(PAGTPL_KEY, after); } catch (e) {}
        }
    }

    function pagRole(role) {
        const R = (pagTpl && pagTpl.roles) || {};
        if (R[role]) return { tag: R[role].tag, cls: R[role].cls, html: R[role].html };

        const strip = (cls, tok) => cls.split(/\s+/).filter(t => t && t !== tok).join(' ');
        const swap = (cls, from, to) => cls.split(/\s+/).map(t => (t === from ? to : t)).join(' ');
        if (role === 'current' && R.page) return { tag: R.page.tag, cls: R.page.cls + ' current', html: null };
        if (role === 'page' && R.current) return { tag: R.current.tag, cls: strip(R.current.cls, 'current'), html: null };

        const sources = { first: ['previous', 'last', 'next'], previous: ['next', 'first', 'last'], next: ['previous', 'last', 'first'], last: ['next', 'first', 'previous'] };
        for (const src of (sources[role] || [])) {
            if (R[src]) return { tag: R[src].tag, cls: swap(R[src].cls, src, role), html: null };
        }
        return { tag: 'a', cls: role === 'current' ? 'page current' : role, html: null };
    }

    function createPagination(totalItems, currentPage, itemsPerPage) {
        const totalPages = Math.ceil(totalItems / itemsPerPage);
        if (totalPages <= 1) return null;

        const hasTpl = !!(pagTpl && pagTpl.sections && pagTpl.sections.length);
        const defs = hasTpl
            ? pagTpl.sections
            : [{ tag: 'section', className: 'pagination desktop-pagination nf-pag-fallback' }];
        const frag = document.createDocumentFragment();
        const href = (p) => `/?view=queue&page=${p}`;

        defs.forEach(def => {
            const sec = document.createElement(def.tag);
            sec.className = def.className;

            const add = (role, p, label) => {
                const d = pagRole(role);
                const el = document.createElement(d.tag);
                el.className = d.cls;
                if (d.tag === 'a') el.href = href(p);
                el.innerHTML = d.html != null ? d.html : (PAG_ICON[role] || label);
                sec.appendChild(el);
            };

            if (currentPage > 1) {
                add('first', 1);
                add('previous', currentPage - 1);
            }
            for (let i = 1; i <= totalPages; i++) {
                if (i === 1 || (i >= currentPage - 5 && i <= currentPage + 5)) {
                    add(i === currentPage ? 'current' : 'page', i, String(i));
                }
            }
            if (currentPage < totalPages) {
                add('next', currentPage + 1);
                add('last', totalPages);
            }
            frag.appendChild(sec);
        });

        return frag;
    }

    function shuffleInPlace(arr) {
        for (let i = arr.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [arr[i], arr[j]] = [arr[j], arr[i]];
        }
        return arr;
    }

    function queueItemPageCount(item) {
        const id = String(item?.id || '');
        return id ? getCachedPageCount(id) : 0;
    }

    function sortReadingQueueByPages(mode, list = readingQueue) {
        const direction = mode === 'shortest' ? 1 : -1;
        list.sort((a, b) => {
            const pa = queueItemPageCount(a);
            const pb = queueItemPageCount(b);
            if (pa > 0 && pb > 0 && pa !== pb) return (pa - pb) * direction;
            if (pa > 0 && pb === 0) return -1;
            if (pa === 0 && pb > 0) return 1;
            return (b.addedAt || 0) - (a.addedAt || 0);
        });
    }

    let queueSortRefreshTimer = null;
    function scheduleQueueSortRefresh() {
        clearTimeout(queueSortRefreshTimer);
        queueSortRefreshTimer = setTimeout(() => {
            if (!QUEUE_PAGE_SORTS.has(currentSortMode)) return;
            reorderQueueWithPins(currentSortMode);
            saveQueue();
            updateQueueWidget();
            if (isQueueView()) renderQueuePage();
        }, 250);
    }

    function applyQueueSort(mode) {
        if (!QUEUE_SORT_MODES.has(mode)) return;
        setQueueSortMode(mode);
        reorderQueueWithPins(mode);

        if (QUEUE_PAGE_SORTS.has(mode)) {
            pageCountMetaFetched = 0;
            let requested = 0;
            for (const item of readingQueue) {
                if (requested >= QUEUE_SORT_META_LIMIT) break;
                if (!queueItemPageCount(item)) {
                    schedulePageCountMetaFetch(item.id, true);
                    requested++;
                }
            }
        }

        saveQueue();
        renderQueuePage();
    }

    let nfQueuePrevTitle = null;

    function renderQueuePage() {
        const params = new URLSearchParams(window.location.search);
        if (params.get('view') !== 'queue') return;

        if (nfQueuePrevTitle == null) nfQueuePrevTitle = document.title;
        document.title = "Reading Queue";
        const content = getQueueRoot(true);
        if (!content) return;
        content.innerHTML = '';
        content.dataset.rendered = window.location.search;
        content.dataset.pagSig = pagSig();

        const ITEMS_PER_PAGE = 25;
        let currentPage = parseInt(params.get('page'), 10) || 1;
        const filteredItems = filterQueueList(readingQueue, queuePageFilterQuery, queuePageFilterStatus);
        const totalItems = filteredItems.length;
        const hasActiveFilter = !!queuePageFilterQuery || queuePageFilterStatus !== 'all';
        const totalPages = Math.max(1, Math.ceil(totalItems / ITEMS_PER_PAGE));
        if (currentPage < 1) currentPage = 1;
        if (currentPage > totalPages) currentPage = totalPages;

        const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
        const currentItems = filteredItems.slice(startIndex, startIndex + ITEMS_PER_PAGE);

        const totalQueuePages = filteredItems.reduce((sum, it) => sum + (queueItemPageCount(it) || 24), 0);
        const queueReadTime = typeof nfFormatReadTime === 'function' ? nfFormatReadTime(totalQueuePages) : '';
        const header = document.createElement('div');
        header.innerHTML = `
            <h1>
                <span><i class="fa fa-clock color-icon"></i> Reading queue</span>
                <span class="count">(${totalItems}${hasActiveFilter ? ` / ${readingQueue.length}` : ''}${queueReadTime ? ` · ${escHtml(queueReadTime)}` : ''})</span>
            </h1>
        `;
        content.appendChild(header);

        const toolbar = document.createElement('div');
        toolbar.className = 'queue-toolbar';

        const leftGroup = document.createElement('div');
        leftGroup.className = 'queue-group segmented';

        const rightGroup = document.createElement('div');
        rightGroup.className = 'queue-group right';

        const buttons = [
            { id: 'newest', label: 'newest' },
            { id: 'oldest', label: 'oldest' },
            { id: 'manual', label: 'manual' },
            { id: 'shortest', label: 'fewest pg' },
            { id: 'longest', label: 'most pg' },
            { id: 'shuffle', label: 'shuffle' }
        ];

        if (totalItems > 1) {
            const sortLabel = document.createElement('span');
            sortLabel.className = 'q-sort-label';
            sortLabel.textContent = 'Sort:';
            leftGroup.appendChild(sortLabel);

            buttons.forEach(btn => {
                const buttonEl = document.createElement('button');
                buttonEl.className = `btn-q-tool ${currentSortMode === btn.id ? 'active' : ''}`;
                buttonEl.setAttribute('data-text', btn.label);
                buttonEl.textContent = btn.label;
                buttonEl.onclick = () => applyQueueSort(btn.id);
                leftGroup.appendChild(buttonEl);
            });
        }

        const resumeNextBtn = document.createElement('button');
        resumeNextBtn.className = 'btn-q-tool';
        resumeNextBtn.style.marginRight = '8px';
        resumeNextBtn.setAttribute('data-text', 'Resume Next');
        resumeNextBtn.textContent = 'Resume Next';
        resumeNextBtn.title = 'Open the next in-progress or unread gallery in this queue view';
        resumeNextBtn.onclick = () => resumeNextFromQueue(filteredItems);

        const randPickBtn = document.createElement('button');
        randPickBtn.className = 'btn-q-tool';
        randPickBtn.style.marginRight = '8px';
        randPickBtn.textContent = 'Random Pick';
        randPickBtn.title = 'Open a random unread or in-progress gallery from this queue view';
        randPickBtn.onclick = () => {
            const pick = nfWeightedQueuePick(filteredItems);
            if (!pick) { showToast('Queue is empty'); return; }
            openQueueItem(pick);
        };

        const cleanDupBtn = document.createElement('button');
        cleanDupBtn.className = 'btn-q-tool';
        cleanDupBtn.style.marginRight = '8px';
        cleanDupBtn.textContent = 'Clean Series Dups';
        cleanDupBtn.title = 'Find and remove duplicate series/chapter entries in your queue';
        cleanDupBtn.onclick = () => {
            if (typeof nfNormalizeSeriesTitle !== 'function') return;
            const seen = new Map();
            const dups = [];
            readingQueue.forEach(it => {
                const k = `${nfNormalizeSeriesTitle(it.title)}|${nfExtractChapterNum(it.title)}`;
                if (!nfNormalizeSeriesTitle(it.title)) return;
                if (seen.has(k)) dups.push(it);
                else seen.set(k, it);
            });
            if (!dups.length) { showToast('No duplicate entries found in queue'); return; }
            if (!window.confirm(`Remove ${dups.length} duplicate entry(ies) from queue?\n(${dups.slice(0, 3).map(d => d.title).join(', ')})`)) return;
            const dupSet = new Set(dups.map(d => String(d.id)));
            nfRemoveQueueItems(dupSet, 'Removed duplicates');
        };

        const discoverBtn = document.createElement('button');
        discoverBtn.className = 'q-discover';
        discoverBtn.textContent = 'Surprise Me';
        discoverBtn.title = "Let the script pick new galleries for your queue based on your favorites.";

        discoverBtn.onclick = async () => {
            const originalText = 'Surprise Me';
            const allButtons = toolbar.querySelectorAll('button');

            allButtons.forEach(btn => {
                btn.disabled = true;
                btn.style.opacity = '0.5';
                btn.style.cursor = 'not-allowed';
            });

            discoverBtn.style.opacity = '1';
            discoverBtn.classList.add('is-processing');

            try {
                await runDiscoverFlow((status) => { discoverBtn.textContent = status; });
                discoverBtn.textContent = 'Completed';
                discoverBtn.style.background = '#3c763d';
                setTimeout(() => renderQueuePage(), 1000);
            } catch (err) {
                console.error(err);
                discoverBtn.textContent = /Not logged in/.test(err && err.message)
                    ? 'Login required'
                    : 'Error: ' + String((err && err.message) || 'unknown').slice(0, 40);
                discoverBtn.style.background = '#a94442';

                setTimeout(() => {
                    discoverBtn.textContent = originalText;
                    discoverBtn.style.removeProperty('background');
                    allButtons.forEach(btn => {
                        btn.disabled = false;
                        btn.style.opacity = '1';
                        btn.style.cursor = 'pointer';
                    });
                }, 3000);
            } finally {
                discoverBtn.classList.remove('is-processing');
            }
        };

        if (totalItems > 1) {
            const reorderBtn = document.createElement('button');
            reorderBtn.className = `btn-q-tool${queuePageReorderMode ? ' active' : ''}`;
            reorderBtn.style.marginRight = '8px';
            reorderBtn.setAttribute('data-text', 'Reorder');
            reorderBtn.textContent = 'Reorder';
            reorderBtn.title = 'Show move up / down controls for manual ordering';
            reorderBtn.setAttribute('aria-pressed', queuePageReorderMode ? 'true' : 'false');
            reorderBtn.onclick = () => {
                queuePageReorderMode = !queuePageReorderMode;
                if (queuePageReorderMode) setQueueSortMode('manual');
                renderQueuePage();
            };
            rightGroup.appendChild(reorderBtn);
        }

        if (readingQueue.length > 0) { rightGroup.appendChild(resumeNextBtn); rightGroup.appendChild(randPickBtn); rightGroup.appendChild(cleanDupBtn); }
        rightGroup.appendChild(discoverBtn);
        const discoverInfo = document.createElement('details');
        discoverInfo.className = 'q-discover-info';

        const infoToggle = document.createElement('summary');
        infoToggle.textContent = 'ⓘ';

        const infoMessage = document.createElement('p');
        infoMessage.textContent =
            "Surprise Me uses the site's API to find recommendations. " +
            'If you use it several times in a row, the next run may take longer while the API limit resets.';

        discoverInfo.append(infoToggle, infoMessage);
        rightGroup.appendChild(discoverInfo);

        if (readingQueue.length > 0) {
            const doctorBtn = document.createElement('button');
            doctorBtn.className = 'btn-q-tool nf-q-doctor-btn';
            doctorBtn.style.marginRight = '8px';
            doctorBtn.setAttribute('data-text', 'Queue Doctor');
            doctorBtn.textContent = 'Queue Doctor';
            doctorBtn.title = 'Scan queue for duplicates, finished items, missing covers and unknown page counts';
            doctorBtn.onclick = () => openQueueDoctorModal();
            rightGroup.appendChild(doctorBtn);

            const exportBtn = document.createElement('button');
            exportBtn.className = 'btn-q-tool nf-q-export-btn';
            exportBtn.style.marginRight = '8px';
            exportBtn.setAttribute('data-text', 'Export');
            exportBtn.textContent = 'Export';
            exportBtn.title = 'Download queue as an HTML bookmarks file';
            exportBtn.onclick = () => {
                const links = readingQueue.map(it => `    <DT><A HREF="${escHtml(it.galleryUrl || `/g/${it.id}/`)}" ADD_DATE="${Math.floor((Number(it.addedAt) || Date.now()) / 1000)}">${escHtml(it.title || `#${it.id}`)}</A>`).join('\n');
                const html = `<!DOCTYPE NETSCAPE-Bookmark-file-1>\n<!-- NHentai Flow queue export -->\n<META HTTP-EQUIV="Content-Type" CONTENT="text/html; charset=UTF-8">\n<TITLE>NHentai Flow Queue</TITLE>\n<H1>NHentai Flow Queue</H1>\n<DL><p>\n${links}\n</DL><p>`;
                const blob = new Blob([html], { type: 'text/html' });
                const u = URL.createObjectURL(blob);
                const a = document.createElement('a');
                a.href = u;
                a.download = 'nhentai-flow-queue.html';
                document.body.appendChild(a);
                a.click();
                a.remove();
                setTimeout(() => URL.revokeObjectURL(u), 1000);
                showToast(`Exported ${readingQueue.length} queue links`);
            };
            rightGroup.appendChild(exportBtn);

            const pruneCompletedBtn = document.createElement('button');
            pruneCompletedBtn.className = 'btn-q-tool';
            pruneCompletedBtn.style.marginLeft = '8px';
            pruneCompletedBtn.setAttribute('data-text', 'Remove Read');
            pruneCompletedBtn.textContent = 'Remove Read';
            pruneCompletedBtn.title = 'Remove galleries already read to their final page';
            pruneCompletedBtn.onclick = () => removeCompletedFromQueue();
            rightGroup.appendChild(pruneCompletedBtn);

            const copyAllBtn = document.createElement('button');
            copyAllBtn.className = 'btn-q-tool';
            copyAllBtn.style.marginLeft = '8px';
            copyAllBtn.setAttribute('data-text', 'Copy IDs');
            copyAllBtn.textContent = 'Copy IDs';
            copyAllBtn.title = 'Copy all queued gallery IDs to clipboard';
            copyAllBtn.onclick = async () => {
                const text = readingQueue.map(i => i.id).join(', ');
                await copyToClipboard(text);
                flashButton(copyAllBtn, 'Copied!');
            };
            rightGroup.appendChild(copyAllBtn);

            const copyPagesBtn = document.createElement('button');
            copyPagesBtn.className = 'btn-q-tool';
            copyPagesBtn.style.marginLeft = '8px';
            copyPagesBtn.setAttribute('data-text', 'Copy Pages');
            copyPagesBtn.textContent = 'Copy Pages';
            copyPagesBtn.title = 'Copy queued IDs with known page counts';
            copyPagesBtn.onclick = async () => {
                if (!readingQueue.length) return;
                const lines = readingQueue.map(item => {
                    const pages = queueItemPageCount(item);
                    return `${item.id}: ${pages ? `${pages}p` : '?'}`;
                });
                await copyToClipboard(lines.join('\n'));
                flashButton(copyPagesBtn, '<i class="fa fa-check"></i> Copied');
            };
            rightGroup.appendChild(copyPagesBtn);

            const clearAllBtn = document.createElement('button');
            clearAllBtn.className = 'btn-q-tool';
            clearAllBtn.style.marginLeft = '8px';
            clearAllBtn.setAttribute('data-text', 'Clear');
            clearAllBtn.textContent = 'Clear';
            clearAllBtn.title = 'Remove all items from reading queue';
            clearAllBtn.onclick = () => {
                if (confirm(`Clear all ${readingQueue.length} items from your reading queue?`)) {
                    const snapshot = nfQueueSnapshot();
                    const count = readingQueue.length;
                    nfSaveQueueRestorePoint();
                    readingQueue = [];
                    queuePageFilterQuery = '';
                    queuePageFilterStatus = 'all';
                    rebuildQueueSet();
                    saveQueue();
                    renderQueuePage();
                    showUndoToast(`Cleared ${count} queue item${count === 1 ? '' : 's'}`, () => {
                        nfRestoreQueueSnapshot(snapshot);
                        showToast('Queue restored');
                    });
                }
            };
            rightGroup.appendChild(clearAllBtn);
        }

        if (readingQueue.length > 1) {
            const dedupeBtn = document.createElement('button');
            dedupeBtn.className = 'btn-q-tool nf-q-dedupe-btn';
            dedupeBtn.style.marginLeft = '8px';
            dedupeBtn.textContent = 'Find Similar';
            dedupeBtn.title = 'Find potential duplicate translations/re-uploads in your queue';
            dedupeBtn.onclick = () => {
                const tokenList = readingQueue.map(it => ({ item: it, tokens: getTitleTokens(it.id, it.title || '') }));
                const dupes = [];
                for (let i = 0; i < tokenList.length; i++) {
                    if (tokenList[i].tokens.size < 2) continue;
                    for (let j = i + 1; j < tokenList.length; j++) {
                        if (areTokenSetsSimilar(tokenList[i].tokens, tokenList[j].tokens)) {
                            dupes.push([tokenList[i].item, tokenList[j].item]);
                        }
                    }
                }
                if (!dupes.length) { showToast('No similar/duplicate titles found in queue'); return; }
                const summary = dupes.slice(0, 6).map(([a, b]) => `• #${a.id} "${(a.title || '').slice(0, 35)}" ≈ #${b.id} "${(b.title || '').slice(0, 35)}"`).join('\n');
                if (confirm(`Found ${dupes.length} similar pair(s):\n${summary}\n\nRemove the newer duplicate(s) from queue?`)) {
                    const toRemove = new Set(dupes.map(([, b]) => String(b.id)));
                    nfRemoveQueueItems(toRemove, 'Removed duplicates');
                }
            };
            rightGroup.appendChild(dedupeBtn);
        }

        const histPageBtn = document.createElement('button');
        histPageBtn.className = 'btn-q-tool';
        histPageBtn.style.marginLeft = '8px';
        histPageBtn.setAttribute('data-text', 'History');
        histPageBtn.textContent = 'History';
        histPageBtn.title = 'View recently opened galleries';
        histPageBtn.onclick = () => openHistoryModal();
        rightGroup.appendChild(histPageBtn);

        toolbar.append(leftGroup, rightGroup);
        content.appendChild(toolbar);

        if (readingQueue.length > 0) {
            const statusRow = document.createElement('div');
            statusRow.className = 'nf-q-status-row nf-q-page-status-row';
            statusRow.setAttribute('role', 'group');
            statusRow.setAttribute('aria-label', 'Filter queue by status');
            statusRow.innerHTML = queueStatusChipsHtml(queuePageFilterStatus, queueStatusCounts(readingQueue));
            statusRow.addEventListener('click', (e) => {
                const chip = e.target.closest('[data-queue-status]');
                if (!chip) return;
                const next = chip.dataset.queueStatus;
                if (!next || next === queuePageFilterStatus) return;
                queuePageFilterStatus = next;
                renderQueuePage();
            });
            content.appendChild(statusRow);
        }

        if (readingQueue.length > 0 || hasActiveFilter) {
            const filterRow = document.createElement('div');
            filterRow.style.cssText = 'max-width:420px;margin:8px auto 12px;padding:0 10px;';
            filterRow.innerHTML = `<input type="text" class="nf-grid-filter-input" id="nf-qp-filter" placeholder="Filter queue by ID or title..." value="${escHtml(queuePageFilterQuery)}">`;
            content.appendChild(filterRow);
            const qpInput = filterRow.querySelector('#nf-qp-filter');
            const applyQpFilter = () => {
                const start = qpInput.selectionStart;
                const end = qpInput.selectionEnd;
                queuePageFilterQuery = qpInput.value;
                renderQueuePage();
                const fresh = document.getElementById('nf-qp-filter');
                if (fresh) {
                    fresh.focus({ preventScroll: true });
                    const pos = typeof start === 'number' ? Math.min(start, fresh.value.length) : fresh.value.length;
                    const posEnd = typeof end === 'number' ? Math.min(end, fresh.value.length) : pos;
                    try { fresh.setSelectionRange(pos, posEnd); } catch (_) {}
                }
            };
            qpInput.addEventListener('input', (e) => {
                if (e.isComposing) return;
                applyQpFilter();
            });
            qpInput.addEventListener('compositionend', applyQpFilter);
        }

        if (filteredItems.length > 0) {
            const bulkBar = document.createElement('div');
            bulkBar.style.cssText = 'display:flex;gap:6px;flex-wrap:wrap;align-items:center;justify-content:center;margin:6px 0 10px;';
            bulkBar.innerHTML = `
                <button type="button" class="btn-q-tool nf-q-bulk-folder"><i class="fa fa-folder"></i> Move Filtered to Folder</button>
                <button type="button" class="btn-q-tool nf-q-bulk-done"><i class="fa fa-check"></i> Mark Filtered Done</button>
                <button type="button" class="btn-q-tool nf-q-bulk-pin"><i class="fa fa-thumbtack"></i> Pin Filtered</button>
                <button type="button" class="btn-q-tool nf-q-bulk-unpin"><i class="fa fa-thumbtack"></i> Unpin Filtered</button>
            `;
            bulkBar.querySelector('.nf-q-bulk-folder').onclick = () => {
                const folder = window.prompt(`Move ${filteredItems.length} filtered item(s) to folder:`, '');
                if (folder === null) return;
                filteredItems.forEach(it => setQueueFolder(it.id, folder.trim()));
                renderQueuePage();
                showToast(folder.trim() ? `Moved ${filteredItems.length} item(s) to "${folder.trim()}"` : `Cleared folder on ${filteredItems.length} item(s)`);
            };
            bulkBar.querySelector('.nf-q-bulk-done').onclick = () => {
                if (!window.confirm(`Mark all ${filteredItems.length} filtered queue item(s) as completed?`)) return;
                filteredItems.forEach(it => {
                    const tot = queueItemPageCount(it) || 1;
                    setReadProgress(it.id, tot, tot, it.title, it.coverUrl);
                });
                renderQueuePage();
                showToast(`Marked ${filteredItems.length} item(s) completed`);
            };
            bulkBar.querySelector('.nf-q-bulk-pin').onclick = () => { filteredItems.forEach(it => { it.pinned = true; }); saveQueue(); renderQueuePage(); showToast(`Pinned ${filteredItems.length} item(s)`); };
            bulkBar.querySelector('.nf-q-bulk-unpin').onclick = () => { filteredItems.forEach(it => { delete it.pinned; }); saveQueue(); renderQueuePage(); showToast(`Unpinned ${filteredItems.length} item(s)`); };
            content.appendChild(bulkBar);
        }

        const grid = document.createElement('div');
        grid.className = SITE_CLASS.grid;

        if (totalItems === 0) {
            grid.innerHTML = readingQueue.length === 0
                ? '<div style="margin: 16.383px 0; font-size: 17px; font-weight: 700;">Your queue is empty.</div>'
                : '<div style="margin: 16.383px 0; font-size: 17px; font-weight: 700;">No queued items match this filter.</div>';
        } else {
            grid.addEventListener('load', (e) => {
                const img = e.target;
                if (!(img instanceof HTMLImageElement) || !img.naturalWidth || !img.naturalHeight) return;
                const cover = img.closest('.cover');
                if (cover) cover.style.padding = `0 0 ${(img.naturalHeight / img.naturalWidth) * 100}% 0`;
            }, true);

            const shieldedIds = nfComputeSpoilerShieldIds(readingQueue, it => getQueueItemStatus(it));
            const fragment = document.createDocumentFragment();
            currentItems.forEach((item, idx) => {
                const galleryDiv = document.createElement('div');
                const pinned = isQueueItemPinned(item);
                galleryDiv.className = `gallery${pinned ? ' nf-q-is-pinned' : ''}${shieldedIds.has(String(item.id)) ? ' nf-spoiler-shield' : ''}`;
                galleryDiv.setAttribute('data-gid', item.id);
                const isFirstOverall = currentPage === 1 && idx === 0 && !hasActiveFilter && !pinned;
                const moveControls = queuePageReorderMode
                    ? `<button type="button" class="nf-q-card-move-btn" data-move-gid="${escHtml(item.id)}" data-move-dir="-1" title="Move up" aria-label="Move up"><i class="fa fa-arrow-up"></i></button>
                       <button type="button" class="nf-q-card-move-btn" data-move-gid="${escHtml(item.id)}" data-move-dir="1" title="Move down" aria-label="Move down"><i class="fa fa-arrow-down"></i></button>`
                    : '';
                const pinBtn = `<button type="button" class="nf-q-card-pin-btn${pinned ? ' is-pinned' : ''}" data-pin-gid="${escHtml(item.id)}" title="${pinned ? 'Unpin from top' : 'Pin to top'}" aria-label="${pinned ? 'Unpin from top' : 'Pin to top'}" aria-pressed="${pinned ? 'true' : 'false'}"><svg viewBox="0 0 16 16" width="12" height="12" fill="currentColor" aria-hidden="true"><path d="M9.828.722a.5.5 0 0 1 .354.146l4.95 4.95a.5.5 0 0 1 0 .707c-.48.48-1.072.588-1.503.588-.177 0-.335-.018-.46-.039l-3.134 3.134a5.927 5.927 0 0 1 .16 1.013c.046.702-.032 1.687-.72 2.375a.5.5 0 0 1-.707 0l-2.829-2.828-3.182 3.182c-.195.195-1.219.902-1.414.707-.195-.195.512-1.22.707-1.414l3.182-3.182-2.828-2.829a.5.5 0 0 1 0-.707c.688-.688 1.673-.767 2.375-.72a5.922 5.922 0 0 1 1.013.16l3.134-3.133a2.772 2.772 0 0 1-.04-.461c0-.43.108-1.022.589-1.503a.5.5 0 0 1 .353-.146z"/></svg></button>`;

                const noteText = getGalleryNote(item.id);
                const noteBadge = noteText ? `<span class="nf-q-card-note" title="${escHtml(noteText)}"><i class="fa fa-sticky-note"></i></span>` : '';
                galleryDiv.innerHTML = `
                    <a href="${escHtml(safeUrl(item.galleryUrl))}" class="cover"${settings.openInNewTab ? ' target="_blank" rel="noopener noreferrer" data-nf-new-tab="1"' : ''} style="padding:0 0 145.6% 0; position: relative; display: block;">
                        <img class="lazyload"
                             src="${escHtml(safeUrl(item.coverUrl))}"
                             data-src="${escHtml(safeUrl(item.coverUrl))}"
                             loading="lazy"
                             style="position: absolute; top: 0; left: 0; width: 100%; height: 100%; object-fit: cover;" />
                        ${noteBadge}
                        ${shieldedIds.has(String(item.id)) ? '<span class="nf-spoiler-badge">Spoiler</span>' : ''}
                        <div class="caption">${escHtml(item.title)}${(getGalleryRating(item.id) > 0 || getGalleryNote(item.id)) ? `<div class="nf-q-meta-line">${getGalleryRating(item.id) > 0 ? '★'.repeat(getGalleryRating(item.id)) + ' ' : ''}${escHtml(getGalleryNote(item.id).replace(/\s+/g, ' ').slice(0, 60))}</div>` : ''}</div>
                    </a>
                    <div class="nf-q-card-controls">${pinBtn}${moveControls}<button type="button" class="nf-q-card-peek-btn" data-cardpeek-gid="${escHtml(item.id)}" title="Quick peek" aria-label="Quick peek #${escHtml(item.id)}"><i class="fa fa-eye"></i></button></div>
                    ${!queuePageReorderMode && !isFirstOverall ? `<button type="button" class="nf-q-card-top-btn" data-top-gid="${escHtml(item.id)}" title="Move to top of queue"><i class="fa fa-arrow-up"></i> Top</button>` : ''}
                `;

                fragment.appendChild(galleryDiv);
            });
            grid.appendChild(fragment);
        }

        content.appendChild(grid);

        if (totalItems > ITEMS_PER_PAGE) {
            const pagination = createPagination(totalItems, currentPage, ITEMS_PER_PAGE);
            if (pagination) content.appendChild(pagination);
        }

        observeGalleryCards();
    }

    const titleTokenCache = new Map();

    function getTitleTokens(id, title) {
        const sid = String(id);
        const cached = titleTokenCache.get(sid);
        if (cached && cached.title === title) return cached.tokens;
        const tokens = tokenizeTitle(title);
        lruMapSet(titleTokenCache, sid, { title, tokens }, 500);
        return tokens;
    }

    function tokenizeTitle(str) {
        if (!str) return new Set();
        return new Set(
            String(str).toLowerCase()
                .replace(/[([{].*?[)\]}]/g, '')
                .replace(/[^\w\s]|_/g, "")
                .split(/\s+/)
                .filter(w => w.length > 2)
        );
    }

    function areTokenSetsSimilar(t1, t2) {
        if (t1.size < 2 || t2.size < 2) return false;
        let matches = 0;
        t1.forEach(word => { if (t2.has(word)) matches++; });
        return (matches / Math.min(t1.size, t2.size)) >= 0.40;
    }

    async function runDiscoverFlow(updateStatus) {

        updateStatus("Processing");

        let first;
        try {
            first = await apiJson('/api/v2/favorites?page=1&q=');
        } catch (e) {
            if (e.status === 401 || e.status === 403) throw new Error("Not logged in");
            throw e;
        }

        const totalPages = pagesFromApi(first);
        let favList = listFromApi(first);
        if (totalPages > 1) {
            const randomPage = Math.floor(Math.random() * totalPages) + 1;
            if (randomPage > 1) {
                favList = listFromApi(await apiJson(`/api/v2/favorites?page=${randomPage}&q=`));
            }
        }

        const favGalleries = favList.map(g => String(g.id)).filter(Boolean);
        if (favGalleries.length === 0) throw new Error("No favorites found on this page");

        const sampleSize = Math.min(5, favGalleries.length);
        const shuffledFavs = shuffleInPlace(favGalleries).slice(0, sampleSize);
        const tagCounts = {};

        for (const id of shuffledFavs) {
            const wasCached = metaCache.has(id) || !!metaStoreGet(id);
            const meta = await getMeta(id);
            if (meta && meta.tags) {
                meta.tags.forEach(t => {
                    if (t.type === 'tag' && !IGNORE_DISCOVER_TAGS.has(t.name)) {
                        tagCounts[t.name] = (tagCounts[t.name] || 0) + 1;
                    }
                });
            }
            if (!wasCached) await sleep(350);
        }

        const sortedTags = Object.entries(tagCounts)
            .sort(([, a], [, b]) => b - a)
            .map(([tag]) => tag);

        if (sortedTags.length === 0) throw new Error("Not enough data");

        const topTags = shuffleInPlace(sortedTags.slice(0, 7)).slice(0, 2);
        const extraTags = sortedTags.slice(7, 15).filter(tag => !topTags.includes(tag));
        const spiceTag = extraTags[Math.floor(Math.random() * extraTags.length)];
        if (spiceTag) topTags.push(spiceTag);

        const queryStr = topTags.map(t => `tag:"${t}"`).join(' ');
        const candidates = await searchGalleriesApi(`${queryStr} uploaded:<731d`, 'popular', 3);

        const newItems = [];
        const processedIds = new Set(queuedIdSet);
        const existingTokenSets = readingQueue.map(item => getTitleTokens(item.id, item.title));

        const tryAddCandidate = (candidate) => {
            if (!candidate || processedIds.has(String(candidate.id))) return false;
            processedIds.add(String(candidate.id));
            if (favCache.has(String(candidate.id))) return false;
            const candTokens = tokenizeTitle(candidate.title);
            if (existingTokenSets.some(t => areTokenSetsSimilar(t, candTokens))) return false;
            existingTokenSets.push(candTokens);

            newItems.push(candidate);
            return true;
        };

        let attempts = 0;
        while (newItems.length < 5 && attempts < 30 && candidates.length > 0) {
            attempts++;
            tryAddCandidate(candidates.shift());
        }

        if (newItems.length === 0) throw new Error("No new galleries found");

        newItems.forEach(item => toggleQueueItem(item.id, item.title, item.coverUrl, item.galleryUrl));
        await sleep(1000);
    }

    // ==========================================================================
    // 3. FAVORITES MANAGER
    // ==========================================================================

    let nfFavSaveTimer = null;
    let nfFavDirty = false;
    function flushFavCacheNow() {
        if (nfFavSaveTimer) {
            clearTimeout(nfFavSaveTimer);
            nfFavSaveTimer = null;
        }
        if (!nfFavDirty) return;
        try {
            localStorage.setItem('nhentai_flow_favs', JSON.stringify([...favCache]));
            nfFavDirty = false;
        } catch (e) {
            console.error('[NHentai Flow] Could not save favorites:', e);
            reportStorageError('favorites', e);
        }
    }
    window.addEventListener('pagehide', flushFavCacheNow);
    document.addEventListener('visibilitychange', () => { if (document.hidden) flushFavCacheNow(); });

    function saveFavCache() {
        nfFavDirty = true;
        clearTimeout(nfFavSaveTimer);
        nfFavSaveTimer = setTimeout(flushFavCacheNow, 350);
    }

    function reloadFavCacheFromStorage() {
        clearTimeout(nfFavSaveTimer);
        nfFavSaveTimer = null;
        nfFavDirty = false;
        try {
            favCache = new Set(readList('nhentai_flow_favs'));
            updateAllMarkers();
        } catch (e) {}
    }

    const storageRefreshTimers = new Map();
    function scheduleStorageRefresh(key, fn, delay = 80) {
        clearTimeout(storageRefreshTimers.get(key));
        storageRefreshTimers.set(key, setTimeout(() => {
            storageRefreshTimers.delete(key);
            try { fn(); } catch (err) { console.error('[NHentai Flow] storage refresh failed', key, err); }
        }, delay));
    }

    window.addEventListener('storage', (e) => {
        if (e.key === 'nhentai_flow_favs') {
            scheduleStorageRefresh('favs', reloadFavCacheFromStorage);
        } else if (e.key === 'nhentai_flow_settings') {
            const before = JSON.stringify(settings);
            settings = loadSettings(readJSON('nhentai_flow_settings', {}));
            applySettings();
            if (JSON.stringify(settings) !== before) setTimeout(() => window.location.reload(), 150);
        } else if (e.key === READ_PROGRESS_KEY) {
            scheduleStorageRefresh('progress', () => {
                const fresh = readJSON(READ_PROGRESS_KEY, {});
                readProgressMap = (fresh && typeof fresh === 'object' && !Array.isArray(fresh)) ? fresh : {};
                bumpContinueShelfVersion();
                updateAllMarkers();
                updateQueueWidget();
                initContinueShelf();
                if (/^\/g\/\d+\/?$/.test(window.location.pathname)) initGalleryPageFeatures();
            });
        } else if (e.key === READ_HISTORY_KEY) {
            scheduleStorageRefresh('history', () => {
                readHistoryList = readList(READ_HISTORY_KEY);
                rebuildReadHistorySet();
                bumpContinueShelfVersion();
                updateAllMarkers();
                initContinueShelf();
            });
        } else if (e.key === GALLERY_NOTES_KEY) {
            scheduleStorageRefresh('notes', () => {
                const freshNotes = readJSON(GALLERY_NOTES_KEY, {});
                galleryNotesMap = (freshNotes && typeof freshNotes === 'object' && !Array.isArray(freshNotes)) ? freshNotes : {};
                updateQueueWidget();
                if (/^\/g\/\d+\/?$/.test(window.location.pathname)) initGalleryPageFeatures();
            });
        } else if (e.key === QUEUE_FOLDERS_KEY) {
            scheduleStorageRefresh('qfolders', () => {
                const freshFolders = readJSON(QUEUE_FOLDERS_KEY, {});
                queueFoldersMap = (freshFolders && typeof freshFolders === 'object' && !Array.isArray(freshFolders)) ? freshFolders : {};
                updateQueueWidget();
            });
        } else if (e.key === PAGE_BOOKMARKS_KEY) {
            scheduleStorageRefresh('bookmarks', () => {
                pageBookmarksList = readList(PAGE_BOOKMARKS_KEY);
                if (typeof syncReaderBookmarkButtons === 'function') syncReaderBookmarkButtons();
                if (/^\/g\/\d+\/?$/.test(window.location.pathname)) initGalleryPageFeatures();
            });
        } else if (e.key === GALLERY_RATINGS_KEY) {
            scheduleStorageRefresh('ratings', () => {
                const freshRatings = readJSON(GALLERY_RATINGS_KEY, {});
                galleryRatingsMap = (freshRatings && typeof freshRatings === 'object' && !Array.isArray(freshRatings)) ? freshRatings : {};
                updateQueueWidget();
            });
        } else if (e.key === PAGE_COUNT_CACHE_KEY) {
            scheduleStorageRefresh('pageCounts', () => {
                const freshCounts = readJSON(PAGE_COUNT_CACHE_KEY, {});
                pageCountCache = (freshCounts && typeof freshCounts === 'object' && !Array.isArray(freshCounts)) ? freshCounts : {};
                updateAllMarkers();
            });
        } else if (e.key === BACKUP_META_KEY) {
            const freshMeta = readJSON(BACKUP_META_KEY, {});
            backupMeta = (freshMeta && typeof freshMeta === 'object' && !Array.isArray(freshMeta)) ? freshMeta : {};
        } else if (e.key === RL_COOLDOWN_KEY) cachedCooldownUntil = Number(e.newValue) || 0;
        else if (e.key && e.key.startsWith('nhentai_flow_rl_')) rlStampCache.delete(e.key);
        else if (e.key && /access[_-]?token/i.test(e.key)) tokenCacheTs = 0;
    });
    document.addEventListener('visibilitychange', () => {
        if (!document.hidden) reloadFavCacheFromStorage();
    });

    function addFav(id) {
        const sid = String(id);
        if (!favCache.has(sid)) {
            favCache.add(sid);
            saveFavCache();
            updateAllMarkers(sid);
        }
    }

    const recentlyRemoved = new Map();

    function removeFav(id) {
        const sid = String(id);
        const cutoff = Date.now() - 30000;
        for (const [key, ts] of recentlyRemoved) {
            if (ts < cutoff) recentlyRemoved.delete(key);
        }
        recentlyRemoved.set(sid, Date.now());
        if (favCache.has(sid)) {
            favCache.delete(sid);
            saveFavCache();
            updateAllMarkers(sid);
        }
    }

    let _markerRefreshTimer = 0;
    function _runMarkerRefresh(targetId = null) {
        const selector = targetId !== null
            ? `${SEL.gallery}[data-init="1"][data-gid="${CSS.escape(String(targetId))}"]`
            : `${SEL.gallery}[data-init="1"]`;
        document.querySelectorAll(selector).forEach(g => {
            if (g.updateMarkersFn) g.updateMarkersFn();
        });
    }
    const _pendingMarkerIds = new Set();
    let _markerRafId = 0;
    function updateAllMarkers(targetId = null) {
        if (targetId !== null) {
            _pendingMarkerIds.add(String(targetId));
            if (_markerRafId) return;
            _markerRafId = requestAnimationFrame(() => {
                _markerRafId = 0;
                if (_pendingMarkerIds.size > 8) {
                    _pendingMarkerIds.clear();
                    _runMarkerRefresh(null);
                } else {
                    const ids = [..._pendingMarkerIds];
                    _pendingMarkerIds.clear();
                    ids.forEach(id => _runMarkerRefresh(id));
                }
            });
            return;
        }
        if (_markerRefreshTimer) return;
        _markerRefreshTimer = setTimeout(() => {
            _markerRefreshTimer = 0;
            _pendingMarkerIds.clear();
            _runMarkerRefresh(null);
        }, 60);
    }

    // ==========================================================================
    // CDN & API RATE-LIMITED CLIENT
    // ==========================================================================
    const CDN_KEY = 'nhentai_flow_cdn';
    const CDN_TTL = 6 * 60 * 60 * 1000;
    const CDN_FALLBACK = { images: ['https://i.nhentai.net'], thumbs: ['https://t.nhentai.net'] };
    let cdnState = null;
    let cdnPromise = null;

    try {
        const raw = JSON.parse(localStorage.getItem(CDN_KEY) || 'null');
        if (raw && Array.isArray(raw.images) && Array.isArray(raw.thumbs)) cdnState = raw;
    } catch (e) {}

    function cdnHost(h) {
        h = String(h).trim();
        if (!h) return '';
        if (h.startsWith('//')) h = 'https:' + h;
        if (!/^https?:\/\//.test(h)) h = 'https://' + h;
        return h.replace(/\/+$/, '');
    }

    function parseCdn(json) {
        const images = [], thumbs = [];
        const push = (val, hint) => {
            if (typeof val === 'string') {
                const host = cdnHost(val);
                if (!host) return;
                const isThumb = hint === 'thumb' || (hint !== 'image' && /\/\/t\d*\./.test(host));
                (isThumb ? thumbs : images).push(host);
            } else if (Array.isArray(val)) {
                val.forEach(v => push(v, hint));
            } else if (val && typeof val === 'object') {
                const direct = val.url || val.host || val.base_url || val.domain || val.server;
                if (direct) { push(direct, hint); return; }
                Object.keys(val).forEach(k => {
                    const h = /thumb|cover/i.test(k) ? 'thumb' : (/image|media|page|gallery/i.test(k) ? 'image' : hint);
                    push(val[k], h);
                });
            }
        };
        push(json, null);
        return { images: [...new Set(images)], thumbs: [...new Set(thumbs)] };
    }

    let cdnFailUntil = 0;

    function ensureCdn() {
        if (cdnState && Date.now() - (cdnState.ts || 0) < CDN_TTL) return Promise.resolve(cdnState);
        if (cdnPromise) return cdnPromise;
        if (Date.now() < cdnFailUntil) return Promise.resolve(cdnState || CDN_FALLBACK);
        cdnPromise = (async () => {
            try {
                const json = await apiJson('/api/v2/cdn');
                const parsed = (json && (Array.isArray(json.image_servers) || Array.isArray(json.thumb_servers)))
                    ? {
                        images: [...new Set((json.image_servers || []).map(cdnHost).filter(Boolean))],
                        thumbs: [...new Set((json.thumb_servers || []).map(cdnHost).filter(Boolean))]
                    }
                    : parseCdn(json);
                if (parsed.images.length || parsed.thumbs.length) {
                    cdnState = {
                        ts: Date.now(),
                        images: parsed.images.length ? parsed.images : CDN_FALLBACK.images,
                        thumbs: parsed.thumbs.length ? parsed.thumbs : (parsed.images.length ? parsed.images : CDN_FALLBACK.thumbs)
                    };
                    try { localStorage.setItem(CDN_KEY, JSON.stringify(cdnState)); } catch (e) {}
                }
            } catch (e) {
                console.warn('[NHentai Flow] CDN list unavailable, using fallback:', e.message || e);
            }
            if (!(cdnState && Date.now() - (cdnState.ts || 0) < CDN_TTL)) cdnFailUntil = Date.now() + 60000;
            cdnPromise = null;
            return cdnState || CDN_FALLBACK;
        })();
        return cdnPromise;
    }

    function pickServer(list, path) {
        let h = 0;
        for (let i = 0; i < path.length; i++) h = (h * 31 + path.charCodeAt(i)) >>> 0;
        return list[h % list.length];
    }

    function cdnUrl(kind, path) {
        const raw = String(path || '').trim();
        if (!raw) return '';
        if (/^https?:\/\//i.test(raw)) return raw;
        if (raw.startsWith('//')) return 'https:' + raw;
        const p = raw.replace(/^\//, '');
        if (!p) return '';
        const st = cdnState || CDN_FALLBACK;
        const list = (kind === 'thumb' ? st.thumbs : st.images) || [];
        return `${list.length ? pickServer(list, p) : CDN_FALLBACK[kind === 'thumb' ? 'thumbs' : 'images'][0]}/${p}`;
    }

    let cachedToken = null;
    let tokenCacheTs = 0;

    function getAccessToken() {
        const now = Date.now();
        if (now - tokenCacheTs < 5000) return cachedToken;
        tokenCacheTs = now;

        const m = document.cookie.match(/(?:^|;\s*)access_token=([^;]+)/);
        if (m) { cachedToken = decodeURIComponent(m[1]); return cachedToken; }
        for (const store of [window.localStorage, window.sessionStorage]) {
            try {
                for (let i = 0; i < store.length; i++) {
                    const k = store.key(i);
                    if (/access[_-]?token/i.test(k)) {
                        const v = store.getItem(k);
                        if (v) { cachedToken = v.replace(/^"|"$/g, ''); return cachedToken; }
                    }
                }
            } catch (e) {}
        }
        cachedToken = null;
        return null;
    }

    function authHeaders() {
        const token = getAccessToken();
        return token ? { 'Authorization': 'User ' + token } : {};
    }

    const RL_WINDOW = 60000;
    const RL_MAX_WAIT = 90000;
    const RL_COOLDOWN_KEY = 'nhentai_flow_cooldown';
    const RL_LIMITS = {
        meta:     [12, 28],
        list:     [8, 18],
        search:   [6, 12],
        favs:     [10, 10],
        comments: [7, 12],
        cdn:      [4, 4]
    };

    let cachedCooldownUntil = (() => {
        try { return Number(localStorage.getItem(RL_COOLDOWN_KEY)) || 0; } catch (e) { return 0; }
    })();

    function rlBucket(url) {
        const p = String(url).split('?')[0];
        if (/\/api\/v2\/galleries\/\d+\/comments\/count$/.test(p)) return 'comments';
        if (/\/api\/v2\/galleries\/\d+$/.test(p)) return 'meta';
        if (/\/api\/v2\/galleries(\/tagged|\/popular|\/random)?$/.test(p)) return 'list';
        if (/\/api\/v2\/search$/.test(p)) return 'search';
        if (/\/api\/v2\/favorites(\/random)?$/.test(p)) return 'favs';
        if (/\/api\/v2\/cdn$/.test(p)) return 'cdn';
        return null;
    }

    function rlMax(bucket) {
        const lim = RL_LIMITS[bucket];
        if (!lim) return Infinity;
        return getAccessToken() ? lim[1] : lim[0];
    }

    function rlCooldownLeft() {
        return Math.max(0, cachedCooldownUntil - Date.now());
    }

    function rlSetCooldown(ms) {
        try {
            const until = Date.now() + ms;
            if (until > cachedCooldownUntil) {
                cachedCooldownUntil = until;
                localStorage.setItem(RL_COOLDOWN_KEY, String(until));
            }
        } catch (e) {}
    }

    const rlStampCache = new Map();
    const rlDirtyBuckets = new Set();
    let rlFlushTimer = null;

    function flushRlStamps() {
        clearTimeout(rlFlushTimer);
        rlFlushTimer = null;
        if (!rlDirtyBuckets.size) return;
        for (const key of rlDirtyBuckets) {
            const stamps = rlStampCache.get(key);
            if (stamps) {
                try { localStorage.setItem(key, JSON.stringify(stamps)); } catch (e) {}
            }
        }
        rlDirtyBuckets.clear();
    }

    function scheduleRlFlush() {
        if (rlFlushTimer !== null) return;
        rlFlushTimer = setTimeout(flushRlStamps, 600);
    }

    window.addEventListener('pagehide', flushRlStamps);
    document.addEventListener('visibilitychange', () => { if (document.hidden) flushRlStamps(); });

    function rlTake(key, max) {
        const now = Date.now();
        let stamps = rlStampCache.get(key);
        if (!stamps) stamps = readList(key);
        stamps = stamps.filter(t => typeof t === 'number' && now - t < RL_WINDOW);
        if (stamps.length < max) {
            stamps.push(now);
            rlStampCache.set(key, stamps);
            rlDirtyBuckets.add(key);
            scheduleRlFlush();
            return { ok: true, delay: 0 };
        }
        rlStampCache.set(key, stamps);
        return { ok: false, delay: RL_WINDOW - (now - stamps[0]) + 100 };
    }

    async function rlTakeShared(key, max) {
        if (typeof navigator !== 'undefined' && navigator.locks && typeof navigator.locks.request === 'function') {
            try {
                return await navigator.locks.request('nhentai_flow_rl', () => rlTake(key, max));
            } catch (e) {}
        }
        return rlTake(key, max);
    }

    async function rlAcquire(bucket, wait) {
        if (!bucket) return true;
        const key = 'nhentai_flow_rl_' + bucket;
        const max = rlMax(bucket);
        const deadline = Date.now() + RL_MAX_WAIT;
        for (;;) {
            const cool = rlCooldownLeft();
            if (cool > 0) {
                if (!wait || Date.now() + cool > deadline) return false;
                await sleep(cool + Math.random() * 300);
                continue;
            }
            const r = await rlTakeShared(key, max);
            if (r.ok) return true;
            if (!wait) return false;
            const delay = r.delay + Math.random() * 300;
            if (Date.now() + delay > deadline) return false;
            await sleep(delay);
        }
    }

    async function fetchRetry(url, opts, retries, rl) {
        const max = retries === undefined ? 3 : retries;
        const wait = !(rl && rl.wait === false);
        const bucket = rlBucket(url);
        for (let attempt = 0; ; attempt++) {
            if (!(await rlAcquire(bucket, wait))) {
                const err = new Error('No free request slot');
                err.rateLimited = true;
                throw err;
            }
            const o = opts || {};
            const ctrl = new AbortController();
            const timer = setTimeout(() => ctrl.abort(), 15000);
            const onCallerAbort = () => ctrl.abort();
            if (o.signal) {
                if (o.signal.aborted) ctrl.abort();
                else o.signal.addEventListener('abort', onCallerAbort, { once: true });
            }
            let res;
            try {
                res = await fetch(url, Object.assign({}, o, { signal: ctrl.signal }));
            } finally {
                clearTimeout(timer);
                if (o.signal) o.signal.removeEventListener('abort', onCallerAbort);
            }
            if (res.status !== 429) return res;
            const ra = parseFloat(res.headers.get('Retry-After'));
            const backoff = !isNaN(ra) && ra > 0 ? ra * 1000 : 10000 * Math.pow(2, attempt);
            rlSetCooldown(Math.min(backoff, 120000) + Math.random() * 1000);
            if (!wait || attempt >= max) return res;
        }
    }

    async function apiJson(url, opts, rl) {
        const o = opts || {};
        const res = await fetchRetry(url, Object.assign({}, o, {
            credentials: 'same-origin',
            headers: Object.assign({ 'Accept': 'application/json' }, authHeaders(), o.headers || {})
        }), undefined, rl);
        if (!res.ok) {
            const err = new Error('HTTP ' + res.status);
            err.status = res.status;
            throw err;
        }
        return res.json();
    }

    function listFromApi(json) {
        if (Array.isArray(json)) return json;
        if (!json) return [];
        return json.result || json.results || json.favorites || json.galleries || json.data || [];
    }

    function pagesFromApi(json) {
        if (!json) return 1;
        const n = json.num_pages || json.total_pages || json.pages;
        if (n) return parseInt(n, 10) || 1;
        if (json.total && json.per_page) return Math.max(1, Math.ceil(json.total / json.per_page));
        return 1;
    }

    function normalizeApiGallery(g) {
        const id = String(g.id);
        const t = g.title;
        const title = g.english_title || g.japanese_title ||
            (typeof t === 'string' ? t : (t && (t.english || t.pretty || t.japanese))) || ('#' + id);
        let thumb = g.thumbnail || g.thumb || (g.cover && (g.cover.path || g.cover)) ||
            (g.images && g.images.cover && g.images.cover.path) || '';
        if (thumb && typeof thumb === 'object') thumb = thumb.path || '';
        if (thumb && !/^https?:/.test(thumb)) thumb = cdnUrl('thumb', thumb);
        return { id, title, coverUrl: thumb, galleryUrl: `${location.origin}/g/${id}/` };
    }

    async function searchGalleriesApi(queryStr, sort, maxPages = 1) {
        const url = `/api/v2/search?query=${encodeURIComponent(queryStr)}&sort=${sort}`;
        const first = await apiJson(`${url}&page=1`);
        const candidates = listFromApi(first).map(normalizeApiGallery);
        const lastPage = Math.min(maxPages, pagesFromApi(first));

        for (let page = 2; page <= lastPage; page++) {
            const json = await apiJson(`${url}&page=${page}`);
            candidates.push(...listFromApi(json).map(normalizeApiGallery));
        }

        return maxPages > 1 ? shuffleInPlace(candidates) : candidates;
    }

    function initFavoritesPage() {
        if (!RE_FAV_PATH.test(window.location.pathname)) return;
        let added = 0;
        document.querySelectorAll(SEL.removeButton).forEach(btn => {
            if (btn.dataset.nfFavChecked === '1') return;
            btn.dataset.nfFavChecked = '1';
            const id = cardIdFrom(btn);
            if (!id) return;
            const removedAt = recentlyRemoved.get(String(id));
            if (removedAt && Date.now() - removedAt < 30000) return;
            if (!favCache.has(String(id))) {
                favCache.add(String(id));
                added++;
            }
        });
        if (added > 0) {
            saveFavCache();
            updateAllMarkers();
        }
    }

    async function syncFavorites(updateStatus) {
        const report = typeof updateStatus === 'function' ? updateStatus : () => {};

        let first;
        try {
            first = await apiJson('/api/v2/favorites?page=1&q=');
        } catch (e) {
            if (e.status === 401 || e.status === 403) throw new Error('Login required');
            throw e;
        }

        const totalPages = pagesFromApi(first);
        const ids = new Set(listFromApi(first).map(g => String(g.id)));

        for (let i = 2; i <= totalPages; i++) {
            report(`${i}/${totalPages} (${ids.size} IDs)`);
            await sleep(6500);
            const json = await apiJson(`/api/v2/favorites?page=${i}&q=`);
            listFromApi(json).forEach(g => ids.add(String(g.id)));
        }

        favCache = ids;
        saveFavCache();
        updateAllMarkers();
        return ids.size;
    }

    // ==========================================================================
    // 4. PREVIEW LOGIC (WITH ADJACENT PREFETCH)
    // ==========================================================================

    const metaInflight = new Map();
    const metaFail = new Map();
    const META_STORE_TTL = 30 * 60 * 1000;
    const META_STORE_MAX = 40;
    let metaStoreIdx = null;

    function getMetaStoreIdx() {
        if (metaStoreIdx === null) {
            try {
                const parsed = JSON.parse(sessionStorage.getItem('nf_meta_idx') || '[]');
                metaStoreIdx = Array.isArray(parsed) ? parsed.map(String) : [];
            } catch (e) {
                metaStoreIdx = [];
            }
        }
        return metaStoreIdx;
    }

    function metaStoreGet(id) {
        try {
            const sid = String(id);
            if (!getMetaStoreIdx().includes(sid)) return null;
            const raw = sessionStorage.getItem('nf_meta_' + sid);
            if (!raw) return null;
            const o = JSON.parse(raw);
            if (!o || !o.meta || Date.now() - o.ts > META_STORE_TTL) { metaStoreDrop(sid); return null; }
            return o.meta;
        } catch (e) { return null; }
    }

    function metaStoreDrop(id) {
        try {
            const sid = String(id);
            sessionStorage.removeItem('nf_meta_' + sid);
            const idxArr = getMetaStoreIdx();
            const idx = idxArr.indexOf(sid);
            if (idx > -1) {
                idxArr.splice(idx, 1);
                sessionStorage.setItem('nf_meta_idx', JSON.stringify(idxArr));
            }
        } catch (e) {}
    }

    function metaStorePut(id, meta) {
        try {
            const idxArr = getMetaStoreIdx();
            const sid = String(id);
            const existing = idxArr.indexOf(sid);
            if (existing > -1) idxArr.splice(existing, 1);
            idxArr.push(sid);
            while (idxArr.length > META_STORE_MAX) {
                const evictId = idxArr.shift();
                if (evictId) sessionStorage.removeItem('nf_meta_' + evictId);
            }
            sessionStorage.setItem('nf_meta_' + sid, JSON.stringify({ ts: Date.now(), meta }));
            sessionStorage.setItem('nf_meta_idx', JSON.stringify(idxArr));
        } catch (e) {}
    }

    function getMeta(id, force, rl) {
        const sid = String(id || '');
        if (!sid) return Promise.resolve(null);
        if (!force && metaCache.has(sid)) return Promise.resolve(metaCache.get(sid));
        if (!force) {
            const stored = metaStoreGet(sid);
            if (stored) { lruMapSet(metaCache, sid, stored, META_CACHE_MAX); return Promise.resolve(stored); }
        }
        if (metaInflight.has(sid)) return metaInflight.get(sid);
        if ((metaFail.get(sid) || 0) > Date.now()) return Promise.resolve(null);
        const p = fetchMeta(sid, rl).finally(() => metaInflight.delete(sid));
        metaInflight.set(sid, p);
        return p;
    }

    async function fetchMeta(id, rl) {
        try {
            const [, response] = await Promise.all([
                ensureCdn(),
                fetchRetry(`/api/v2/galleries/${id}`, { credentials: 'same-origin', headers: Object.assign({ 'Accept': 'application/json' }, authHeaders()) }, undefined, rl)
            ]);
            if (!response.ok) throw new Error(`Error in API: ${response.status}`);

            const data = await response.json();

            let coverPath = '';
            if (data.cover && data.cover.path) coverPath = data.cover.path;
            else if (data.images && data.images.cover && data.images.cover.path) coverPath = data.images.cover.path;

            const coverUrl = coverPath ? cdnUrl('thumb', coverPath) : '';

            let pagesArray = [];
            if (data.pages && Array.isArray(data.pages)) pagesArray = data.pages;
            else if (data.images && data.images.pages && Array.isArray(data.images.pages)) pagesArray = data.images.pages;

            const rawTitle = data.title;
            const safeTitle = (typeof rawTitle === 'string'
                ? rawTitle
                : (rawTitle && (rawTitle.english || rawTitle.pretty || rawTitle.japanese))) || `#${id}`;
            const meta = {
                id: data.id || id,
                media_id: data.media_id,
                title: safeTitle,
                cover: coverUrl,
                tags: Array.isArray(data.tags) ? data.tags : [],
                total: data.num_pages || 1,
                pagesData: pagesArray
            };
            nfDebug('Loaded metadata', id, meta.total);

            lruMapSet(metaCache, id, meta, META_CACHE_MAX);
            setCachedPageCount(id, meta.total);
            if (pagesArray.length > 0) metaStorePut(id, meta);
            if (settings.enableBlacklist) {
                document.querySelectorAll(`${SEL.gallery}[data-gid="${CSS.escape(String(id))}"]`).forEach(g => applyBlacklistToCard(g));
            }
            if (gridFilterState.minPages || gridFilterState.maxPages) {
                applyGridQuickFilter();
            }
            return meta;
        } catch (error) {
            if (error.rateLimited) {
                metaFail.set(id, Date.now() + 15000);
            } else {
                metaFail.set(id, Date.now() + 60000);
                console.error('[NHentai Flow] Failure to load preview via API v2 to ID', id, error);
            }
            return null;
        }
    }

    function pageMediaSrc(meta, pageNum) {
        const pageData = meta.pagesData?.[pageNum - 1];
        if (!pageData?.thumbnail && !pageData?.path) return null;
        const thumbSrc = pageData.thumbnail ? cdnUrl('thumb', pageData.thumbnail) : '';
        const origSrc = pageData.path ? cdnUrl('image', pageData.path) : thumbSrc;
        return {
            src: thumbSrc || origSrc,
            origSrc,
            aspectRatio: (pageData.width && pageData.height) ? `${pageData.width}/${pageData.height}` : ''
        };
    }

    function prefetchPage(meta, pageNum) {
        if (isDataConstrained()) return;
        if (!meta || pageNum < 1 || pageNum > meta.total) return;
        const info = pageMediaSrc(meta, pageNum);
        if (!info || !info.src || prefetchedUrls.has(info.src)) return;
        lruSetAdd(prefetchedUrls, info.src, 150);
        const img = new Image();
        img.decoding = 'async';
        img.src = info.src;
    }

    function getTagPageUrl(t) {
        if (t.url && typeof t.url === 'string') {
            const clean = t.url.trim();
            if (/^https?:\/\//i.test(clean)) return safeUrl(clean) || '/';
            return `/${clean.replace(/^\/+/, '')}`;
        }
        const type = encodeURIComponent(t.type || 'tag');
        const slug = t.slug
            ? encodeURIComponent(t.slug)
            : encodeURIComponent(String(t.name || '').toLowerCase().trim().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, ''));
        return `/${type}/${slug}/`;
    }

    function buildTagList(tags) {
        const groups = { artist: [], parody: [], character: [], tag: [] };
        const fmt = (n) => n >= 1000 ? (n / 1000).toFixed(1) + 'k' : n;
        const getTier = (c) => {
            if (c < 1000) return 'tier-mythic';
            if (c < 5000) return 'tier-rare';
            if (c < 20000) return 'tier-uncommon';
            return '';
        };
        const getGenreStyle = (name) => (LGBT_TAGS.has(name) ? 'style-lgbt' : '');
        const newTabAttrs = settings.openInNewTab ? ' target="_blank" rel="noopener noreferrer"' : '';

        const blockBtn = (type, name) => `<button type="button" class="nf-tag-block-mini" data-blk-type="${escHtml(type)}" data-blk-term="${name}" title="Block ${name}" aria-label="Block ${name}"><i class="fa fa-ban"></i></button>`;
        const tagChip = (linkHtml, type, name) => settings.enableBlacklist
            ? `<span class="nf-tag-chip">${linkHtml}${blockBtn(type, name)}</span>`
            : linkHtml;

        tags.forEach(t => {
            const count = t.count || 0;
            const className = t.type === 'tag' ? `${getTier(count)} ${getGenreStyle(t.name)}` : '';
            const name = escHtml(t.name);
            const typeAttr = escHtml(t.type || 'tag');
            const href = escHtml(getTagPageUrl(t));
            const link = `<a class="tag-pill ${className}" href="${href}"${newTabAttrs} data-tag-type="${typeAttr}" data-tag-name="${name}" title="${name} (${fmt(count)})">${name}</a>`;
            if (groups[t.type]) groups[t.type].push(tagChip(link, t.type || 'tag', name));
            else if (t.type === 'group') groups.artist.push(tagChip(`<a class="tag-pill" href="${href}"${newTabAttrs} data-tag-type="group" data-tag-name="${name}" title="[${name}] (${fmt(count)})">[${name}]</a>`, 'group', name));
        });

        let html = '';
        const addGroup = (title, list) => { if (list.length) html += `<div class="tag-category">${title}</div>` + list.join(''); };
        addGroup('Artists', groups.artist);
        addGroup('Parodies', groups.parody);
        addGroup('Characters', groups.character);
        addGroup('Tags', groups.tag);
        return html || '<div style="padding:5px">No tags</div>';
    }

    function update(gallery, val, isJump = false) {
        if (isStaleCard(gallery)) { initPreviewUI(gallery); return Promise.resolve(); }
        const id = gallery.dataset.gid;
        const state = states.get(id) || { curr: 1, req: 0 };
        states.set(id, state);

        return getMeta(id).then(meta => {
            if (!meta) return;

            let next = isJump ? val : state.curr + val;
            if (next < 1) next = 1;
            if (next > meta.total) next = meta.total;

            const popup = gallery.querySelector('.tag-popup');
            if (popup && !popup.dataset.loaded) {
                try {
                    popup.innerHTML = buildTagList(meta.tags);
                    popup.dataset.loaded = '1';
                } catch (e) {}
            }

            if (next === state.curr && !isJump && val !== 0) return;
            const dir = next >= state.curr ? 1 : -1;
            state.curr = next;
            const reqId = ++state.req;

            if (state.curr !== 1) gallery.classList.add('is-previewing');

            const barFill = gallery.querySelector('.seek-fill');
            if (barFill) barFill.style.transform = `scaleX(${state.curr / meta.total})`;

            if (gallery.updateMarkersFn) gallery.updateMarkersFn();

            const seekContainer = gallery.querySelector('.seek-container');
            const seekTip = gallery.querySelector('.seek-tooltip');
            if (seekTip) {
                seekTip.textContent = `${state.curr} / ${meta.total}`;
                seekTip.style.left = `${Math.max(8, Math.min(92, (state.curr / meta.total) * 100))}%`;
            }
            if (seekContainer && gallery.classList.contains('touch-active') && !seekContainer.classList.contains('is-scrubbing')) {
                seekContainer.classList.add('is-flash');
                clearTimeout(seekContainer._flashTimer);
                seekContainer._flashTimer = setTimeout(() => seekContainer.classList.remove('is-flash'), 1100);
            }

            prefetchPage(meta, state.curr + dir);

            const media = pageMediaSrc(meta, state.curr);
            if (!media || !media.src) return;

            const img = gallery.querySelector(SEL.coverImage);
            if (!img) return;

            if (!img.dataset.originalSrc) img.dataset.originalSrc = img.src;

            if (state.loader) { state.loader.onload = null; state.loader.onerror = null; state.loader.src = ''; }
            const loader = new Image();
            loader.decoding = 'async';
            state.loader = loader;
            let triedFallback = false;

            loader.onload = () => {
                if (state.req === reqId && (hoveredGallery === gallery || activeTouchCard === gallery) && gallery.dataset.gid === id) {
                    if (media.aspectRatio) img.style.aspectRatio = media.aspectRatio;
                    img.src = loader.src;
                }
                loader.onload = null;
                loader.onerror = null;
            };

            loader.onerror = () => {
                if (!triedFallback && media.origSrc && loader.src !== media.origSrc) {
                    triedFallback = true;
                    loader.src = media.origSrc;
                    return;
                }
                loader.onload = null;
                loader.onerror = null;
            };

            loader.src = media.src;
        });
    }

    function cardGalleryId(gallery) {
        const link = gallery.querySelector(SEL.cover) || gallery.querySelector(SEL.galleryLink);
        const href = link ? (link.getAttribute('href') || link.href || '') : '';
        return { link, id: href ? href.match(/\/g\/(\d+)(?:\/|$|\?)/)?.[1] : null };
    }

    function isStaleCard(gallery) {
        if (gallery.dataset.init !== '1') return false;
        const cur = cardGalleryId(gallery);
        return cur.link !== gallery._nfLink || cur.id !== gallery.dataset.gid;
    }

    const cardObserver = ('IntersectionObserver' in window)
        ? new IntersectionObserver((entries, obs) => {
            for (let i = 0; i < entries.length; i++) {
                const entry = entries[i];
                if (!entry.isIntersecting) continue;
                const gal = entry.target;
                obs.unobserve(gal);
                delete gal.dataset.observed;
                initPreviewUI(gal);
            }
        }, { rootMargin: '320px 0px' })
        : null;

    function observeGalleryCards() {
        const cards = document.querySelectorAll(SEL.gallery);
        for (let i = 0; i < cards.length; i++) {
            const gal = cards[i];
            if (isStaleCard(gal)) resetCard(gal);
            if (gal.dataset.init === '1') continue;
            if (cardObserver) {
                if (gal.dataset.observed !== '1') {
                    gal.dataset.observed = '1';
                    cardObserver.observe(gal);
                }
            } else {
                initPreviewUI(gal);
            }
        }
    }

    function hasUnsyncedCards() {
        const cards = document.querySelectorAll(SEL.gallery);
        for (let i = 0; i < cards.length; i++) {
            const c = cards[i];
            if (isStaleCard(c)) return true;
            if (c.dataset.init !== '1' && c.dataset.observed !== '1') return true;
        }
        return false;
    }

    function resetCard(gallery) {
        const oldId = gallery.dataset.gid;
        if (oldId) {
            const oldState = states.get(oldId);
            if (oldState && oldState.loader) {
                oldState.loader.onload = null;
                oldState.loader.onerror = null;
                oldState.loader.src = '';
            }
            states.delete(oldId);
        }
        if (cardObserver && gallery.dataset.observed === '1') {
            try { cardObserver.unobserve(gallery); } catch (_) {}
        }
        if (hoveredGallery === gallery) hoveredGallery = null;
        if (activeTouchCard === gallery) activeTouchCard = null;
        gallery.classList.remove('touch-active', 'nf-tags-open', 'nf-two-markers');
        gallery.onmouseenter = null;
        gallery.onmouseleave = null;
        gallery.updateMarkersFn = null;
        gallery._nfLink = null;
        gallery.classList.remove('is-previewing');
        gallery.style.width = '';
        gallery.style.height = '';
        gallery.removeAttribute('data-fixed-dimensions');
        gallery.removeAttribute('data-observed');
        gallery.removeAttribute('data-init');
        gallery.removeAttribute('data-bl-checked');
        gallery.classList.remove('nf-blacklisted-dim', 'nf-blacklisted-hide', 'nf-blacklisted-placeholder', 'nf-bl-revealed', 'nf-gf-hidden');
        gallery.querySelectorAll('.reading-marker, .inline-preview-ui, .nf-page-count, .nf-resume-badge, .nf-bl-placeholder').forEach(m => m.remove());
        const img = gallery.querySelector(SEL.coverImage);
        if (img) {
            img.removeAttribute('data-original-src');
            img.style.aspectRatio = '';
        }
    }

    const tagLoadInflight = new WeakSet();

    function setTagsOpen(ui, open) {
        if (!ui) return;
        const tagPopup = ui.querySelector('.tag-popup');
        const tagTrigger = ui.querySelector('.tag-trigger');
        if (!tagPopup || !tagTrigger) return;

        if (open && openTagUi && openTagUi !== ui) {
            setTagsOpen(openTagUi, false);
        }
        tagPopup.classList.toggle('is-open', open);
        tagTrigger.classList.toggle('is-open', open);
        const gallery = ui.closest(SEL.gallery);
        if (gallery) gallery.classList.toggle('nf-tags-open', open);
        if (open) openTagUi = ui;
        else if (openTagUi === ui) openTagUi = null;
    }

    async function loadTagsForUi(ui, id) {
        if (!ui || !id) return;
        const tagPopup = ui.querySelector('.tag-popup');
        if (!tagPopup || tagPopup.dataset.loaded || tagLoadInflight.has(ui)) return;

        tagLoadInflight.add(ui);
        tagPopup.innerHTML = '<div style="padding:6px">Loading…</div>';
        try {
            const meta = await getMeta(id);
            if (!meta) {
                tagPopup.innerHTML = '<div style="padding:6px">Could not load tags. Tap again to retry.</div>';
                return;
            }
            tagPopup.innerHTML = buildTagList(meta.tags);
            tagPopup.dataset.loaded = '1';
            const card = ui.closest(SEL.gallery);
            if (card && card.updateMarkersFn) card.updateMarkersFn();
        } finally {
            tagLoadInflight.delete(ui);
        }
    }

    let cardDelegationInstalled = false;
    function installCardDelegation() {
        if (cardDelegationInstalled) return;
        cardDelegationInstalled = true;
        installUnifiedClickDelegation();
    }

    function initPreviewUI(gallery) {
        if (isStaleCard(gallery)) resetCard(gallery);
        const { link, id } = cardGalleryId(gallery);
        if (!link || gallery.dataset.init === '1') return;
        if (!id) return;

        gallery.dataset.gid = id;
        gallery._nfLink = link;
        gallery.dataset.init = '1';
        syncNewTabLinks(gallery);

        const queueMarker = document.createElement('div');
        queueMarker.className = 'reading-marker marker-queue marker-blue';
        queueMarker.style.display = 'none';
        queueMarker.innerHTML = `<span class="fa-stack"><i class="fas fa-bookmark fa-stack-2x"></i><i class="fas fa-clock fa-stack-1x" style="color:#fff; font-size:15px; margin-top:-3px;"></i></span>`;
        gallery.appendChild(queueMarker);

        const favMarker = document.createElement('div');
        favMarker.className = 'reading-marker marker-fav marker-pink';
        favMarker.style.display = 'none';
        favMarker.innerHTML = `<span class="fa-stack"><i class="fas fa-bookmark fa-stack-2x"></i><i class="fas fa-heart fa-stack-1x" style="color:#fff; font-size:15px; margin:-3px 0 0 0;"></i></span>`;
        gallery.appendChild(favMarker);

        const pageCountBadge = document.createElement('div');
        pageCountBadge.className = 'nf-page-count';
        pageCountBadge.style.display = 'none';
        gallery.appendChild(pageCountBadge);

        const langBadge = document.createElement('div');
        langBadge.className = 'nf-lang-badge';
        langBadge.style.display = 'none';
        gallery.appendChild(langBadge);

        const similarBadge = document.createElement('div');
        similarBadge.className = 'nf-similar-badge';
        similarBadge.textContent = 'Similar';
        similarBadge.style.display = 'none';
        gallery.appendChild(similarBadge);

        const resumeBadge = document.createElement('a');
        resumeBadge.className = 'nf-resume-badge';
        resumeBadge.style.display = 'none';
        resumeBadge.target = '_blank';
        resumeBadge.rel = 'noopener noreferrer';
        gallery.appendChild(resumeBadge);

        const ctx = {
            isQueue: new URLSearchParams(window.location.search).get('view') === 'queue',
            isFavorites: window.location.pathname.includes('/favorites')
        };

        const updateMarkers = () => {
            const showQueue = !ctx.isQueue && settings.enableQueue && isQueued(id);
            const showFav = !ctx.isFavorites && favCache.has(String(id));
            queueMarker.style.display = showQueue ? 'block' : 'none';
            favMarker.style.display = showFav ? 'block' : 'none';
            gallery.classList.toggle('nf-two-markers', showQueue && showFav);
            const savedProg = settings.enableReadProgress ? getReadProgress(id) : null;
            const knownTotal = savedProg?.total || getCachedPageCount(id) || 0;
            const isFinished = !!(savedProg && knownTotal > 0 && savedProg.page >= knownTotal);
            if (savedProg && (savedProg.page > 1 || isFinished)) {
                const targetUrl = isFinished ? `/g/${id}/` : `/g/${id}/${savedProg.page}/`;
                resumeBadge.href = targetUrl;
                resumeBadge.dataset.resumeUrl = targetUrl;
                resumeBadge.title = isFinished ? 'Finished — open gallery page' : `Open page ${savedProg.page} in a new tab`;
                resumeBadge.innerHTML = isFinished
                    ? `<i class="fa fa-check" style="font-size:8px;"></i> Finished`
                    : `<i class="fa fa-play" style="font-size:8px;"></i> ${knownTotal ? `Resume ${savedProg.page}/${knownTotal}` : `Resume p.${savedProg.page}`}`;
                resumeBadge.style.display = 'inline-flex';
            } else {
                resumeBadge.style.display = 'none';
            }
            const sid = String(id);
            const isRead = settings.highlightVisited && (!!readProgressMap[sid] || readHistoryIdSet.has(sid));
            gallery.classList.toggle('nf-read', isRead);
            if (settings.showSimilarBadge && !isRead && !favCache.has(sid)) {
                const cap = gallery.querySelector(SEL.caption)?.textContent || '';
                const toks = getTitleTokens(sid, cap);
                let simFound = false;
                if (toks.size >= 2) {
                    for (let hi = 0; hi < Math.min(readHistoryList.length, 120); hi++) {
                        const h = readHistoryList[hi];
                        if (!h || String(h.id) === sid || !h.title) continue;
                        if (areTokenSetsSimilar(toks, getTitleTokens(h.id, h.title))) { simFound = true; break; }
                    }
                }
                similarBadge.style.display = simFound ? 'block' : 'none';
            } else {
                similarBadge.style.display = 'none';
            }
            const state = states.get(id);
            let meta = metaCache.get(id);
            if (!meta) {
                const stored = metaStoreGet(id);
                if (stored) {
                    meta = stored;
                    lruMapSet(metaCache, id, stored, META_CACHE_MAX);
                }
            }
            if (settings.showLanguageBadge) {
                const langCode = detectCardLanguage(gallery, meta);
                const langCls = langCode === 'EN' ? 'lang-en' : (langCode === 'JP' ? 'lang-jp' : (langCode === 'CN' ? 'lang-cn' : ''));
                if (langCode) {
                    langBadge.className = `nf-lang-badge ${langCls}`.trim();
                    if (langBadge.textContent !== langCode) langBadge.textContent = langCode;
                    langBadge.style.display = 'block';
                } else {
                    langBadge.style.display = 'none';
                }
            } else {
                langBadge.style.display = 'none';
            }
            const total = getCachedPageCount(id);
            if (!settings.showPageCount || !total) {
                pageCountBadge.style.display = 'none';
                if (settings.showPageCount && !total) schedulePageCountMetaFetch(id);
                return;
            }
            const curr = gallery.classList.contains('is-previewing') && state?.curr > 1 ? state.curr : 1;
            pageCountBadge.textContent = curr > 1 ? `${curr}/${total}` : `${total}p`;
            pageCountBadge.title = curr > 1 ? `Page ${curr} of ${total}` : `${total} pages`;
            pageCountBadge.style.display = 'inline-flex';
        };
        gallery.updateMarkersFn = updateMarkers;
        updateMarkers();
        applyBlacklistToCard(gallery);

        let isUiInjected = false;

        gallery.onmouseenter = () => {
            if (isStaleCard(gallery)) {
                initPreviewUI(gallery);
                if (gallery.onmouseenter) gallery.onmouseenter();
                return;
            }
            hoveredGallery = gallery;

            if (!gallery.dataset.fixedDimensions) {
                const w = gallery.offsetWidth;
                const h = gallery.offsetHeight;
                if (w > 0 && h > 0) {
                    gallery.style.width = `${w}px`;
                    gallery.style.height = `${h}px`;
                    gallery.dataset.fixedDimensions = '1';
                }
            }

            if (!isUiInjected) {
                const ui = document.createElement('div');
                ui.className = 'inline-preview-ui';
                ui.innerHTML = `
                    <div class="tag-trigger">TAGS</div>
                    <div class="tag-popup"></div>
                    <div class="queue-trigger" title="Add/Remove from Queue (Q)"><i class="fa fa-plus"></i></div>
                    <div class="hotzone hotzone-left"></div>
                    <div class="hotzone hotzone-right"></div>
                    <div class="touch-open-cue" aria-hidden="true"><i class="fa fa-book-open"></i> Open</div>
                    <div class="seek-container"><div class="seek-bg"><div class="seek-fill"></div></div><div class="seek-tooltip">Pg 1</div></div>
                `;

                const qBtn = ui.querySelector('.queue-trigger');
                if (isQueued(id)) { qBtn.classList.add('in-queue'); qBtn.innerHTML = '<i class="fa fa-check"></i>'; }

                const tagTrigger = ui.querySelector('.tag-trigger');
                const tagPopup = ui.querySelector('.tag-popup');

                tagTrigger.addEventListener('touchstart', stopPropOnly, { passive: true });
                tagPopup.addEventListener('touchstart', stopPropOnly, { passive: true });

                const seek = ui.querySelector('.seek-container');
                const tip = ui.querySelector('.seek-tooltip');
                const barFill = seek.querySelector('.seek-fill');
                let seekRect = null;
                let lastScrubPreview = 0;

                const seekPct = (clientX) => {
                    if (!seekRect || !seekRect.width) seekRect = seek.getBoundingClientRect();
                    if (!seekRect.width) return 0;
                    return Math.max(0, Math.min(1, (clientX - seekRect.left) / seekRect.width));
                };
                const seekTo = (pct) => {
                    if (!metaCache.has(id)) {
                        update(gallery, 0).then(() => {
                            const meta = metaCache.get(id);
                            if (!meta) return;
                            update(gallery, Math.ceil(pct * meta.total) || 1, true);
                        });
                    } else {
                        update(gallery, Math.ceil(pct * metaCache.get(id).total) || 1, true);
                    }
                };
                const showTip = (clientX, livePreview = false) => {
                    if (!metaCache.has(id)) return;
                    if (!seekRect || !seekRect.width) seekRect = seek.getBoundingClientRect();
                    const pct = seekPct(clientX);
                    const total = metaCache.get(id).total;
                    const page = Math.ceil(pct * total) || 1;
                    tip.style.left = `${clientX - seekRect.left}px`;
                    const tipLabel = `${page} / ${total}`;
                    if (tip.textContent !== tipLabel) tip.textContent = tipLabel;
                    if (livePreview) {
                        barFill.style.transform = `scaleX(${page / total})`;
                        const now = performance.now();
                        if (now - lastScrubPreview > 140) {
                            lastScrubPreview = now;
                            update(gallery, page, true);
                        }
                    }
                };
                let skipClick = false;
                let scrubbingPointer = null;

                seek.onmouseenter = () => { seekRect = seek.getBoundingClientRect(); };
                seek.onclick = (e) => {
                    stopEvent(e);
                    if (skipClick) { skipClick = false; return; }
                    seekTo(seekPct(e.clientX));
                };
                seek.onmousemove = (e) => showTip(e.clientX, false);

                seek.addEventListener('pointerdown', (e) => {
                    skipClick = false;
                    if (e.pointerType === 'mouse') return;
                    stopEvent(e);
                    seekRect = seek.getBoundingClientRect();
                    scrubbingPointer = e.pointerId;
                    try { seek.setPointerCapture(e.pointerId); } catch (_) {}
                    seek.classList.add('is-scrubbing');
                    if (!metaCache.has(id)) getMeta(id).then(() => { if (scrubbingPointer !== null) showTip(e.clientX, true); });
                    else showTip(e.clientX, true);
                });
                seek.addEventListener('pointermove', (e) => {
                    if (scrubbingPointer !== e.pointerId) return;
                    stopEvent(e);
                    showTip(e.clientX, true);
                });
                const endScrub = (e, commit) => {
                    if (scrubbingPointer !== e.pointerId) return;
                    scrubbingPointer = null;
                    seek.classList.remove('is-scrubbing');
                    try { seek.releasePointerCapture(e.pointerId); } catch (_) {}
                    if (commit) { skipClick = true; seekTo(seekPct(e.clientX)); }
                };
                seek.addEventListener('pointerup', (e) => endScrub(e, true));
                seek.addEventListener('pointercancel', (e) => endScrub(e, false));

                link.style.position = 'relative';
                link.appendChild(ui);
                isUiInjected = true;
            }

            if (metaCache.has(id)) {
                update(gallery, 0);
            } else {
                const stored = metaStoreGet(id);
                if (stored) {
                    lruMapSet(metaCache, id, stored, META_CACHE_MAX);
                    updateMarkers();
                } else if (settings.autoPageCount && !isDataConstrained()) {
                    getMeta(id, false, { wait: false }).then(() => {
                        if (gallery.isConnected && gallery.dataset.gid === id) updateMarkers();
                    });
                }
            }
        };

        gallery.onmouseleave = () => {
            if (hoveredGallery === gallery) hoveredGallery = null;
            gallery.classList.remove('is-previewing');

            const openUi = gallery.querySelector('.inline-preview-ui');
            if (openUi) setTagsOpen(openUi, false);

            const img = link.querySelector('img');
            if (img) {
                if (img.dataset.originalSrc) img.src = img.dataset.originalSrc;
                img.style.aspectRatio = '';
            }

            updateMarkers();
            gallery.style.width = '';
            gallery.style.height = '';
            gallery.dataset.fixedDimensions = '';
        };
    }

    // ==========================================================================
    // 4b. TOUCH SUPPORT (tap-to-reveal, swipe-to-flip, long-press sheet)
    // ==========================================================================

    function syncActiveCardDimensions() {
        const targets = [activeTouchCard, hoveredGallery].filter(Boolean);
        if (!targets.length) return;
        targets.forEach(g => {
            g.style.width = '';
            g.style.height = '';
            delete g.dataset.fixedDimensions;
        });
        requestAnimationFrame(() => {
            targets.forEach(g => {
                if (!g.isConnected || (g !== activeTouchCard && g !== hoveredGallery)) return;
                const rect = g.getBoundingClientRect();
                if (rect.width > 0 && rect.height > 0) {
                    g.style.width = `${rect.width}px`;
                    g.style.height = `${rect.height}px`;
                    g.dataset.fixedDimensions = '1';
                }
            });
        });
    }

    function activateTouchCard(gallery) {
        if (activeTouchCard === gallery) return;
        deactivateTouchCard();
        activeTouchCard = gallery;
        gallery.classList.add('touch-active');
        if (gallery.onmouseenter) gallery.onmouseenter();
        if (gallery.updateMarkersFn) gallery.updateMarkersFn();
        if (gallery.dataset.gid) requestRevealedPageCount(gallery.dataset.gid);
    }

    function deactivateTouchCard() {
        const g = activeTouchCard;
        if (!g) return;
        activeTouchCard = null;
        g.classList.remove('touch-active');
        if (g.onmouseleave) g.onmouseleave();
    }

    (function installTouchSupport() {
        document.addEventListener('pointerdown', (e) => { lastPointerType = e.pointerType || 'mouse'; }, true);

        document.addEventListener('mouseover', (e) => {
            if (lastPointerType !== 'mouse') return;
            const target = e.target instanceof Element ? e.target : null;
            const gallery = target ? target.closest(SEL.gallery) : null;
            if (!gallery || gallery.dataset.init === '1') return;
            initPreviewUI(gallery);
            if (gallery.onmouseenter) gallery.onmouseenter();
        }, true);

        let resizeTimer = null;
        const onViewportResize = () => {
            clearTimeout(resizeTimer);
            resizeTimer = setTimeout(syncActiveCardDimensions, 90);
        };
        window.addEventListener('resize', onViewportResize, { passive: true });
        window.addEventListener('orientationchange', onViewportResize, { passive: true });

        document.addEventListener('click', (e) => {
            if (!e.isTrusted || lastPointerType === 'mouse') return;

            if (performance.now() < suppressClickUntil) { stopEvent(e); return; }

            const target = e.target instanceof Element ? e.target : null;
            const gallery = target ? target.closest(SEL.gallery) : null;

            if (activeTouchCard && activeTouchCard !== gallery) deactivateTouchCard();
            if (!settings.touchPreview || !gallery || !target) return;
            if (target.closest(SEL.removeButton)) return;
            if (target.closest('.tag-trigger, .tag-popup, .queue-trigger, .seek-container')) return;
            if (!target.closest(SEL.cover)) return;
            if (gallery === activeTouchCard) return;

            if (gallery.dataset.init !== '1') initPreviewUI(gallery);
            if (gallery.dataset.init !== '1' || !gallery.onmouseenter) return;

            stopEvent(e);
            activateTouchCard(gallery);
        }, true);

        let cardSwipe = null;
        document.addEventListener('touchstart', (e) => {
            if (e.touches.length !== 1 || !settings.touchPreview || !settings.previewNav) { cardSwipe = null; return; }
            const target = e.target instanceof Element ? e.target : null;
            const gallery = target ? target.closest(SEL.gallery) : null;
            if (!gallery || !target.closest(SEL.cover)) { cardSwipe = null; return; }
            if (target.closest('.tag-popup, .seek-container, .tag-trigger, .queue-trigger, .remove-button')) { cardSwipe = null; return; }

            cardSwipe = {
                gallery,
                startX: e.touches[0].clientX,
                startY: e.touches[0].clientY,
                dx: 0,
                locked: null
            };
        }, { passive: true });

        document.addEventListener('touchmove', (e) => {
            if (!cardSwipe || e.touches.length !== 1) return;
            const dx = e.touches[0].clientX - cardSwipe.startX;
            const dy = e.touches[0].clientY - cardSwipe.startY;
            cardSwipe.dx = dx;

            if (cardSwipe.locked === null && (Math.abs(dx) > 10 || Math.abs(dy) > 10)) {
                cardSwipe.locked = Math.abs(dx) > Math.abs(dy) * 1.25 ? 'h' : 'v';
                if (cardSwipe.locked === 'h') {
                    if (cardSwipe.gallery.dataset.init !== '1') initPreviewUI(cardSwipe.gallery);
                    activateTouchCard(cardSwipe.gallery);
                }
            }
            if (cardSwipe.locked === 'h' && e.cancelable) e.preventDefault();
        }, { passive: false });

        document.addEventListener('touchend', () => {
            if (!cardSwipe) return;
            const { gallery, dx, locked } = cardSwipe;
            cardSwipe = null;
            if (locked === 'h' && Math.abs(dx) > 36) {
                suppressClickUntil = performance.now() + 450;
                update(gallery, dx < 0 ? 1 : -1);
            }
        }, { passive: true });
        document.addEventListener('touchcancel', () => { cardSwipe = null; }, { passive: true });

        let lpTimer = null, lpX = 0, lpY = 0, lpPointer = null;
        const cancelLongPress = () => { clearTimeout(lpTimer); lpTimer = null; lpPointer = null; };

        document.addEventListener('pointerdown', (e) => {
            cancelLongPress();
            if (e.pointerType === 'mouse' || !e.isPrimary) return;
            if (!settings.enableContextMenu) return;
            const target = e.target instanceof Element ? e.target : null;
            const gallery = target ? target.closest(SEL.gallery) : null;
            if (!gallery || gallery.dataset.init !== '1' || !target.closest(SEL.cover)) return;
            if (target.closest('.tag-popup, .seek-container, .tag-trigger, .queue-trigger')) return;

            lpX = e.clientX; lpY = e.clientY; lpPointer = e.pointerId;
            lpTimer = setTimeout(() => {
                lpTimer = null;
                suppressClickUntil = performance.now() + 900;
                document.dispatchEvent(new CustomEvent('nf-open-menu', { detail: { gallery, x: lpX, y: lpY, isTouch: true } }));
            }, 480);
        }, true);

        document.addEventListener('pointermove', (e) => {
            if (lpTimer && e.pointerId === lpPointer && Math.hypot(e.clientX - lpX, e.clientY - lpY) > 10) cancelLongPress();
        }, true);
        ['pointerup', 'pointercancel'].forEach(t => document.addEventListener(t, cancelLongPress, true));
        window.addEventListener('scroll', cancelLongPress, { passive: true });
    })();

    // ==========================================================================
    // 5. READER LOGIC (WITH TOUCH SWIPE NAVIGATION)
    // ==========================================================================

    let readerDirty = true;
    let readerGlobalsInit = false;
    let lastPreloadedReaderHref = '';
    const readerNextImgCache = new Map();
    const nfDecodedImgPool = new Map();

    function isReaderFullscreen() {
        return !!(document.fullscreenElement || document.webkitFullscreenElement || document.body.classList.contains('nf-reader-theater'));
    }

    function updateFullscreenButtonUI() {
        const fsBtn = document.querySelector('.btn-fullscreen-custom');
        if (!fsBtn) return;
        const active = isReaderFullscreen();
        fsBtn.innerHTML = active ? '<i class="fa fa-compress"></i> Exit Fullscreen' : '<i class="fa fa-expand"></i> Fullscreen';
    }

    function setReaderTheater(active) {
        document.body.classList.toggle('nf-reader-theater', !!active);
        setBodyScrollLock('reader-theater', !!active);
        updateFullscreenButtonUI();
        if (!active) {
            const c = document.querySelector(SEL.imageContainer);
            if (c) setTimeout(() => c.scrollIntoView({ behavior: 'auto' }), 0);
        }
    }

    function toggleReaderFullscreen() {
        const c = document.querySelector(SEL.imageContainer);
        if (!c) return;
        if (isReaderFullscreen()) {
            if (document.fullscreenElement) {
                document.exitFullscreen().catch(() => {});
            } else if (document.webkitFullscreenElement && document.webkitExitFullscreen) {
                document.webkitExitFullscreen();
            }
            setReaderTheater(false);
            return;
        }
        const reqFs = c.requestFullscreen || c.webkitRequestFullscreen;
        if (reqFs) {
            try {
                const p = reqFs.call(c);
                if (p && typeof p.then === 'function') {
                    p.then(updateFullscreenButtonUI).catch(() => setReaderTheater(true));
                } else {
                    updateFullscreenButtonUI();
                }
                return;
            } catch (_) {}
        }
        setReaderTheater(true);
    }

    function preloadReaderNextPage() {
        if (!isReader) return;
        const curMatch = window.location.pathname.match(/^\/g\/(\d+)\/(\d+)\/?$/);
        const preloadImg = (src, priority = 'low') => {
            if (isReader && (settings.readerWebglSharpen || settings.readerAutoCrop || settings.readerAmbientTint) && typeof nfPreprocessUrl === 'function') {
                nfPreprocessUrl(src).catch(() => {});
            }
            if (!src) return;
            if (prefetchedUrls.has(src) && nfDecodedImgPool.has(src)) return;
            lruSetAdd(prefetchedUrls, src, 300);
            const img = new Image();
            img.decoding = 'async';
            if ('fetchPriority' in img) img.fetchPriority = priority;
            img.src = src;
            if (typeof img.decode === 'function') img.decode().catch(() => {});
            lruMapSet(nfDecodedImgPool, src, img, 8);
        };

        if (curMatch) {
            const [, gid, pageStr] = curMatch;
            const curPage = Number(pageStr);
            const ahead = isDataConstrained() ? 1 : numSetting('readerPreloadCount');
            const preloadTargets = [];
            for (let offset = 1; offset <= ahead; offset++) preloadTargets.push(curPage + offset);
            preloadTargets.push(curPage - 1);
            const preloadNeighborsFromMeta = (meta) => {
                if (!meta || !Array.isArray(meta.pagesData)) return false;
                let any = false;
                preloadTargets.forEach((p, idx) => {
                    if (p < 1 || p > meta.pagesData.length) return;
                    const pageData = meta.pagesData[p - 1];
                    if (!pageData?.path) return;
                    const directSrc = cdnUrl('image', pageData.path);
                    lruMapSet(readerNextImgCache, `/g/${gid}/${p}/`, directSrc, 40);
                    preloadImg(directSrc, idx < 2 ? 'high' : 'low');
                    any = true;
                });
                return any;
            };

            const cachedMeta = metaCache.get(gid) || metaStoreGet(gid);
            if (preloadNeighborsFromMeta(cachedMeta)) {
                lastPreloadedReaderHref = `/g/${gid}/${curPage + 1}/`;
                return;
            }
            getMeta(gid, false, { wait: false }).then(meta => {
                if (meta && window.location.pathname === `/g/${gid}/${curPage}/`) {
                    preloadNeighborsFromMeta(meta);
                }
            });
        }

        const nextLink = document.querySelector(SEL.readerNext);
        if (!nextLink || !nextLink.href) return;
        let url;
        try {
            url = new URL(nextLink.href, location.origin);
        } catch (_) { return; }
        if (url.origin !== location.origin || !/^\/g\/\d+\/\d+\/?$/.test(url.pathname)) return;
        if (url.pathname === lastPreloadedReaderHref) return;
        lastPreloadedReaderHref = url.pathname;

        if (readerNextImgCache.has(url.pathname)) {
            preloadImg(readerNextImgCache.get(url.pathname), 'high');
            return;
        }

        fetch(url.href, { credentials: 'same-origin' })
            .then(r => (r.ok ? r.text() : ''))
            .then(html => {
                if (!html) return;
                const doc = new DOMParser().parseFromString(html, 'text/html');
                const img = doc.querySelector(`${SEL.imageContainer} img`);
                const src = img ? (img.getAttribute('src') || img.getAttribute('data-src') || '') : '';
                if (!src) return;
                const absSrc = new URL(src, url.href).href;
                lruMapSet(readerNextImgCache, url.pathname, absSrc, 40);
                preloadImg(absSrc, 'high');
            })
            .catch(() => {});
    }

    function extractGalleryId(json) {
        if (json === null || json === undefined) return null;
        if (typeof json === 'number' || (typeof json === 'string' && /^\d+$/.test(json))) return String(json);
        if (typeof json !== 'object') return null;
        for (const k of ['id', 'gallery_id', 'galleryId']) {
            if (json[k] !== undefined && /^\d+$/.test(String(json[k]))) return String(json[k]);
        }
        for (const k of ['gallery', 'result', 'data']) {
            const nested = extractGalleryId(json[k]);
            if (nested) return nested;
        }
        return null;
    }

    async function getRandomFavoriteId() {
        const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];
        let noList = false;
        try {
            const rid = extractGalleryId(await apiJson('/api/v2/favorites/random'));
            if (rid) return rid;
        } catch (e) {
            if (e.status === 401 || e.status === 403 || e.status === 404) noList = true;
        }
        try {
            if (noList) throw new Error('favorites list not available');
            const first = await apiJson('/api/v2/favorites?page=1&q=');
            const totalPages = pagesFromApi(first);
            let list = listFromApi(first);
            if (totalPages > 1) {
                const p = Math.floor(Math.random() * totalPages) + 1;
                if (p > 1) list = listFromApi(await apiJson(`/api/v2/favorites?page=${p}&q=`));
            }
            if (list.length) return String(pick(list).id);
        } catch (e) {}
        if (favCache.size) return pick([...favCache]);
        try {
            const r = await fetch('/favorites/random');
            const m = r.url.match(/\/g\/(\d+)/);
            if (m) return m[1];
        } catch (e) {}
        return null;
    }

    let nextQueueAfterCurrent = null;

    function parsePageTotal(text) {
        const str = String(text || '').trim();
        const range = str.match(/(\d+)\s*\/\s*(\d+)/);
        if (range) return parseInt(range[2], 10) || 0;
        const n = parseInt(str, 10);
        return Number.isFinite(n) && n > 0 ? n : 0;
    }

    let lastTrackedReaderPath = '';
    const nfCompletedFired = new Set();
    function nfMaybeFireCompleteAutomation(gid, page, total) {
        if (!gid || !total || page < total) return;
        const sid = String(gid);
        if (nfCompletedFired.has(sid)) return;
        nfCompletedFired.add(sid);
        try { nfRunAutomationRules('complete', { id: sid }); } catch (_) {}
    }

    function trackReaderProgressAndCompletion(fastStep = false) {
        const curPath = window.location.pathname;
        if (lastTrackedReaderPath === curPath) return;
        const m = curPath.match(/^\/g\/(\d+)\/(\d+)\/?$/);
        if (!m) return;
        lastTrackedReaderPath = curPath;
        const gid = m[1];
        const page = parseInt(m[2], 10);
        if (!gid || !Number.isFinite(page) || page < 1) return;

        const queueIndex = readingQueue.findIndex(i => String(i.id) === gid);
        if (queueIndex > -1) {
            nextQueueAfterCurrent = queueIndex < readingQueue.length - 1
                ? readingQueue[queueIndex + 1]
                : null;
        }

        let total = 0;
        const numPagesEl = document.querySelector('.reader-pagination .num-pages, .num-pages');
        if (numPagesEl) {
            total = parsePageTotal(numPagesEl.textContent);
        }
        if (!total && metaCache.has(gid)) total = metaCache.get(gid).total || 0;
        if (!total) {
            const storedMeta = metaStoreGet(gid);
            if (storedMeta && storedMeta.total) {
                lruMapSet(metaCache, gid, storedMeta, META_CACHE_MAX);
                total = storedMeta.total;
            }
        }

        if (settings.enableReadProgress) {
            const known = getKnownGalleryInfo(gid);
            setReadProgress(gid, page, total, known.title, known.coverUrl, fastStep);
            if ((!known.title || !known.coverUrl) && !metaCache.has(gid)) {
                getMeta(gid).then(meta => {
                    if (!meta) return;
                    setReadProgress(gid, page, total || meta.total || 0, meta.title || '', meta.cover || '', fastStep);
                }).catch(() => {});
            }
        }

        nfMaybeFireCompleteAutomation(gid, page, total);

        if (settings.autoRemoveCompletedQueue && settings.enableQueue && total > 0 && page >= total && isQueued(gid)) {
            if (queueIndex > -1) {
                readingQueue.splice(queueIndex, 1);
                saveQueue(gid);
            }
        } else if (!total && (settings.autoRemoveCompletedQueue || settings.enableReadProgress)) {
            getMeta(gid).then(meta => {
                if (!meta || !meta.total) return;
                syncReaderLastPagePrompt();
                nfMaybeFireCompleteAutomation(gid, page, meta.total);
                if (settings.enableReadProgress) {
                    const cur = getReadProgress(gid);
                    if (cur && cur.page === page && !cur.total) {
                        const known = getKnownGalleryInfo(gid);
                        setReadProgress(gid, page, meta.total, known.title || meta.title || '', known.coverUrl || meta.cover || '');
                    }
                }
                if (settings.autoRemoveCompletedQueue && settings.enableQueue && page >= meta.total && isQueued(gid)) {
                    const idx = readingQueue.findIndex(i => String(i.id) === gid);
                    if (idx > -1) {
                        readingQueue.splice(idx, 1);
                        saveQueue(gid);
                    }
                }
            });
        }
    }



    const READER_FIT_MODES = [
        { id: 'default', label: 'Fit: Auto', icon: 'fa-arrows-alt' },
        { id: 'fit-height', label: 'Fit: Height', icon: 'fa-arrows-v' },
        { id: 'fit-width', label: 'Fit: Width', icon: 'fa-arrows-h' },
        { id: 'original', label: 'Fit: 1:1', icon: 'fa-search-plus' }
    ];

    function syncReaderFitButtons() {
        const cur = READER_FIT_MODES.find(m => m.id === settings.readerFitMode) || READER_FIT_MODES[0];
        document.querySelectorAll('.btn-reader-fit').forEach(btn => {
            btn.innerHTML = `<i class="fa ${cur.icon}"></i> ${cur.label}`;
            btn.title = `Image Fit: ${cur.label} (Z to cycle)`;
        });
    }

    function cycleReaderFitMode() {
        const idx = READER_FIT_MODES.findIndex(m => m.id === settings.readerFitMode);
        const next = READER_FIT_MODES[(idx + 1) % READER_FIT_MODES.length];
        settings.readerFitMode = next.id;
        saveSettings();
        applySettings();
        syncReaderFitButtons();
        showToast(next.label);
    }

    let readerAutoTimer = null;
    let readerAutoActive = false;
    let readerAutoGalleryId = '';

    let nfSleepDeadline = 0;
    let nfSleepTimerInt = null;
    let nfSleepTotalMs = 0;
    function nfSleepDisarm() {
        nfSleepDeadline = 0;
        if (nfSleepTimerInt) { clearInterval(nfSleepTimerInt); nfSleepTimerInt = null; }
    }
    function nfSleepArm() {
        document.body?.classList.remove('nf-sleep-dim');
        nfSleepDisarm();
        const mins = Number(numSetting('readerSleepTimerMin')) || 0;
        if (mins <= 0) return;
        nfSleepDeadline = Date.now() + mins * 60000;
        nfSleepTotalMs = mins * 60000;
        nfSleepTimerInt = setInterval(() => {
            const pill = document.getElementById('nf-autoflip-pill');
            if (pill && readerAutoActive) {
                const left = Math.max(0, Math.ceil((nfSleepDeadline - Date.now()) / 1000));
                const mm = Math.floor(left / 60);
                const ss = String(left % 60).padStart(2, '0');
                pill.innerHTML = `<i class="fa fa-pause"></i> Auto ${numSetting('readerAutoAdvanceSec')}s · ☾ ${mm}:${ss}`;
                pill.style.setProperty('--nf-sleep-pct', String(nfSleepTotalMs ? Math.max(0, Math.min(100, Math.round(((nfSleepDeadline - Date.now()) / nfSleepTotalMs) * 100))) : 100));
            }
            if (Date.now() >= nfSleepDeadline) {
                nfSleepDisarm();
                stopReaderAutoAdvance();
                stopStripAutoScroll();
                document.body?.classList.add('nf-sleep-dim');
                showToast(`Sleep timer: stopped after ${mins}m — tap Auto to resume`);
            }
        }, 1000);
    }

    function syncReaderAutoButtons() {
        const curSec = String(numSetting('readerAutoAdvanceSec'));
        document.querySelectorAll('.btn-reader-auto').forEach(btn => {
            btn.classList.toggle('is-playing', readerAutoActive);
            btn.innerHTML = readerAutoActive ? '<i class="fa fa-pause"></i> Auto' : '<i class="fa fa-play"></i> Auto';
            btn.title = readerAutoActive ? 'Pause auto-advance' : `Auto-advance every ${curSec}s`;
        });
        document.querySelectorAll('.nf-reader-menu-toggle').forEach(btn => {
            btn.classList.toggle('has-auto', readerAutoActive);
        });
        document.querySelectorAll('.nf-reader-auto-sec').forEach(sel => {
            if (![...sel.options].some(o => o.value === curSec)) {
                const opt = document.createElement('option');
                opt.value = curSec;
                opt.textContent = `${curSec}s`;
                sel.appendChild(opt);
            }
            if (sel.value !== curSec) sel.value = curSec;
        });
        const pill = document.getElementById('nf-autoflip-pill');
        if (readerAutoActive && !pill) {
            const ap = document.createElement('button');
            ap.id = 'nf-autoflip-pill';
            ap.type = 'button';
            ap.innerHTML = `<i class="fa fa-pause"></i> Auto ${numSetting('readerAutoAdvanceSec')}s`;
            ap.onclick = () => { stopReaderAutoAdvance(); ap.remove(); };
            document.body.appendChild(ap);
        } else if (!readerAutoActive && pill) {
            pill.remove();
        }
    }

    function stopReaderAutoAdvance() {
        nfSleepDisarm();
        if (readerAutoTimer) {
            clearInterval(readerAutoTimer);
            readerAutoTimer = null;
        }
        if (readerAutoActive) {
            readerAutoActive = false;
            readerAutoGalleryId = '';
            syncReaderAutoButtons();
        }
    }

    function startReaderAutoAdvance() {
        stopReaderAutoAdvance();
        if (!isReader || document.hidden) return;
        const sec = numSetting('readerAutoAdvanceSec');
        readerAutoActive = true;
        readerAutoGalleryId = window.location.pathname.match(/^\/g\/(\d+)\//)?.[1] || '';
        syncReaderAutoButtons();
        nfSleepArm();
        readerAutoTimer = setInterval(() => {
            if (!isReader || document.hidden || document.getElementById('nf-reader-end-prompt')) {
                stopReaderAutoAdvance();
                return;
            }
            const nextBtn = document.querySelector(SEL.readerNext);
            if (!nextBtn) {
                stopReaderAutoAdvance();
                return;
            }
            nextBtn.click();
        }, sec * 1000);
    }

    let readerWakeLock = null;
    async function syncReaderWakeLock() {
        const shouldHold = !!(isReader && settings.enableReaderWakeLock && !document.hidden);
        if (!shouldHold) {
            if (readerWakeLock) {
                try { await readerWakeLock.release(); } catch (_) {}
                readerWakeLock = null;
            }
            return;
        }
        if (readerWakeLock || !navigator.wakeLock?.request) return;
        try {
            readerWakeLock = await navigator.wakeLock.request('screen');
            readerWakeLock.addEventListener?.('release', () => { readerWakeLock = null; });
        } catch (_) {
            readerWakeLock = null;
        }
    }

    function syncReaderDimmer() {
        let dimmer = document.getElementById('nf-reader-dimmer');
        const level = numSetting('readerBrightness');
        if (!isReader || level >= 100) {
            if (dimmer) dimmer.style.display = 'none';
            return;
        }
        if (!dimmer) {
            dimmer = document.createElement('div');
            dimmer.id = 'nf-reader-dimmer';
            document.body?.appendChild(dimmer);
        }
        dimmer.style.opacity = String(Math.max(0, Math.min(0.7, (100 - level) / 100)));
        dimmer.style.display = 'block';
    }

    function syncPrivacyButtons() {
        document.querySelectorAll('.queue-privacy-btn').forEach(btn => {
            btn.classList.toggle('is-active', !!settings.privacyBlur);
        });
    }

    function syncReaderStripButtons() {
        document.querySelectorAll('.btn-reader-strip').forEach(btn => {
            btn.classList.toggle('is-active', !!settings.readerLongStrip);
            btn.innerHTML = settings.readerLongStrip ? '<i class="fa fa-stream"></i> Strip: ON' : '<i class="fa fa-stream"></i> Strip';
            btn.title = 'Toggle vertical Long-Strip mode (load remaining pages below)';
        });
    }

    let longStripObserver = null;
    function clearReaderLongStrip() {
        if (longStripObserver) {
            try { longStripObserver.disconnect(); } catch (_) {}
            longStripObserver = null;
        }
        document.querySelectorAll('.nf-long-strip-img').forEach(el => el.remove());
        document.querySelectorAll('.nf-strip-divider').forEach(el => el.remove());
    }

    function initReaderLongStrip(imageContainer) {
        clearReaderLongStrip();
        if (!isReader || !settings.readerLongStrip || !imageContainer) return;
        const m = window.location.pathname.match(/^\/g\/(\d+)\/(\d+)\/?$/);
        if (!m) return;
        const [, gid, pageStr] = m;
        const startPage = parseInt(pageStr, 10) || 1;
        getMeta(gid, false, { wait: true }).then(meta => {
            if (!isReader || !settings.readerLongStrip || !imageContainer.isConnected) return;
            if (window.location.pathname.replace(/\/+$/, '') !== `/g/${gid}/${startPage}`) return;
            if (!meta || !Array.isArray(meta.pagesData) || meta.pagesData.length <= startPage) return;
            const total = meta.pagesData.length;
            const frag = document.createDocumentFragment();
            const imgs = [];
            for (let p = startPage + 1; p <= total; p++) {
                const pd = meta.pagesData[p - 1];
                if (!pd?.path) continue;
                const im = document.createElement('img');
                im.className = 'nf-long-strip-img';
                im.loading = 'lazy';
                im.decoding = 'async';
                im.dataset.nfStripPage = String(p);
                im.alt = `Page ${p}`;
                im.src = cdnUrl('image', pd.path);
                frag.appendChild(im);
                imgs.push(im);
            }
            clearReaderLongStrip();
            imageContainer.appendChild(frag);
            if (settings.readerStripPageDividers) {
                imgs.forEach(im => {
                    const dv = document.createElement('div');
                    dv.className = 'nf-strip-divider';
                    dv.textContent = `Page ${im.dataset.nfStripPage} / ${total}`;
                    im.insertAdjacentElement('beforebegin', dv);
                });
            }
            if ('IntersectionObserver' in window && imgs.length) {
                longStripObserver = new IntersectionObserver((entries) => {
                    entries.forEach(entry => {
                        if (!entry.isIntersecting) return;
                        const pg = parseInt(entry.target.dataset.nfStripPage, 10);
                        if (pg > 0) setReadProgress(gid, pg, total);
                    });
                }, { threshold: 0.4 });
                imgs.forEach(im => longStripObserver.observe(im));
            }
        });
    }

    function attachReaderImageRetry(imageContainer) {
        const mainImg = imageContainer?.querySelector('img:not(.nf-long-strip-img)');
        if (!mainImg || mainImg.dataset.nfRetryBound === '1') return;
        mainImg.dataset.nfRetryBound = '1';
        mainImg.addEventListener('load', () => {
            delete mainImg.dataset.nfRetried;
            imageContainer.querySelectorAll('.nf-img-retry-btn').forEach(b => b.remove());
        });
        mainImg.addEventListener('error', () => {
            if (!mainImg.src) return;
            if (!mainImg.dataset.nfRetried) {
                mainImg.dataset.nfRetried = '1';
                setTimeout(() => {
                    if (!mainImg.isConnected) return;
                    const cleanSrc = mainImg.src.replace(/[?&]nf_retry=\d+/, '');
                    const sep = cleanSrc.includes('?') ? '&' : '?';
                    mainImg.src = `${cleanSrc}${sep}nf_retry=${Date.now()}`;
                }, 600);
                return;
            }
            if (imageContainer.querySelector('.nf-img-retry-btn')) return;
            const retryBtn = document.createElement('button');
            retryBtn.type = 'button';
            retryBtn.className = 'nf-img-retry-btn';
            retryBtn.innerHTML = '<i class="fa fa-redo"></i> Image failed to load — Tap to retry';
            retryBtn.onclick = (e) => {
                e.stopPropagation();
                retryBtn.remove();
                const cleanSrc = mainImg.src.replace(/[?&]nf_retry=\d+/, '');
                const sep = cleanSrc.includes('?') ? '&' : '?';
                mainImg.src = `${cleanSrc}${sep}nf_retry=${Date.now()}`;
            };
            imageContainer.appendChild(retryBtn);
        });
    }

    let stripScrollRaf = null;
    let stripScrollActive = false;
    let stripScrollLastTs = 0;

    let stripHoldPaused = false;
    function syncReaderAutoScrollButtons() {
        document.querySelectorAll('.btn-reader-autoscroll').forEach(btn => {
            btn.classList.toggle('is-playing', stripScrollActive);
            btn.innerHTML = stripScrollActive ? '<i class="fa fa-pause"></i> Scroll' : '<i class="fa fa-angle-double-down"></i> Scroll';
            btn.title = stripScrollActive ? 'Pause smooth auto-scroll' : 'Smooth auto-scroll (Long-Strip)';
        });
    }
    function stopStripAutoScroll() {
        nfSleepDisarm();
        if (stripScrollRaf) { cancelAnimationFrame(stripScrollRaf); stripScrollRaf = null; }
        if (stripScrollActive) { stripScrollActive = false; syncReaderAutoScrollButtons(); }
    }
    function startStripAutoScroll() {
        stopStripAutoScroll();
        if (!isReader || document.hidden) return;
        stripScrollActive = true;
        stripScrollLastTs = performance.now();
        syncReaderAutoScrollButtons();
        nfSleepArm();
        const step = (ts) => {
            if (!stripScrollActive || !isReader || document.hidden) { stopStripAutoScroll(); return; }
            const dt = Math.min(0.1, Math.max(0, (ts - stripScrollLastTs) / 1000));
            stripScrollLastTs = ts;
            if (stripHoldPaused) { stripScrollRaf = requestAnimationFrame(step); return; }
            const speeds = { 1: 45, 2: 95, 3: 170 };
            const pxPerSec = speeds[numSetting('longStripAutoScrollSpeed')] || 95;
            const doc = document.documentElement;
            if (window.scrollY + window.innerHeight >= doc.scrollHeight - 4) { stopStripAutoScroll(); return; }
            window.scrollBy(0, pxPerSec * dt);
            stripScrollRaf = requestAnimationFrame(step);
        };
        stripScrollRaf = requestAnimationFrame(step);
    }

    function syncReaderSpreadButtons() {
        document.querySelectorAll('.btn-reader-spread').forEach(btn => {
            btn.classList.toggle('is-active', !!settings.readerSpreadMode);
            btn.innerHTML = settings.readerSpreadMode ? '<i class="fa fa-columns"></i> Spread: ON' : '<i class="fa fa-columns"></i> Spread';
        });
    }
    function clearReaderSpread(imageContainer) {
        if (!imageContainer) return;
        imageContainer.classList.remove('nf-spread-active', 'nf-spread-rtl');
        imageContainer.querySelectorAll('.nf-spread-companion').forEach(el => el.remove());
    }
    function initReaderSpread(imageContainer) {
        clearReaderSpread(imageContainer);
        if (!isReader || !settings.readerSpreadMode || settings.readerLongStrip || !imageContainer) return;
        if (window.innerWidth < 768 || window.innerWidth <= window.innerHeight) return;
        const m = window.location.pathname.match(/^\/g\/(\d+)\/(\d+)\/?$/);
        if (!m) return;
        const [, gid, pageStr] = m;
        const curPage = parseInt(pageStr, 10) || 1;
        getMeta(gid, false, { wait: true }).then(meta => {
            if (!isReader || !settings.readerSpreadMode || settings.readerLongStrip || !imageContainer.isConnected) return;
            if (window.location.pathname.replace(/\/+$/, '') !== `/g/${gid}/${curPage}`) return;
            if (!meta || !Array.isArray(meta.pagesData) || curPage >= meta.pagesData.length) return;
            const pd = meta.pagesData[curPage];
            if (!pd?.path) return;
            const comp = document.createElement('img');
            comp.className = 'nf-spread-companion';
            comp.decoding = 'async';
            comp.alt = `Page ${curPage + 1}`;
            comp.src = cdnUrl('image', pd.path);
            clearReaderSpread(imageContainer);
            imageContainer.classList.add('nf-spread-active');
            imageContainer.classList.toggle('nf-spread-rtl', settings.readerTapDirection === 'rtl');
            imageContainer.appendChild(comp);
        });
    }

    function syncReaderBookmarkButtons() {
        const m = window.location.pathname.match(/^\/g\/(\d+)\/(\d+)\/?$/);
        const saved = m ? isPageBookmarked(m[1], m[2]) : false;
        document.querySelectorAll('.btn-reader-bookmark').forEach(btn => {
            btn.classList.toggle('is-saved', saved);
            btn.innerHTML = saved ? '<i class="fa fa-bookmark"></i> Saved' : '<i class="far fa-bookmark"></i> Bookmark';
        });
    }

    function syncReaderProgressBar() {
        let bar = document.getElementById('nf-reader-progress-bar');
        if (!isReader || !settings.enableReaderProgressBar) {
            if (bar) bar.style.display = 'none';
            return;
        }
        const m = window.location.pathname.match(/^\/g\/(\d+)\/(\d+)\/?$/);
        if (!m) { if (bar) bar.style.display = 'none'; return; }
        const [, gid, pageStr] = m;
        const page = parseInt(pageStr, 10) || 1;
        const total = parsePageTotal(document.querySelector('.num-pages')?.textContent || '')
            || Number(getReadProgress(gid)?.total)
            || getCachedPageCount(gid)
            || 0;
        if (!total) { if (bar) bar.style.display = 'none'; return; }
        if (!bar) {
            bar = document.createElement('div');
            bar.id = 'nf-reader-progress-bar';
            document.body?.appendChild(bar);
        }
        bar.style.width = `${Math.min(100, Math.max(0, Math.round((page / total) * 100)))}%`;
        bar.style.display = 'block';
    }

    let cacheAllAbort = false;
    let cacheAllRunning = false;
    function stopCacheAllGallery() {
        cacheAllAbort = true;
        cacheAllRunning = false;
    }

    async function startCacheAllGallery(btn) {
        if (cacheAllRunning) {
            stopCacheAllGallery();
            if (btn) {
                btn.classList.remove('is-caching');
                btn.innerHTML = '<i class="fa fa-cloud-download-alt"></i> Cache';
            }
            return;
        }
        const m = window.location.pathname.match(/^\/g\/(\d+)\/(\d+)\/?$/);
        if (!m) return;
        const [, gid, pageStr] = m;
        const startPage = parseInt(pageStr, 10) || 1;
        cacheAllAbort = false;
        cacheAllRunning = true;
        if (btn) {
            btn.classList.add('is-caching');
            btn.classList.remove('is-done');
            btn.innerHTML = '<i class="fa fa-circle-notch fa-spin"></i> Loading...';
        }
        try {
            const meta = await getMeta(gid, false, { wait: true });
            if (cacheAllAbort || !meta || !Array.isArray(meta.pagesData)) return;
            const total = meta.pagesData.length;
            let done = 0;
            const queuePages = [];
            for (let p = startPage + 1; p <= total; p++) queuePages.push(p);
            const remaining = queuePages.length;
            let cursor = 0;
            const CONCURRENCY = 4;
            const loadOnePage = (pg) => new Promise(res => {
                const pd = meta.pagesData[pg - 1];
                const src = pd?.path ? cdnUrl('image', pd.path) : '';
                if (!src || prefetchedUrls.has(src)) { res(); return; }
                lruSetAdd(prefetchedUrls, src, 300);
                const im = new Image();
                im.decoding = 'async';
                if ('fetchPriority' in im) im.fetchPriority = 'low';
                let settled = false;
                const fin = () => {
                    if (settled) return;
                    settled = true;
                    clearTimeout(tid);
                    im.onload = im.onerror = null;
                    res();
                };
                const tid = setTimeout(fin, 8000);
                im.onload = fin;
                im.onerror = fin;
                im.src = src;
            });
            const worker = async () => {
                while (!cacheAllAbort && isReader) {
                    const idx = cursor++;
                    if (idx >= queuePages.length) break;
                    await loadOnePage(queuePages[idx]);
                    done++;
                    if (btn && btn.isConnected && !cacheAllAbort) {
                        btn.innerHTML = `<i class="fa fa-circle-notch fa-spin"></i> ${done}/${remaining}`;
                    }
                }
            };
            await Promise.all(Array.from({ length: Math.min(CONCURRENCY, remaining) }, worker));
            if (!cacheAllAbort && btn && btn.isConnected) {
                btn.classList.remove('is-caching');
                btn.classList.add('is-done');
                btn.innerHTML = '<i class="fa fa-check"></i> Cached';
                showToast(`Cached all ${total} pages`);
            }
        } finally {
            cacheAllRunning = false;
        }
    }

    function initReaderMode() {
        const imageContainer = document.querySelector(SEL.imageContainer);
        if (!imageContainer) {
            syncReaderLastPagePrompt();
            readerDirty = true;
            return;
        }

        trackReaderProgressAndCompletion();
        syncReaderDimmer();
        syncReaderProgressBar();
        syncReaderWakeLock();
        attachReaderImageRetry(imageContainer);
        initReaderLongStrip(imageContainer);
        initReaderSpread(imageContainer);
        imageContainer.querySelectorAll('img').forEach((img, idx) => {
            img.decoding = 'async';
            if (idx === 0 && 'fetchPriority' in img) img.fetchPriority = 'high';
        });

        if (!imageContainer.dataset.readerInit) {
            imageContainer.dataset.readerInit = '1';

            const exitIcon = document.createElement('div');
            exitIcon.className = 'exit-fs-indicator';
            exitIcon.title = 'Exit Fullscreen (T / Esc)';
            exitIcon.innerHTML = '<i class="fa fa-times"></i>';
            exitIcon.onclick = (e) => {
                e.stopPropagation();
                if (isReaderFullscreen()) toggleReaderFullscreen();
            };
            imageContainer.appendChild(exitIcon);

            let suppressReaderClickUntil = 0;

            const curM = window.location.pathname.match(/^\/g\/(\d+)\/(\d+)/);
            if (curM) getMeta(curM[1], false, { wait: true }).catch(() => {});

            if (!document.body.dataset.nfPagHooked) {
                document.body.dataset.nfPagHooked = '1';
                document.addEventListener('click', (ev) => {
                    if (!isReader || settings.readerLongStrip || typeof window.__nfInstantStep !== 'function') return;
                    if (ev.button !== 0 || ev.ctrlKey || ev.metaKey || ev.shiftKey || ev.altKey) return;
                    const link = ev.target instanceof Element ? ev.target.closest('.reader-pagination .next, .reader-pagination .previous, .reader-pagination .first, .reader-pagination .last') : null;
                    if (!link || link.classList.contains('disabled')) return;
                    const m = (link.getAttribute('href') || '').match(/\/g\/(\d+)\/(\d+)/);
                    if (link.classList.contains('next')) { stopEvent(ev); nfHaptic(10); window.__nfInstantStep(true); }
                    else if (link.classList.contains('previous')) { stopEvent(ev); nfHaptic(10); window.__nfInstantStep(false); }
                    else if (m) { stopEvent(ev); nfHaptic(10); window.__nfInstantStep(true, parseInt(m[2], 10)); }
                }, true);
            }

            const nfInstantPageStep = (goNext, explicitPage = 0) => {
                const pm = window.location.pathname.match(/^\/g\/(\d+)\/(\d+)/);
                const gid = pm ? pm[1] : '';
                const curP = pm ? (parseInt(pm[2], 10) || 1) : 0;
                const meta = gid ? (metaCache.get(gid) || metaStoreGet(gid)) : null;
                const totP = (meta && Array.isArray(meta.pagesData) ? meta.pagesData.length : 0)
                    || parsePageTotal(document.querySelector('.num-pages')?.textContent || '')
                    || parsePageTotal(document.querySelector('.reader-pagination .page-number')?.textContent || '')
                    || (gid ? getCachedPageCount(gid) : 0)
                    || 0;
                const atLastPage = !explicitPage && !!(goNext && totP > 0 && curP >= totP);
                if (atLastPage) {
                    if (settings.enableQueue && readingQueue.length > 0) {
                        const qIdx = readingQueue.findIndex(i => String(i.id) === gid);
                        const nextItem = (qIdx > -1 && qIdx < readingQueue.length - 1)
                            ? readingQueue[qIdx + 1]
                            : (qIdx === -1 && nextQueueAfterCurrent
                                ? nextQueueAfterCurrent
                                : readingQueue.find(i => String(i.id) !== gid));
                        if (nextItem && nextItem.id) {
                            const prog = settings.enableReadProgress ? getReadProgress(nextItem.id) : null;
                            const targetPage = (prog && prog.page > 1 && (!prog.total || prog.page < prog.total)) ? prog.page : 1;
                            window.location.assign(`/g/${nextItem.id}/${targetPage}/`);
                            return true;
                        }
                    }
                    const nextQ = document.querySelector('.btn-next-queue');
                    if (nextQ && nextQ.href) {
                        window.location.assign(nextQ.href);
                        return true;
                    }
                    syncReaderLastPagePrompt();
                    showToast('Last page — no next item in Queue');
                    return true;
                }
                const applyInPlaceSwap = (nextP, totalLen, nextImgSrc) => {
                    const mainImg = imageContainer.querySelector('img:not(.nf-long-strip-img):not(.nf-spread-companion)');
                    if (!mainImg || !nextImgSrc) return false;
                    const useGpuView = !!(settings.readerWebglSharpen || settings.readerAutoCrop);
                    delete mainImg.dataset.nfGpuProcessed;
                    delete mainImg.dataset.nfRetried;
                    imageContainer.querySelectorAll('.nf-img-retry-btn, .nf-split-bar').forEach(el => el.remove());
                    const splitWrap = mainImg.closest('.nf-split-wrap');
                    if (splitWrap && splitWrap.parentNode) {
                        splitWrap.parentNode.insertBefore(mainImg, splitWrap);
                        splitWrap.remove();
                    }
                    if (!useGpuView) {
                        imageContainer.querySelectorAll('.nf-gl-view').forEach(el => el.remove());
                        mainImg.style.display = '';
                    } else if (imageContainer.querySelector('.nf-gl-view')) {
                        mainImg.style.display = 'none';
                    }
                    mainImg.classList.remove('nf-split-left', 'nf-split-right');
                    mainImg.src = nextImgSrc;
                    if (useGpuView && typeof nfBlitCachedGlSync === 'function' && nfBlitCachedGlSync(mainImg, nextImgSrc)) {
                        mainImg.dataset.nfGpuProcessed = '1';
                    }
                    const nextUrl = `/g/${gid}/${nextP}/`;
                    if (typeof window.__nfSilentReplaceUrl === 'function') {
                        window.__nfSilentReplaceUrl(nextUrl);
                    } else {
                        window.__nfSkipRouteUntil = performance.now() + 250;
                        try { history.replaceState(null, '', nextUrl); } catch (_) {}
                    }
                    const maxP = totalLen || totP || nextP;
                    const nextHref = nextP < maxP ? `/g/${gid}/${nextP + 1}/` : `/g/${gid}/`;
                    const prevHref = nextP > 1 ? `/g/${gid}/${nextP - 1}/` : `/g/${gid}/1/`;
                    document.querySelectorAll('.reader-pagination').forEach(pag => {
                        const cur = pag.querySelector('.current');
                        if (cur) cur.textContent = String(nextP);
                        const nxt = pag.querySelector('.next');
                        if (nxt) { if (nxt.tagName === 'A') nxt.setAttribute('href', nextHref); nxt.classList.toggle('disabled', nextP >= maxP); }
                        const prv = pag.querySelector('.previous');
                        if (prv) { if (prv.tagName === 'A') prv.setAttribute('href', prevHref); prv.classList.toggle('disabled', nextP <= 1); }
                        const fst = pag.querySelector('.first');
                        if (fst) { if (fst.tagName === 'A') fst.setAttribute('href', `/g/${gid}/1/`); fst.classList.toggle('disabled', nextP <= 1); if (nextP > 1) fst.style.display = ''; }
                        const lst = pag.querySelector('.last');
                        if (lst) { if (lst.tagName === 'A') lst.setAttribute('href', `/g/${gid}/${maxP}/`); lst.classList.toggle('disabled', nextP >= maxP); if (nextP < maxP) lst.style.display = ''; }
                    });
                    const imgAnchor = imageContainer.querySelector('a');
                    if (imgAnchor) imgAnchor.setAttribute('href', nextHref);
                    syncReaderProgressBar();
                    syncReaderBookmarkButtons();
                    requestAnimationFrame(() => {
                        if (!settings.readerLongStrip) {
                            const topEl = document.querySelector('.reader-bar') || imageContainer;
                            if (topEl) {
                                const rect = topEl.getBoundingClientRect();
                                if (rect.top < -6 || rect.top > 12) topEl.scrollIntoView({ block: 'start' });
                            }
                        }
                        trackReaderProgressAndCompletion(true);
                        preloadReaderNextPage();
                        syncReaderLastPagePrompt();
                        initReaderSpread(imageContainer);
                        if (typeof nfInitReaderEnhancements === 'function') nfInitReaderEnhancements();
                    });
                    return true;
                };

                if (!settings.readerLongStrip && gid && curP > 0) {
                    const nextP = explicitPage > 0 ? explicitPage : (goNext ? (curP + 1) : (curP - 1));
                    const maxLen = (meta && Array.isArray(meta.pagesData) ? meta.pagesData.length : 0) || totP;
                    if (nextP >= 1 && (!maxLen || nextP <= maxLen)) {
                        const pd = (meta && Array.isArray(meta.pagesData)) ? meta.pagesData[nextP - 1] : null;
                        const directSrc = pd?.path ? cdnUrl('image', pd.path) : (readerNextImgCache.get(`/g/${gid}/${nextP}/`) || '');
                        if (directSrc && applyInPlaceSwap(nextP, maxLen, directSrc)) return true;
                        fetch(`/g/${gid}/${nextP}/`, { credentials: 'same-origin' })
                            .then(r => (r.ok ? r.text() : ''))
                            .then(html => {
                                if (!html) {
                                    const tb = document.querySelector(goNext ? SEL.readerNext : SEL.readerPrev);
                                    if (tb) tb.click();
                                    return;
                                }
                                const doc = new DOMParser().parseFromString(html, 'text/html');
                                const im = doc.querySelector(`${SEL.imageContainer} img`);
                                const s = im ? (im.getAttribute('src') || im.getAttribute('data-src') || '') : '';
                                if (!s) {
                                    const tb = document.querySelector(goNext ? SEL.readerNext : SEL.readerPrev);
                                    if (tb) tb.click();
                                    return;
                                }
                                const absSrc = new URL(s, location.origin).href;
                                lruMapSet(readerNextImgCache, `/g/${gid}/${nextP}/`, absSrc, 40);
                                applyInPlaceSwap(nextP, maxLen, absSrc);
                            })
                            .catch(() => {
                                const tb = document.querySelector(goNext ? SEL.readerNext : SEL.readerPrev);
                                if (tb) tb.click();
                            });
                        return true;
                    }
                }
                const targetBtn = document.querySelector(goNext ? SEL.readerNext : SEL.readerPrev);
                if (targetBtn && !targetBtn.classList.contains('disabled')) {
                    targetBtn.click();
                    return true;
                }
                return false;
            };

            window.__nfInstantStep = nfInstantPageStep;

            const triggerReaderStep = (dir) => {
                const isRtl = settings.readerTapDirection === 'rtl';
                let goNext = isRtl ? (dir === 'left') : (dir === 'right');
                if (settings.readerTapPreset === 'one-handed-next') goNext = true;
                else if (settings.readerTapPreset === 'left-handed') goNext = !goNext;
                nfHaptic(10);
                nfInstantPageStep(goNext);
            };

            imageContainer.addEventListener('click', (e) => {
                if (imageContainer.dataset.nfTranslateArmed === '1') return;
                if (e.button !== 0 || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return;
                if (performance.now() < suppressReaderClickUntil) {
                    stopEvent(e);
                    return;
                }
                const target = e.target instanceof Element ? e.target : null;
                if (readerAutoActive) stopReaderAutoAdvance();
                if (target && target.closest('.exit-fs-indicator, .nf-reader-end-prompt')) return;

                if (target && (target.tagName === 'IMG' || target.classList.contains('nf-gl-view') || target.closest('a'))) {
                    if (window.visualViewport && window.visualViewport.scale > 1.05) return;
                    const rect = imageContainer.getBoundingClientRect();
                    if (!rect.width) return;
                    const ratio = (e.clientX - rect.left) / rect.width;
                    const zone = numSetting('readerTapZonePct') / 100;
                    if (ratio < zone) {
                        stopEvent(e);
                        triggerReaderStep('left');
                        return;
                    }
                    if (ratio > (1 - zone)) {
                        stopEvent(e);
                        triggerReaderStep('right');
                        return;
                    }
                    if (isReaderFullscreen()) {
                        stopEvent(e);
                        if (settings.readerSingleTapTheaterToggle) {
                            toggleReaderFullscreen();
                        } else {
                            exitIcon.classList.toggle('is-revealed');
                        }
                    }
                    return;
                }

                const rect = imageContainer.getBoundingClientRect();
                if (e.clientX - rect.left > rect.width / 2) {
                    triggerReaderStep('right');
                } else {
                    triggerReaderStep('left');
                }
            }, true);

            let rTouch = null;
            let holdSpeedTimer = null;
            let holdSpeedInterval = null;
            let holdSpeedFired = false;
            let loupeTimer = null;
            let loupeEl = null;
            const clearTouchHolds = () => {
                clearTimeout(holdSpeedTimer);
                clearInterval(holdSpeedInterval);
                holdSpeedTimer = null;
                holdSpeedInterval = null;
                stripHoldPaused = false;
                clearTimeout(loupeTimer);
                loupeTimer = null;
                if (loupeEl) { loupeEl.remove(); loupeEl = null; }
            };
            const updateLoupe = (cx, cy) => {
                if (!loupeEl) return;
                const glView = imageContainer.querySelector('.nf-gl-view');
                const targetImg = imageContainer.querySelector('img:not(.nf-long-strip-img):not(.nf-spread-companion)');
                const dispEl = (glView && glView.style.display !== 'none') ? glView : targetImg;
                if (!dispEl) return;
                const r = dispEl.getBoundingClientRect();
                if (!r.width || !r.height) return;
                const zoom = 2.5;
                const rx = cx - r.left;
                const ry = cy - r.top;
                loupeEl.style.left = `${Math.max(6, Math.min(window.innerWidth - 138, cx - 66))}px`;
                loupeEl.style.top = `${Math.max(6, cy - 150)}px`;
                loupeEl.style.backgroundSize = `${Math.round(r.width * zoom)}px ${Math.round(r.height * zoom)}px`;
                loupeEl.style.backgroundPosition = `${Math.round(-(rx * zoom - 66))}px ${Math.round(-(ry * zoom - 66))}px`;
            };

            imageContainer.addEventListener('touchstart', (e) => {
                clearTouchHolds();
                holdSpeedFired = false;
                if (e.touches.length !== 1) {
                    if (rTouch) rTouch.multi = true;
                    return;
                }
                if (window.visualViewport && window.visualViewport.scale > 1.05) {
                    rTouch = null;
                    return;
                }
                const tx = e.touches[0].clientX;
                const ty = e.touches[0].clientY;
                if (settings.readerHoldSpeedScroll && settings.readerLongStrip && stripScrollActive) {
                    stripHoldPaused = true;
                }
                if (!settings.readerLongStrip && imageContainer.dataset.nfTranslateArmed !== '1') {
                    const rect = imageContainer.getBoundingClientRect();
                    const ratio = rect.width ? (tx - rect.left) / rect.width : 0.5;
                    const zone = numSetting('readerTapZonePct') / 100;
                    if (settings.readerHoldSpeedScroll && (ratio < zone || ratio > (1 - zone))) {
                        const dir = ratio < zone ? 'left' : 'right';
                        holdSpeedTimer = setTimeout(() => {
                            holdSpeedFired = true;
                            triggerReaderStep(dir);
                            holdSpeedInterval = setInterval(() => triggerReaderStep(dir), 320);
                        }, 450);
                    } else if (settings.readerMagnifierLoupe && ratio >= zone && ratio <= (1 - zone)) {
                        loupeTimer = setTimeout(() => {
                            const targetImg = imageContainer.querySelector('img:not(.nf-long-strip-img):not(.nf-spread-companion)');
                            if (!targetImg || !targetImg.src) return;
                            holdSpeedFired = true;
                            loupeEl = document.createElement('div');
                            loupeEl.className = 'nf-loupe';
                            loupeEl.style.backgroundImage = `url("${targetImg.src}")`;
                            document.body.appendChild(loupeEl);
                            updateLoupe(tx, ty);
                        }, 350);
                    }
                }
                if (!settings.readerSwipe && !settings.readerSwipeDownExit && settings.readerDoubleTapCenter === 'zoom' && !settings.readerDoubleTapTheater) return;
                rTouch = {
                    x: tx,
                    y: ty,
                    t: performance.now(),
                    multi: false
                };
            }, { passive: true });

            imageContainer.addEventListener('touchmove', (e) => {
                if (e.touches.length > 1) {
                    if (rTouch) rTouch.multi = true;
                    clearTouchHolds();
                    return;
                }
                if (loupeEl && e.touches.length === 1) {
                    updateLoupe(e.touches[0].clientX, e.touches[0].clientY);
                    return;
                }
                if (rTouch && e.touches.length === 1 && Math.hypot(e.touches[0].clientX - rTouch.x, e.touches[0].clientY - rTouch.y) > 14) {
                    clearTimeout(holdSpeedTimer);
                    clearTimeout(loupeTimer);
                }
            }, { passive: true });

            imageContainer.addEventListener('touchcancel', clearTouchHolds, { passive: true });

            let lastCenterTapTime = 0;
            let lastCenterTapX = 0;
            let lastCenterTapY = 0;
            let lastEdgeTapTime = 0;
            let lastEdgeTapDir = '';

            imageContainer.addEventListener('touchend', (e) => {
                const wasHoldFired = holdSpeedFired;
                clearTouchHolds();
                if (wasHoldFired) {
                    suppressReaderClickUntil = performance.now() + 400;
                    rTouch = null;
                    return;
                }
                if (!rTouch || rTouch.multi || e.changedTouches.length !== 1) { rTouch = null; return; }
                const endX = e.changedTouches[0].clientX;
                const endY = e.changedTouches[0].clientY;
                const dx = endX - rTouch.x;
                const dy = endY - rTouch.y;
                const dt = performance.now() - rTouch.t;
                const startX = rTouch.x;
                rTouch = null;

                if (settings.readerSwipeDownExit && dt < 550 && window.scrollY <= 6 && dy > 90 && Math.abs(dx) < 42 && !(settings.readerBrightnessSwipe && startX < window.innerWidth * 0.14)) {
                    const gm = window.location.pathname.match(/^\/g\/(\d+)\/\d+\/?$/);
                    if (gm) {
                        suppressReaderClickUntil = performance.now() + 400;
                        window.location.assign(`/g/${gm[1]}/`);
                        return;
                    }
                }

                if (settings.readerSwipe && dt < 650 && Math.abs(dx) > 55 && Math.abs(dx) > Math.abs(dy) * 1.5) {
                    suppressReaderClickUntil = performance.now() + 400;
                    const isRtl = settings.readerTapDirection === 'rtl';
                    const goNext = isRtl ? (dx > 0) : (dx < 0);
                    nfInstantPageStep(goNext);
                    return;
                }

                if (imageContainer.dataset.nfTranslateArmed === '1') return;
                const teTarget = e.target instanceof Element ? e.target : null;
                if (teTarget && teTarget.closest('.exit-fs-indicator, .nf-reader-end-prompt, .nf-img-retry-btn, .nf-split-bar, .nf-translate-bubble, button')) return;
                if (settings.readerSwipe && dt < 260 && Math.abs(dx) < 16 && Math.abs(dy) < 16 && !(window.visualViewport && window.visualViewport.scale > 1.05)) {
                    const rect = imageContainer.getBoundingClientRect();
                    const ratio = rect.width ? (endX - rect.left) / rect.width : 0.5;
                    const zone = numSetting('readerTapZonePct') / 100;
                    if (ratio < zone || ratio > (1 - zone)) {
                        const dir = ratio < zone ? 'left' : 'right';
                        const now = performance.now();
                        const skipN = numSetting('readerDoubleTapEdgeSkip');
                        suppressReaderClickUntil = now + 450;
                        if (skipN > 1 && !settings.readerLongStrip && lastEdgeTapDir === dir && (now - lastEdgeTapTime) < 320) {
                            lastEdgeTapTime = 0;
                            lastEdgeTapDir = '';
                            const isRtl = settings.readerTapDirection === 'rtl';
                            const goNext = isRtl ? (dir === 'left') : (dir === 'right');
                            const pm = window.location.pathname.match(/^\/g\/(\d+)\/(\d+)/);
                            const gidSkip = pm ? pm[1] : '';
                            const curP = pm ? (parseInt(pm[2], 10) || 1) : 1;
                            const mSkip = gidSkip ? (metaCache.get(gidSkip) || metaStoreGet(gidSkip)) : null;
                            const maxSkip = (mSkip && Array.isArray(mSkip.pagesData) ? mSkip.pagesData.length : 0)
                                || parsePageTotal(document.querySelector('.num-pages')?.textContent || '')
                                || (gidSkip ? getCachedPageCount(gidSkip) : 0) || 0;
                            let targetP = Math.max(1, curP + (goNext ? (skipN - 1) : -(skipN - 1)));
                            if (maxSkip > 0) targetP = Math.min(maxSkip, targetP);
                            nfHaptic(16);
                            nfInstantPageStep(goNext, targetP);
                            return;
                        }
                        lastEdgeTapTime = now;
                        lastEdgeTapDir = dir;
                        triggerReaderStep(dir);
                        return;
                    }
                }

                const centerAction = settings.readerDoubleTapCenter || 'theater';
                if (centerAction !== 'zoom' && dt < 280 && Math.abs(dx) < 18 && Math.abs(dy) < 18) {
                    const rect = imageContainer.getBoundingClientRect();
                    const ratio = rect.width ? (endX - rect.left) / rect.width : 0.5;
                    if (ratio >= 0.32 && ratio <= 0.68) {
                        const now = performance.now();
                        if (now - lastCenterTapTime < 340 && Math.hypot(endX - lastCenterTapX, endY - lastCenterTapY) < 40) {
                            lastCenterTapTime = 0;
                            suppressReaderClickUntil = now + 450;
                            if (centerAction === 'bookmark') {
                                const bmM = window.location.pathname.match(/^\/g\/(\d+)\/(\d+)/);
                                if (bmM) {
                                    const pgNum = parseInt(bmM[2], 10) || 1;
                                    const addedBm = togglePageBookmark(bmM[1], pgNum);
                                    syncReaderBookmarkButtons();
                                    showToast(addedBm ? `Bookmarked p.${pgNum}` : `Removed bookmark p.${pgNum}`);
                                }
                            } else if (centerAction === 'tags') {
                                const tgM = window.location.pathname.match(/^\/g\/(\d+)\/(\d+)/);
                                if (tgM) openInReaderTagsModal(tgM[1]);
                            } else if (settings.readerDoubleTapTheater) {
                                toggleReaderFullscreen();
                            }
                        } else {
                            lastCenterTapTime = now;
                            lastCenterTapX = endX;
                            lastCenterTapY = endY;
                        }
                    }
                }
            }, { passive: true });

            let isWheeling = false;
            imageContainer.addEventListener('wheel', (e) => {
                if (!isReaderFullscreen()) return;
                e.preventDefault();
                if (isWheeling) return;
                isWheeling = true;
                setTimeout(() => { isWheeling = false; }, 150);

                if (e.deltaY > 0) {
                    const nextBtn = document.querySelector(SEL.readerNext);
                    if (nextBtn) nextBtn.click();
                } else {
                    const prevBtn = document.querySelector(SEL.readerPrev);
                    if (prevBtn) prevBtn.click();
                }
            }, { passive: false });
        }

        if (!readerGlobalsInit) {
            readerGlobalsInit = true;


            document.addEventListener('keydown', (e) => {
                if (!isReader) return;
                if (e.ctrlKey || e.metaKey || e.altKey || e.isComposing) return;
                if (document.querySelector('.nf-modal-overlay.active')) return;
                if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA' || e.target.isContentEditable) return;
                if (e.target.closest && e.target.closest('button, a, select')) return;
                if (e.key === 't' || e.key === 'T') { e.preventDefault(); toggleReaderFullscreen(); }
                else if (e.key === 'z' || e.key === 'Z') { e.preventDefault(); cycleReaderFitMode(); }
                else if (e.key === 'c' || e.key === 'C') {
                    e.preventDefault();
                    document.querySelector('.btn-copy-page-link')?.click();
                }
                else if (e.key === 'Escape') {
                    const openToolsBar = document.querySelector('.reader-bar.nf-reader-tools-open');
                    if (openToolsBar) {
                        openToolsBar.classList.remove('nf-reader-tools-open');
                        const mb = openToolsBar.querySelector('.nf-reader-menu-toggle');
                        if (mb) { mb.classList.remove('is-open'); mb.setAttribute('aria-expanded', 'false'); }
                        return;
                    }
                    const endPrompt = document.getElementById('nf-reader-end-prompt');
                    if (endPrompt) {
                        if (endPrompt.dataset.promptKey) dismissedEndPromptFor = endPrompt.dataset.promptKey;
                        endPrompt.remove();
                        document.body.classList.remove('nf-end-prompt-open');
                        return;
                    }
                    if (document.body.classList.contains('nf-reader-theater')) {
                        e.preventDefault();
                        setReaderTheater(false);
                    }
                } else if (e.key === 'Enter' || e.key === 'ArrowRight') {
                    const endPrompt = document.getElementById('nf-reader-end-prompt');
                    if (endPrompt) {
                        const primaryBtn = endPrompt.querySelector('.nf-rep-btn-primary, .nf-rep-btn');
                        if (primaryBtn) {
                            e.preventDefault();
                            primaryBtn.click();
                        }
                    }
                }
            });

            document.addEventListener('click', (e) => {
                if (!isReader) return;
                const openBar = document.querySelector('.reader-bar.nf-reader-tools-open');
                if (!openBar) return;
                const t = e.target instanceof Element ? e.target : null;
                if (t && openBar.contains(t)) return;
                openBar.classList.remove('nf-reader-tools-open');
                const mb = openBar.querySelector('.nf-reader-menu-toggle');
                if (mb) {
                    mb.classList.remove('is-open');
                    mb.setAttribute('aria-expanded', 'false');
                }
            });

            document.addEventListener('visibilitychange', () => {
                if (document.hidden && readerAutoActive) stopReaderAutoAdvance();
                if (document.hidden && stripScrollActive) stopStripAutoScroll();
                syncReaderWakeLock();
            });
            window.addEventListener('wheel', () => { if (stripScrollActive) stopStripAutoScroll(); }, { passive: true });
            window.addEventListener('touchstart', () => { if (stripScrollActive) stopStripAutoScroll(); }, { passive: true });
            window.addEventListener('resize', () => {
                if (isReader && settings.readerSpreadMode) initReaderSpread(document.querySelector(SEL.imageContainer));
            }, { passive: true });

            document.addEventListener('fullscreenchange', () => {
                updateFullscreenButtonUI();
                if (!document.fullscreenElement && !document.body.classList.contains('nf-reader-theater')) {
                    const c = document.querySelector(SEL.imageContainer);
                    if (c) setTimeout(() => c.scrollIntoView({ behavior: 'auto' }));
                }
            });
        }

        preloadReaderNextPage();

        const toolbars = document.querySelectorAll(SEL.readerBar);
        if (toolbars.length === 0) {
            syncReaderLastPagePrompt();
            readerDirty = true;
            return;
        }

        const bottomToolbar = toolbars[toolbars.length - 1];
        const containerRight = bottomToolbar.querySelector(SEL.readerButtonsRight);
        if (!containerRight) {
            syncReaderLastPagePrompt();
            readerDirty = true;
            return;
        }


        if (!bottomToolbar.querySelector('.nf-reader-menu-toggle')) {
            const menuBtn = document.createElement('button');
            menuBtn.type = 'button';
            menuBtn.className = 'btn btn-unstyled nf-reader-menu-toggle' + (readerAutoActive ? ' has-auto' : '');
            menuBtn.innerHTML = '<i class="fa fa-bars"></i>';
            menuBtn.title = 'Reader tools';
            menuBtn.setAttribute('aria-label', 'Toggle reader tools');
            menuBtn.setAttribute('aria-expanded', bottomToolbar.classList.contains('nf-reader-tools-open') ? 'true' : 'false');
            menuBtn.onclick = (e) => {
                e.preventDefault();
                e.stopPropagation();
                const isOpen = bottomToolbar.classList.toggle('nf-reader-tools-open');
                menuBtn.classList.toggle('is-open', isOpen);
                menuBtn.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
            };
            const pag = bottomToolbar.querySelector('.reader-pagination');
            if (pag && pag.parentNode) pag.parentNode.insertBefore(menuBtn, pag.nextSibling);
            else bottomToolbar.insertBefore(menuBtn, containerRight);
        }

        if (!containerRight.querySelector('.btn-fullscreen-custom')) {
            const fsBtn = document.createElement('button');
            fsBtn.className = 'btn btn-unstyled btn-fullscreen-custom';
            fsBtn.innerHTML = isReaderFullscreen() ? '<i class="fa fa-compress"></i> Exit Fullscreen' : '<i class="fa fa-expand"></i> Fullscreen';
            fsBtn.title = "Toggle Fullscreen (T)";
            fsBtn.style.marginRight = '5px';
            fsBtn.onclick = toggleReaderFullscreen;
            containerRight.insertBefore(fsBtn, containerRight.firstChild);
        }

        if (!containerRight.querySelector('.btn-reader-fit')) {
            const fitBtn = document.createElement('button');
            fitBtn.type = 'button';
            fitBtn.className = 'btn btn-unstyled btn-reader-fit';
            fitBtn.style.marginRight = '5px';
            fitBtn.onclick = cycleReaderFitMode;
            containerRight.insertBefore(fitBtn, containerRight.firstChild);
            syncReaderFitButtons();
        }

        if (!containerRight.querySelector('.btn-reader-strip')) {
            const stripBtn = document.createElement('button');
            stripBtn.type = 'button';
            stripBtn.className = 'btn btn-unstyled btn-reader-strip';
            stripBtn.style.marginRight = '5px';
            stripBtn.onclick = () => {
                settings.readerLongStrip = !settings.readerLongStrip;
                saveSettings();
                applySettings();
                initReaderLongStrip(document.querySelector(SEL.imageContainer));
                showToast(settings.readerLongStrip ? 'Long-Strip Mode ON' : 'Long-Strip Mode OFF');
            };
            containerRight.insertBefore(stripBtn, containerRight.firstChild);
            syncReaderStripButtons();
        }

        if (!containerRight.querySelector('.btn-reader-autoscroll')) {
            const scrollBtn = document.createElement('button');
            scrollBtn.type = 'button';
            scrollBtn.className = 'btn btn-unstyled btn-reader-autoscroll';
            scrollBtn.style.marginRight = '5px';
            scrollBtn.onclick = () => {
                if (!settings.readerLongStrip) {
                    settings.readerLongStrip = true;
                    saveSettings();
                    applySettings();
                    initReaderLongStrip(document.querySelector(SEL.imageContainer));
                }
                if (stripScrollActive) stopStripAutoScroll();
                else startStripAutoScroll();
            };
            containerRight.insertBefore(scrollBtn, containerRight.firstChild);
            syncReaderAutoScrollButtons();
        }

        if (!containerRight.querySelector('.btn-reader-spread')) {
            const spreadBtn = document.createElement('button');
            spreadBtn.type = 'button';
            spreadBtn.className = 'btn btn-unstyled btn-reader-spread';
            spreadBtn.style.marginRight = '5px';
            spreadBtn.onclick = () => {
                settings.readerSpreadMode = !settings.readerSpreadMode;
                saveSettings();
                applySettings();
                initReaderSpread(document.querySelector(SEL.imageContainer));
                showToast(settings.readerSpreadMode ? 'Spread Mode ON' : 'Spread Mode OFF');
            };
            containerRight.insertBefore(spreadBtn, containerRight.firstChild);
            syncReaderSpreadButtons();
        }

        if (!containerRight.querySelector('.btn-reader-bookmark')) {
            const bmBtn = document.createElement('button');
            bmBtn.type = 'button';
            bmBtn.className = 'btn btn-unstyled btn-reader-bookmark';
            bmBtn.style.marginRight = '5px';
            bmBtn.onclick = () => {
                const m = window.location.pathname.match(/^\/g\/(\d+)\/(\d+)\/?$/);
                if (!m) return;
                const total = parsePageTotal(document.querySelector('.num-pages')?.textContent || '') || getCachedPageCount(m[1]) || 0;
                const added = togglePageBookmark(m[1], m[2], total);
                syncReaderBookmarkButtons();
                showToast(added ? `Bookmarked page ${m[2]}` : `Removed bookmark p.${m[2]}`);
            };
            containerRight.insertBefore(bmBtn, containerRight.firstChild);
            syncReaderBookmarkButtons();
        }

        if (!containerRight.querySelector('.btn-reader-filmstrip')) {
            const fsStripBtn = document.createElement('button');
            fsStripBtn.type = 'button';
            fsStripBtn.className = 'btn btn-unstyled btn-reader-filmstrip';
            fsStripBtn.title = 'Toggle visual page thumbnail strip';
            fsStripBtn.style.marginRight = '5px';
            fsStripBtn.innerHTML = '<i class="fa fa-th-large"></i> Pages';
            fsStripBtn.onclick = async () => {
                let strip = bottomToolbar.querySelector('#nf-reader-filmstrip');
                if (strip && strip.classList.contains('is-open')) {
                    strip.classList.remove('is-open');
                    fsStripBtn.classList.remove('is-active');
                    return;
                }
                const m = window.location.pathname.match(/^\/g\/(\d+)\/(\d+)\/?$/);
                if (!m) return;
                const [, gid, pageStr] = m;
                const curPage = parseInt(pageStr, 10) || 1;
                if (!strip) {
                    strip = document.createElement('div');
                    strip.id = 'nf-reader-filmstrip';
                    bottomToolbar.appendChild(strip);
                }
                strip.classList.add('is-open');
                fsStripBtn.classList.add('is-active');
                if (strip.dataset.gid !== gid) {
                    strip.innerHTML = '<span style="color:#aaa;font-size:12px;padding:8px;">Loading thumbnails...</span>';
                    const meta = await getMeta(gid, false, { wait: true });
                    if (!strip.isConnected || !meta || !Array.isArray(meta.pagesData)) return;
                    strip.dataset.gid = gid;
                    strip.innerHTML = meta.pagesData.map((_pd, i) => {
                        const pg = i + 1;
                        const media = pageMediaSrc(meta, pg);
                        const src = media?.src || '';
                        const fb = (media?.origSrc && media.origSrc !== src) ? ` data-fb="${escHtml(media.origSrc)}"` : '';
                        return `<a href="/g/${escHtml(gid)}/${pg}/" class="nf-fs-thumb${pg === curPage ? ' is-current' : ''}${isPageBookmarked(gid, pg) ? ' is-bookmarked' : ''}">${src ? `<img src="${escHtml(src)}"${fb} loading="lazy" decoding="async">` : ''}${isPageBookmarked(gid, pg) ? '<span class="nf-fs-bm">★</span>' : ''}<span>${pg}</span></a>`;
                    }).join('');
                    strip.querySelectorAll('img[data-fb]').forEach(im => {
                        im.addEventListener('error', () => {
                            if (im.dataset.fb && im.src !== im.dataset.fb) im.src = im.dataset.fb;
                        }, { once: true });
                    });
                    if (!strip.querySelector('.nf-fs-next-bm')) {
                        const nb = document.createElement('button');
                        nb.type = 'button';
                        nb.className = 'nf-btn nf-btn-ghost nf-fs-next-bm';
                        nb.textContent = '★ Next';
                        nb.style.cssText = 'position:sticky;left:8px;align-self:center;z-index:3;flex:0 0 auto;';
                        nb.onclick = (e) => {
                            e.preventDefault();
                            const cur = parseInt(window.location.pathname.match(/\/g\/\d+\/(\d+)/)?.[1] || '1', 10) || 1;
                            const bms = [...strip.querySelectorAll('.nf-fs-thumb.is-bookmarked')];
                            if (!bms.length) { showToast('No scene bookmarks yet'); return; }
                            const pgOf = t => parseInt((t.getAttribute('href') || '').split('/').filter(Boolean).pop(), 10) || 1;
                            const next = bms.find(t => pgOf(t) > cur) || bms[0];
                            strip.dataset.nfFsJump = String(pgOf(next));
                            next.scrollIntoView({ inline: 'center', block: 'nearest' });
                        };
                        strip.prepend(nb);
                    }
                }
                strip.querySelector('.nf-fs-thumb.is-current')?.scrollIntoView({ inline: 'center', block: 'nearest' });
            };
            containerRight.insertBefore(fsStripBtn, containerRight.firstChild);
        }

        if (!containerRight.querySelector('.btn-reader-cache-all')) {
            const cacheBtn = document.createElement('button');
            cacheBtn.type = 'button';
            cacheBtn.className = 'btn btn-unstyled btn-reader-cache-all';
            cacheBtn.title = 'Preload all remaining pages of this gallery';
            cacheBtn.style.marginRight = '5px';
            cacheBtn.innerHTML = '<i class="fa fa-cloud-download-alt"></i> Cache';
            cacheBtn.onclick = () => startCacheAllGallery(cacheBtn);
            containerRight.insertBefore(cacheBtn, containerRight.firstChild);
            registerRouteCleanup(stopCacheAllGallery);
        }

        if (!containerRight.querySelector('.nf-reader-auto-wrap')) {
            const autoWrap = document.createElement('span');
            autoWrap.className = 'nf-reader-auto-wrap';
            autoWrap.innerHTML = `<button type="button" class="btn btn-unstyled btn-reader-auto"></button><select class="nf-reader-auto-sec" aria-label="Auto-advance interval"><option value="5">5s</option><option value="10">10s</option><option value="15">15s</option><option value="20">20s</option><option value="30">30s</option></select>`;
            const autoBtn = autoWrap.querySelector('.btn-reader-auto');
            const autoSel = autoWrap.querySelector('.nf-reader-auto-sec');
            const curSec = String(numSetting('readerAutoAdvanceSec'));
            if (![...autoSel.options].some(o => o.value === curSec)) {
                const opt = document.createElement('option');
                opt.value = curSec;
                opt.textContent = `${curSec}s`;
                autoSel.appendChild(opt);
            }
            autoSel.value = curSec;
            autoBtn.onclick = () => {
                if (readerAutoActive) stopReaderAutoAdvance();
                else startReaderAutoAdvance();
            };
            autoSel.addEventListener('change', () => {
                settings.readerAutoAdvanceSec = parseInt(autoSel.value, 10) || 10;
                saveSettings();
                if (readerAutoActive) startReaderAutoAdvance();
                else syncReaderAutoButtons();
            });
            containerRight.insertBefore(autoWrap, containerRight.firstChild);
            syncReaderAutoButtons();
        }

        if (!containerRight.querySelector('.nf-reader-jump')) {
            const jumpWrap = document.createElement('span');
            jumpWrap.className = 'nf-reader-jump';
            jumpWrap.innerHTML = '<input type="number" min="1" inputmode="numeric" aria-label="Go to page"><button type="button">Go</button>';
            const jumpInput = jumpWrap.querySelector('input');
            const jumpBtn = jumpWrap.querySelector('button');
            const gid = window.location.pathname.match(/\/g\/(\d+)/)?.[1] || '';
            const domTotal = parsePageTotal(document.querySelector('.num-pages')?.textContent || '');
            const total = domTotal || Number(getReadProgress(gid)?.total) || 0;
            jumpInput.placeholder = total ? `/${total}` : 'Pg';
            if (total) jumpInput.max = String(total);
            jumpBtn.title = 'Jump to page';
            jumpBtn.onclick = () => {
                if (!gid) return;
                const raw = jumpInput.value.trim();
                if (!raw) { jumpInput.focus(); return; }
                const parsed = parseInt(raw, 10);
                if (!Number.isFinite(parsed)) { jumpInput.focus(); return; }
                const n = Math.max(1, Math.min(total || Infinity, parsed));
                window.location.assign(`/g/${gid}/${n}/`);
            };
            jumpInput.onkeydown = (e) => {
                if (e.key === 'Enter') { e.preventDefault(); jumpBtn.click(); }
            };
            const fsBtn = containerRight.querySelector('.btn-fullscreen-custom');
            if (fsBtn) containerRight.insertBefore(jumpWrap, fsBtn.nextSibling);
            else containerRight.insertBefore(jumpWrap, containerRight.firstChild);
        }

        if (!containerRight.querySelector('.btn-copy-page-link')) {
            const copyLinkBtn = document.createElement('button');
            copyLinkBtn.type = 'button';
            copyLinkBtn.className = 'btn btn-unstyled btn-copy-page-link';
            copyLinkBtn.innerHTML = '<i class="fa fa-link"></i> Link';
            copyLinkBtn.title = 'Copy this page link (C)';
            copyLinkBtn.style.marginRight = '5px';
            copyLinkBtn.onclick = async () => {
                if (copyLinkBtn.dataset.busy) return;
                copyLinkBtn.dataset.busy = '1';
                await copyToClipboard(window.location.href);
                flashButton(copyLinkBtn, '<i class="fa fa-check"></i> Copied');
                setTimeout(() => { delete copyLinkBtn.dataset.busy; }, 1500);
            };
            containerRight.insertBefore(copyLinkBtn, containerRight.firstChild);
        }

        document.querySelectorAll('.btn-next-queue').forEach(b => b.remove());
        if (settings.enableQueue) {
            const fsBtn = containerRight.querySelector('.btn-fullscreen-custom');
            const currentId = window.location.pathname.match(/\/g\/(\d+)/)?.[1];

            if (currentId && readingQueue.length > 0) {
                const currentIndex = readingQueue.findIndex(i => String(i.id) === currentId);
                const nextItem = currentIndex > -1 && currentIndex < readingQueue.length - 1
                    ? readingQueue[currentIndex + 1]
                    : (currentIndex === -1 ? nextQueueAfterCurrent : null);
                if (nextItem) {
                    const nextQBtn = document.createElement('a');
                    nextQBtn.className = 'btn btn-unstyled btn-next-queue';
                    nextQBtn.innerHTML = `<i class="fa fa-step-forward"></i> Next in queue`;
                    nextQBtn.href = `/g/${nextItem.id}/1/`;
                    nextQBtn.title = `Read Next in Queue: ${nextItem.title}`;

                    nextQBtn.setAttribute('data-sveltekit-reload', '');
                    nextQBtn.setAttribute('rel', 'external');
                    nextQBtn.addEventListener('click', (e) => {
                        if (e.button !== 0 || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return;
                        e.preventDefault();
                        e.stopPropagation();
                        window.location.assign(nextQBtn.href);
                    });

                    if (fsBtn) {
                        fsBtn.parentNode.insertBefore(nextQBtn, fsBtn.nextSibling);
                    } else {
                        containerRight.appendChild(nextQBtn);
                    }
                }
            }
        }

        const hasFavorites = !!document.querySelector(SEL.favoritesLink);
        if (hasFavorites && !containerRight.querySelector('.btn-random-fav')) {
            const randFavBtn = document.createElement('button');
            randFavBtn.type = 'button';
            randFavBtn.className = 'btn btn-unstyled btn-random-fav';
            randFavBtn.innerHTML = '<i class="fa fa-random"></i> Fav';
            randFavBtn.title = "Read Random Favorite";
            randFavBtn.style.marginRight = '5px';

            randFavBtn.onclick = async () => {
                if (randFavBtn.dataset.busy) return;
                randFavBtn.dataset.busy = '1';
                randFavBtn.innerHTML = '<i class="fa fa-circle-notch fa-spin"></i>';
                const id = await getRandomFavoriteId();
                if (id) {
                    window.location.href = `/g/${id}/1/`;
                } else {
                    randFavBtn.innerHTML = '<i class="fa fa-exclamation-triangle"></i>';
                    setTimeout(() => {
                        randFavBtn.innerHTML = '<i class="fa fa-random"></i> Fav';
                        delete randFavBtn.dataset.busy;
                    }, 2000);
                }
            };

            containerRight.insertBefore(randFavBtn, containerRight.firstChild);
        }

        syncReaderLastPagePrompt();
        readerDirty = false;
    }

    let dismissedEndPromptFor = '';

    function syncReaderLastPagePrompt() {
        const existing = document.getElementById('nf-reader-end-prompt');
        if (!settings.readerEndPrompt || !isReader) {
            if (existing) existing.remove();
            document.body.classList.remove('nf-end-prompt-open');
            return;
        }
        const m = window.location.pathname.match(/^\/g\/(\d+)\/(\d+)\/?$/);
        if (!m) {
            if (existing) existing.remove();
            document.body.classList.remove('nf-end-prompt-open');
            return;
        }
        const gid = m[1];
        const page = parseInt(m[2], 10);
        const promptKey = `${gid}:${page}`;
        if (dismissedEndPromptFor === promptKey) return;

        let total = 0;
        const numPagesEl = document.querySelector('.reader-pagination .num-pages, .num-pages');
        if (numPagesEl) total = parsePageTotal(numPagesEl.textContent);
        if (!total) {
            const meta = metaCache.get(gid) || metaStoreGet(gid);
            if (meta && meta.total) total = meta.total;
        }
        if (!total || page < total) {
            if (existing) existing.remove();
            document.body.classList.remove('nf-end-prompt-open');
            if (!total && !metaInflight.has(gid) && (metaFail.get(gid) || 0) <= Date.now()) {
                getMeta(gid, false, { wait: false }).then(meta => {
                    if (meta && meta.total) syncReaderLastPagePrompt();
                });
            }
            return;
        }

        if (existing && existing.dataset.promptKey === promptKey) return;
        if (existing) existing.remove();
        document.body.classList.remove('nf-end-prompt-open');

        let nextQueueItem = null;
        if (settings.enableQueue && readingQueue.length > 0) {
            const idx = readingQueue.findIndex(i => String(i.id) === gid);
            if (idx > -1 && idx < readingQueue.length - 1) nextQueueItem = readingQueue[idx + 1];
            else if (idx === -1) nextQueueItem = nextQueueAfterCurrent || readingQueue[0];
        }

        const hasFavorites = !!document.querySelector(SEL.favoritesLink) || favCache.size > 0;
        const prompt = document.createElement('div');
        prompt.id = 'nf-reader-end-prompt';
        prompt.className = 'nf-reader-end-prompt';
        prompt.dataset.promptKey = promptKey;

        const nextQueueHtml = nextQueueItem
            ? `<a href="/g/${escHtml(nextQueueItem.id)}/1/" class="nf-rep-btn nf-rep-btn-primary" data-sveltekit-reload rel="external"><i class="fa fa-step-forward"></i> Next in Queue (#${escHtml(nextQueueItem.id)})</a>`
            : '';
        const randFavHtml = hasFavorites
            ? `<button type="button" class="nf-rep-btn ${!nextQueueItem ? 'nf-rep-btn-primary' : 'nf-rep-btn-accent'}" id="nf-rep-rand-fav"><i class="fa fa-random"></i> Random Favorite</button>`
            : '';

        prompt.innerHTML = `
            <div class="nf-rep-head">
                <div>
                    <div class="nf-rep-title"><i class="fa fa-flag-checkered" style="color:var(--nf-accent, #ed2553);"></i> Final Page (${page}/${total})</div>
                    ${nextQueueItem ? `<div class="nf-rep-sub">Up next: ${escHtml(nextQueueItem.title)}</div>` : ''}
                </div>
                <button type="button" class="nf-rep-close" title="Dismiss (Esc)" aria-label="Dismiss"><i class="fa fa-times"></i></button>
            </div>
            <div class="nf-rep-actions">
                ${nextQueueHtml}
                ${randFavHtml}
                <a href="/g/${escHtml(gid)}/" class="nf-rep-btn"><i class="fa fa-info-circle"></i> Gallery Info</a>
            </div>
        `;

        nfSyncLastPageRatingBar(prompt, gid);
        const curMeta = metaCache.get(gid) || metaStoreGet(gid);
        const curArtist = curMeta?.tags?.find(t => t.type === 'artist')?.name?.toLowerCase() || '';
        if (curArtist && readingQueue.length > 0) {
            const sameArtistQ = readingQueue.find(it => {
                if (String(it.id) === gid) return false;
                const m2 = metaCache.get(String(it.id)) || metaStoreGet(String(it.id));
                return m2?.tags?.some(t => t.type === 'artist' && t.name.toLowerCase() === curArtist);
            });
            if (sameArtistQ) {
                const actsEl = prompt.querySelector('.nf-rep-actions');
                if (actsEl) {
                    const ab = document.createElement('a');
                    ab.href = `/g/${escHtml(sameArtistQ.id)}/1/`;
                    ab.className = 'nf-rep-btn';
                    ab.innerHTML = `<i class="fa fa-palette"></i> Same Artist in Queue`;
                    actsEl.appendChild(ab);
                }
            }
        }
        if (settings.enableSeriesAutoLink && typeof nfFindNextChapter === 'function') {
            const gTitle = getKnownGalleryInfo(gid).title || '';
            if (gTitle) {
                nfFindNextChapter(gid, gTitle).then(ch => {
                    if (!ch || !prompt.isConnected || prompt.querySelector('.nf-rep-next-ch')) return;
                    const acts = prompt.querySelector('.nf-rep-actions');
                    if (!acts) return;
                    const btn = document.createElement('a');
                    btn.href = `/g/${ch.id}/1/`;
                    btn.className = 'nf-rep-btn nf-rep-primary nf-rep-next-ch';
                    btn.innerHTML = `<i class="fa fa-step-forward"></i> Next Ch.`;
                    acts.prepend(btn);
                    const autoSec = numSetting('readerNextChapterAutoSec');
                    if (autoSec > 0) {
                        let rem = autoSec;
                        const cancelBtn = document.createElement('button');
                        cancelBtn.type = 'button';
                        cancelBtn.className = 'nf-rep-btn';
                        cancelBtn.textContent = `Auto in ${rem}s (Cancel)`;
                        acts.appendChild(cancelBtn);
                        const timer = setInterval(() => {
                            if (!prompt.isConnected) { clearInterval(timer); return; }
                            rem--;
                            if (rem <= 0) {
                                clearInterval(timer);
                                window.location.assign(`/g/${ch.id}/1/`);
                            } else {
                                cancelBtn.textContent = `Auto in ${rem}s (Cancel)`;
                            }
                        }, 1000);
                        cancelBtn.onclick = () => { clearInterval(timer); cancelBtn.remove(); };
                    }
                }).catch(() => {});
            }
        }
        prompt.querySelector('.nf-rep-close').onclick = () => {
            dismissedEndPromptFor = promptKey;
            prompt.remove();
            document.body.classList.remove('nf-end-prompt-open');
        };

        const nextLink = prompt.querySelector('a.nf-rep-btn-primary');
        if (nextLink) {
            nextLink.addEventListener('click', (e) => {
                if (e.button !== 0 || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return;
                e.preventDefault();
                window.location.assign(nextLink.href);
            });
        }

        const randBtn = prompt.querySelector('#nf-rep-rand-fav');
        if (randBtn) {
            randBtn.onclick = async () => {
                if (randBtn.dataset.busy) return;
                randBtn.dataset.busy = '1';
                randBtn.innerHTML = '<i class="fa fa-circle-notch fa-spin"></i> Loading...';
                const id = await getRandomFavoriteId();
                if (id) window.location.assign(`/g/${id}/1/`);
                else {
                    randBtn.innerHTML = '<i class="fa fa-exclamation-triangle"></i> Unavailable';
                    setTimeout(() => {
                        randBtn.innerHTML = '<i class="fa fa-random"></i> Random Favorite';
                        delete randBtn.dataset.busy;
                    }, 1800);
                }
            };
        }

        if (settings.enableSeriesAutoLink && typeof nfFindNextChapter === 'function') {
            const knownTitle = getKnownGalleryInfo(gid)?.title || curMeta?.title || '';
            if (knownTitle) {
                nfFindNextChapter(gid, knownTitle).then(ch => {
                    if (!ch || !ch.id || !prompt.isConnected || prompt.querySelector('.nf-rep-next-ch')) return;
                    const actsEl = prompt.querySelector('.nf-rep-actions');
                    if (!actsEl) return;
                    const a = document.createElement('a');
                    a.href = `/g/${escHtml(ch.id)}/`;
                    a.className = 'nf-rep-btn nf-rep-next-ch';
                    a.innerHTML = `<i class="fa fa-step-forward"></i> Next Chapter`;
                    a.title = String(ch.title || '').slice(0, 80);
                    actsEl.appendChild(a);
                }).catch(() => {});
            }
        }

        document.body.appendChild(prompt);
        document.body.classList.add('nf-end-prompt-open');
    }

    // ==========================================================================
    // 6. RANDOM CONTEXTUAL
    // ==========================================================================

    function currentListingQuery() {
        const q = new URLSearchParams(window.location.search);
        let query = q.get('q');
        let sort = q.get('sort') || '';
        if (query === null) {
            const m = window.location.pathname.match(/^\/(tag|artist|character|parody|group|category|language)\/([^/]+)(?:\/(popular(?:-week|-today)?))?\/?$/);
            if (m) {
                query = `${m[1]}:"${decodeURIComponent(m[2]).replace(/-/g, ' ')}"`;
                if (m[3]) sort = m[3];
            }
        }
        return { query, sort };
    }

    async function randomListingGallery(page) {
        const { query, sort } = currentListingQuery();
        if (query === null) {
            if (window.location.pathname !== '/') throw new Error('No query to search with');
            const all = listFromApi(await apiJson(`/api/v2/galleries?page=${page}`));
            if (!all.length) throw new Error('No galleries found');
            return `${window.location.origin}/g/${all[Math.floor(Math.random() * all.length)].id}/`;
        }
        const url = `/api/v2/search?query=${encodeURIComponent(query)}${sort ? '&sort=' + encodeURIComponent(sort) : ''}&page=${page}`;
        const list = listFromApi(await apiJson(url));
        if (!list.length) throw new Error('No galleries found');
        return `${window.location.origin}/g/${list[Math.floor(Math.random() * list.length)].id}/`;
    }

    const RANDOM_BTN_HTML = '<i class="fa fa-random"></i>';
    let randomPageshowBound = false;

    function initRandomContextual() {
        const sortContainer = document.querySelector(SEL.sortBar);
        if (!sortContainer || sortContainer.querySelector('.btn-random-ctx')) return;

        const btnContainer = document.createElement('div');
        btnContainer.className = 'sort-type';

        const btn = document.createElement('a');
        btn.className = 'btn-random-ctx';
        btn.innerHTML = RANDOM_BTN_HTML;
        btn.style.cursor = 'pointer';
        btn.title = "Roll a random gallery from these search results";

        const resetBtn = () => {
            btn.innerHTML = RANDOM_BTN_HTML;
            btn.style.pointerEvents = 'auto';
            btn.style.opacity = '1';
        };

        if (!randomPageshowBound) {
            randomPageshowBound = true;
            window.addEventListener('pageshow', (event) => {
                if (!event.persisted) return;
                document.querySelectorAll('.btn-random-ctx').forEach(b => {
                    b.innerHTML = RANDOM_BTN_HTML;
                    b.style.pointerEvents = 'auto';
                    b.style.opacity = '1';
                });
            });
        }
        resetBtn();

        btn.onclick = async (e) => {
            e.preventDefault();
            btn.innerHTML = '<i class="fa fa-circle-notch fa-spin"></i>';
            btn.style.pointerEvents = 'none';
            btn.style.opacity = '0.5';

            try {
                const lastPageBtn = document.querySelector(SEL.paginationLast);
                let totalPages = 1;
                if (lastPageBtn?.href) {
                    const match = lastPageBtn.href.match(/page=(\d+)/);
                    if (match) totalPages = parseInt(match[1], 10) || 1;
                } else {
                    const pages = document.querySelectorAll(SEL.paginationPage);
                    if (pages.length > 0) {
                        const parsed = parseInt((pages[pages.length - 1].textContent || '').trim(), 10);
                        if (Number.isFinite(parsed) && parsed > 0) totalPages = parsed;
                    }
                }
                if (totalPages === 1) {
                    const galleries = document.querySelectorAll(`${SEL.gallery} ${SEL.cover}`);
                    if (galleries.length === 0) throw new Error("No galleries found");
                    const randomGallery = galleries[Math.floor(Math.random() * galleries.length)];
                    window.location.href = randomGallery.href;
                    return;
                }

                const randomPage = Math.floor(Math.random() * totalPages) + 1;
                window.location.href = await randomListingGallery(randomPage);
            } catch (err) {
                btn.innerHTML = '<i class="fa fa-exclamation-triangle"></i>';
                setTimeout(() => resetBtn(), 2000);
            }
        };

        btnContainer.appendChild(btn);
        sortContainer.appendChild(btnContainer);
    }

    // ==========================================================================
    // 7. POPULAR SHORTCUT BUTTON
    // ==========================================================================

    function initPopularShortcut() {
        const popularContainer = document.querySelector(SEL.popularBlock);
        if (!popularContainer || popularContainer.querySelector('.btn-view-all-popular')) return;

        const link = document.createElement('a');
        link.href = '/search/?q=pages%3A%3E0&sort=popular-today';
        link.className = 'btn btn-secondary btn-view-all-popular';
        link.style.cssText = 'display:flex;width:100%;margin-top:5px;justify-content:center;align-items:center;gap:6px;text-decoration:none;';
        link.innerHTML = "<i class=\"fa fa-compass\"></i> Explore Today's Trending";
        popularContainer.appendChild(link);

        if (!popularContainer.querySelector('.nf-index-random-btn')) {
            const randBtn = document.createElement('button');
            randBtn.type = 'button';
            randBtn.className = 'btn btn-secondary nf-index-random-btn';
            randBtn.style.cssText = 'display:flex;width:100%;margin-top:6px;justify-content:center;align-items:center;gap:6px;';
            randBtn.innerHTML = '<i class="fa fa-random"></i> Random Gallery';
            randBtn.onclick = async () => {
                if (randBtn.dataset.busy) return;
                randBtn.dataset.busy = '1';
                randBtn.innerHTML = '<i class="fa fa-circle-notch fa-spin"></i> Rolling...';
                try {
                    const lastPageBtn = document.querySelector(SEL.paginationLast);
                    const lastPageMatch = lastPageBtn?.href?.match(/page=(\d+)/);
                    const totalPages = lastPageMatch ? (parseInt(lastPageMatch[1], 10) || 50) : 50;
                    const randomPage = Math.floor(Math.random() * Math.min(totalPages, 200)) + 1;
                    window.location.href = await randomListingGallery(randomPage);
                } catch {
                    window.location.href = '/random/';
                }
            };
            popularContainer.appendChild(randBtn);
        }
    }

    // ==========================================================================
    // 8. SMART NAVIGATION
    // ==========================================================================

    const SN_CFG = {
        decayDelay: 2500,
        decayFraction: 0.2,
        bottomTolerance: 4,
        scrollToTopOnNav: true,
        cooldownAfterNav: 600,
        touchBottomTolerance: 28
    };
    const SN = { installed: false, touching: false, touchX: 0, touchY: 0, progress: 0, lastWheel: 0, triggered: false, raf: null, lastFrame: 0, cooldownUntil: 0, bar: null, wrap: null };

    function snThreshold() { return numSetting('smartNavScroll'); }

    function snWheelPixels(e) {
        return e.deltaY * (e.deltaMode === 1 ? 33 : (e.deltaMode === 2 ? window.innerHeight : 1));
    }

    function snEnabled() {
        return !!settings.smartNav && !/^\/g\//.test(window.location.pathname);
    }

    function snRender() {
        if (!SN.bar) return;
        const pct = Math.min(100, (SN.progress / snThreshold()) * 100);
        SN.bar.style.width = pct + '%';
        SN.wrap.classList.toggle('active', SN.progress > 0);
    }

    function snReset() {
        SN.progress = 0;
        snRender();
    }

    function snAtBottom(tolerance) {
        const tol = tolerance === undefined ? SN_CFG.bottomTolerance : tolerance;
        const doc = document.documentElement;
        const scrollTop = window.pageYOffset || doc.scrollTop || 0;
        const fullHeight = Math.max(doc.scrollHeight, document.body ? document.body.scrollHeight : 0);
        return scrollTop + window.innerHeight >= fullHeight - tol;
    }

    function snAccumulate(amount) {
        if (!snFindNext()) return;
        SN.lastWheel = performance.now();
        SN.progress = Math.min(snThreshold(), SN.progress + amount);
        snRender();
        if (SN.raf === null) { SN.lastFrame = 0; SN.raf = requestAnimationFrame(snTick); }
        if (SN.progress >= snThreshold()) snGo();
    }

    function snFindNext() {
        const els = Array.from(document.querySelectorAll(SEL.paginationNext))
            .filter(el => el.href && el.getClientRects().length > 0);
        return els.length ? els[els.length - 1] : null;
    }

    function snTick(now) {
        if (SN.triggered) {
            SN.raf = null;
            SN.lastFrame = 0;
            return;
        }
        const dt = SN.lastFrame ? (now - SN.lastFrame) / 1000 : 0;
        SN.lastFrame = now;

        if (SN.progress > 0 && !SN.touching && performance.now() - SN.lastWheel > SN_CFG.decayDelay) {
            SN.progress = Math.max(0, SN.progress - snThreshold() * SN_CFG.decayFraction * dt);
            snRender();
        }

        if (SN.progress > 0) {
            SN.raf = requestAnimationFrame(snTick);
        } else {
            SN.raf = null;
            SN.lastFrame = 0;
        }
    }

    function snGo() {
        const next = snFindNext();
        if (!next) { snReset(); return; }
        SN.triggered = true;
        SN.bar.style.width = '100%';
        const urlBefore = window.location.href;
        next.click();

        setTimeout(() => {
            if (SN.triggered && window.location.href === urlBefore) {
                SN.triggered = false;
                snReset();
            }
        }, 3000);
    }

    function smartNavOnRoute() {
        if (!SN.installed) return;
        const wasOurNavigation = SN.triggered;
        SN.triggered = false;
        SN.progress = 0;
        if (SN.raf !== null) { cancelAnimationFrame(SN.raf); SN.raf = null; }
        SN.lastFrame = 0;
        SN.cooldownUntil = performance.now() + SN_CFG.cooldownAfterNav;
        snRender();
        if (wasOurNavigation && SN_CFG.scrollToTopOnNav && snEnabled()) window.scrollTo(0, 0);
    }

    function initSmartNavigation() {
        if (SN.installed) return;
        SN.installed = true;

        SN.wrap = document.createElement('div');
        SN.wrap.id = 'nh-scroll-progress-wrap';
        SN.bar = document.createElement('div');
        SN.bar.id = 'nh-scroll-progress-bar';
        SN.wrap.appendChild(SN.bar);
        document.body.appendChild(SN.wrap);

        window.addEventListener('wheel', (e) => {
            if (!snEnabled()) {
                if (SN.progress > 0) snReset();
                return;
            }
            if (SN.triggered || performance.now() < SN.cooldownUntil) return;
            if (e.target && e.target.closest && e.target.closest('.queue-panel, .nf-modal-overlay, .saved-search-extension, .nh-context-menu')) return;

            if (e.deltaY > 0 && snAtBottom()) {
                snAccumulate(snWheelPixels(e));
            } else if (e.deltaY < 0) {
                snReset();
            }
        }, { passive: true });

        const skipTouchTarget = (t) => t && t.closest && t.closest('.queue-panel, .nf-modal-overlay, .saved-search-extension, .nh-context-menu');

        window.addEventListener('touchstart', (e) => {
            if (e.touches.length !== 1) { SN.touching = false; return; }
            SN.touching = true;
            SN.touchX = e.touches[0].clientX;
            SN.touchY = e.touches[0].clientY;
        }, { passive: true });

        window.addEventListener('touchmove', (e) => {
            if (!SN.touching || e.touches.length !== 1) return;
            const t = e.touches[0];
            const dx = SN.touchX - t.clientX;
            const dy = SN.touchY - t.clientY;
            SN.touchX = t.clientX;
            SN.touchY = t.clientY;

            if (!snEnabled()) {
                if (SN.progress > 0) snReset();
                return;
            }
            if (SN.triggered || performance.now() < SN.cooldownUntil) return;
            if (skipTouchTarget(e.target)) return;
            if (Math.abs(dx) > Math.abs(dy)) return;

            const perPx = snThreshold() / numSetting('smartNavSwipe');
            if (dy > 0 && snAtBottom(SN_CFG.touchBottomTolerance)) {
                snAccumulate(dy * perPx);
            } else if (dy < 0 && SN.progress > 0) {
                SN.progress = Math.max(0, SN.progress + dy * perPx * 3);
                snRender();
            }
        }, { passive: true });

        const endTouch = () => {
            SN.touching = false;
            SN.lastWheel = performance.now();
        };
        window.addEventListener('touchend', endTouch, { passive: true });
        window.addEventListener('touchcancel', endTouch, { passive: true });

        window.addEventListener('scroll', () => {
            if (!SN.triggered && SN.progress > 0 && !snAtBottom(SN.touching ? SN_CFG.touchBottomTolerance : undefined)) snReset();
        }, { passive: true });

        window.addEventListener('pageshow', () => {
            SN.triggered = false;
            snReset();
        });
    }

    // ==========================================================================
    // 9. GALLERY PAGE FEATURES
    // ==========================================================================

    const CB = { btn: null, badge: null, icon: null, list: null, post: null, listObs: null, atComments: false, shown: null, count: -1, gid: null, scrollRaf: 0, countRaf: 0, scrollBound: false };
    const cbTotals = new Map();
    const cbPending = new Set();
    const cbFailUntil = new Map();

    function cbFetchTotal(gid) {
        if (cbTotals.has(gid) || cbPending.has(gid)) return;
        if ((cbFailUntil.get(gid) || 0) > Date.now()) return;
        cbPending.add(gid);
        fetchRetry(`/api/v2/galleries/${gid}/comments/count`, { credentials: 'same-origin', headers: Object.assign({ accept: 'application/json' }, authHeaders()) }, 0, { wait: false })
            .then(r => (r.ok ? r.text() : Promise.reject(new Error(String(r.status)))))
            .then(t => {
                const n = parseInt(t, 10);
                if (Number.isFinite(n) && n >= 0) { cbTotals.set(gid, n); cbScheduleCount(); }
            })
            .catch(() => { cbFailUntil.set(gid, Date.now() + 60000); })
            .finally(() => cbPending.delete(gid));
    }

    function cbFormat(n) {
        return n >= 10000 ? Math.round(n / 1000) + 'k' : String(n);
    }

    function cbUpdateIcon() {
        CB.scrollRaf = 0;
        if (!CB.post || !CB.post.isConnected) return;
        const at = CB.post.getBoundingClientRect().top < window.innerHeight * 0.6;
        if (at !== CB.atComments) { CB.atComments = at; cbSetIcon(); }
    }
    function cbOnScroll() {
        if (!CB.scrollRaf) CB.scrollRaf = requestAnimationFrame(cbUpdateIcon);
    }

    function cbSetIcon() {
        if (CB.icon) CB.icon.className = CB.atComments ? 'fa fa-arrow-up btn-icon' : 'fa fa-comments btn-icon';
    }

    function cbUpdateCount() {
        CB.countRaf = 0;
        if (!CB.badge) return;
        const list = document.querySelector(SEL.commentList);
        const dom = list ? list.querySelectorAll(SEL.comment).length : 0;
        const api = CB.gid && cbTotals.has(CB.gid) ? cbTotals.get(CB.gid) : 0;
        const count = Math.max(dom, api);
        if (count === CB.count) return;
        CB.count = count;
        CB.badge.style.display = count > 0 ? 'flex' : 'none';
        CB.badge.textContent = cbFormat(count);
    }

    function cbScheduleCount() {
        if (!CB.countRaf) CB.countRaf = requestAnimationFrame(cbUpdateCount);
    }

    function cbCreate() {
        const btn = document.createElement('div');
        btn.className = 'comments-scroll-btn';
        btn.setAttribute('role', 'button');
        btn.setAttribute('aria-label', 'Jump to comments or top');
        btn.innerHTML = `
            <i class="fa fa-comments btn-icon"></i>
            <div class="comments-count" style="display: none;">0</div>
        `;
        btn.onclick = (e) => {
            e.preventDefault();
            const freshPost = document.querySelector(SEL.commentPost);
            if (!CB.atComments && freshPost) {
                freshPost.scrollIntoView({ behavior: 'smooth', block: 'start' });
            } else {
                window.scrollTo({ top: 0, behavior: 'smooth' });
            }
        };
        document.body.appendChild(btn);
        CB.btn = btn;
        CB.badge = btn.querySelector('.comments-count');
        CB.icon = btn.querySelector('.btn-icon');
        CB.count = -1;
        CB.shown = null;
    }

    function syncCommentsButton() {
        const gidMatch = isReader ? null : window.location.pathname.match(/^\/g\/(\d+)\/?$/);
        if (!gidMatch) {
            if (CB.btn && CB.shown !== false) {
                CB.btn.style.display = 'none';
                CB.shown = false;
                if (typeof syncBackToTopButton === 'function') syncBackToTopButton();
            }
            return;
        }
        const post = document.querySelector(SEL.commentPost);
        const list = document.querySelector(SEL.commentList);
        const visible = !!(post && list);

        if (!visible) {
            if (CB.btn && CB.shown !== false) { CB.btn.style.display = 'none'; CB.shown = false; }
            return;
        }

        if (!CB.btn || !CB.btn.isConnected) cbCreate();
        if (CB.shown !== true) { CB.btn.style.display = ''; CB.shown = true; if (typeof syncBackToTopButton === 'function') syncBackToTopButton(); }

        if (CB.list !== list) {
            if (CB.listObs) CB.listObs.disconnect();
            CB.list = list;
            CB.listObs = new MutationObserver(cbScheduleCount);
            CB.listObs.observe(list, { childList: true, subtree: true });
        }

        if (!CB.scrollBound) {
            CB.scrollBound = true;
            window.addEventListener('scroll', cbOnScroll, { passive: true });
            window.addEventListener('resize', cbOnScroll, { passive: true });
        }
        if (CB.post !== post) {
            CB.post = post;
            CB.atComments = false;
            cbSetIcon();
            cbUpdateIcon();
        }

        const gid = gidMatch[1];
        if (CB.gid !== gid) { CB.gid = gid; CB.count = -1; }
        cbFetchTotal(gid);
        cbScheduleCount();
    }

    let closeTagSelection = null;
    let isTagSelectionMode = false;
    let tagSelectDelegationInstalled = false;
    let tagSelectLastAppliedQuery = '';

    function getGalleryTagsRoot() {
        const byId = document.querySelector('#tags');
        if (byId && byId.querySelector(SEL.tagLink)) return byId;
        const container = document.querySelector('#info .tag-container, #info-block .tag-container, .tag-container');
        if (container && container.parentElement && container.parentElement.querySelector(SEL.tagLink)) return container.parentElement;
        const info = document.querySelector('#info') || document.querySelector('#info-block');
        if (info && info.querySelector(SEL.tagLink)) return info;
        return byId || info || null;
    }

    function getAllSearchInputs() {
        const found = document.querySelectorAll(
            `${SEL.nav} form ${SEL.searchInput}, form.search ${SEL.searchInput}, form[action*="/search"] ${SEL.searchInput}, ${SEL.searchInput}`
        );
        return [...new Set(found)];
    }

    function extractTagSearchTerm(tag) {
        const nameSpan = tag.querySelector(SEL.tagName);
        let tagName = nameSpan ? nameSpan.textContent.trim() : '';
        if (!tagName) {
            const clone = tag.cloneNode(true);
            clone.querySelectorAll('.count, .badge').forEach(el => el.remove());
            tagName = clone.textContent.trim();
        }
        if (!tagName) return '';

        const href = tag.getAttribute('href') || '';
        const typeChecks = [
            ['/tag/', 'tag'],
            ['/artist/', 'artist'],
            ['/group/', 'group'],
            ['/parody/', 'parody'],
            ['/character/', 'character'],
            ['/language/', 'language'],
            ['/category/', 'category']
        ];
        for (const [segment, prefix] of typeChecks) {
            if (href.includes(segment)) return `${prefix}:"${tagName}"`;
        }

        const row = tag.closest('.tag-container, .field-name, section, div');
        const labelEl = row ? row.querySelector('.field-name, h2, h3, label') : null;
        const labelText = (labelEl ? labelEl.textContent : '').trim().toLowerCase();
        if (labelText.startsWith('artist')) return `artist:"${tagName}"`;
        if (labelText.startsWith('group')) return `group:"${tagName}"`;
        if (labelText.startsWith('parod')) return `parody:"${tagName}"`;
        if (labelText.startsWith('character')) return `character:"${tagName}"`;
        if (labelText.startsWith('language')) return `language:"${tagName}"`;
        if (labelText.startsWith('categor')) return `category:"${tagName}"`;
        if (labelText.startsWith('tag')) return `tag:"${tagName}"`;

        return `"${tagName}"`;
    }

    function getTagSelectQuery() {
        const tagsRoot = getGalleryTagsRoot();
        const selectedTags = tagsRoot ? tagsRoot.querySelectorAll(SEL.tagLinkSelected) : [];
        const terms = Array.from(selectedTags)
            .map(el => {
                const t = extractTagSearchTerm(el);
                if (!t) return '';
                return el.classList.contains('tag-excluded') ? `-${t}` : t;
            })
            .filter(Boolean);
        return { count: terms.length, query: terms.join(' ') };
    }

    function syncTagSelectSearchBar() {
        const { count, query } = getTagSelectQuery();

        if (!isTagSelectionMode) {
            if (query || tagSelectLastAppliedQuery) {
                const setter = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value')?.set;
                getAllSearchInputs().forEach(input => {
                    if (query || input.value === tagSelectLastAppliedQuery) {
                        if (setter) setter.call(input, query);
                        else input.value = query;
                    }
                });
                tagSelectLastAppliedQuery = query;
            }
        }

        const searchBtn = document.querySelector('.btn-tag-search');
        if (searchBtn) {
            searchBtn.style.display = isTagSelectionMode && count > 0 ? '' : 'none';
            searchBtn.innerHTML = `<i class="fa fa-search"></i> Search (${count})`;
        }
        const blkBtn = document.querySelector('.btn-tag-blacklist');
        if (blkBtn) {
            blkBtn.style.display = isTagSelectionMode && count > 0 ? '' : 'none';
            blkBtn.innerHTML = `<i class="fa fa-ban"></i> Block (${count})`;
        }
    }

    function setTagSelectionMode(active) {
        const toggleBtn = document.querySelector('.btn-tag-selector');
        const tagsRoot = getGalleryTagsRoot();
        isTagSelectionMode = !!active;

        if (isTagSelectionMode) {
            closeTagSelection = () => setTagSelectionMode(false);
            if (toggleBtn) {
                toggleBtn.classList.add('is-active');
                toggleBtn.innerHTML = '<i class="fa fa-check"></i> Done';
            }
            // If the site has a collapsed tags toggle button on mobile, expand it automatically
            const nativeTagsToggle = document.querySelector('#tags-toggle, .tags-toggle, button[aria-controls="tags"]');
            if (nativeTagsToggle && nativeTagsToggle.getAttribute('aria-expanded') === 'false') {
                nativeTagsToggle.click();
            }
            tagsRoot?.classList.add('tags-selecting-mode');
            document.body.classList.add('tag-select-active');
            syncTagSelectSearchBar();
            (tagsRoot || document.body).scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        } else {
            closeTagSelection = null;
            if (toggleBtn) {
                toggleBtn.classList.remove('is-active');
                toggleBtn.innerHTML = '<i class="fa fa-tags"></i> Tag Select';
            }
            tagsRoot?.classList.remove('tags-selecting-mode');
            document.body.classList.remove('tag-select-active');
            const searchBtn = document.querySelector('.btn-tag-search');
            if (searchBtn) searchBtn.style.display = 'none';
            const blkBtn = document.querySelector('.btn-tag-blacklist');
            if (blkBtn) blkBtn.style.display = 'none';
            syncTagSelectSearchBar();
        }
    }

    function installTagSelectDelegation() {
        if (tagSelectDelegationInstalled) return;
        tagSelectDelegationInstalled = true;
        installUnifiedClickDelegation();

        // Prevent SvelteKit preloading on pointerdown/mousedown while selecting tags,
        // without calling preventDefault() on touchstart/pointerdown (which suppresses mobile click events)
        ['pointerdown', 'mousedown'].forEach(evtName => {
            document.addEventListener(evtName, (e) => {
                if (!isTagSelectionMode) return;
                const target = e.target instanceof Element ? e.target : null;
                if (!target) return;
                const tagsRoot = getGalleryTagsRoot();
                if (!tagsRoot || !tagsRoot.contains(target)) return;
                if (target.closest(SEL.tagLink)) {
                    e.stopPropagation();
                    e.stopImmediatePropagation();
                }
            }, true);
        });
    }

    function getGalleryButtonsContainer() {
        const direct = document.querySelector(SEL.infoButtons);
        if (direct) return direct;
        const favBtn = findFavoriteButton();
        if (favBtn && favBtn.parentElement) return favBtn.parentElement;
        const downloadBtn = document.querySelector('#download, a[href*="/download"], a[href*="/g/"][href*="/1/"]');
        if (downloadBtn && downloadBtn.parentElement) return downloadBtn.parentElement;
        const infoRoot = document.querySelector('#info') || document.querySelector('#info-block') || document.querySelector('#bigcontainer') || document.querySelector('#content');
        if (!infoRoot) return null;
        let fallback = infoRoot.querySelector('.nf-gallery-buttons');
        if (!fallback) {
            fallback = document.createElement('div');
            fallback.className = 'buttons nf-gallery-buttons';
            fallback.style.cssText = 'display:flex;flex-wrap:wrap;gap:6px;margin-top:10px;';
            const titleEl = infoRoot.querySelector(SEL.galleryTitle);
            if (titleEl) titleEl.insertAdjacentElement('afterend', fallback);
            else infoRoot.prepend(fallback);
        }
        return fallback;
    }

    function extractGalleryPageCountFromDom() {
        const tagLink = document.querySelector('#tags a[href*="q=pages"], #info a[href*="q=pages"], .tag-container a[href*="q=pages"]');
        if (tagLink) {
            const nameEl = tagLink.querySelector(SEL.tagName);
            const raw = (nameEl ? nameEl.textContent : tagLink.textContent || '').trim();
            const n = parseInt(raw.replace(/[^\d]/g, ''), 10);
            if (Number.isFinite(n) && n > 0) return n;
        }
        const containers = document.querySelectorAll('#tags .tag-container, #info .tag-container, #tags > div, #info > div');
        for (const el of containers) {
            const text = (el.textContent || '').trim();
            if (/^Pages:/i.test(text)) {
                const m = text.match(/Pages:\s*(\d+)/i);
                if (m) {
                    const n = parseInt(m[1], 10);
                    if (Number.isFinite(n) && n > 0) return n;
                }
            }
        }
        return 0;
    }

    function decorateGalleryTagBlockButtons() {
        if (!settings.enableBlacklist) return;
        const root = getGalleryTagsRoot();
        if (!root) return;

        root.querySelectorAll('.nf-tag-block-mini').forEach(btn => {
            const prev = btn.previousElementSibling;
            if (!prev || !prev.matches(SEL.tagLink)) btn.remove();
        });

        root.querySelectorAll(SEL.tagLink).forEach(link => {
            if (link.dataset.nfBlkDecorated === '1' || link.closest('.nf-tag-chip')) return;
            const term = extractTagSearchTerm(link);
            if (!term) return;
            const match = term.match(/^(\w+):"([\s\S]*)"$/);
            const type = match ? match[1] : 'any';
            const name = match ? match[2] : term.replace(/^["']|["']$/g, '');
            if (!name) return;

            const btn = document.createElement('button');
            btn.type = 'button';
            btn.className = 'nf-tag-block-mini nf-tag-block-standalone';
            btn.dataset.blkType = type;
            btn.dataset.blkTerm = name;
            btn.title = `Block ${type === 'any' ? '' : `${type}: `}${name}`;
            btn.setAttribute('aria-label', btn.title);
            btn.innerHTML = '<i class="fa fa-ban"></i>';
            link.dataset.nfBlkDecorated = '1';
            if (link.parentNode) link.parentNode.insertBefore(btn, link.nextSibling);
        });
    }

    function initGalleryPageFeatures() {
        const path = window.location.pathname;
        const isOverviewPage = /^\/g\/\d+\/?$/.test(path);
        const match = path.match(/^\/g\/(\d+)\/?$/);
        const galleryId = match ? match[1] : null;

        document.querySelectorAll('.btn-queue-add, .btn-tag-selector, .btn-tag-search, .btn-tag-blacklist, .btn-resume-read').forEach(btn => {
            if (!isOverviewPage || !galleryId || btn.dataset.gid !== galleryId || !btn.isConnected) btn.remove();
        });

        if (!isOverviewPage || !galleryId) return;
        const domPageCount = extractGalleryPageCountFromDom();
        if (domPageCount > 0) setCachedPageCount(galleryId, domPageCount);

        const pageTitle = document.querySelector(SEL.galleryTitle)?.textContent?.trim()
            || document.querySelector('#info h1, #info-block h1')?.textContent?.trim()
            || '';
        const bigCoverImg = document.querySelector(SEL.bigCover);
        const bigCoverUrl = bigCoverImg ? (bigCoverImg.dataset.src || bigCoverImg.src || '') : '';
        const existingProg = getReadProgress(galleryId);
        const knownTotal = domPageCount || existingProg?.total || getCachedPageCount(galleryId) || 0;
        if (domPageCount > 0 && existingProg && !existingProg.total) {
            setReadProgress(galleryId, existingProg.page, domPageCount);
        }
        recordReadHistory(galleryId, existingProg?.page || 1, knownTotal, pageTitle, bigCoverUrl);
        decorateGalleryTagBlockButtons();
        const existingBmBar = document.getElementById('nf-gallery-bookmarks');
        const gBookmarks = pageBookmarksList.filter(b => b && String(b.id) === String(galleryId));
        if (gBookmarks.length) {
            const bc = getGalleryButtonsContainer();
            if (bc) {
                const bmBar = existingBmBar || document.createElement('div');
                bmBar.id = 'nf-gallery-bookmarks';
                bmBar.className = 'nf-gallery-bookmarks';
                bmBar.innerHTML = gBookmarks.map(b => `<a href="/g/${escHtml(galleryId)}/${Number(b.page) || 1}/" class="nf-gb-pill"><i class="fa fa-bookmark"></i> p.${Number(b.page) || 1}</a>`).join('');
                if (!bmBar.isConnected) bc.insertAdjacentElement('afterend', bmBar);
            }
        } else if (existingBmBar) {
            existingBmBar.remove();
        }

        const btnContainer = getGalleryButtonsContainer();
        if (!btnContainer) return;

        installTagSelectDelegation();

        const prog = settings.enableReadProgress ? getReadProgress(galleryId) : null;
        let resumeBtn = btnContainer.querySelector('.btn-resume-read');
        if (prog && prog.page > 1) {
            if (!resumeBtn) {
                resumeBtn = document.createElement('a');
                resumeBtn.className = 'btn btn-secondary btn-resume-read';
                resumeBtn.setAttribute('data-sveltekit-reload', '');
                resumeBtn.setAttribute('rel', 'external');
                resumeBtn.addEventListener('click', (e) => {
                    if (e.button !== 0 || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return;
                    e.preventDefault();
                    e.stopPropagation();
                    window.location.assign(resumeBtn.href);
                });
                btnContainer.insertBefore(resumeBtn, btnContainer.firstChild);
            }
            resumeBtn.dataset.gid = galleryId;
            resumeBtn.href = `/g/${galleryId}/${prog.page}/`;
            resumeBtn.innerHTML = `<i class="fa fa-play"></i> Resume p.${prog.page}`;
            resumeBtn.title = prog.total ? `Continue reading from page ${prog.page} of ${prog.total}` : `Continue reading from page ${prog.page}`;
        } else if (resumeBtn) {
            resumeBtn.remove();
        }

        if (settings.enableQueue && !document.querySelector('.btn-queue-add')) {
            const qBtn = document.createElement('button');
            qBtn.className = 'btn btn-secondary btn-queue-add';
            qBtn.type = 'button';
            qBtn.innerHTML = '<i class="fa fa-clock"></i> Queue';

            if (isQueued(galleryId)) {
                qBtn.innerHTML = '<i class="far fa-clock"></i> Remove';
                qBtn.classList.add('in-queue');
            }

            qBtn.dataset.gid = galleryId;
            btnContainer.appendChild(qBtn);
        }

        let noteWrap = document.getElementById('nf-gallery-note');
        if (!noteWrap || noteWrap.dataset.gid !== galleryId || !noteWrap.isConnected) {
            noteWrap?.remove();
            noteWrap = document.createElement('div');
            noteWrap.id = 'nf-gallery-note';
            noteWrap.className = 'nf-gallery-note';
            noteWrap.dataset.gid = galleryId;
            noteWrap.innerHTML = `
                <div class="nf-gallery-note-head">
                    <span><i class="fa fa-sticky-note"></i> Private Note</span>
                    <span class="nf-gallery-rating" aria-label="Local rating">${[1,2,3,4,5].map(n => `<button type="button" class="nf-star-btn" data-star="${n}" title="Rate ${n} star${n>1?'s':''}"><i class="fa fa-star"></i></button>`).join('')}</span>
                    <span class="nf-gallery-note-status" aria-live="polite"></span>
                </div>
                <textarea class="nf-gallery-note-input" rows="2" maxlength="500" placeholder="Add a local note for this gallery..."></textarea>
                <div class="nf-gallery-note-actions">
                    <button type="button" class="nf-btn nf-gallery-note-save"><i class="fa fa-save"></i> Save Note</button>
                    <button type="button" class="nf-btn nf-gallery-note-clear">Clear</button>
                </div>
            `;
            btnContainer.insertAdjacentElement('afterend', noteWrap);
            const noteInput = noteWrap.querySelector('.nf-gallery-note-input');
            const noteStatus = noteWrap.querySelector('.nf-gallery-note-status');
            const noteSave = noteWrap.querySelector('.nf-gallery-note-save');
            const noteClear = noteWrap.querySelector('.nf-gallery-note-clear');
            const syncNoteStatus = (msg = '') => { if (noteStatus) noteStatus.textContent = msg; };
            const syncStars = () => {
                const cur = getGalleryRating(galleryId);
                noteWrap.querySelectorAll('.nf-star-btn').forEach(sb => {
                    sb.classList.toggle('is-on', Number(sb.dataset.star) <= cur);
                });
            };
            syncStars();
            noteWrap.querySelectorAll('.nf-star-btn').forEach(sb => {
                sb.onclick = () => {
                    const val = Number(sb.dataset.star);
                    const next = getGalleryRating(galleryId) === val ? 0 : val;
                    setGalleryRating(galleryId, next);
                    syncStars();
                    updateQueueWidget();
                    showToast(next ? `Rated ${next} / 5` : 'Rating cleared');
                };
            });
            if (noteInput) {
                noteInput.value = getGalleryNote(galleryId);
                noteInput.addEventListener('input', () => syncNoteStatus('Unsaved'));
                noteInput.addEventListener('keydown', (e) => {
                    if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
                        e.preventDefault();
                        noteSave?.click();
                    }
                });
            }
            if (noteSave) {
                noteSave.onclick = () => {
                    setGalleryNote(galleryId, noteInput?.value || '');
                    if (noteInput) noteInput.value = getGalleryNote(galleryId);
                    syncNoteStatus(getGalleryNote(galleryId) ? 'Saved locally' : 'Cleared');
                    showToast(getGalleryNote(galleryId) ? 'Note saved' : 'Note cleared');
                };
            }
            if (noteClear) {
                noteClear.onclick = () => {
                    if (noteInput) noteInput.value = '';
                    setGalleryNote(galleryId, '');
                    syncNoteStatus('Cleared');
                    showToast('Note cleared');
                };
            }
        } else {
            const noteInput = noteWrap.querySelector('.nf-gallery-note-input');
            if (noteInput && document.activeElement !== noteInput) noteInput.value = getGalleryNote(galleryId);
        }

        if (!settings.enableTagSelect || document.querySelector('.btn-tag-selector')) return;
        if (!getGalleryTagsRoot()) return;

        const toggleBtn = document.createElement('button');
        toggleBtn.className = 'btn btn-secondary btn-tag-selector';
        toggleBtn.dataset.gid = galleryId;
        toggleBtn.innerHTML = isTagSelectionMode ? '<i class="fa fa-check"></i> Done' : '<i class="fa fa-tags"></i> Tag Select';
        if (isTagSelectionMode) toggleBtn.classList.add('is-active');
        toggleBtn.type = 'button';

        const searchBtn = document.createElement('button');
        searchBtn.className = 'btn btn-secondary btn-tag-search';
        searchBtn.dataset.gid = galleryId;
        searchBtn.type = 'button';
        searchBtn.style.display = 'none';
        searchBtn.innerHTML = '<i class="fa fa-search"></i> Search (0)';

        const blkBtn = document.createElement('button');
        blkBtn.className = 'btn btn-secondary btn-tag-blacklist';
        blkBtn.dataset.gid = galleryId;
        blkBtn.type = 'button';
        blkBtn.style.display = 'none';
        blkBtn.innerHTML = '<i class="fa fa-ban"></i> Block (0)';

        const queueBtn = btnContainer.querySelector('.btn-queue-add');
        if (queueBtn) {
            btnContainer.insertBefore(toggleBtn, queueBtn);
            btnContainer.insertBefore(searchBtn, queueBtn);
            btnContainer.insertBefore(blkBtn, queueBtn);
        } else {
            btnContainer.appendChild(toggleBtn);
            btnContainer.appendChild(searchBtn);
            btnContainer.appendChild(blkBtn);
        }

        if (isTagSelectionMode) syncTagSelectSearchBar();
    }

    function findFavoriteButton() {
        const byId = document.querySelector(SEL.favoriteButton);
        if (byId) return byId;
        const scope = document.querySelector('#info-block') || document.querySelector('#info') || document;
        return [...scope.querySelectorAll('button, a')].find(el => /favorite/i.test(el.textContent || '')) || null;
    }

    function syncFavoriteButtonState() {
        const btn = findFavoriteButton();
        const id = window.location.pathname.match(/^\/g\/(\d+)/)?.[1];
        if (!btn || !id) return;

        const label = (btn.querySelector(SEL.favoriteLabel) || btn).textContent.trim().toLowerCase();
        if (label.includes('unfavorite')) addFav(id); else removeFav(id);
    }

    function initFavoriteButtonWatcher() {
        const btn = findFavoriteButton();
        const id = window.location.pathname.match(/^\/g\/(\d+)/)?.[1];
        if (!btn || !id) return;

        if (btn.dataset.nfFavFor !== id) {
            btn.dataset.nfFavFor = id;
            syncFavoriteButtonState();
        }
        if (!btn.dataset.nfFavWatch) {
            btn.dataset.nfFavWatch = '1';
            const favObs = new MutationObserver(syncFavoriteButtonState);
            favObs.observe(btn, { childList: true, characterData: true, subtree: true });
            registerRouteCleanup(() => {
                try { favObs.disconnect(); } catch (_) {}
                delete btn.dataset.nfFavWatch;
                delete btn.dataset.nfFavFor;
            });
        }
    }

    // ==========================================================================
    // 10. SAVED SEARCHES
    // ==========================================================================

    let searchStorageHandler = null;
    let searchFlowAbort = null;
    let quickRailRouteCleanup = null;

    function initSearchFlow() {
        if (!settings.enableSavedSearch) return;
        const form = document.querySelector(SEL.searchForm);
        const nav = form ? (form.closest(SEL.nav) || document.querySelector(SEL.nav) || form.parentElement) : document.querySelector(SEL.nav);

        if (!form || !nav || form.dataset.savedInit) return;
        form.dataset.savedInit = '1';

        if (searchFlowAbort) searchFlowAbort.abort();
        searchFlowAbort = new AbortController();
        const flowSignal = searchFlowAbort.signal;

        const input = form.querySelector(SEL.searchInput);
        if (input) input.style.paddingRight = '40px';

        const SEP_MARKER = '---SEP---';
        const GRP_PREFIX = '---GRP:';
        const isGroupMarker = (s) => typeof s === 'string' && s.startsWith(GRP_PREFIX) && s.endsWith('---');
        const getGroupTitle = (s) => s.slice(GRP_PREFIX.length, -3).trim();

        const regexCache = new Map();
        const getTermRegexes = (rawTerm) => {
            let entry = regexCache.get(rawTerm);
            if (!entry) {
                const escaped = rawTerm.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
                entry = {
                    pos: new RegExp(`(^|\\s)${escaped}(?=\\s|$)`),
                    neg: new RegExp(`(^|\\s)-${escaped}(?=\\s|$)`)
                };
                regexCache.set(rawTerm, entry);
            }
            return entry;
        };

        let searchData = readJSON('nhentai_search_flow', { saved: [] });
        if (!searchData || !Array.isArray(searchData.saved)) searchData = { saved: [] };

        let isDeleteMode = false;
        let isReorderMode = false;
        let lastRenderedQ = null;
        let pendingDeletes = new Set();

        const saveSearch = () => {
            try { localStorage.setItem('nhentai_search_flow', JSON.stringify(searchData)); } catch (e) {}
        };

        const toggleSavedItem = (query) => {
            if (!query) return;
            const idx = searchData.saved.indexOf(query);
            if (idx > -1) searchData.saved.splice(idx, 1);
            else searchData.saved.push(query);
            saveSearch();
            renderBar();
        };

        const addSeparator = () => {
            searchData.saved.push(SEP_MARKER);
            saveSearch();
            renderBar();
            const list = barContainer.querySelector('.sse-list');
            if (list) list.scrollTop = list.scrollHeight;
        };

        const addGroupHeader = () => {
            const name = window.prompt('Group / folder name (e.g. Artists, Wholesome, Parodies):');
            if (!name || !name.trim()) return;
            const clean = name.trim().replace(/---/g, '-');
            searchData.saved.push(`${GRP_PREFIX}${clean}---`);
            saveSearch();
            renderBar();
            const list = barContainer.querySelector('.sse-list');
            if (list) list.scrollTop = list.scrollHeight;
        };

        form.querySelectorAll('.search-saved-trigger').forEach(el => el.remove());
        document.querySelectorAll('.saved-search-extension, .nh-ss-quickrail').forEach(el => el.remove());
        document.body.classList.remove('nf-saved-search-open');

        const trigger = document.createElement('div');
        trigger.className = 'search-saved-trigger';
        trigger.innerHTML = '<i class="far fa-clipboard"></i>';
        trigger.title = "Saved Searches";
        form.appendChild(trigger);

        const barContainer = document.createElement('div');
        barContainer.className = 'saved-search-extension';
        nav.parentNode.insertBefore(barContainer, nav.nextSibling);

        const quickRail = document.createElement('div');
        quickRail.className = 'nh-ss-quickrail';
        barContainer.parentNode.insertBefore(quickRail, barContainer.nextSibling);
        if (quickRailRouteCleanup) unregisterRouteCleanup(quickRailRouteCleanup);
        const cleanupQuickRail = () => {
            quickRail.remove();
            if (quickRailRouteCleanup === cleanupQuickRail) quickRailRouteCleanup = null;
        };
        quickRailRouteCleanup = cleanupQuickRail;
        registerRouteCleanup(cleanupQuickRail);

        const buildBarHtml = (currentQ) => {
            const isCurrentSaved = currentQ && searchData.saved.includes(currentQ);

            let listClass = 'sse-list';
            if (isDeleteMode) listClass += ' delete-mode';
            if (isReorderMode) listClass += ' reorder-mode';

            let actionButtons = '';
            let saveCurrentBtn = '';

            if (isDeleteMode) {
                actionButtons = `
                    ${pendingDeletes.size > 0 ? `<button class="btn-sse-save" id="btn-confirm-del">Save Changes</button>` : ''}
                    ${searchData.saved.length > 0 ? `<button class="btn-sse-edit btn-sse-clear" id="btn-clear-all-searches" title="Delete every saved search">Clear all</button>` : ''}
                    <button class="btn-sse-edit" id="btn-cancel-del">Cancel</button>
                `;
            } else if (isReorderMode) {
                actionButtons = `
                    <button class="btn-sse-save" id="btn-finish-reorder">Save</button>
                    <button class="btn-sse-edit" id="btn-add-group">+ Group</button>
                    <button class="btn-sse-edit" id="btn-add-sep">+ Separator</button>
                `;
            } else {
                if (searchData.saved.length > 0) {
                    actionButtons = `
                        <button class="btn-sse-edit" id="btn-toggle-reorder" title="Organize items"><i class="fa fa-sort"></i> Reorder</button>
                        <button class="btn-sse-edit" id="btn-toggle-edit" title="Delete items"><i class="fas fa-trash-alt"></i> Delete</button>
                    `;
                }
                if (!isCurrentSaved && currentQ) {
                    saveCurrentBtn = `<button class="btn-sse-save" id="btn-save-curr-bar"><i class="fa fa-plus"></i> Save</button>`;
                }
            }

            let html = `
                <div class="sse-inner">
                    <div class="sse-header">
                        <div style="display:flex; gap:5px; align-items:center; flex-wrap:wrap;">
                            ${saveCurrentBtn}
                            <div class="nf-page-filter-bar" title="Quick page-count filter">
                                <button type="button" class="nf-page-pill" data-pages="pages:<30">&lt;30p</button>
                                <button type="button" class="nf-page-pill" data-pages="pages:30..100">30-100p</button>
                                <button type="button" class="nf-page-pill" data-pages="pages:>100">&gt;100p</button>
                            </div>
                        </div>
                        <div class="sse-actions">${actionButtons}</div>
                    </div>
                    <div class="${listClass}">
            `;

            if (searchData.saved.length === 0) {
                html += `<div class="sse-empty">No saved searches yet. Build a search and click Save to add it here.</div>`;
            } else {
                searchData.saved.forEach((q, index) => {
                    const draggableAttr = isReorderMode ? 'draggable="true"' : '';

                    if (q === SEP_MARKER) {
                        const deleteStyle = pendingDeletes.has(index.toString()) ? 'to-delete' : '';
                        html += `<div class="ss-separator sse-item ${deleteStyle}" ${draggableAttr} data-index="${index}" data-type="sep"></div>`;
                        return;
                    }

                    if (isGroupMarker(q)) {
                        const deleteStyle = pendingDeletes.has(index.toString()) ? 'to-delete' : '';
                        html += `<div class="ss-group-header sse-item ${deleteStyle}" ${draggableAttr} data-index="${index}" data-type="grp">${escHtml(getGroupTitle(q))}</div>`;
                        return;
                    }

                    const isCurrent = q === currentQ ? 'is-current' : '';
                    const deleteStyle = pendingDeletes.has(q) ? 'to-delete' : '';
                    const safeQ = escHtml(q);
                    const displayLabel = escHtml((q.match(/(?:[^\s"]+|"[^"]*")+/g) || [])
                        .map(term => term.replace(/\b[a-z-]+:/g, '').replace(/"/g, '').trim())
                        .filter(Boolean)
                        .join(' / '));
                    const categoryMatch = q.match(/^-?(tag|artist|parody|character|group|language|category):/i);
                    const pillCategory = categoryMatch ? categoryMatch[1].toLowerCase() : 'tag';

                    const rawTerm = q.replace(/^-/, '');
                    const { pos: positiveRegex, neg: negativeRegex } = getTermRegexes(rawTerm);

                    let iconClass = 'fa-plus';
                    let btnStateClass = '';

                    if (negativeRegex.test(currentQ)) {
                        iconClass = 'fa-times';
                        btnStateClass = 'ss-add-negative';
                    } else if (positiveRegex.test(currentQ)) {
                        iconClass = 'fa-minus';
                        btnStateClass = 'ss-add-positive';
                    }

                    html += `
                        <div class="ss-pill sse-item ${isCurrent} ${deleteStyle}" ${draggableAttr} data-index="${index}" data-type="pill" data-category="${pillCategory}">
                            <div class="ss-part ss-text" data-full-query="${safeQ}" title="${safeQ}">${displayLabel}</div>
                            <div class="ss-part ss-add ${btnStateClass}" data-q="${safeQ}"><i class="fa ${iconClass}" style="font-size: 10px;"></i></div>
                        </div>
                    `;
                });
            }
            html += `</div></div>`;
            return html;
        };

        const moveSavedItem = (from, to) => {
            if (from === to || from === null || Number.isNaN(from) || Number.isNaN(to)) return;
            const itemToMove = searchData.saved.splice(from, 1)[0];
            searchData.saved.splice(to, 0, itemToMove);
            saveSearch();
            renderBar();
        };

        const bindReorderDnD = (listElement) => {
            if (!listElement) return;

            let draggedIndex = null;
            let currentDropTarget = null;

            listElement.addEventListener('dragstart', (e) => {
                const item = e.target.closest('.sse-item');
                if (!item) return;
                draggedIndex = parseInt(item.dataset.index, 10);
                item.classList.add('is-dragging');
                e.dataTransfer.effectAllowed = 'move';
            });

            listElement.addEventListener('dragover', (e) => {
                e.preventDefault();
                const item = e.target.closest('.sse-item');
                if (item && item !== currentDropTarget) {
                    if (currentDropTarget) currentDropTarget.classList.remove('drag-over');
                    const targetIndex = parseInt(item.dataset.index, 10);
                    if (targetIndex !== draggedIndex) {
                        item.classList.add('drag-over');
                        currentDropTarget = item;
                    } else {
                        currentDropTarget = null;
                    }
                }
            });

            listElement.addEventListener('dragend', (e) => {
                const item = e.target.closest('.sse-item');
                if (item) item.classList.remove('is-dragging');
                if (currentDropTarget) {
                    currentDropTarget.classList.remove('drag-over');
                    currentDropTarget = null;
                }
                draggedIndex = null;
            });

            listElement.addEventListener('drop', (e) => {
                e.preventDefault();
                e.stopPropagation();
                if (!currentDropTarget || draggedIndex === null) return;
                moveSavedItem(draggedIndex, parseInt(currentDropTarget.dataset.index, 10));
                draggedIndex = null;
            });

            let touchSourceItem = null;
            let longPressTimer = null;
            let isDragActive = false;
            let autoScrollRafId = null;
            let scrollDirection = 0;
            let lastTouchY = 0;
            let rafId = null;

            const scrollLoop = () => {
                if (!isDragActive || !listElement || scrollDirection === 0) {
                    autoScrollRafId = null;
                    return;
                }
                listElement.scrollTop += (8 * scrollDirection);
                autoScrollRafId = requestAnimationFrame(scrollLoop);
            };

            const handleAutoScroll = () => {
                if (!isDragActive || !listElement) return;
                const rect = listElement.getBoundingClientRect();
                const threshold = 50;
                scrollDirection = lastTouchY < rect.top + threshold ? -1 : (lastTouchY > rect.bottom - threshold ? 1 : 0);
                if (scrollDirection !== 0 && !autoScrollRafId) autoScrollRafId = requestAnimationFrame(scrollLoop);
            };

            const stopAutoScroll = () => {
                scrollDirection = 0;
                if (autoScrollRafId) { cancelAnimationFrame(autoScrollRafId); autoScrollRafId = null; }
            };

            listElement.addEventListener('touchstart', (e) => {
                const item = e.target.closest('.sse-item');
                if (!item) return;

                touchSourceItem = item;
                draggedIndex = parseInt(item.dataset.index, 10);
                item.classList.add('is-pressing');

                longPressTimer = setTimeout(() => {
                    isDragActive = true;
                    item.classList.remove('is-pressing');
                    item.classList.add('is-dragging');
                    if (navigator.vibrate) navigator.vibrate(50);
                    setBodyScrollLock('saved-search-dnd', true);
                }, numSetting('longPressMs'));
            }, { passive: true });

            listElement.addEventListener('touchmove', (e) => {
                if (!isDragActive) {
                    clearTimeout(longPressTimer);
                    if (touchSourceItem) touchSourceItem.classList.remove('is-pressing');
                    return;
                }

                e.preventDefault();
                const touch = e.touches[0];
                lastTouchY = touch.clientY;
                handleAutoScroll();

                if (!rafId) {
                    rafId = requestAnimationFrame(() => {
                        const elementBelow = document.elementFromPoint(touch.clientX, touch.clientY);
                        rafId = null;
                        if (!elementBelow) return;
                        const targetItem = elementBelow.closest('.sse-item');
                        if (targetItem !== currentDropTarget) {
                            if (currentDropTarget) currentDropTarget.classList.remove('drag-over');
                            if (targetItem && targetItem !== touchSourceItem) {
                                targetItem.classList.add('drag-over');
                                currentDropTarget = targetItem;
                            } else {
                                currentDropTarget = null;
                            }
                        }
                    });
                }
            }, { passive: false });

            const cleanupMobileDrag = () => {
                clearTimeout(longPressTimer);
                stopAutoScroll();
                setBodyScrollLock('saved-search-dnd', false);
                if (rafId) { cancelAnimationFrame(rafId); rafId = null; }
                if (touchSourceItem) touchSourceItem.classList.remove('is-pressing', 'is-dragging');
                if (currentDropTarget) { currentDropTarget.classList.remove('drag-over'); currentDropTarget = null; }
                isDragActive = false;
                touchSourceItem = null;
            };

            listElement.addEventListener('touchend', () => {
                const from = draggedIndex;
                const to = (isDragActive && currentDropTarget) ? parseInt(currentDropTarget.dataset.index, 10) : null;
                cleanupMobileDrag();
                draggedIndex = null;
                if (to !== null) moveSavedItem(from, to);
            });

            listElement.addEventListener('touchcancel', cleanupMobileDrag);
        };

        const bindBarControls = (baseQ) => {
            const on = (selector, handler) => {
                const el = barContainer.querySelector(selector);
                if (el) el.onclick = (e) => { e.stopPropagation(); handler(); };
            };

            on('#btn-toggle-edit', () => { isDeleteMode = true; isReorderMode = false; pendingDeletes.clear(); renderBar(); });
            on('#btn-toggle-reorder', () => { isReorderMode = true; isDeleteMode = false; renderBar(); });
            on('#btn-finish-reorder', () => { isReorderMode = false; renderBar(); });
            on('#btn-confirm-del', () => {
                if (pendingDeletes.size > 0) {
                    searchData.saved = searchData.saved.filter((item, idx) =>
                        (item === SEP_MARKER || isGroupMarker(item))
                            ? !pendingDeletes.has(idx.toString())
                            : !pendingDeletes.has(item)
                    );
                    saveSearch();
                }
                isDeleteMode = false;
                pendingDeletes.clear();
                renderBar();
            });
            on('#btn-cancel-del', () => { isDeleteMode = false; pendingDeletes.clear(); renderBar(); });
            on('#btn-clear-all-searches', () => {
                if (!searchData.saved.length) return;
                if (!confirm(`Delete all ${searchData.saved.length} saved searches?`)) return;
                searchData.saved = [];
                pendingDeletes.clear();
                saveSearch();
                isDeleteMode = false;
                renderBar();
            });
            on('#btn-save-curr-bar', () => toggleSavedItem(baseQ));
            on('#btn-add-sep', addSeparator);
            on('#btn-add-group', addGroupHeader);
        };

        const bindBarClicks = () => {
            barContainer.onclick = (e) => {
                const pagePill = e.target.closest('.nf-page-pill');
                if (pagePill && input) {
                    e.stopPropagation();
                    const token = pagePill.dataset.pages;
                    let val = input.value.trim();
                    const hasSame = new RegExp(`(^|\\s)${token.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}(?=\\s|$)`).test(val);
                    val = val.replace(/(^|\s)pages:[<>]?\d+(?:\.\.\d+)?(?=\s|$)/g, ' ').replace(/\s{2,}/g, ' ').trim();
                    if (!hasSame) val = val ? `${val} ${token}` : token;
                    setInputValue(input, val);
                    input.focus();
                    renderBar();
                    return;
                }

                const addBtn = e.target.closest('.ss-add');
                if (addBtn) {
                    e.stopPropagation();
                    if (isDeleteMode || isReorderMode) return;

                    const queryToAdd = addBtn.dataset.q;
                    const rawTerm = queryToAdd.replace(/^-/, '');
                    let currentVal = input.value.trim();
                    const { pos: positiveRegex, neg: negativeRegex } = getTermRegexes(rawTerm);

                    if (negativeRegex.test(currentVal)) {
                        currentVal = currentVal.replace(negativeRegex, '').replace(/\s{2,}/g, ' ').trim();
                    } else if (positiveRegex.test(currentVal)) {
                        currentVal = currentVal.replace(positiveRegex, (_match, ws) => `${ws}-${rawTerm}`).trim();
                    } else {
                        currentVal = currentVal ? currentVal + ' ' + queryToAdd : queryToAdd;
                    }

                    setInputValue(input, currentVal);
                    input.focus();
                    renderBar();
                    return;
                }

                const itemEl = e.target.closest('.sse-item');
                if (itemEl && !isReorderMode) {
                    e.stopPropagation();
                    const type = itemEl.dataset.type;
                    const index = itemEl.dataset.index;

                    if (isDeleteMode) {
                        const key = (type === 'sep' || type === 'grp') ? index.toString() : itemEl.querySelector('.ss-text').dataset.fullQuery;
                        if (pendingDeletes.has(key)) pendingDeletes.delete(key);
                        else pendingDeletes.add(key);
                        renderBar();
                    } else if (type === 'pill') {
                        const fullQuery = itemEl.querySelector('.ss-text').dataset.fullQuery;
                        if (fullQuery) window.location.href = `/search/?q=${encodeURIComponent(fullQuery)}`;
                    }
                }
            };
        };

        const renderBar = () => {
            const existingList = barContainer.querySelector('.sse-list');
            const prevScroll = existingList ? existingList.scrollTop : 0;

            const currentQ = input ? input.value.trim() : '';
            lastRenderedQ = currentQ;

            barContainer.innerHTML = buildBarHtml(currentQ);

            const railItems = searchData.saved
                .filter(q => typeof q === 'string' && q !== SEP_MARKER && !isGroupMarker(q))
                .slice(0, 8);
            quickRail.innerHTML = railItems
                .map(q => `<button type="button" data-quick-q="${escHtml(q)}">${escHtml(q.length > 22 ? `${q.slice(0, 22)}…` : q)}</button>`)
                .join('');
            quickRail.querySelectorAll('[data-quick-q]').forEach(btn => {
                btn.onclick = (e) => {
                    e.stopPropagation();
                    window.location.href = `/search/?q=${encodeURIComponent(btn.dataset.quickQ)}`;
                };
            });

            barContainer.querySelectorAll('.nf-page-pill').forEach(pill => {
                const tok = pill.dataset.pages;
                const active = new RegExp(`(^|\\s)${tok.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}(?=\\s|$)`).test(currentQ);
                pill.classList.toggle('is-active', active);
            });
            const newList = barContainer.querySelector('.sse-list');
            if (newList) newList.scrollTop = prevScroll;

            if (isReorderMode) bindReorderDnD(newList);
            bindBarControls(currentQ);
            bindBarClicks();
        };

        if (searchStorageHandler) window.removeEventListener('storage', searchStorageHandler);
        searchStorageHandler = (e) => {
            if (e.key === 'nhentai_search_flow' && e.newValue) {
                try {
                    const parsed = JSON.parse(e.newValue);
                    if (!parsed || !Array.isArray(parsed.saved)) return;
                    searchData = parsed;
                } catch (err) {
                    return;
                }
                renderBar();
            }
        };
        window.addEventListener('storage', searchStorageHandler, { signal: flowSignal });

        trigger.onclick = (e) => {
            e.stopPropagation();
            const isVisible = barContainer.classList.contains('is-visible');

            if (!isVisible) {
                isDeleteMode = false;
                isReorderMode = false;
                pendingDeletes.clear();
                renderBar();
                barContainer.classList.add('is-visible');
                trigger.classList.add('is-active');
                document.body.classList.add('nf-saved-search-open');
            } else {
                barContainer.classList.remove('is-visible');
                trigger.classList.remove('is-active');
                document.body.classList.remove('nf-saved-search-open');
            }
        };

        form.addEventListener('submit', () => {
            const suf = String(settings.defaultSearchSuffix || '').trim();
            if (!suf || !input) return;
            const cur = input.value.trim();
            if (!cur) return;
            const terms = suf.split(/\s+/).filter(Boolean);
            const missing = terms.filter(t => !cur.toLowerCase().includes(t.toLowerCase()));
            if (missing.length) {
                const nextVal = `${cur} ${missing.join(' ')}`.trim();
                setInputValue(input, nextVal);
            }
        }, { capture: true, signal: flowSignal });

        form.addEventListener('click', (e) => {
            if (!e.target.closest(SEL.searchClear)) return;
            setTimeout(() => {
                clearTimeout(renderTimeout);
                renderBar();
            }, 0);
        }, { capture: true, signal: flowSignal });

        const closeSavedSearchBar = () => {
            barContainer.classList.remove('is-visible');
            trigger.classList.remove('is-active');
            document.body.classList.remove('nf-saved-search-open');
        };

        document.addEventListener('click', (e) => {
            if (!barContainer.classList.contains('is-visible')) return;
            const t = e.target instanceof Element ? e.target : null;
            if (!t) return;
            if (barContainer.contains(t) || trigger.contains(t) || form.contains(t) || quickRail.contains(t)) return;
            closeSavedSearchBar();
        }, { signal: flowSignal });

        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && barContainer.classList.contains('is-visible') && !document.querySelector('.nf-modal-overlay.active')) {
                closeSavedSearchBar();
            }
        }, { signal: flowSignal });

        let renderTimeout;
        if (input) {
            input.addEventListener('input', () => {
                if (!barContainer.classList.contains('is-visible')) return;
                clearTimeout(renderTimeout);
                renderTimeout = setTimeout(() => {
                    if ((input.value || '').trim() !== lastRenderedQ) renderBar();
                }, 300);
            }, { signal: flowSignal });
        }
    }

    // ==========================================================================
    // 11. CUSTOM CONTEXT MENU & MOBILE ACTION SHEET
    // ==========================================================================

    function initContextMenu() {
        if (document.body.dataset.contextMenuInit) return;
        document.body.dataset.contextMenuInit = '1';

        const backdrop = document.createElement('div');
        backdrop.className = 'nh-cm-backdrop';
        document.body.appendChild(backdrop);

        const menu = document.createElement('div');
        menu.className = 'nh-context-menu';
        document.body.appendChild(menu);

        let currentTargetId = null;
        let currentTargetUrl = null;
        let currentTargetCoverUrl = '';
        let currentTargetTitle = '';
        let currentSheetMode = false;

        function closeMenu() {
            menu.classList.remove('is-visible', 'is-sheet');
            menu.style.transform = '';
            backdrop.classList.remove('is-visible');
            document.body.classList.remove('nf-sheet-open');
            currentSheetMode = false;
            setBodyScrollLock('action-sheet', false);
        }

        backdrop.addEventListener('click', closeMenu);
        attachSheetSwipeDismiss(menu, () => menu, closeMenu);

        function openMenuFor(gallery, x, y, forceSheet = false) {
            const link = gallery.querySelector(SEL.cover);
            if (!link) return;

            currentTargetId = gallery.dataset.gid;
            currentTargetUrl = link.href;
            const coverImgEl = gallery.querySelector(SEL.coverImage) || gallery.querySelector('img');
            currentTargetCoverUrl = coverImgEl?.dataset?.originalSrc || coverImgEl?.dataset?.src || coverImgEl?.src || '';
            currentTargetTitle = gallery.querySelector(SEL.caption)?.textContent?.trim()
                || metaCache.get(currentTargetId)?.title
                || '';
            currentSheetMode = forceSheet || lastPointerType !== 'mouse';

            renderMenuOptions(menu, currentSheetMode);
            menu.classList.toggle('is-sheet', currentSheetMode);
            menu.classList.add('is-visible');
            document.body.classList.toggle('nf-sheet-open', currentSheetMode);

            if (currentSheetMode) {
                backdrop.classList.add('is-visible');
                menu.style.left = '';
                menu.style.top = '';
                setBodyScrollLock('action-sheet', true);
            } else {
                backdrop.classList.remove('is-visible');
                setBodyScrollLock('action-sheet', false);
                positionMenu(x, y);
            }
        }

        document.addEventListener('contextmenu', (e) => {
            if (!settings.enableContextMenu) return;
            if (e.shiftKey) {
                closeMenu();
                return;
            }

            if (lastPointerType !== 'mouse') {
                const g = e.target instanceof Element ? e.target.closest(SEL.gallery) : null;
                if (g && g.dataset.init === '1' && g.querySelector(SEL.cover)) e.preventDefault();
                else closeMenu();
                return;
            }

            const area = e.target.closest('.inline-preview-ui');
            const gallery = area?.closest(SEL.gallery);
            if (!gallery || !gallery.querySelector(SEL.cover)) {
                closeMenu();
                return;
            }

            e.preventDefault();
            openMenuFor(gallery, e.clientX, e.clientY, false);
        });

        document.addEventListener('nf-open-menu', (e) => {
            if (!settings.enableContextMenu) return;
            const { gallery, x, y, isTouch } = e.detail;
            openMenuFor(gallery, x, y, !!isTouch);
        });

        window.addEventListener('click', (e) => {
            if (menu.contains(e.target) || performance.now() < suppressClickUntil) return;
            closeMenu();
        }, true);

        window.addEventListener('scroll', () => {
            if (!currentSheetMode && menu.classList.contains('is-visible')) closeMenu();
        }, { passive: true });
        window.addEventListener('resize', closeMenu);
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && menu.classList.contains('is-visible')) closeMenu();
        });

        function positionMenu(x, y) {
            const margin = 8;
            const rect = menu.getBoundingClientRect();
            menu.style.left = `${Math.max(margin, Math.min(x, window.innerWidth - rect.width - margin))}px`;
            menu.style.top = `${Math.max(margin, Math.min(y, window.innerHeight - rect.height - margin))}px`;
        }

        function openSubmenu(group) {
            menu.querySelectorAll('.nh-cm-group').forEach(item => {
                const isOpen = item === group;
                item.classList.toggle('is-open', isOpen);
                item.querySelector('.nh-cm-parent').setAttribute('aria-expanded', String(isOpen));
            });

            if (currentSheetMode) return;

            const submenu = group.querySelector('.nh-cm-submenu');
            const row = group.getBoundingClientRect();
            const rect = submenu.getBoundingClientRect();
            const margin = 8;
            let left = row.right;

            if (left + rect.width > window.innerWidth - margin) {
                left = row.left - rect.width;
            }

            submenu.style.left = `${Math.max(margin, Math.min(left, window.innerWidth - rect.width - margin))}px`;
            submenu.style.top = `${Math.max(margin, Math.min(row.top - 10, window.innerHeight - rect.height - margin))}px`;
        }

        function renderMenuOptions(menuElement, isSheet) {
            const galleryState = states.get(currentTargetId);
            const currentPage = galleryState ? galleryState.curr : 1;
            const readUrl = `/g/${currentTargetId}/${currentPage}/`;
            const readLabel = currentPage > 1 ? `Read from page ${currentPage}` : `Read now`;
            const cachedMeta = currentTargetId
                ? (metaCache.get(String(currentTargetId)) || metaStoreGet(String(currentTargetId)))
                : null;
            const knownTotal = cachedMeta?.total || getReadProgress(currentTargetId)?.total || 0;
            const pagesTag = knownTotal ? ` <span class="nf-cm-pages" title="Cached page count">${knownTotal}p</span>` : '';
            const sheetTitle = `${escHtml(currentTargetTitle || `#${currentTargetId}`)}${pagesTag}`;

            menuElement.innerHTML = `
                <div class="nh-cm-sheet-header">${sheetTitle}</div>
                <div class="nh-cm-quick">
                    ${settings.enableQueue ? '<button type="button" data-nf-quick="queue"><i class="fa fa-clock"></i> Queue</button>' : ''}
                    <button type="button" data-nf-quick="fav"><i class="fa fa-heart"></i> Fav</button>
                    <button type="button" data-nf-quick="id"><i class="fa fa-copy"></i> Copy ID</button>
                </div>
                <div class="nh-cm-item" id="cm-new-tab">Open in new tab</div>
                <div class="nh-cm-item" id="cm-read-now">${readLabel}</div>
                <div class="nh-cm-item" id="cm-mute-tag">Mute primary tag / artist</div>
                <div class="nh-cm-separator"></div>
                <div class="nh-cm-group" id="cm-explore">
                    <button type="button" class="nh-cm-item nh-cm-parent" aria-expanded="false" aria-controls="cm-explore-submenu">
                        <span>Explore</span>
                        <i class="fa fa-angle-right" aria-hidden="true"></i>
                    </button>
                    <div class="nh-cm-submenu nh-cm-explore-submenu" id="cm-explore-submenu">
                        <div class="nh-cm-status">Loading…</div>
                    </div>
                </div>
                <div class="nh-cm-group" id="cm-copy">
                    <button type="button" class="nh-cm-item nh-cm-parent" aria-expanded="false" aria-controls="cm-copy-submenu">
                        <span>Copy</span>
                        <i class="fa fa-angle-right" aria-hidden="true"></i>
                    </button>
                    <div class="nh-cm-submenu" id="cm-copy-submenu">
                        <button type="button" class="nh-cm-item" data-copy="link">Link</button>
                        <button type="button" class="nh-cm-item" data-copy="title">Title</button>
                        <button type="button" class="nh-cm-item" data-copy="id">ID: ${escHtml(currentTargetId)}</button>
                        <button type="button" class="nh-cm-item" data-copy="full">Full Info</button>
                    </div>
                </div>
                <div class="nh-cm-footer" id="cm-close-hint">
                    ${isSheet ? 'Close' : 'Shift + right-click for system menu'}
                </div>
            `;

            menuElement.querySelectorAll('[data-nf-quick]').forEach(btn => {
                btn.onclick = async () => {
                    if (!currentTargetId) return;
                    const action = btn.dataset.nfQuick;
                    if (action === 'queue') {
                        if (!settings.enableQueue) return;
                        toggleQueueItem(currentTargetId, currentTargetTitle, currentTargetCoverUrl, `/g/${currentTargetId}/`);
                        showToast(isQueued(currentTargetId) ? 'Added to queue' : 'Removed from queue');
                    } else if (action === 'fav') {
                        if (favCache.has(String(currentTargetId))) {
                            removeFav(currentTargetId);
                            showToast('Removed from favorites');
                        } else {
                            addFav(currentTargetId);
                            showToast('Added to favorites');
                        }
                    } else if (action === 'id') {
                        await copyToClipboard(currentTargetId);
                        showToast('Gallery ID copied');
                    }
                    closeMenu();
                };
            });

            menuElement.querySelector('#cm-read-now').onclick = () => {
                if (settings.openInNewTab) {
                    openUrlInNewTab(readUrl, true);
                } else {
                    window.location.href = readUrl;
                }
                closeMenu();
            };

            menuElement.querySelector('#cm-new-tab').onclick = () => {
                openUrlInNewTab(currentTargetUrl, false);
                closeMenu();
            };
            const muteEl = menuElement.querySelector('#cm-mute-tag');
            if (muteEl) {
                muteEl.onclick = async () => {
                    const gid = currentTargetId;
                    closeMenu();
                    if (!gid) return;
                    const meta = metaCache.get(String(gid)) || metaStoreGet(String(gid)) || await getMeta(gid, false, { wait: true });
                    const tags = Array.isArray(meta?.tags) ? meta.tags : [];
                    const pick = tags.find(t => t.type === 'artist') || tags.find(t => t.type === 'tag' && !IGNORE_DISCOVER_TAGS.has(t.name)) || tags[0];
                    if (!pick || !pick.name) { showToast('No tag metadata found to mute'); return; }
                    const type = ['artist', 'parody', 'group', 'character', 'language', 'category'].includes(pick.type) ? pick.type : 'tag';
                    addBlacklistRule(type, pick.name);
                    applyBlacklistToAllCards(true);
                    showToast(`Muted ${type}: ${pick.name}`);
                };
            }

            const copyGroup = menuElement.querySelector('#cm-copy');
            const copyButton = copyGroup.querySelector('.nh-cm-parent');
            const copyMeta = currentTargetId ? (metaCache.get(String(currentTargetId)) || metaStoreGet(String(currentTargetId))) : null;
            const copyTags = copyMeta && Array.isArray(copyMeta.tags) ? copyMeta.tags.map(t => t.name).slice(0, 20).join(', ') : '';
            const copyValues = {
                link: currentTargetUrl,
                title: currentTargetTitle,
                id: currentTargetId,
                full: `${currentTargetTitle || `#${currentTargetId}`} (#${currentTargetId})\n${currentTargetUrl}${copyTags ? `\nTags: ${copyTags}` : ''}`
            };

            const closeCopy = () => {
                copyGroup.classList.remove('is-open');
                copyButton.setAttribute('aria-expanded', 'false');
            };

            if (!isSheet) {
                copyGroup.onmouseenter = () => openSubmenu(copyGroup);
                copyGroup.onmouseleave = () => { if (!copyGroup.contains(document.activeElement)) closeCopy(); };
            }

            copyButton.onclick = (e) => {
                e.stopPropagation();
                if (isSheet && copyGroup.classList.contains('is-open')) closeCopy();
                else openSubmenu(copyGroup);
            };
            copyButton.onfocus = () => { if (!isSheet) openSubmenu(copyGroup); };
            copyGroup.onfocusout = (e) => { if (!isSheet && !copyGroup.contains(e.relatedTarget)) closeCopy(); };

            copyGroup.querySelectorAll('[data-copy]').forEach(button => {
                const text = copyValues[button.dataset.copy] || '';
                button.disabled = !text;
                button.onclick = async (e) => {
                    e.stopPropagation();
                    if (!text) return;
                    closeMenu();
                    await copyToClipboard(text);
                };
            });

            const exploreGroup = menuElement.querySelector('#cm-explore');
            const exploreButton = exploreGroup.querySelector('.nh-cm-parent');
            const exploreSubmenu = exploreGroup.querySelector('.nh-cm-submenu');
            const exploreId = String(currentTargetId);

            let exploreLoading = false;
            let exploreLoaded = false;

            const exploreMessage = (text) => {
                const message = document.createElement('div');
                message.className = 'nh-cm-status';
                message.textContent = text;
                exploreSubmenu.replaceChildren(message);
            };

            const closeExplore = () => {
                exploreGroup.classList.remove('is-open');
                exploreButton.setAttribute('aria-expanded', 'false');
            };

            const showExplore = async (e) => {
                if (e) e.stopPropagation();
                if (isSheet && exploreGroup.classList.contains('is-open')) {
                    closeExplore();
                    return;
                }
                if (!exploreLoading && !exploreLoaded) exploreMessage('Loading…');
                openSubmenu(exploreGroup);

                if (exploreLoading || exploreLoaded) return;
                exploreLoading = true;

                try {
                    const meta = await getMeta(exploreId);
                    if (!exploreGroup.isConnected) return;
                    if (!meta || !Array.isArray(meta.tags)) throw new Error('Gallery metadata unavailable');

                    const fragment = document.createDocumentFragment();
                    for (const [type, label] of [['artist', 'Artist'], ['group', 'Group']]) {
                        const tags = meta.tags.filter(tag => tag.type === type && tag.name && tag.slug);
                        if (!tags.length) continue;

                        const heading = document.createElement('div');
                        heading.className = 'nh-cm-section';
                        heading.textContent = label;
                        fragment.appendChild(heading);

                        for (const tag of tags) {
                            const row = document.createElement('div');
                            row.className = 'nh-cm-explore-row';
                            const link = document.createElement('a');
                            link.className = 'nh-cm-item nh-cm-explore-link';
                            link.textContent = tag.name;
                            link.href = `/${type}/${encodeURIComponent(tag.slug)}/`;
                            link.onclick = (ev) => { ev.stopPropagation(); closeMenu(); };
                            const blkBtn = document.createElement('button');
                            blkBtn.type = 'button';
                            blkBtn.className = 'nh-cm-blk-btn';
                            blkBtn.title = `Blacklist ${type}: ${tag.name}`;
                            blkBtn.innerHTML = '<i class="fa fa-ban"></i>';
                            blkBtn.onclick = (ev) => {
                                ev.preventDefault();
                                ev.stopPropagation();
                                addBlacklistRule(type, tag.name);
                                settings.enableBlacklist = true;
                                saveSettings();
                                applySettings();
                                closeMenu();
                                showToast(`Blacklisted ${type}: ${tag.name}`);
                            };
                            row.appendChild(link);
                            row.appendChild(blkBtn);
                            fragment.appendChild(row);
                        }
                    }

                    if (fragment.childNodes.length) {
                        exploreSubmenu.replaceChildren(fragment);
                    } else {
                        exploreMessage('No artist or group listed.');
                    }
                    exploreLoaded = true;
                } catch {
                    if (exploreGroup.isConnected) exploreMessage('Unable to load. Try again later.');
                } finally {
                    exploreLoading = false;
                    if (!isSheet && exploreGroup.isConnected && menuElement.classList.contains('is-visible') && exploreGroup.classList.contains('is-open')) {
                        openSubmenu(exploreGroup);
                    }
                }
            };

            if (!isSheet) {
                exploreGroup.onmouseenter = () => showExplore();
                exploreGroup.onmouseleave = () => { if (!exploreGroup.contains(document.activeElement)) closeExplore(); };
            }
            exploreButton.onclick = showExplore;
            exploreButton.onfocus = () => { if (!isSheet) showExplore(); };
            exploreGroup.onfocusout = (e) => { if (!isSheet && !exploreGroup.contains(e.relatedTarget)) closeExplore(); };

            menuElement.querySelector('#cm-close-hint').onclick = closeMenu;
        }
    }

    // ==========================================================================
    // 12. GLOBAL SHORTCUTS
    // ==========================================================================

    let shortcutsInstalled = false;

    function getPrimarySearchInput() {
        return getAllSearchInputs()[0] || null;
    }

    function initGlobalShortcuts() {
        const input = getPrimarySearchInput();
        const form = input && input.closest('form');
        if (form && !form.querySelector('.search-slash-hint')) {
            const hint = document.createElement('div');
            hint.className = 'search-slash-hint';
            hint.textContent = 'Type / to search';
            form.insertBefore(hint, input.nextSibling);
        }

        if (shortcutsInstalled) return;
        shortcutsInstalled = true;

        document.addEventListener('keydown', (e) => {
            const target = e.target;
            if (target && (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA' || target.isContentEditable)) {
                if (e.key === 'Escape') target.blur();
                return;
            }
            if (e.ctrlKey || e.altKey || e.metaKey || e.isComposing) return;
            if (document.querySelector('.nf-modal-overlay.active')) return;

            if (e.key === '/') {
                const current = getPrimarySearchInput();
                if (current) {
                    e.preventDefault();
                    current.focus();
                    current.select();
                }
            } else if (e.key === '?' || (e.key === '/' && e.shiftKey)) {
                e.preventDefault();
                openShortcutsHelpModal();
            }
        });
    }

    function openShortcutsHelpModal() {
        document.getElementById('nf-shortcuts-modal')?.remove();
        const overlay = document.createElement('div');
        overlay.id = 'nf-shortcuts-modal';
        overlay.className = 'nf-modal-overlay active';

        const rows = [
            ['/', 'Focus the search box'],
            ['?', 'Show this shortcut list'],
            ['Esc', 'Blur the search box / close this list']
        ];
        if (settings.enableQueue) rows.push(['Q', 'Add or remove the hovered gallery from your queue']);
        if (settings.previewNav) rows.push(['← / →', 'Flip pages on the hovered gallery card']);
        rows.push(
            ['T', 'Toggle reader fullscreen (on reader pages)'],
            ['C', 'Copy the current reader page link'],
            ['Enter / →', 'Use the final-page next-gallery prompt'],
            ['Esc', 'Dismiss the final-page prompt or exit theater mode']
        );

        overlay.innerHTML = `
            <div class="nf-modal" role="dialog" aria-modal="true" aria-labelledby="nf-shortcuts-title" tabindex="-1">
                <div class="nf-modal-header">
                    <h2 id="nf-shortcuts-title"><i class="fa fa-keyboard"></i> Flow shortcuts</h2>
                    <button type="button" class="nf-modal-close" aria-label="Close"><i class="fa fa-times"></i></button>
                </div>
                <div class="nf-modal-body">
                    <div style="display:grid;grid-template-columns:auto 1fr;gap:9px 16px;align-items:center;padding:4px 2px 12px;font-size:13px;">
                        ${rows.map(([key, desc]) => `
                            <kbd style="background:#2c2c2c;border:1px solid #444;border-bottom-width:2px;border-radius:4px;padding:3px 8px;font-family:Consolas,monospace;font-size:12px;white-space:nowrap;text-align:center;">${escHtml(key)}</kbd>
                            <span style="color:#d0d0d0;">${escHtml(desc)}</span>
                        `).join('')}
                    </div>
                    <p style="font-size:12px;color:#999;line-height:1.5;margin:0;">
                        Shortcuts are ignored while typing or while another Flow dialog is open.
                    </p>
                </div>
                <div class="nf-modal-footer" style="justify-content:end">
                    <div class="nf-footer-actions">
                        <button type="button" class="nf-btn nf-btn-primary" data-close>Got it</button>
                    </div>
                </div>
            </div>`;

        const prevFocus = document.activeElement instanceof HTMLElement ? document.activeElement : null;
        let releaseTrap = () => {};
        const close = () => {
            document.removeEventListener('keydown', onKey, true);
            releaseTrap();
            overlay.remove();
            setBodyScrollLock('shortcuts-modal', false);
            if (prevFocus?.isConnected) prevFocus.focus({ preventScroll: true });
        };
        const onKey = (e) => {
            if (e.key === 'Escape' || e.key === '?') {
                e.preventDefault();
                e.stopImmediatePropagation();
                close();
            }
        };

        document.body.appendChild(overlay);
        setBodyScrollLock('shortcuts-modal', true);
        document.addEventListener('keydown', onKey, true);
        releaseTrap = trapFocus(overlay.querySelector('.nf-modal'));
        overlay.querySelector('.nf-modal-close').onclick = close;
        overlay.querySelector('[data-close]').onclick = close;
        overlay.addEventListener('mousedown', (e) => { if (e.target === overlay) close(); });
        attachSheetSwipeDismiss(overlay.querySelector('.nf-modal'), () => overlay.querySelector('.nf-modal-body'), close);
        overlay.querySelector('.nf-modal').focus({ preventScroll: true });
    }

    // ==========================================================================
    // 13. DATA MANAGEMENT (BACKUP/RESTORE)
    // ==========================================================================

    function buildDebugInfo() {
        const version = (typeof GM_info !== 'undefined' && GM_info?.script?.version) ? GM_info.script.version : '2.0.1-mobile-v55';
        return {
            version,
            time: new Date().toISOString(),
            url: location.href,
            route: { isReader, isQueueView: isQueueView(), path: location.pathname },
            settings: { ...settings },
            counts: {
                queue: readingQueue.length,
                favs: favCache.size,
                history: readHistoryList.length,
                notes: Object.keys(galleryNotesMap || {}).length,
                readProgress: Object.keys(readProgressMap || {}).length,
                pageCounts: Object.keys(pageCountCache || {}).length
            },
            backup: { lastExportAt: backupMeta?.lastExportAt || null },
            lastError: nfLastError || null,
            userAgent: navigator.userAgent
        };
    }

    function openDataSummaryModal() {
        document.getElementById('nf-stats-modal')?.remove();
        const overlay = document.createElement('div');
        overlay.id = 'nf-stats-modal';
        overlay.className = 'nf-modal-overlay active';

        const saved = readJSON('nhentai_search_flow', { saved: [] });
        const savedCount = Array.isArray(saved?.saved) ? saved.saved.length : 0;
        const metaIds = new Set(metaCache.keys());
        if (metaStoreIdx) metaStoreIdx.forEach(id => metaIds.add(String(id)));
        let knownTotals = 0;
        metaIds.forEach(id => {
            const m = metaCache.get(id) || metaStoreGet(id);
            if (Number(m?.total) > 0) knownTotals++;
        });

        const dayKey = (ts) => {
            const d = new Date(Number(ts));
            if (Number.isNaN(d.getTime())) return '';
            return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
        };
        const activityByDay = new Map();
        const noteActivity = (id, ts) => {
            if (id == null || !Number(ts)) return;
            const key = dayKey(ts);
            if (!key) return;
            if (!activityByDay.has(key)) activityByDay.set(key, new Set());
            activityByDay.get(key).add(String(id));
        };

        let inProgress = 0;
        let completed = 0;
        let pagesReached = 0;
        Object.entries(readProgressMap).forEach(([id, prog]) => {
            if (!prog || typeof prog.page !== 'number' || prog.page < 1) return;
            noteActivity(id, prog.ts);
            const total = Number(prog.total) || getCachedPageCount(id) || 0;
            if (total > 0 && prog.page >= total) completed++;
            else if (prog.page > 1) inProgress++;
            pagesReached += total > 0 ? Math.min(prog.page, total) : prog.page;
        });
        readHistoryList.forEach(entry => noteActivity(entry?.id, entry?.ts));

        let streak = 0;
        const day = new Date();
        day.setHours(0, 0, 0, 0);
        if (!activityByDay.has(dayKey(day.getTime()))) day.setDate(day.getDate() - 1);
        const freezeKey = 'nhentai_flow_streak_freeze_v1';
        let freezeDate = '';
        try { freezeDate = localStorage.getItem(freezeKey) || ''; } catch (_) {}
        let freezeUsedInCalc = false;
        while (activityByDay.has(dayKey(day.getTime())) || (!freezeUsedInCalc && freezeDate && dayKey(day.getTime()) === freezeDate)) {
            if (!activityByDay.has(dayKey(day.getTime()))) freezeUsedInCalc = true;
            streak++;
            day.setDate(day.getDate() - 1);
        }
        const freezeRecent = !!(freezeDate && (Date.now() - new Date(`${freezeDate}T00:00:00`).getTime() < 7 * 86400000));
        const yestKey = dayKey(Date.now() - 86400000);
        const freezeEligible = !freezeRecent && streak >= 1 && activityByDay.has(dayKey(Date.now())) && !activityByDay.has(yestKey) && !freezeUsedInCalc;

        const mostActive = [...activityByDay.entries()]
            .sort((a, b) => b[1].size - a[1].size || b[0].localeCompare(a[0]))[0];
        const mostActiveLabel = mostActive
            ? `${new Date(`${mostActive[0]}T00:00:00`).toLocaleDateString(undefined, { month: 'short', day: 'numeric' })} · ${mostActive[1].size}`
            : '—';

        const todayKey = dayKey(Date.now());
        const activeToday = activityByDay.get(todayKey)?.size || 0;
        const last7Keys = [];
        for (let i = 0; i < 7; i++) {
            const d = new Date();
            d.setHours(0, 0, 0, 0);
            d.setDate(d.getDate() - i);
            last7Keys.push(dayKey(d.getTime()));
        }
        const active7dSet = new Set();
        last7Keys.forEach(k => { const s = activityByDay.get(k); if (s) s.forEach(id => active7dSet.add(id)); });
        const active7d = active7dSet.size;
        const weekAgo = Date.now() - 7 * 86400000;
        let completed7d = 0;
        Object.entries(readProgressMap).forEach(([id, prog]) => {
            if (!prog || typeof prog.page !== 'number' || prog.page < 1) return;
            const total = Number(prog.total) || getCachedPageCount(id) || 0;
            if (total > 0 && prog.page >= total && Number(prog.ts) >= weekAgo) completed7d++;
        });
        const dailyGoal = Math.max(0, parseInt(settings.readingDailyGoal, 10) || 0);
        const weeklyGoal = Math.max(0, parseInt(settings.readingWeeklyGoal, 10) || 0);

        const fmtNum = (n) => Number(n || 0).toLocaleString();
        const wrapArtistCounts = new Map();
        const wrapTagCounts = new Map();
        let wrapPages7d = 0;
        Object.entries(readProgressMap).forEach(([id, prog]) => {
            if (!prog || typeof prog.page !== 'number' || Number(prog.ts) < weekAgo) return;
            wrapPages7d += prog.page;
            const m = metaCache.get(id) || metaStoreGet(id);
            if (m && Array.isArray(m.tags)) {
                m.tags.forEach(t => {
                    if (t.type === 'artist') wrapArtistCounts.set(t.name, (wrapArtistCounts.get(t.name) || 0) + 1);
                    else if (t.type === 'tag' && !IGNORE_DISCOVER_TAGS.has(t.name)) wrapTagCounts.set(t.name, (wrapTagCounts.get(t.name) || 0) + 1);
                });
            }
        });
        const topWrapArtists = [...wrapArtistCounts.entries()].sort((a, b) => b[1] - a[1]).slice(0, 3);
        const topWrapTags = [...wrapTagCounts.entries()].sort((a, b) => b[1] - a[1]).slice(0, 5);
        const lastExportAt = Number(backupMeta?.lastExportAt) || 0;
        const daysSinceExport = lastExportAt ? Math.floor((Date.now() - lastExportAt) / 86400000) : null;
        const lastExportLabel = !lastExportAt
            ? 'Never'
            : daysSinceExport <= 0 ? 'Today'
            : daysSinceExport === 1 ? '1 day ago'
            : `${fmtNum(daysSinceExport)} days ago`;
        const hero = [
            { icon: 'fa-book-open', label: 'In Progress', value: fmtNum(inProgress), sub: 'Galleries being read' },
            { icon: 'fa-check-circle', label: 'Completed', value: fmtNum(completed), sub: 'Finished to last page' },
            { icon: 'fa-file-alt', label: 'Pages Reached', value: fmtNum(pagesReached), sub: 'Local reading progress' },
            { icon: 'fa-fire', label: 'Streak', value: `${fmtNum(streak)}d`, sub: streak === 1 ? '1 day active' : `${fmtNum(streak)} days active` }
        ];
        const noteCount = Object.values(galleryNotesMap).filter(v => v && typeof v.note === 'string' && v.note.trim()).length;
        const topEntityCounts = new Map();
        const seenStatIds = new Set();
        const addStatMeta = (id) => {
            const sid = String(id || '');
            if (!sid || seenStatIds.has(sid)) return;
            seenStatIds.add(sid);
            const m = metaCache.get(sid) || metaStoreGet(sid);
            if (!m || !Array.isArray(m.tags)) return;
            m.tags.forEach(t => {
                if (t && t.name && (t.type === 'artist' || t.type === 'parody' || (t.type === 'tag' && !IGNORE_DISCOVER_TAGS.has(t.name)))) {
                    const key = `${t.type}:${t.name}`;
                    topEntityCounts.set(key, { type: t.type, name: t.name, count: (topEntityCounts.get(key)?.count || 0) + 1 });
                }
            });
        };
        readHistoryList.slice(0, 80).forEach(h => addStatMeta(h.id));
        favCache.forEach(fid => addStatMeta(fid));
        const topStatsTags = [...topEntityCounts.values()].sort((a, b) => b.count - a.count).slice(0, 10);

        const startOfTodayTs = new Date();
        startOfTodayTs.setHours(0, 0, 0, 0);
        let pagesToday = 0;
        Object.entries(readProgressMap).forEach(([id, prog]) => {
            if (prog && Number(prog.ts) >= startOfTodayTs.getTime()) pagesToday += Math.min(prog.page || 1, (Number(prog.total) || prog.page || 1));
        });
        const todayMins = Math.max(0, Math.round((pagesToday * nfGetAvgSecPerPage()) / 60));

        const details = [
            { icon: 'fa-heart', label: 'Favorites', value: fmtNum(favCache.size) },
            { icon: 'fa-clock', label: 'Queue', value: fmtNum(readingQueue.length) },
            { icon: 'fa-search', label: 'Saved Searches', value: fmtNum(savedCount) },
            { icon: 'fa-history', label: 'Recently Viewed', value: fmtNum(readHistoryList.length) },
            { icon: 'fa-sticky-note', label: 'Gallery Notes', value: fmtNum(noteCount) },
            { icon: 'fa-calendar-day', label: 'Most Active Day', value: escHtml(mostActiveLabel) },
            { icon: 'fa-calendar-alt', label: 'Active Days', value: fmtNum(activityByDay.size) },
            { icon: 'fa-clock-o', label: 'Reading Time Today', value: `~${fmtNum(todayMins)}m` },
            { icon: 'fa-download', label: 'Last Export', value: escHtml(lastExportLabel) },
            { icon: 'fa-database', label: 'Cached Metadata', value: fmtNum(metaIds.size) },
            { icon: 'fa-book', label: 'Known Page Counts', value: fmtNum(knownTotals) },
            { icon: 'fa-hdd', label: 'Persistent Page Counts', value: fmtNum(Object.keys(pageCountCache).length) },
            { icon: 'fa-ban', label: 'Blacklist Rules', value: fmtNum(getRawBlacklistEntries().length) }
        ];

        const heatYearHtml = (() => {
            const cells = [];
            const maxC = Math.max(1, ...[...activityByDay.values()].map(s => s.size));
            for (let offset = 181; offset >= 0; offset--) {
                const d = new Date();
                d.setHours(0, 0, 0, 0);
                d.setDate(d.getDate() - offset);
                const key = dayKey(d.getTime());
                const c = activityByDay.get(key)?.size || 0;
                const bg = c ? `background:var(--nf-accent, #ed2553);opacity:${(0.25 + (c / maxC) * 0.75).toFixed(2)}` : '';
                cells.push(`<span class="nf-heat-cell" ${bg ? `style="${bg}"` : ''} title="${key}: ${c} galler${c === 1 ? 'y' : 'ies'}"></span>`);
            }
            return `<div style="margin-top:12px;"><div style="font-size:12px;font-weight:800;color:#bbb;text-transform:uppercase;margin-bottom:6px;">Last 6 Months Activity</div><div class="nf-heatmap-grid">${cells.join('')}</div></div>`;
        })();

        overlay.innerHTML = `
            <div class="nf-modal" role="dialog" aria-modal="true" aria-labelledby="nf-stats-title" tabindex="-1">
                <div class="nf-modal-header">
                    <h2 id="nf-stats-title"><i class="fa fa-chart-bar"></i> Flow Data Summary</h2>
                    <button type="button" class="nf-modal-close" aria-label="Close"><i class="fa fa-times"></i></button>
                </div>
                <div class="nf-modal-body">
                    <div class="nf-stats-hero">
                        ${hero.map(item => `
                            <div class="nf-stat-card is-hero">
                                <div class="nf-stat-top">
                                    <span class="nf-stat-label">${item.label}</span>
                                    <span class="nf-stat-icon"><i class="fa ${item.icon}"></i></span>
                                </div>
                                <div class="nf-stat-value">${item.value}</div>
                                <div class="nf-stat-sub">${escHtml(item.sub)}</div>
                            </div>`).join('')}
                    </div>
                    <div class="nf-stats-goals">
                        <div class="nf-stats-goals-head">
                            <span><i class="fa fa-bullseye"></i> Reading Sessions</span>
                            <span class="nf-stats-goals-sub">Local activity from progress & history</span>
                        </div>
                        <div class="nf-stats-goals-cards">
                            <div class="nf-stat-card nf-goal-card">
                                <div class="nf-stat-top"><span class="nf-stat-label">Active Today</span><span class="nf-stat-icon"><i class="fa fa-sun"></i></span></div>
                                <div class="nf-stat-value" style="font-size:20px">${fmtNum(activeToday)}</div>
                                <div class="nf-stat-sub">Galleries opened/read today</div>
                                ${dailyGoal > 0 ? `<div class="nf-goal-bar"><div class="nf-goal-fill" style="width:${Math.min(100, (activeToday / dailyGoal) * 100)}%"></div></div><div class="nf-goal-meta">${fmtNum(Math.min(activeToday, dailyGoal))}/${fmtNum(dailyGoal)} daily goal</div>` : ''}
                            </div>
                            <div class="nf-stat-card nf-goal-card">
                                <div class="nf-stat-top"><span class="nf-stat-label">Active 7 Days</span><span class="nf-stat-icon"><i class="fa fa-calendar-week"></i></span></div>
                                <div class="nf-stat-value" style="font-size:20px">${fmtNum(active7d)}</div>
                                <div class="nf-stat-sub">${fmtNum(completed7d)} completed in 7 days</div>
                                ${weeklyGoal > 0 ? `<div class="nf-goal-bar"><div class="nf-goal-fill" style="width:${Math.min(100, (active7d / weeklyGoal) * 100)}%"></div></div><div class="nf-goal-meta">${fmtNum(Math.min(active7d, weeklyGoal))}/${fmtNum(weeklyGoal)} weekly goal</div>` : ''}
                            </div>
                        </div>
                        <div class="nf-goal-controls">
                            <label class="nf-goal-control"><span>Daily goal</span><input type="number" min="0" max="200" step="1" inputmode="numeric" class="nf-goal-input" data-goal-key="readingDailyGoal" value="${dailyGoal}" aria-label="Daily gallery goal"></label>
                            <label class="nf-goal-control"><span>Weekly goal</span><input type="number" min="0" max="200" step="1" inputmode="numeric" class="nf-goal-input" data-goal-key="readingWeeklyGoal" value="${weeklyGoal}" aria-label="Weekly gallery goal"></label>
                            <span class="nf-goal-hint">0 = hide goal bar</span>
                        </div>
                    </div>
                    <div class="nf-stats-grid">
                        ${details.map(item => `
                            <div class="nf-stat-card">
                                <div class="nf-stat-top">
                                    <span class="nf-stat-label">${item.label}</span>
                                    <span class="nf-stat-icon"><i class="fa ${item.icon}"></i></span>
                                </div>
                                <div class="nf-stat-value" style="font-size:18px">${item.value}</div>
                            </div>`).join('')}
                    </div>
                    ${topStatsTags.length ? `<div style="margin-top:12px;"><div style="font-size:12px;font-weight:800;color:#bbb;text-transform:uppercase;">Top Cached Artists & Tags</div><div class="nf-stats-tags">${topStatsTags.map(t => `<a class="nf-stats-tag-chip" href="/search/?q=${encodeURIComponent(`${t.type}:"${t.name}"`)}">${escHtml(t.name)} <span style="color:#888;">(${t.count})</span></a>`).join('')}</div></div>` : ''}
                    <div class="nf-wrapup-card">
            <div style="font-size:12px;font-weight:800;color:#fff;margin-bottom:4px;"><i class="fa fa-calendar-week" style="color:var(--nf-accent,#ed2553);"></i> 7-Day Reading Wrap-Up</div>
            <div style="font-size:12px;color:#b8bfd4;">${fmtNum(wrapPages7d)} pages · ${fmtNum(completed7d)} finished · ${fmtNum(streak)}d streak</div>
            ${topWrapArtists.length ? `<div class="nf-wrapup-chips">${topWrapArtists.map(([n, c]) => `<span class="nf-wrapup-chip">🎨 ${escHtml(n)} (${c})</span>`).join('')}</div>` : ''}
            ${topWrapTags.length ? `<div class="nf-wrapup-chips">${topWrapTags.map(([n, c]) => `<span class="nf-wrapup-chip">#${escHtml(n)} (${c})</span>`).join('')}</div>` : ''}
            <div style="display:flex;gap:6px;flex-wrap:wrap;margin-top:8px;">
                <button type="button" class="nf-btn nf-btn-ghost nf-copy-wrap"><i class="fa fa-copy"></i> Copy wrap</button>
                ${freezeEligible ? `<button type="button" class="nf-btn nf-btn-ghost nf-streak-freeze"><i class="fa fa-snowflake"></i> Use streak freeze (cover yesterday)</button>` : ''}
            </div>
        </div>
        ${nfRenderTasteHeatmapHtml()}
        ${heatYearHtml}
                    <p class="nf-stats-note">
                        Everything is stored locally in this browser. Use Export to keep a backup before clearing site data.
                        ${(!lastExportAt && (readingQueue.length || favCache.size || readHistoryList.length || noteCount))
                            ? '<br><span style="color:#f0c75e"><i class="fa fa-exclamation-triangle"></i> No backup export found yet.</span>'
                            : (daysSinceExport != null && daysSinceExport >= 30)
                                ? `<br><span style="color:#f0c75e"><i class="fa fa-clock"></i> Last export was ${escHtml(lastExportLabel)}. Consider exporting a fresh backup.</span>`
                                : ''}
                    </p>
                </div>
                <div class="nf-modal-footer" style="justify-content:space-between;gap:8px;flex-wrap:wrap">
                    <div class="nf-footer-actions">
                        <button type="button" class="nf-btn" id="nf-copy-debug">Copy Debug Info</button>
                    </div>
                    <div class="nf-footer-actions">
                        <button type="button" class="nf-btn nf-btn-primary" data-close>Close</button>
                    </div>
                </div>
            </div>`;

        const previousFocus = document.activeElement instanceof HTMLElement ? document.activeElement : null;
        const close = () => {
            document.removeEventListener('keydown', onKey, true);
            releaseFocusTrap();
            overlay.remove();
            setBodyScrollLock('data-summary', false);
            if (previousFocus?.isConnected) previousFocus.focus({ preventScroll: true });
        };
        const onKey = (e) => {
            if (e.key === 'Escape') {
                e.preventDefault();
                e.stopImmediatePropagation();
                close();
            }
        };

        document.body.appendChild(overlay);
        setBodyScrollLock('data-summary', true);
        document.addEventListener('keydown', onKey, true);
        const releaseFocusTrap = trapFocus(overlay.querySelector('.nf-modal'));
        overlay.querySelector('.nf-modal-close').onclick = close;
        overlay.querySelector('[data-close]').onclick = close;
        overlay.addEventListener('mousedown', (e) => { if (e.target === overlay) close(); });
        const dbgBtn = overlay.querySelector('#nf-copy-debug');
        if (dbgBtn) dbgBtn.onclick = async () => {
            const info = buildDebugInfo();
            await copyToClipboard(JSON.stringify(info, null, 2));
            flashButton(dbgBtn, '<i class="fa fa-check"></i> Copied');
        };
        const copyWrapBtn = overlay.querySelector('.nf-copy-wrap');
        if (copyWrapBtn) {
            copyWrapBtn.onclick = async () => {
                const lines = [
                    `NHentai Flow — 7-Day Wrap (${new Date().toLocaleDateString()})`,
                    `Pages reached: ${wrapPages7d} · Finished: ${completed7d} · Streak: ${streak}d`,
                    topWrapArtists.length ? `Top artists: ${topWrapArtists.map(([n, c]) => `${n} (${c})`).join(', ')}` : '',
                    topWrapTags.length ? `Top tags: ${topWrapTags.map(([n, c]) => `#${n} (${c})`).join(', ')}` : ''
                ].filter(Boolean).join('\n');
                await copyToClipboard(lines);
                flashButton(copyWrapBtn, '<i class="fa fa-check"></i> Copied');
            };
        }
        const freezeBtn = overlay.querySelector('.nf-streak-freeze');
        if (freezeBtn) {
            freezeBtn.onclick = () => {
                try { localStorage.setItem(freezeKey, yestKey); } catch (_) {}
                showToast('Streak freeze used for yesterday');
                close();
                openDataSummaryModal();
            };
        }
        overlay.querySelectorAll('.nf-goal-input').forEach(input => {
            input.addEventListener('change', () => {
                const key = input.dataset.goalKey;
                if (!key || !(key in DEFAULT_SETTINGS)) return;
                const lim = NUM_LIMITS[key] || [0, 200, 1];
                let val = parseInt(input.value, 10);
                if (!Number.isFinite(val)) val = 0;
                val = Math.min(lim[1], Math.max(lim[0], val));
                if (settings[key] === val) return;
                settings[key] = val;
                saveSettings();
                close();
                openDataSummaryModal();
            });
        });
        attachSheetSwipeDismiss(overlay.querySelector('.nf-modal'), () => overlay.querySelector('.nf-modal-body'), close);
        overlay.querySelector('.nf-modal').focus({ preventScroll: true });
    }

    function exportData() {
        flushQueue();
        flushPageCountCache();
        flushFavCacheNow();
        flushReadStorageNow();
        nfExtFlushJsonNow();
        backupMeta.lastExportAt = Date.now();
        saveBackupMeta();
        let exportedQueueSort = 'newest';
        try { exportedQueueSort = localStorage.getItem('nhentai_queue_sort') || 'newest'; } catch (_) {}
        const data = {
            version: 22,
            settings: { ...settings },
            queue: readingQueue,
            queueSort: exportedQueueSort,
            savedSearches: readJSON('nhentai_search_flow', { saved: [] }),
            favorites: readList('nhentai_flow_favs'),
            readProgress: readJSON(READ_PROGRESS_KEY, {}),
            readHistory: readList(READ_HISTORY_KEY),
            pageCounts: pageCountCache,
            galleryNotes: readJSON(GALLERY_NOTES_KEY, {}),
            queueFolders: readJSON(QUEUE_FOLDERS_KEY, {}),
            pageBookmarks: readList(PAGE_BOOKMARKS_KEY),
            galleryRatings: readJSON(GALLERY_RATINGS_KEY, {}),
            backupMeta: { lastExportAt: backupMeta.lastExportAt }
        };

        const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
        const url = URL.createObjectURL(blob);

        const a = document.createElement('a');
        const timestamp = new Date().toISOString().slice(0, 10);
        a.href = url;
        a.download = `nh-flow-backup-${timestamp}.json`;
        document.body.appendChild(a);
        a.click();

        document.body.removeChild(a);
        setTimeout(() => URL.revokeObjectURL(url), 1000);
        showToast('Backup exported');
    }

    function importData() {
        const input = document.createElement('input');
        input.type = 'file';
        input.accept = '.json,application/json';

        const isObject = value => value !== null && typeof value === 'object' && !Array.isArray(value);
        const has = (object, key) => Object.prototype.hasOwnProperty.call(object, key);

        function migrateBackup(data) {
            if (!isObject(data)) return data;
            const out = { ...data };
            const ver = Number(out.version) || 0;
            if (has(out, 'queue') && Array.isArray(out.queue)) {
                out.queue = out.queue.map(item => {
                    if (!isObject(item)) return item;
                    return {
                        ...item,
                        id: String(item.id),
                        title: typeof item.title === 'string' ? item.title : `#${item.id}`,
                        coverUrl: typeof item.coverUrl === 'string' ? item.coverUrl : '',
                        galleryUrl: typeof item.galleryUrl === 'string' ? item.galleryUrl : `${location.origin}/g/${item.id}/`,
                        pinned: item.pinned === true,
                        addedAt: Number.isFinite(item.addedAt) ? item.addedAt : Date.now()
                    };
                });
            }
            const hasAnyKnownCategory = ['settings', 'queue', 'queueSort', 'savedSearches', 'favorites', 'readProgress', 'readHistory', 'pageCounts', 'galleryNotes', 'backupMeta'].some(k => has(out, k));
            if (hasAnyKnownCategory && ver > 0 && ver < 22) {
                if (!has(out, 'galleryNotes')) out.galleryNotes = {};
                if (!has(out, 'backupMeta')) out.backupMeta = {};
            }
            if (has(out, 'galleryNotes') && isObject(out.galleryNotes)) {
                const notes = {};
                for (const [k, v] of Object.entries(out.galleryNotes)) {
                    if (!/^[1-9]\d*$/.test(String(k))) continue;
                    if (typeof v === 'string') notes[String(k)] = { note: v.slice(0, 500), ts: Date.now() };
                    else if (isObject(v) && typeof v.note === 'string') notes[String(k)] = { note: v.note.slice(0, 500), ts: Number.isFinite(v.ts) ? v.ts : Date.now() };
                }
                out.galleryNotes = notes;
            }
            if (has(out, 'readProgress') && isObject(out.readProgress)) {
                const rp = {};
                for (const [k, v] of Object.entries(out.readProgress)) {
                    if (!/^[1-9]\d*$/.test(String(k)) || !isObject(v)) continue;
                    const page = parseInt(v.page, 10);
                    if (!Number.isFinite(page) || page < 1) continue;
                    rp[String(k)] = { page, total: Number.isFinite(v.total) ? v.total : 0, ts: Number.isFinite(v.ts) ? v.ts : Date.now() };
                }
                out.readProgress = rp;
            }
            if (has(out, 'readHistory') && Array.isArray(out.readHistory)) {
                out.readHistory = out.readHistory.filter(item => isObject(item) && /^[1-9]\d*$/.test(String(item.id))).map(item => ({
                    id: String(item.id),
                    title: typeof item.title === 'string' ? item.title : `#${item.id}`,
                    coverUrl: typeof item.coverUrl === 'string' ? item.coverUrl : '',
                    galleryUrl: typeof item.galleryUrl === 'string' ? item.galleryUrl : `${location.origin}/g/${item.id}/`,
                    page: Math.max(1, parseInt(item.page, 10) || 1),
                    total: Number.isFinite(item.total) ? item.total : 0,
                    ts: Number.isFinite(item.ts) ? item.ts : Date.now()
                }));
            }
            return out;
        }

        function validate(data) {
            if (!isObject(data)) throw new Error('The file must contain a JSON object.');
            if (!['settings', 'queue', 'queueSort', 'savedSearches', 'favorites', 'readProgress', 'readHistory', 'pageCounts', 'galleryNotes', 'backupMeta'].some(key => has(data, key))) {
                throw new Error('No backup categories were found.');
            }

            if (has(data, 'settings')) {
                if (!isObject(data.settings)) throw new Error('Invalid settings.');
                for (const key of Object.keys(DEFAULT_SETTINGS)) {
                    if (!has(data.settings, key)) continue;
                    const value = data.settings[key];
                    const expected = typeof DEFAULT_SETTINGS[key];
                    if (typeof value !== expected || (expected === 'number' && !Number.isFinite(value))) {
                        throw new Error(`Invalid setting: ${key}`);
                    }
                    if (ENUM_SETTINGS[key] && !ENUM_SETTINGS[key].has(value)) {
                        throw new Error(`Invalid setting: ${key}`);
                    }
                    if (NUM_LIMITS[key]) {
                        const [min, max] = NUM_LIMITS[key];
                        if (value < min || value > max) throw new Error(`Invalid setting: ${key}`);
                    }
                }
            }

            if (has(data, 'queueSort') && !QUEUE_SORT_MODES.has(data.queueSort)) {
                throw new Error('Invalid queue sort mode.');
            }

            if (has(data, 'queue')) {
                if (
                    !Array.isArray(data.queue) ||
                    !data.queue.every(item =>
                        isObject(item) &&
                        ['string', 'number'].includes(typeof item.id) &&
                        /^[1-9]\d*$/.test(String(item.id)) &&
                        ['title', 'coverUrl', 'galleryUrl'].every(key => typeof item[key] === 'string') &&
                        (item.pinned === undefined || typeof item.pinned === 'boolean') &&
                        (item.addedAt === undefined || Number.isFinite(item.addedAt))
                    )
                ) {
                    throw new Error('Invalid reading queue.');
                }

                const badUrl = data.queue.some(item => {
                    let galleryOk = false;
                    try { galleryOk = new URL(item.galleryUrl, location.origin).origin === location.origin; } catch (e) {}
                    const coverOk = item.coverUrl === '' || safeUrl(item.coverUrl) !== '';
                    return !galleryOk || !coverOk;
                });
                if (badUrl) throw new Error('Invalid reading queue (unexpected URLs).');
            }

            if (has(data, 'savedSearches')) {
                if (
                    !isObject(data.savedSearches) ||
                    !Array.isArray(data.savedSearches.saved) ||
                    !data.savedSearches.saved.every(item => typeof item === 'string')
                ) {
                    throw new Error('Invalid saved searches.');
                }
            }

            if (has(data, 'favorites')) {
                if (!Array.isArray(data.favorites) || !data.favorites.every(id => /^[1-9]\d*$/.test(String(id)))) {
                    throw new Error('Invalid favorites.');
                }
            }

            if (has(data, 'readProgress')) {
                if (!isObject(data.readProgress)) throw new Error('Invalid reading progress.');
                for (const [key, value] of Object.entries(data.readProgress)) {
                    if (!/^[1-9]\d*$/.test(String(key)) || !isObject(value) || typeof value.page !== 'number' || !Number.isFinite(value.page) || value.page < 1) {
                        throw new Error('Invalid reading progress.');
                    }
                    if (has(value, 'total') && (!Number.isFinite(value.total) || value.total < 0)) {
                        throw new Error('Invalid reading progress.');
                    }
                    if (has(value, 'ts') && !Number.isFinite(value.ts)) {
                        throw new Error('Invalid reading progress.');
                    }
                }
            }

            if (has(data, 'readHistory')) {
                if (!Array.isArray(data.readHistory) || !data.readHistory.every(item =>
                    isObject(item) &&
                    ['string', 'number'].includes(typeof item.id) &&
                    /^[1-9]\d*$/.test(String(item.id))
                )) {
                    throw new Error('Invalid reading history.');
                }
            }

            if (has(data, 'pageCounts')) {
                if (!isObject(data.pageCounts)) throw new Error('Invalid page counts.');
                for (const [key, value] of Object.entries(data.pageCounts)) {
                    if (!/^[1-9]\d*$/.test(String(key)) || !Number.isInteger(value) || value <= 0 || value > 100000) {
                        throw new Error('Invalid page counts.');
                    }
                }
            }

            if (has(data, 'galleryNotes')) {
                if (!isObject(data.galleryNotes)) throw new Error('Invalid gallery notes.');
                for (const [key, value] of Object.entries(data.galleryNotes)) {
                    if (!/^[1-9]\d*$/.test(String(key))) throw new Error('Invalid gallery notes.');
                    const note = (typeof value === 'string') ? value : (isObject(value) && typeof value.note === 'string' ? value.note : null);
                    if (note === null || note.length > 2000) throw new Error('Invalid gallery notes.');
                    if (isObject(value) && has(value, 'ts') && !Number.isFinite(value.ts)) throw new Error('Invalid gallery notes.');
                }
            }

            if (has(data, 'backupMeta')) {
                if (!isObject(data.backupMeta)) throw new Error('Invalid backup metadata.');
                if (has(data.backupMeta, 'lastExportAt') && !Number.isFinite(data.backupMeta.lastExportAt)) {
                    throw new Error('Invalid backup metadata.');
                }
            }
        }

        function chooseMode(data) {
            return new Promise(resolve => {
                const previousFocus = document.activeElement;
                const overlay = document.createElement('div');
                overlay.className = 'nf-modal-overlay active';

                const countOf = (v) => Array.isArray(v) ? v.length : (v && typeof v === 'object' ? Object.keys(v).length : 0);
                const previewLines = [];
                if (data) {
                    if (has(data, 'queue')) previewLines.push(`Queue: ${countOf(data.queue)}`);
                    if (has(data, 'favorites')) previewLines.push(`Favorites: ${countOf(data.favorites)}`);
                    if (has(data, 'readProgress')) previewLines.push(`Reading progress: ${countOf(data.readProgress)}`);
                    if (has(data, 'readHistory')) previewLines.push(`History: ${countOf(data.readHistory)}`);
                    if (has(data, 'pageCounts')) previewLines.push(`Page counts: ${countOf(data.pageCounts)}`);
                    if (has(data, 'galleryNotes')) previewLines.push(`Gallery notes: ${countOf(data.galleryNotes)}`);
                    if (has(data, 'savedSearches')) previewLines.push(`Saved searches: ${countOf(data.savedSearches?.saved)}`);
                    if (has(data, 'settings')) previewLines.push('Settings: included');
                }
                const previewHtml = previewLines.length ? `<p style="background:#202026;border-radius:8px;padding:8px 10px;"><strong>Backup contents:</strong><br>${previewLines.join('<br>')}</p>` : '';

                overlay.innerHTML = `
                <div class="nf-modal" role="dialog" aria-modal="true" aria-labelledby="nf-import-title" tabindex="-1">
                    <div class="nf-modal-header">
                        <h2 id="nf-import-title">Import backup</h2>
                    </div>
                    <div class="nf-modal-body">
                        <p><strong>Merge:</strong> keeps current queue items and adds new ones without duplicate IDs. Imported searches, including separators and duplicates, are appended to the end. Current settings, favorites, reading progress, history, page counts, notes, and backup metadata are preserved and combined.</p>
                        <p><strong>Replace:</strong> overwrites your current queue, saved searches, settings, favorites, reading progress, history, page counts, notes, and backup metadata with the backup.</p>
                        <p><strong>Note:</strong> Merging the same file again will duplicate the imported block of saved searches.</p>
                        ${previewHtml}
                    </div>
                    <div class="nf-modal-footer" style="justify-content:end">
                        <div class="nf-footer-actions" style="flex-wrap:wrap">
                            <button type="button" class="nf-btn nf-btn-ghost" data-mode="cancel">Cancel</button>
                            <button type="button" class="nf-btn" data-mode="replace">Replace</button>
                            <button type="button" class="nf-btn nf-btn-primary" data-mode="merge">Merge</button>
                        </div>
                    </div>
                </div>
                `;

                function finish(mode) {
                    document.removeEventListener('keydown', onKey, true);
                    setBodyScrollLock('import-modal', false);
                    overlay.remove();
                    if (previousFocus && previousFocus.isConnected) previousFocus.focus({ preventScroll: true });
                    resolve(mode);
                }

                function onKey(event) {
                    if (event.key === 'Escape') {
                        event.preventDefault();
                        event.stopImmediatePropagation();
                        finish('cancel');
                    } else if (event.key === 'Tab') {
                        const buttons = [...overlay.querySelectorAll('button')];
                        const index = buttons.indexOf(document.activeElement);
                        const next = event.shiftKey
                            ? (index <= 0 ? buttons.length - 1 : index - 1)
                            : (index + 1) % buttons.length;
                        event.preventDefault();
                        event.stopImmediatePropagation();
                        buttons[next].focus();
                    }
                }

                overlay.querySelectorAll('[data-mode]').forEach(button => {
                    button.onclick = () => finish(button.dataset.mode);
                });
                overlay.addEventListener('mousedown', event => { if (event.target === overlay) finish('cancel'); });

                document.addEventListener('keydown', onKey, true);
                document.body.appendChild(overlay);
                setBodyScrollLock('import-modal', true);
                attachSheetSwipeDismiss(overlay.querySelector('.nf-modal'), () => overlay.querySelector('.nf-modal-body'), () => finish('cancel'));
                overlay.querySelector('[data-mode="merge"]').focus();
            });
        }

        input.onchange = async () => {
            const file = input.files[0];
            if (!file) return;

            let data;
            try {
                data = migrateBackup(JSON.parse(await file.text()));
                validate(data);
            } catch (error) {
                showToast(`Failed to read backup: ${error.message}`, 3500);
                return;
            }

            const mode = await chooseMode(data);
            if (mode === 'cancel') return;

            const merge = mode === 'merge';
            const updates = new Map();
            const importedFavIds = has(data, 'favorites')
                ? data.favorites.map(id => String(id))
                : null;

            if (has(data, 'settings')) {
                const current = readJSON('nhentai_flow_settings', {});
                const imported = data.settings;
                const result = {};
                for (const key of Object.keys(DEFAULT_SETTINGS)) {
                    if (merge && isObject(current) && has(current, key)) result[key] = current[key];
                    else if (has(imported, key)) result[key] = imported[key];
                }
                updates.set('nhentai_flow_settings', loadSettings(result));
            }

            if (has(data, 'queue')) {
                let queue = data.queue;
                if (merge) {
                    queue = [...readingQueue];
                    const ids = new Set(queue.map(item => String(item.id)));
                    for (const item of data.queue) {
                        const id = String(item.id);
                        if (!ids.has(id)) {
                            queue.push(item);
                            ids.add(id);
                        }
                    }
                }
                updates.set('nhentai_queue_v1', queue);
            }

            if (has(data, 'queueSort') && typeof data.queueSort === 'string') {
                const currentSort = localStorage.getItem('nhentai_queue_sort');
                if (!merge || !currentSort || !QUEUE_SORT_MODES.has(currentSort)) {
                    updates.set('nhentai_queue_sort', data.queueSort);
                }
            }

            if (importedFavIds) {
                const favIds = merge
                    ? [...new Set([...favCache].map(String).concat(importedFavIds))]
                    : importedFavIds;
                updates.set('nhentai_flow_favs', favIds);
            }

            if (has(data, 'savedSearches')) {
                const current = readJSON('nhentai_search_flow', { saved: [] });
                const saved = isObject(current) && Array.isArray(current.saved) ? current.saved : [];
                updates.set('nhentai_search_flow', {
                    saved: merge ? [...saved, ...data.savedSearches.saved] : [...data.savedSearches.saved]
                });
            }

            if (has(data, 'readProgress') && isObject(data.readProgress)) {
                const base = merge ? Object.assign({}, readProgressMap) : {};
                for (const [k, v] of Object.entries(data.readProgress)) {
                    if (/^[1-9]\d*$/.test(k) && isObject(v) && typeof v.page === 'number' && v.page >= 1) {
                        const prev = base[k];
                        if (!prev || (v.ts || 0) >= (prev.ts || 0)) {
                            base[k] = { page: v.page, total: Number(v.total) || 0, ts: Number(v.ts) || Date.now() };
                        }
                    }
                }
                const trimmed = Object.entries(base)
                    .sort((a, b) => (b[1]?.ts || 0) - (a[1]?.ts || 0))
                    .slice(0, READ_PROGRESS_MAX);
                updates.set(READ_PROGRESS_KEY, Object.fromEntries(trimmed));
            }

            if (has(data, 'readHistory') && Array.isArray(data.readHistory)) {
                const base = merge ? [...readHistoryList] : [];
                const seen = new Set(base.map(item => String(item.id)));
                for (const item of data.readHistory) {
                    if (isObject(item) && /^[1-9]\d*$/.test(String(item.id)) && !seen.has(String(item.id))) {
                        seen.add(String(item.id));
                        base.push({
                            id: String(item.id),
                            title: typeof item.title === 'string' ? item.title : `#${item.id}`,
                            coverUrl: typeof item.coverUrl === 'string' ? safeUrl(item.coverUrl) : '',
                            galleryUrl: `${location.origin}/g/${item.id}/`,
                            page: Math.max(1, parseInt(item.page, 10) || 1),
                            total: Math.max(0, parseInt(item.total, 10) || 0),
                            ts: Number(item.ts) || Date.now()
                        });
                    }
                }
                updates.set(READ_HISTORY_KEY, base.slice(0, READ_HISTORY_MAX));
            }

            if (has(data, 'pageCounts')) {
                const base = merge ? { ...pageCountCache } : {};
                for (const [key, value] of Object.entries(data.pageCounts)) {
                    if (/^[1-9]\d*$/.test(String(key)) && Number.isInteger(value) && value > 0) {
                        base[String(key)] = value;
                    }
                }
                const entries = Object.entries(base).slice(-PAGE_COUNT_CACHE_MAX);
                updates.set(PAGE_COUNT_CACHE_KEY, Object.fromEntries(entries));
            }

            if (has(data, 'galleryNotes') && isObject(data.galleryNotes)) {
                const base = merge ? { ...galleryNotesMap } : {};
                for (const [key, value] of Object.entries(data.galleryNotes)) {
                    if (!/^[1-9]\d*$/.test(String(key))) continue;
                    const note = typeof value === 'string' ? value : (isObject(value) ? value.note : '');
                    const ts = isObject(value) && Number.isFinite(value.ts) ? value.ts : Date.now();
                    const clean = String(note || '').slice(0, 500).trim();
                    if (!clean) continue;
                    const prev = base[key];
                    if (!prev || ts >= (Number(prev.ts) || 0)) base[key] = { note: clean, ts };
                }
                const entries = Object.entries(base)
                    .filter(([, v]) => v && typeof v.note === 'string' && v.note.trim())
                    .sort((a, b) => (b[1]?.ts || 0) - (a[1]?.ts || 0))
                    .slice(0, GALLERY_NOTES_MAX);
                updates.set(GALLERY_NOTES_KEY, Object.fromEntries(entries));
            }

            if (has(data, 'queueFolders') && isObject(data.queueFolders)) {
                const base = merge ? { ...queueFoldersMap } : {};
                for (const [k, v] of Object.entries(data.queueFolders)) {
                    if (/^[1-9]\d*$/.test(String(k)) && typeof v === 'string' && v.trim()) {
                        base[String(k)] = v.trim().slice(0, 32);
                    }
                }
                updates.set(QUEUE_FOLDERS_KEY, base);
            }

            if (has(data, 'pageBookmarks') && Array.isArray(data.pageBookmarks)) {
                const base = merge ? [...pageBookmarksList] : [];
                const seen = new Set(base.map(b => `${b?.id}:${b?.page}`));
                data.pageBookmarks.forEach(b => {
                    if (!isObject(b) || !/^[1-9]\d*$/.test(String(b.id))) return;
                    const pg = parseInt(b.page, 10);
                    if (!Number.isFinite(pg) || pg < 1) return;
                    const key = `${b.id}:${pg}`;
                    if (!seen.has(key)) {
                        seen.add(key);
                        base.push({ id: String(b.id), page: pg, total: Number.isFinite(b.total) ? b.total : 0, title: typeof b.title === 'string' ? b.title : `#${b.id}`, coverUrl: typeof b.coverUrl === 'string' ? b.coverUrl : '', ts: Number.isFinite(b.ts) ? b.ts : Date.now() });
                    }
                });
                updates.set(PAGE_BOOKMARKS_KEY, base.slice(0, 300));
            }

            if (has(data, 'galleryRatings') && isObject(data.galleryRatings)) {
                const base = merge ? { ...galleryRatingsMap } : {};
                for (const [k, v] of Object.entries(data.galleryRatings)) {
                    const r = parseInt(v, 10);
                    if (/^[1-9]\d*$/.test(String(k)) && Number.isInteger(r) && r >= 1 && r <= 5) {
                        base[String(k)] = r;
                    }
                }
                updates.set(GALLERY_RATINGS_KEY, base);
            }

            if (has(data, 'backupMeta') && isObject(data.backupMeta)) {
                const base = merge ? { ...backupMeta } : {};
                if (Number.isFinite(data.backupMeta.lastExportAt)) {
                    base.lastExportAt = Math.max(Number(base.lastExportAt) || 0, Number(data.backupMeta.lastExportAt));
                }
                updates.set(BACKUP_META_KEY, base);
            }

            const previous = new Map();
            const written = [];

            try {
                for (const key of updates.keys()) previous.set(key, localStorage.getItem(key));
                for (const [key, value] of updates) {
                    const serialized = key === 'nhentai_queue_sort' ? value : JSON.stringify(value);
                    localStorage.setItem(key, serialized);
                    written.push(key);
                }
            } catch (error) {
                let restored = true;
                for (const key of written.reverse()) {
                    try {
                        const oldValue = previous.get(key);
                        if (oldValue === null) localStorage.removeItem(key);
                        else localStorage.setItem(key, oldValue);
                    } catch {
                        restored = false;
                    }
                }
                alert(restored
                    ? 'Failed to save the backup. Your previous data has been preserved.'
                    : 'Import failed, and some previous data could not be restored.');
                return;
            }

            if (updates.has('nhentai_flow_favs')) {
                clearTimeout(nfFavSaveTimer);
                nfFavSaveTimer = null;
                nfFavDirty = false;
                favCache = new Set(updates.get('nhentai_flow_favs'));
            }

            if (updates.has('nhentai_queue_v1')) {
                clearTimeout(saveQueueTimeout);
                queueDirty = false;
                readingQueue = updates.get('nhentai_queue_v1');
                rebuildQueueSet();
            }
            if (updates.has(QUEUE_FOLDERS_KEY)) {
                queueFoldersMap = updates.get(QUEUE_FOLDERS_KEY);
            }
            if (updates.has(PAGE_BOOKMARKS_KEY)) {
                pageBookmarksList = updates.get(PAGE_BOOKMARKS_KEY);
            }
            if (updates.has(GALLERY_RATINGS_KEY)) {
                galleryRatingsMap = updates.get(GALLERY_RATINGS_KEY);
            }

            if (updates.has(PAGE_COUNT_CACHE_KEY)) {
                clearTimeout(savePageCountTimer);
                savePageCountTimer = null;
                pageCountCache = updates.get(PAGE_COUNT_CACHE_KEY);
                pageCountDirty = false;
            }

            showToast('Backup imported! Reloading...');
            setTimeout(() => window.location.reload(), 650);
        };

        input.click();
    }

    // ==========================================================================
    // 14. SETTINGS MENU UI
    // ==========================================================================

    function initSettingsMenu() {
        if (!document.body) return;
        const existing = document.getElementById('nf-settings-btn');
        const nav =
            document.querySelector(SEL.navRight) ||
            document.querySelector('nav ul.menu:last-of-type') ||
            document.querySelector('nav .menu') ||
            document.querySelector('header nav .flex:last-child') ||
            document.querySelector('nav');

        if (existing) {
            if (existing.dataset.nfFallback === '1' && nav) {
                existing.remove();
            } else {
                return;
            }
        }

        if (nav && (nav.tagName === 'UL' || nav.classList.contains('menu'))) {
            const li = document.createElement('li');
            li.id = 'nf-settings-btn';
            li.innerHTML = `<a href="javascript:void(0)"><i class="fa fa-cog"></i> Flow</a>`;
            li.onclick = (e) => {
                e.preventDefault();
                openSettingsModal();
            };
            nav.prepend(li);
        } else if (nav) {
            const btn = document.createElement('button');
            btn.id = 'nf-settings-btn';
            btn.type = 'button';
            btn.style.cssText = 'display:inline-flex;align-items:center;gap:6px;background:transparent;border:none;color:inherit;font:inherit;font-weight:700;padding:0 10px;cursor:pointer;';
            btn.innerHTML = `<i class="fa fa-cog"></i><span>Flow</span>`;
            btn.onclick = (e) => {
                e.preventDefault();
                e.stopPropagation();
                openSettingsModal();
            };
            nav.prepend(btn);
        } else {
            const btn = document.createElement('button');
            btn.id = 'nf-settings-btn';
            btn.dataset.nfFallback = '1';
            btn.type = 'button';
            btn.style.cssText = 'position:fixed;bottom:14px;left:14px;z-index:9998;display:inline-flex;align-items:center;gap:6px;background:#262626;color:#eaeaea;border:1px solid #444;border-radius:999px;padding:7px 12px;font-size:12px;font-weight:700;cursor:pointer;box-shadow:0 4px 14px rgba(0,0,0,0.5);';
            btn.innerHTML = `<i class="fa fa-cog"></i><span>Flow</span>`;
            btn.onclick = (e) => {
                e.preventDefault();
                e.stopPropagation();
                openSettingsModal();
            };
            document.body.appendChild(btn);
        }
        try { nfSyncBackupAgeDot(); } catch (_) {}
    }

    const SETTINGS_UI = [
        { title: 'Navigation & Paging', key: 'nav', group: 'Browsing & Cards', icon: 'fa-compass', color: '#3b82f6', sub: 'Scroll paging, inline load more, back to top', items: [
            ['smartNav', 'Scroll to next page', 'Keep scrolling (or swipe up) at the bottom of a page to go to the next one.'],
            { range: 'smartNavScroll', depends: 'smartNav', name: 'Scroll distance', desc: 'How much to keep scrolling with the mouse wheel before the page changes.', fmt: v => `≈ ${Math.round(v / 100)} wheel clicks` },
            { range: 'smartNavSwipe', depends: 'smartNav', name: 'Swipe distance', desc: 'How far to drag up on a touch screen before the page changes.', fmt: v => `${v} px` },
            ['paginationRight', 'Pagination on the right', 'Put the side pagination on the right instead of the left.'],
            ['rememberListingScroll', 'Remember scroll position on Back', 'Restore your scroll spot when returning to listing or search pages.'],
            ['enableInlineLoadMore', 'Inline Load Next Page button', 'Append the next page of cards inline on listing and search pages without reloading.'],
            ['enableBackToTop', 'Floating Back to Top button', 'Show a quick scroll-to-top button after scrolling down listing pages.'],
            ['openInNewTab', 'Open in new tab', 'Open gallery cards and queue items in a new tab instead of navigating away.']
        ]},
        { title: 'Cards & Visuals', key: 'cards', group: 'Browsing & Cards', icon: 'fa-th-large', color: '#ec4899', sub: 'Badges, clean titles, previews, accent theme', items: [
            { select: 'accentTheme', name: 'Flow accent color theme', desc: 'Customize the highlight color used across Flow controls.', options: [
                ['pink', 'Crimson Pink (Default)'],
                ['purple', 'Royal Purple'],
                ['cyan', 'Electric Cyan'],
                ['emerald', 'Emerald Green'],
                ['amber', 'Warm Amber']
            ]},
            ['cleanCardTitles', 'Clean card titles', 'Strip [Artist], (Parody), (Event), [Language], and credit tags from card captions for cleaner mobile reading.'],
            ['previewNav', 'Card page flipping', "Flip through a gallery's pages directly on its card."],
            ['touchPreview', 'Touch preview', 'On touch screens, tap a card to reveal controls and swipe horizontally to flip pages.'],
            ['showTagOverlay', 'Tag overlay', 'Click TAGS on a card to see its tags.'],
            ['showPageCount', 'Page count badge', 'Show page counts on cards. Tap a card once to reveal its controls and load its count.'],
            ['autoPageCount', 'Auto-load page counts', 'Fetch page counts before you tap a card. Off loads them only after the reveal tap.'],
            ['showLanguageBadge', 'Language badge (EN/JP/CN)', 'Display a small language badge on cards using built-in tag data.'],
            ['showCodeCopyPill', 'One-tap #ID copy pill', 'Show a compact #123456 pill on cards to copy the code with one tap.'],
            ['showReadTimeEstimate', 'Estimated read-time badges', 'Show ~Xm read-time estimates on cards based on your personal pace.'],
            ['showTagAffinityBadge', 'Smart Tag Affinity match badges', 'Show % match pills on cards based on your favorites, ratings, and history.'],
            ['detectDuplicateCards', 'Smart Duplicate / Re-Upload detector', 'Show a Dup pill on visible grid cards that share the same normalized title & chapter.'],
            ['showSimilarBadge', 'Flag similar already-read galleries', 'Show a Similar badge on cards matching titles you have already read.'],
            ['showCardSeriesPill', 'Card "Series" match indicator pill', 'Mark grid cards that match a series already in your Queue or History.'],
            ['enableCardQuickPeek', 'Mobile Card Quick-Peek sheet', 'Show a compact info button on cards to peek full title, notes, and quick actions.'],
            ['highlightVisited', 'Highlight visited', 'Mark galleries you have already opened.'],
            ['enableContextMenu', 'Context menu', 'Right-click (or long-press on touch) a card for quick actions.'],
            ['enableHaptics', 'Mobile haptic vibration', 'Subtle vibration feedback on page flips, bookmarks, and queue actions.'],
            { select: 'hapticStrength', depends: 'enableHaptics', name: 'Haptic strength', desc: 'Length multiplier for vibration feedback.', options: [['light', 'Light'], ['strong', 'Strong']] },
            { select: 'cardCaptionScale', name: 'Card caption text size', desc: 'Size of gallery card titles on listing grids.', options: [['s', 'Small'], ['m', 'Normal'], ['l', 'Large']] }
        ]},
        { title: 'Gallery Page & Series', key: 'gallery', group: 'Browsing & Cards', icon: 'fa-palette', color: '#f43f5e', sub: 'Artist strip, chapter auto-linker, tag select', items: [
            ['showArtistWorksStrip', 'Gallery "More by This Artist" strip', 'Show a horizontal shelf of other works by the same artist on gallery pages.'],
            ['showParodyWorksStrip', 'Gallery "More in Parody / Character" strip', 'Show a horizontal shelf of related works for the gallery\'s main parody or character.'],
            ['enableSeriesAutoLink', 'Series & Chapter Auto-Linker', 'Search nhentai for next chapters/parts on gallery pages and the reader end prompt.'],
            ['enableTagSelect', 'Tag Select', 'Build a search by clicking tags on a gallery page.']
        ]},
        { title: 'Reader Controls & Gestures', key: 'rctrl', group: 'Reader', icon: 'fa-hand-pointer', color: '#f59e0b', sub: 'Tap zones, swipes, edge skip, loupe, gesture pad', items: [
            { select: 'readerTapDirection', name: 'Reader tap & swipe direction', desc: 'Choose standard left-to-right or manga right-to-left page turning.', options: [
                ['ltr', 'Left = Prev / Right = Next (LTR)'],
                ['rtl', 'Left = Next / Right = Prev (Manga RTL)']
            ]},
            { select: 'readerTapPreset', name: 'Tap-zone handedness preset', desc: 'Override edge tap behavior for one-handed or left-handed thumb reading.', options: [
                ['default', 'Standard (Follows LTR / RTL)'],
                ['left-handed', 'Left-Handed Swap'],
                ['one-handed-next', 'One-Handed (Both Edges = Next)']
            ]},
            { range: 'readerTapZonePct', name: 'Left/right tap-zone width', desc: 'Percentage of screen edge that flips pages when tapped.', fmt: v => `${v}%` },
            ['readerSwipe', 'Horizontal swipe turn + pull-next', 'Swipe left/right in reader to flip pages, and swipe past the last page to jump to Next in Queue.'],
            ['readerSwipeDownExit', 'Swipe down at top to exit reader', 'Swipe down from the top of a reader page to return to the gallery overview.'],
            { range: 'readerDoubleTapEdgeSkip', name: 'Double-tap edge skip (pages)', desc: 'Double-tap left/right edges in single-page mode to jump N pages total (0 = off).', fmt: v => v ? `${v} pages` : 'Off' },
            ['readerHoldSpeedScroll', 'Hold-to-flip & auto-scroll pause', 'Hold left/right edges to rapid-flip pages, or hold in Long-Strip auto-scroll to pause.'],
            ['readerMagnifierLoupe', 'Magnifier Loupe (hold center)', 'Touch-and-hold the center of a reader page for a 2.5x zoom lens.'],
            ['readerDoubleTapTheater', 'Double-tap center for theater mode', 'Double-tap the center of a reader page on touch screens to toggle fullscreen/theater mode.'],
            ['readerDoubleTapZoom', 'Double-tap center for 2x zoom', 'Double-tap the center of a reader page to zoom 2x on your tap point.'],
            { select: 'readerDoubleTapCenter', name: 'Double-tap center action', desc: 'What double-tapping the page center does. Overrides the theater/zoom toggles above when set to Bookmark or Tags.', options: [['theater', 'Theater mode'], ['zoom', '2x Zoom'], ['bookmark', 'Toggle bookmark'], ['tags', 'Show gallery tags']] },
            ['enableTapZoneGhost', 'Tap-zone ghost overlay', 'Hold near a screen edge in the reader to briefly highlight the tap zones.'],
            { range: 'longPressMs', name: 'Long-press duration', desc: 'How long a touch-and-hold counts as a long-press (drag activation, zone ghost).', fmt: v => `${v}ms` },
            ['readerSafeExitConfirm', 'Confirm exit on long unfinished galleries', 'Prompt before backing out of an unfinished 50+ page gallery in the reader.'],
            ['readerSingleTapTheaterToggle', 'Single-tap center exits theater', 'When in fullscreen/theater mode, tapping the center toggles bars instead of only showing the exit icon.'],
            ['readerTwoFingerBookmark', 'Two-finger tap to bookmark', 'Tap with two fingers anywhere in the reader to toggle a bookmark on the current page.'],
            ['readerBrightnessSwipe', 'Left-edge vertical brightness swipe', 'Slide up/down on the left edge in the reader to adjust brightness dimmer.'],
            ['enableGesturePad', 'Floating 4-way thumb gesture pad', 'Show a draggable corner pad for one-handed swipe macros.'],
            { select: 'gesturePadUp', depends: 'enableGesturePad', name: 'Gesture Pad: Swipe Up', desc: 'Action for swiping up on the thumb pad.', options: [['top', 'Scroll to Top'], ['bottom', 'Scroll to Bottom'], ['prev', 'Previous Page'], ['next', 'Next Page'], ['fullscreen', 'Toggle Fullscreen'], ['bookmark', 'Bookmark Page'], ['tags', 'Show Tags'], ['none', 'None']] },
            { select: 'gesturePadDown', depends: 'enableGesturePad', name: 'Gesture Pad: Swipe Down', desc: 'Action for swiping down on the thumb pad.', options: [['bottom', 'Scroll to Bottom'], ['top', 'Scroll to Top'], ['prev', 'Previous Page'], ['next', 'Next Page'], ['fullscreen', 'Toggle Fullscreen'], ['bookmark', 'Bookmark Page'], ['tags', 'Show Tags'], ['none', 'None']] },
            { select: 'gesturePadLeft', depends: 'enableGesturePad', name: 'Gesture Pad: Swipe Left', desc: 'Action for swiping left on the thumb pad.', options: [['prev', 'Previous Page / Back'], ['next', 'Next Page'], ['top', 'Scroll to Top'], ['bottom', 'Scroll to Bottom'], ['fullscreen', 'Toggle Fullscreen'], ['bookmark', 'Bookmark Page'], ['tags', 'Show Tags'], ['none', 'None']] },
            { select: 'gesturePadRight', depends: 'enableGesturePad', name: 'Gesture Pad: Swipe Right', desc: 'Action for swiping right on the thumb pad.', options: [['next', 'Next Page'], ['prev', 'Previous Page / Back'], ['top', 'Scroll to Top'], ['bottom', 'Scroll to Bottom'], ['fullscreen', 'Toggle Fullscreen'], ['bookmark', 'Bookmark Page'], ['tags', 'Show Tags'], ['none', 'None']] }
        ]},
        { title: 'Reader Display & Fit', key: 'rdisp', group: 'Reader', icon: 'fa-book-open', color: '#8b5cf6', sub: 'Fit mode, orientation profiles, AMOLED, brightness', items: [
            { select: 'readerFitMode', name: 'Reader image fit mode', desc: 'Control how reader images scale to your screen (shortcut: Z).', options: [
                ['default', 'Auto (Site Default)'],
                ['fit-height', 'Fit Height (Full Page)'],
                ['fit-width', 'Fit Width'],
                ['original', 'Original Size (1:1)']
            ]},
            ['readerOrientationProfiles', 'Orientation-specific reader fit', 'Auto-switch fit mode when rotating between portrait and landscape.'],
            { select: 'readerPortraitFit', depends: 'readerOrientationProfiles', name: 'Portrait fit mode', desc: 'Reader fit mode when screen is taller than wide.', options: [['width', 'Fit Width'], ['height', 'Fit Height'], ['original', 'Original Size']] },
            { select: 'readerLandscapeFit', depends: 'readerOrientationProfiles', name: 'Landscape fit mode', desc: 'Reader fit mode when screen is wider than tall.', options: [['height', 'Fit Height'], ['width', 'Fit Width'], ['original', 'Original Size']] },
            { range: 'readerMaxWidthPct', name: 'Reader max image width', desc: 'Limit maximum reader image width on wide/tablet screens.', fmt: v => `${v}%` },
            ['readerAmoledBlack', 'AMOLED true-black background', 'Use pure #000000 behind reader pages for OLED displays.'],
            { select: 'readerColorFilter', name: 'Reader image color filter', desc: 'Apply an optional visual filter to reader pages.', options: [
                ['none', 'None (Original)'],
                ['grayscale', 'Grayscale'],
                ['sepia', 'Warm Sepia'],
                ['soft-contrast', 'Soft Contrast']
            ]},
            { range: 'readerBrightness', name: 'Reader screen brightness', desc: 'Dim white manga pages below your device minimum brightness at night.', fmt: v => `${v}%` },
            ['readerNightDimEnabled', 'Night-schedule auto-dim & warmth', 'Automatically dim and warm reader pages during night hours.'],
            { range: 'readerNightStartHour', depends: 'readerNightDimEnabled', name: 'Night schedule start hour', desc: '24h hour when night dimming begins.', fmt: v => `${v}:00` },
            { range: 'readerNightEndHour', depends: 'readerNightDimEnabled', name: 'Night schedule end hour', desc: '24h hour when night dimming ends.', fmt: v => `${v}:00` },
            { range: 'readerNightBrightness', depends: 'readerNightDimEnabled', name: 'Night schedule brightness', desc: 'Brightness level applied during night hours.', fmt: v => `${v}%` },
            ['readerAmbientTint', 'Ambient letterbox edge tint', 'Tint reader background subtly from page corner colors.'],
            ['enableReaderProgressBar', 'Top-edge thin progress bar', 'Show a 2px progress line at the top edge of the screen while reading.'],
            ['showReaderRemainingTime', 'Reader remaining-time HUD', 'Show an auto-hiding ~Xm left pill in the reader based on your personal pace.'],
            ['enableReaderWakeLock', 'Keep screen awake while reading', 'Prevent your phone screen from dimming or locking on reader pages.'],
            ['enableSaveDataLean', 'Auto-lean on Save-Data / low battery', 'When the browser reports Save-Data/metered connection or battery below 20%, temporarily disable WebGL sharpen, auto-crop, ambient tint and page preloading for this session.']
        ]},
        { title: 'Long-Strip & Image Pro', key: 'rpro', group: 'Reader', icon: 'fa-magic', color: '#a855f7', sub: 'Long-strip, spread, GPU sharpen, auto-crop, OCR', items: [
            ['readerLongStrip', 'Vertical Long-Strip mode', 'Stack remaining pages vertically inside the reader so you can scroll straight through.'],
            ['readerStripPageDividers', 'Long-Strip page dividers', 'Show subtle Page X / Y dividers between stacked pages in Long-Strip mode.'],
            { range: 'readerLongStripGap', name: 'Long-Strip page gap', desc: 'Vertical spacing between pages in Long-Strip mode.', fmt: v => `${v}px` },
            { range: 'longStripAutoScrollSpeed', name: 'Long-Strip auto-scroll speed', desc: '1 = Slow, 2 = Medium, 3 = Fast when smooth Scroll is active.', fmt: v => ['Slow', 'Medium', 'Fast'][v - 1] || `${v}` },
            ['readerSpreadMode', 'Double-page Spread mode (Landscape)', 'Show two pages side-by-side on wide landscape screens.'],
            ['readerAutoSkipCover', 'Auto-skip cover page (start on p.2)', 'Jump unread galleries straight from page 1 to page 2.'],
            { range: 'readerPreloadCount', name: 'Reader preload pages ahead', desc: 'How many upcoming pages to preload in the background while reading.', fmt: v => `${v} pg` },
            { range: 'readerAutoAdvanceSec', name: 'Reader auto-advance interval', desc: 'Seconds per page when Auto-Advance is active in the reader bar.', fmt: v => `${v}s` },
            { range: 'readerSleepTimerMin', name: 'Reader sleep timer (minutes)', desc: 'Stop Auto-Advance and Long-Strip auto-scroll after this many minutes and dim the page (0 = off).', fmt: v => v ? `${v}m` : 'Off' },
            ['readerEndPrompt', 'Final-page next gallery prompt', 'Show an auto-advance card on the final page to jump to the Next in Queue or a Random Favorite.'],
            { range: 'readerNextChapterAutoSec', depends: 'readerEndPrompt', name: 'Next-Chapter auto-advance (sec)', desc: 'Countdown seconds to auto-open the linked Next Chapter on final page (0 = off).', fmt: v => v ? `${v}s` : 'Off' },
            ['readerWebglSharpen', 'WebGL real-time sharpening', 'Apply a GPU unsharp-mask sharpen pass to reader pages (when CORS permits).'],
            ['readerAutoCrop', 'Auto-crop white/black margins', 'Trim uniform scanner borders in the reader automatically.'],
            ['readerSplitWide', 'Auto-split wide landscape scans', 'Split wide double-page spreads into left/right halves on portrait phones.'],
            { text: 'translateApiUrl', name: 'Bubble Translate API URL', desc: 'Optional LibreTranslate / OpenAI-compatible endpoint for Tap-to-Translate.', placeholder: 'https://libretranslate.com/translate' },
            { text: 'translateApiKey', name: 'Bubble Translate API Key', desc: 'Optional API key for your translation endpoint.', placeholder: 'Optional key' },
            { text: 'translateTargetLang', name: 'Bubble Translate target language', desc: '2-letter target language code (e.g. en, es, ja).', placeholder: 'en' }
        ]},
        { title: 'Queue & Reading Log', key: 'queue', group: 'Queue, Search & Filters', icon: 'fa-layer-group', color: '#10b981', sub: 'Queue, resume memory, continue shelf, history', items: [
            ['enableQueue', 'Reading queue', 'Add galleries to a queue and read them in order.'],
            { toggle: 'autoRemoveCompletedQueue', depends: 'enableQueue', name: 'Auto-remove completed from queue', desc: 'Automatically remove a gallery from your queue when you reach its final page.' },
            ['queueClusterSeries', 'Cluster series in Queue', 'Group multi-part/volume entries together in the Queue modal.'],
            { text: 'autoFolderRules', name: 'Auto-folder rules', desc: 'Format: tag=Folder; tag2=Folder2 (auto-sorts newly queued items).', placeholder: 'wholesome=Top Picks; long=Read Later' },
            ['enableReadProgress', 'Continue reading memory', 'Remember the last page viewed per gallery and show a Resume button/badge.'],
            ['directResumeOnTap', 'Direct resume on card tap', 'Tapping an in-progress gallery card jumps straight to your saved page.'],
            { toggle: 'enableContinueShelf', depends: 'enableReadProgress', name: 'Continue reading shelf', desc: 'Show a compact row of in-progress galleries above listing grids.' },
            ['enableReadHistory', 'Recently viewed log', 'Keep a local log of recently opened galleries accessible from the queue dock.'],
            ['enableSpoilerShield', 'Spoiler shield for queue sequels', 'Blur covers/titles of later series chapters in queue & shelf until earlier chapters are finished. Tap a shielded item to reveal it.'],
            ['enableBreakReminder', 'Reading break reminder', 'At 75% of your daily goal, offer a one-tap "bookmark & exit" break reminder in the reader.'],
            ['enableLeftHandDock', 'Left-handed queue dock', 'Move the queue dock (and default gesture pad position) to the left side of the screen.']
        ]},
        { title: 'Search & Blacklist', key: 'filters', group: 'Queue, Search & Filters', icon: 'fa-filter', color: '#ef4444', sub: 'Saved search, quick-filter, page limits, blacklist', items: [
            ['enableSavedSearch', 'Saved searches', 'Keep favorite searches one click away under the search bar.'],
            ['enableRecentSearchChips', 'Recent search history chips', 'Show your last 10 searches as tappable chips under the search bar.'],
            ['enableSearchQueryChips', 'Search query tag chips', 'Show tappable include/exclude/remove tag chips on search result pages.'],
            ['enableGridQuickFilter', 'Grid instant quick-filter bar', 'Show a compact filter bar above listing grids to filter loaded cards by keyword, pages, or status.'],
            ['enableStandaloneHideRead', '1-tap "Hide Read" pill', 'Show a dedicated Hide Read pill beside the Quick Filter button.'],
            ['enableWatchlistBadge', 'Background Watchlist update dot', 'Check saved Watchlist queries every few hours and show a dot when new uploads match.'],
            { text: 'defaultSearchSuffix', name: 'Default search suffix', desc: 'Automatically append these terms whenever submitting from the search bar.', placeholder: 'e.g. english -gore' },
            { range: 'globalMinPages', name: 'Global minimum page count', desc: 'Dim cards on all grids with fewer pages than this (0 = off).', fmt: v => v ? `${v}p` : 'Off' },
            { range: 'globalMaxPages', name: 'Global maximum page count', desc: 'Dim cards on all grids with more pages than this (0 = off).', fmt: v => v ? `${v}p` : 'Off' },
            ['enableBlacklist', 'Card blacklist filter', 'Dim or hide gallery cards matching blocked words or tags (supports artist:name, tag:name, title:word).'],
            { select: 'blacklistMode', depends: 'enableBlacklist', name: 'Blacklist action', desc: 'Choose whether matching cards are dimmed or hidden.', options: [
                ['dim', 'Dim matching cards'],
                ['hide', 'Hide matching cards']
            ]},
            { toggle: 'blacklistPlaceholderReveal', depends: 'enableBlacklist', name: 'Show placeholder on hidden cards', desc: 'Replace hidden cards with a tap-to-reveal placeholder instead of collapsing the grid slot.' },
            { custom: 'blacklistRules', depends: 'enableBlacklist', name: 'Blocked terms / tags', desc: 'Add rules with a type and term. One-tap block buttons on tags add rules automatically.' }
        ]},
        { title: 'Privacy & Stealth', key: 'privacy', group: 'Privacy, Data & Power Tools', icon: 'fa-shield-alt', color: '#64748b', sub: 'Blur, auto-blur tags, stealth tab, PIN lock', items: [
            ['privacyBlur', 'Privacy thumbnail & reader blur', 'Blur covers and reader pages until you hover or tap them.'],
            { text: 'autoBlurTags', name: 'Auto-blur trigger tags', desc: 'Comma-separated tags that force Privacy Blur on matching cards.', placeholder: 'e.g. gore, ryona' },
            ['stealthTabMode', 'Stealth tab title & favicon', 'Mask the browser tab title and icon as Notes.'],
            { text: 'privacyPin', name: '4-digit Privacy PIN lock', desc: 'Optional 4-digit PIN required on load (leave empty to disable).', placeholder: 'e.g. 1234' },
            ['enableBackupReminder', 'Periodic backup reminder', 'Remind you every 14 days to export a Flow backup.'],
            ['debugLogs', 'Debug logging', 'Log diagnostic details to the browser console for troubleshooting.']
        ]}
    ];

    function openSettingsModal() {
        let overlay = document.getElementById('nf-settings-modal');

        if (!overlay) {
            overlay = document.createElement('div');
            overlay.id = 'nf-settings-modal';
            overlay.className = 'nf-modal-overlay';

            const row = (key, name, desc, depends = '') => `
                <label class="nf-setting-row${depends ? ' nf-sub-row' : ''}" for="nf-set-${key}" data-depends="${escHtml(depends)}">
                    <span class="nf-setting-text">
                        <span class="nf-setting-name">${escHtml(name)}</span>
                        ${desc ? `<span class="nf-setting-desc">${escHtml(desc)}</span>` : ''}
                    </span>
                    <input type="checkbox" id="nf-set-${key}" class="nf-setting-checkbox" data-key="${key}">
                </label>`;

            const rangeRow = (it) => {
                const [min, max, step] = NUM_LIMITS[it.range];
                return `
                <div class="nf-range-row" data-depends="${escHtml(it.depends || '')}">
                    <div class="nf-range-head">
                        <span class="nf-setting-name">${escHtml(it.name)}</span>
                        <span class="nf-range-right">
                            <span class="nf-range-value" data-for="${it.range}"></span>
                            <button type="button" class="nf-range-reset" data-for="${it.range}" title="Reset to default" aria-label="Reset ${escHtml(it.name)} to default"><i class="fa fa-undo"></i></button>
                        </span>
                    </div>
                    <span class="nf-setting-desc">${escHtml(it.desc)}</span>
                    <input type="range" id="nf-set-${it.range}" class="nf-setting-range" data-key="${it.range}" min="${min}" max="${max}" step="${step}">
                </div>`;
            };

            const selectRow = (it) => `
                <div class="nf-setting-row nf-sub-row" data-depends="${escHtml(it.depends || '')}">
                    <span class="nf-setting-text">
                        <span class="nf-setting-name">${escHtml(it.name)}</span>
                        ${it.desc ? `<span class="nf-setting-desc">${escHtml(it.desc)}</span>` : ''}
                    </span>
                    <select id="nf-set-${it.select}" class="nf-setting-select" data-key="${it.select}">
                        ${it.options.map(([val, label]) => `<option value="${escHtml(val)}">${escHtml(label)}</option>`).join('')}
                    </select>
                </div>`;

            const textRow = (it) => `
                <div class="nf-sub-row" data-depends="${escHtml(it.depends || '')}">
                    <div class="nf-range-head">
                        <span class="nf-setting-name">${escHtml(it.name)}</span>
                        <button type="button" class="nf-range-reset" data-for="${it.text}" title="Reset to default" aria-label="Reset ${escHtml(it.name)} to default"><i class="fa fa-undo"></i></button>
                    </div>
                    ${it.desc ? `<span class="nf-setting-desc">${escHtml(it.desc)}</span>` : ''}
                    <div class="nf-text-controls">
                        <input type="text" id="nf-set-${it.text}" class="nf-setting-input" data-key="${it.text}" placeholder="${escHtml(it.placeholder || '')}" spellcheck="false" autocomplete="off">
                    </div>
                </div>`;

            const customRow = (it) => `
                <div class="nf-sub-row" data-depends="${escHtml(it.depends || '')}">
                    <span class="nf-setting-name">${escHtml(it.name)}</span>
                    ${it.desc ? `<span class="nf-setting-desc">${escHtml(it.desc)}</span>` : ''}
                    <div class="nf-bl-manager-host" data-custom="${escHtml(it.custom)}"></div>
                </div>`;

            const itemKey = (it) => (Array.isArray(it) ? it[0] : (it.toggle || it.range || it.select || it.text || it.custom));

            const known = new Set(['offlineCacheBudgetMB']);
            const rangeFmt = { offlineCacheBudgetMB: v => `${v} MB` };
            let settingsHtml = '';
            const catEntries = [];
            SETTINGS_UI.forEach(group => {
                const rows = group.items.filter(it => (it && it.custom) || itemKey(it) in DEFAULT_SETTINGS);
                if (!rows.length) return;
                catEntries.push({ title: group.title, count: rows.length, key: group.key, group: group.group, icon: group.icon, color: group.color, sub: group.sub });
                const sub = group.sub ? `<span class="nf-section-sub">${escHtml(group.sub)}</span>` : '';
                const secKeys = rows.map(itemKey).filter(k => k && k in DEFAULT_SETTINGS);
                settingsHtml += `<div class="nf-set-section nf-set-hidden" data-sec="${escHtml(group.key)}" data-keys="${escHtml(secKeys.join(','))}"><div class="nf-section-title"><span>${escHtml(group.title)}</span>${sub}</div><div class="nf-cat-reset-bar"><button type="button" class="nf-cat-reset-btn" data-reset-sec="${escHtml(group.key)}"><i class="fa fa-undo"></i> Reset this section</button></div>`;
                rows.forEach(it => {
                    known.add(itemKey(it));
                    if (Array.isArray(it)) {
                        settingsHtml += row(it[0], it[1], it[2]);
                    } else if (it.toggle) {
                        settingsHtml += row(it.toggle, it.name, it.desc, it.depends || '');
                    } else if (it.select) {
                        settingsHtml += selectRow(it);
                    } else if (it.text) {
                        settingsHtml += textRow(it);
                    } else if (it.custom) {
                        settingsHtml += customRow(it);
                    } else {
                        rangeFmt[it.range] = it.fmt;
                        settingsHtml += rangeRow(it);
                    }
                });
                settingsHtml += `</div>`;
            });
            const others = Object.keys(DEFAULT_SETTINGS).filter(k => !known.has(k) && typeof DEFAULT_SETTINGS[k] === 'boolean');
            if (others.length) {
                settingsHtml += `<div class="nf-section-title">Other</div>`;
                others.forEach(key => {
                    const name = key.replace(/([A-Z])/g, ' $1').replace(/^./, c => c.toUpperCase());
                    settingsHtml += row(key, name, '');
                });
            }

            const dataHtml = `
                <div class="nf-section-title">Offline &amp; Data</div>
                ${rangeRow({ range: 'offlineCacheBudgetMB', name: 'Offline IndexedDB budget (MB)', desc: 'Auto-evict oldest non-favorite offline galleries above this limit.', fmt: v => `${v} MB` })}
                <div class="nf-data-grid">
                    <button type="button" id="nf-sync-btn" class="nf-btn"><i class="fa fa-sync-alt"></i><span class="nf-btn-label">Sync Favs</span></button>
                    <button type="button" id="nf-export-btn" class="nf-btn"><i class="fa fa-download"></i><span class="nf-btn-label">Export</span></button>
                    <button type="button" id="nf-import-btn" class="nf-btn"><i class="fa fa-upload"></i><span class="nf-btn-label">Import</span></button>
                    <button type="button" id="nf-favcopy-btn" class="nf-btn"><i class="fa fa-copy"></i><span class="nf-btn-label">Copy Favs</span></button>
                    <button type="button" id="nf-stats-btn" class="nf-btn"><i class="fa fa-chart-bar"></i><span class="nf-btn-label">Stats</span></button>
                </div>
                <div class="nf-section-title" style="margin-top:12px;">Power &amp; Extreme Tools</div>
                <div class="nf-power-grid">
                    <button type="button" id="nf-pw-offline" class="nf-power-btn"><i class="fa fa-hdd"></i> Offline Library</button>
                    <button type="button" id="nf-pw-deepsearch" class="nf-power-btn"><i class="fa fa-spider"></i> Deep Search</button>
                    <button type="button" id="nf-pw-watchlist" class="nf-power-btn"><i class="fa fa-bell"></i> Watchlist</button>
                    <button type="button" id="nf-pw-autorules" class="nf-power-btn"><i class="fa fa-bolt"></i> Automations</button>
                    <button type="button" id="nf-pw-session" class="nf-power-btn"><i class="fa fa-hourglass-half"></i> Session Builder</button>
                    <button type="button" id="nf-pw-dropsug" class="nf-power-btn"><i class="fa fa-ban"></i> Drop Suggester</button>
                    <button type="button" id="nf-pw-p2p" class="nf-power-btn"><i class="fa fa-project-diagram"></i> P2P WebRTC Sync</button>
                    <button type="button" id="nf-pw-mihon" class="nf-power-btn"><i class="fa fa-exchange-alt"></i> Mihon Bridge</button>
                    <button type="button" id="nf-pw-clipcopy" class="nf-power-btn"><i class="fa fa-clipboard"></i> Copy Backup</button>
                    <button type="button" id="nf-pw-cliprest" class="nf-power-btn"><i class="fa fa-paste"></i> Paste Restore</button>
                    <button type="button" id="nf-pw-setcode-copy" class="nf-power-btn"><i class="fa fa-code"></i> Copy Settings Code</button>
                    <button type="button" id="nf-pw-setcode-apply" class="nf-power-btn"><i class="fa fa-magic"></i> Apply Settings Code</button>
                </div>`;

            catEntries.push({ title: 'Data, Offline & Power Tools', count: 16, key: 'data', group: 'Privacy, Data & Power Tools', icon: 'fa-database', color: '#06b6d4', sub: 'Offline library, deep search, P2P sync, backups' });
            const groupedCats = [];
            const groupOrder = ['Browsing & Cards', 'Reader', 'Queue, Search & Filters', 'Privacy, Data & Power Tools'];
            groupOrder.forEach(gName => {
                const list = catEntries.filter(c => c.group === gName);
                if (!list.length) return;
                groupedCats.push(`
                    <div>
                        <div class="nf-cat-group-label">${escHtml(gName)}</div>
                        <div class="nf-cat-card">
                            ${list.map(c => `
                                <button type="button" class="nf-cat-row" data-cat="${escHtml(c.key)}" data-title="${escHtml(c.title)}">
                                    <span class="nf-cat-icon" style="background:${c.color};"><i class="fa ${c.icon}"></i></span>
                                    <span class="nf-cat-meta">
                                        <span>${escHtml(c.title)}</span>
                                        ${c.sub ? `<span class="nf-cat-sub">${escHtml(c.sub)}</span>` : ''}
                                    </span>
                                    <i class="fa fa-chevron-right nf-cat-chev" aria-hidden="true"></i>
                                </button>
                            `).join('')}
                        </div>
                    </div>
                `);
            });

            overlay.innerHTML = `
                <div class="nf-modal" role="dialog" aria-modal="true" aria-labelledby="nf-modal-title" tabindex="-1">
                    <div class="nf-modal-header">
                        <div style="display:flex;align-items:center;min-width:0;">
                            <button type="button" id="nf-settings-back" aria-label="Back to categories"><i class="fa fa-arrow-left"></i></button>
                            <h2 id="nf-modal-title"><i class="fa fa-sliders-h"></i> Flow Settings</h2>
                        </div>
                        <button type="button" class="nf-modal-close" aria-label="Close"><i class="fa fa-times"></i></button>
                    </div>
                    <div class="nf-settings-toolbar">
                        <div class="nf-settings-search-wrap">
                            <i class="fa fa-search"></i>
                            <input type="search" id="nf-settings-search" class="nf-settings-search" placeholder="Search settings (e.g. swipe, blur, offline, pin, loupe)..." autocomplete="off">
                        </div>
                    </div>
                    <div class="nf-modal-body">
                        <div id="nf-cat-home" class="nf-cat-home">
                            <div class="nf-presets-bar">
                                <span style="font-size:11px;font-weight:700;color:#9aa1b8;">Quick Presets:</span>
                                <button type="button" class="nf-preset-btn" data-preset="clean" title="Clean titles, ID copy pills, inline load more, quick-filter">⚡ Speed &amp; Clean</button>
                                <button type="button" class="nf-preset-btn" data-preset="night" title="AMOLED black, 70% dimmer, brightness swipe, horizontal swipe">🌙 Night Reader</button>
                                <button type="button" class="nf-preset-btn" data-preset="privacy" title="Privacy blur, stealth tab title, incognito-friendly defaults">🛡️ Privacy Max</button>
                            </div>
                            ${groupedCats.join('')}
                        </div>
                        ${settingsHtml}
                        <div class="nf-set-section nf-set-hidden" data-sec="data">${dataHtml}</div>
                    </div>
                    <div class="nf-modal-footer">
                        <a class="nf-footer-hint" href="https://github.com/ortabinkilng/nh-flow-mobile#readme" target="_blank" rel="noopener noreferrer">
                            <i class="fa fa-question-circle" aria-hidden="true"></i> Help
                        </a>
                        <div class="nf-footer-actions">
                            <button type="button" id="nf-shortcuts-btn" class="nf-btn nf-btn-ghost"><i class="fa fa-keyboard"></i> Shortcuts</button>
                            <button type="button" id="nf-cancel-btn" class="nf-btn nf-btn-ghost">Cancel</button>
                            <button type="button" id="nf-save-settings-btn" class="nf-btn nf-btn-primary">Save</button>
                        </div>
                    </div>
                </div>
            `;
            document.body.appendChild(overlay);
            void overlay.offsetHeight;

            const onKey = (e) => {
                const anotherModalActive = [...document.querySelectorAll('.nf-modal-overlay.active')]
                    .some(el => el !== overlay);
                if (anotherModalActive) return;
                if (e.key === 'Escape') closeModal();
                else if (e.key === 'Enter' && e.target) {
                    const tag = e.target.tagName;
                    const type = String(e.target.type || '').toLowerCase();
                    const isTextInput = tag === 'INPUT' && !['checkbox', 'radio', 'range', 'button', 'submit', 'reset'].includes(type);
                    const isTyping = isTextInput || tag === 'TEXTAREA' || e.target.isContentEditable === true;
                    if (!isTyping && tag !== 'BUTTON' && tag !== 'SELECT' && tag !== 'A') {
                        e.preventDefault();
                        overlay.querySelector('#nf-save-settings-btn')?.click();
                    }
                }
            };
            let releaseSettingsTrap = () => {};
            let prevSettingsFocus = null;
            const closeModal = () => {
                overlay.classList.remove('active');
                document.removeEventListener('keydown', onKey, true);
                releaseSettingsTrap();
                releaseSettingsTrap = () => {};
                setBodyScrollLock('settings-modal', false);
                if (prevSettingsFocus?.isConnected) prevSettingsFocus.focus({ preventScroll: true });
                prevSettingsFocus = null;
            };
            overlay._nfOpen = () => {
                prevSettingsFocus = document.activeElement instanceof HTMLElement ? document.activeElement : prevSettingsFocus;
                overlay.classList.add('active');
                document.removeEventListener('keydown', onKey, true);
                document.addEventListener('keydown', onKey, true);
                setBodyScrollLock('settings-modal', true);
                releaseSettingsTrap();
                releaseSettingsTrap = trapFocus(overlay.querySelector('.nf-modal'));
                const box = overlay.querySelector('.nf-modal');
                if (box) box.focus({ preventScroll: true });
            };
            attachSheetSwipeDismiss(overlay.querySelector('.nf-modal'), () => overlay.querySelector('.nf-modal-body'), closeModal);

            overlay.querySelector('.nf-modal-close').onclick = closeModal;
            overlay.querySelector('#nf-cancel-btn').onclick = closeModal;
            overlay.addEventListener('mousedown', (e) => { if (e.target === overlay) closeModal(); });

            const showRange = (key, val) => {
                const out = overlay.querySelector(`.nf-range-value[data-for="${key}"]`);
                if (out) out.textContent = rangeFmt[key] ? rangeFmt[key](Number(val)) : String(val);
            };
            const syncRangeState = (animate = false) => {
                overlay.querySelectorAll('[data-depends]').forEach(r => {
                    const dep = r.dataset.depends;
                    if (!dep) return;
                    const toggle = overlay.querySelector(`.nf-setting-checkbox[data-key="${dep}"]`);
                    const wasDisabled = r.classList.contains('is-disabled');
                    const isDisabled = !!toggle && !toggle.checked;

                    r.classList.toggle('is-disabled', isDisabled);
                    r.classList.toggle('is-appearing', animate && wasDisabled && !isDisabled);
                });
            };
            overlay.addEventListener('input', (e) => {
                if (e.target.classList && e.target.classList.contains('nf-setting-range')) showRange(e.target.dataset.key, e.target.value);
                if (e.target.classList && e.target.classList.contains('nf-setting-input')) {
                    e.target.classList.remove('is-invalid');
                }
            });
            overlay.addEventListener('change', (e) => {
                if (e.target.classList && e.target.classList.contains('nf-setting-checkbox')) syncRangeState(true);
            });
            overlay.addEventListener('click', (e) => {
                const resetBtn = e.target.closest && e.target.closest('.nf-range-reset');
                if (resetBtn) {
                    const key = resetBtn.dataset.for;
                    const rangeInput = overlay.querySelector(`.nf-setting-range[data-key="${key}"]`);
                    if (rangeInput) { rangeInput.value = DEFAULT_SETTINGS[key]; showRange(key, rangeInput.value); }
                    const textInput = overlay.querySelector(`.nf-setting-input[data-key="${key}"]`);
                    if (textInput) {
                        textInput.value = DEFAULT_SETTINGS[key];
                        textInput.classList.remove('is-invalid');
                    }
                    return;
                }
            });
            overlay._nfSyncRanges = () => {
                overlay.querySelectorAll('.nf-setting-range').forEach(r => {
                    r.value = numSetting(r.dataset.key);
                    showRange(r.dataset.key, r.value);
                });
                overlay.querySelectorAll('.nf-setting-select').forEach(sel => {
                    sel.value = settings[sel.dataset.key] || DEFAULT_SETTINGS[sel.dataset.key];
                });
                overlay.querySelectorAll('.nf-setting-input').forEach(inp => {
                    inp.value = settings[inp.dataset.key] || DEFAULT_SETTINGS[inp.dataset.key];
                    inp.classList.remove('is-invalid');
                });
                syncRangeState();
            };
            overlay._nfSyncBlacklist = () => {
                overlay.querySelectorAll('.nf-bl-manager-host').forEach(host => {
                    renderBlacklistRuleManager(host);
                });
            };

            overlay.querySelector('#nf-save-settings-btn').onclick = () => {
                const nextText = {};
                overlay.querySelectorAll('.nf-setting-input').forEach(inp => {
                    const key = inp.dataset.key;
                    if (!key) return;
                    nextText[key] = inp.value.trim();
                });

                let toggled = false;
                let tuned = false;

                const sInp = overlay.querySelector('#nf-settings-search');
                if (sInp && sInp.value) { sInp.value = ''; sInp.dispatchEvent(new Event('input')); }
        overlay.querySelectorAll('.nf-setting-checkbox').forEach(cb => {
                    const key = cb.dataset.key;
                    if (settings[key] !== cb.checked) toggled = true;
                    settings[key] = cb.checked;
                });
                overlay.querySelectorAll('.nf-setting-range').forEach(r => {
                    const key = r.dataset.key;
                    const v = Number(r.value);
                    if (numSetting(key) !== v) tuned = true;
                    settings[key] = v;
                });
                overlay.querySelectorAll('.nf-setting-select').forEach(sel => {
                    const key = sel.dataset.key;
                    const v = sel.value || DEFAULT_SETTINGS[key];
                    if (settings[key] !== v) tuned = true;
                    settings[key] = v;
                });
                Object.keys(nextText).forEach(key => {
                    if (settings[key] !== nextText[key]) tuned = true;
                    settings[key] = nextText[key];
                });

                closeModal();
                if (!toggled && !tuned) return;
                saveSettings();
                if (toggled) {
                    window.location.reload();
                } else {
                    showToast('Settings saved');
                }
            };

            overlay.querySelector('#nf-export-btn').onclick = exportData;
            overlay.querySelector('#nf-import-btn').onclick = importData;
            let activeCategory = '';
            let activeCategoryTitle = '';
            const filterSettingsView = () => {
                const q = (overlay.querySelector('#nf-settings-search')?.value || '').trim().toLowerCase();
                const catHome = overlay.querySelector('#nf-cat-home');
                const backBtn = overlay.querySelector('#nf-settings-back');
                const titleEl = overlay.querySelector('#nf-modal-title');
                const modalBody = overlay.querySelector('.nf-modal-body');

                if (q) {
                    if (catHome) catHome.classList.add('nf-set-hidden');
                    if (backBtn) backBtn.classList.remove('is-visible');
                    if (titleEl) titleEl.innerHTML = `<i class="fa fa-search"></i> Search Results`;
                    overlay.querySelectorAll('.nf-set-section').forEach(sec => {
                        const secName = sec.dataset.sec || '';
                        let anyVisible = false;
                        sec.querySelectorAll('.nf-setting-row, .nf-range-row, .nf-sub-row').forEach(r => {
                            const hit = (r.textContent || '').toLowerCase().includes(q);
                            r.classList.toggle('nf-set-hidden', !hit);
                            if (hit) anyVisible = true;
                        });
                        if (secName === 'data') anyVisible = (sec.textContent || '').toLowerCase().includes(q);
                        sec.classList.toggle('nf-set-hidden', !anyVisible);
                    });
                    return;
                }

                if (activeCategory) {
                    if (catHome) catHome.classList.add('nf-set-hidden');
                    if (backBtn) backBtn.classList.add('is-visible');
                    if (titleEl) titleEl.textContent = activeCategoryTitle || 'Settings';
                    overlay.querySelectorAll('.nf-set-section').forEach(sec => {
                        const match = sec.dataset.sec === activeCategory;
                        sec.classList.toggle('nf-set-hidden', !match);
                        if (match) sec.querySelectorAll('.nf-setting-row, .nf-range-row, .nf-sub-row').forEach(r => r.classList.remove('nf-set-hidden'));
                    });
                } else {
                    if (catHome) catHome.classList.remove('nf-set-hidden');
                    if (backBtn) backBtn.classList.remove('is-visible');
                    if (titleEl) titleEl.innerHTML = `<i class="fa fa-sliders-h"></i> Flow Settings`;
                    overlay.querySelectorAll('.nf-set-section').forEach(sec => sec.classList.add('nf-set-hidden'));
                }
                if (modalBody) modalBody.scrollTop = 0;
            };
            overlay.querySelector('#nf-settings-search')?.addEventListener('input', filterSettingsView);
            overlay.querySelector('#nf-settings-back')?.addEventListener('click', () => {
                activeCategory = '';
                activeCategoryTitle = '';
                filterSettingsView();
            });
            overlay.querySelectorAll('.nf-cat-row').forEach(catBtn => {
                catBtn.onclick = () => {
                    activeCategory = catBtn.dataset.cat || '';
                    activeCategoryTitle = catBtn.dataset.title || '';
                    filterSettingsView();
                };
            });
            const origOpenFn = overlay._nfOpen;
            overlay._nfOpen = () => {
                activeCategory = '';
                activeCategoryTitle = '';
                const sInp = overlay.querySelector('#nf-settings-search');
                if (sInp) sInp.value = '';
                filterSettingsView();
                origOpenFn();
            };
            overlay.querySelectorAll('.nf-preset-btn').forEach(btn => {
                btn.onclick = () => {
                    const p = btn.dataset.preset;
                    const setCheck = (k, v) => {
                        const el = overlay.querySelector(`#nf-set-${k}`);
                        if (el) { el.checked = !!v; el.dispatchEvent(new Event('change', { bubbles: true })); }
                    };
                    const setRange = (k, v) => {
                        const el = overlay.querySelector(`#nf-set-${k}`);
                        if (el) { el.value = String(v); el.dispatchEvent(new Event('input')); }
                    };
                    if (p === 'clean') {
                        setCheck('cleanCardTitles', true);
                        setCheck('showCodeCopyPill', true);
                        setCheck('enableInlineLoadMore', true);
                        setCheck('enableGridQuickFilter', true);
                        showToast('Applied Speed & Clean preset (tap Save)');
                    } else if (p === 'night') {
                        setCheck('readerAmoledBlack', true);
                        setRange('readerBrightness', 70);
                        setCheck('readerBrightnessSwipe', true);
                        setCheck('readerSwipe', true);
                        showToast('Applied Night Reader preset (tap Save)');
                    } else if (p === 'privacy') {
                        setCheck('privacyBlur', true);
                        setCheck('stealthTabMode', true);
                        showToast('Applied Privacy Max preset (tap Save)');
                    }
                };
            });
            overlay.querySelector('#nf-stats-btn').onclick = openDataSummaryModal;
            overlay.querySelector('#nf-pw-offline').onclick = openOfflineLibraryModal;
            overlay.querySelector('#nf-pw-deepsearch').onclick = openDeepSearchModal;
            overlay.querySelector('#nf-pw-watchlist').onclick = openWatchlistModal;
            overlay.querySelector('#nf-pw-autorules').onclick = openAutomationRulesModal;
            overlay.querySelector('#nf-pw-session').onclick = openSessionBuilderModal;
            overlay.querySelector('#nf-pw-dropsug').onclick = openDropPatternSuggesterModal;
            overlay.querySelector('#nf-pw-p2p').onclick = openP2pSyncModal;
            overlay.querySelector('#nf-pw-mihon').onclick = openMihonBridgeModal;
            overlay.querySelector('#nf-pw-clipcopy').onclick = nfCopyBackupToClipboard;
            overlay.querySelector('#nf-pw-cliprest').onclick = nfRestoreBackupFromClipboard;
            overlay.querySelector('#nf-pw-setcode-copy').onclick = () => {
                try {
                    const code = 'NF1:' + btoa(unescape(encodeURIComponent(JSON.stringify(settings))));
                    copyToClipboard(code);
                    showToast('Settings preset code copied');
                } catch (_) { showToast('Could not encode settings'); }
            };
            overlay.querySelector('#nf-pw-setcode-apply').onclick = () => {
                const raw = window.prompt('Paste NF1:... settings preset code:', '');
                if (!raw || !raw.trim().startsWith('NF1:')) return;
                try {
                    const parsed = JSON.parse(decodeURIComponent(escape(atob(raw.trim().slice(4)))));
                    const syncDomControls = (keys) => {
                        keys.forEach(k => {
                            const el = overlay.querySelector(`#nf-set-${k}`);
                            if (!el) return;
                            if (el.type === 'checkbox') {
                                el.checked = !!settings[k];
                                el.dispatchEvent(new Event('change', { bubbles: true }));
                            } else {
                                el.value = String(settings[k] ?? '');
                                el.dispatchEvent(new Event('input', { bubbles: true }));
                                el.dispatchEvent(new Event('change', { bubbles: true }));
                            }
                        });
                    };
                    const changed = Object.keys(DEFAULT_SETTINGS).filter(k => k in parsed);
                    changed.forEach(k => { settings[k] = parsed[k]; });
                    syncDomControls(changed);
                    showToast('Applied preset — tap Save to keep');
                } catch (_) { showToast('Invalid settings code'); }
            };
            overlay.querySelectorAll('.nf-cat-reset-btn').forEach(btn => {
                btn.onclick = () => {
                    const secEl = btn.closest('.nf-set-section');
                    const keys = (secEl?.dataset.keys || '').split(',').filter(Boolean);
                    keys.forEach(k => {
                        if (k in DEFAULT_SETTINGS) {
                            settings[k] = DEFAULT_SETTINGS[k];
                            const el = overlay.querySelector(`#nf-set-${k}`);
                            if (!el) return;
                            if (el.type === 'checkbox') {
                                el.checked = !!settings[k];
                                el.dispatchEvent(new Event('change', { bubbles: true }));
                            } else {
                                el.value = String(settings[k] ?? '');
                                el.dispatchEvent(new Event('input', { bubbles: true }));
                                el.dispatchEvent(new Event('change', { bubbles: true }));
                            }
                        }
                    });
                    showToast('Section reset to defaults — tap Save to keep');
                };
            });
            overlay.querySelector('#nf-shortcuts-btn').onclick = openShortcutsHelpModal;
            overlay.querySelector('#nf-favcopy-btn').onclick = async () => {
                const btn = overlay.querySelector('#nf-favcopy-btn');
                if (!favCache.size) {
                    showToast('No favorites saved yet');
                    return;
                }
                await copyToClipboard([...favCache].join('\n'));
                flashButton(btn, '<i class="fa fa-check"></i> Copied');
            };

            overlay.querySelector('#nf-sync-btn').onclick = async () => {
                const btn = overlay.querySelector('#nf-sync-btn');
                const label = btn.querySelector('.nf-btn-label');
                const icon = btn.querySelector('.fa-sync-alt');
                if (btn.disabled) return;

                btn.disabled = true;
                icon.classList.add('fa-spin');

                try {
                    const total = await syncFavorites((txt) => { label.textContent = txt; });
                    label.textContent = `Synced! (${total})`;
                } catch (err) {
                    console.error('[NHentai Flow] Sync failed:', err);
                    label.textContent = /Login/.test(err.message) ? 'Login required' : 'Sync failed';
                } finally {
                    icon.classList.remove('fa-spin');
                    // Keep the button disabled until the whole sync finishes. A
                    // multi-page favorites sync can take much longer than the
                    // status-label reset delay.
                    setTimeout(() => {
                        label.textContent = 'Sync Favs';
                        btn.disabled = false;
                    }, 2500);
                }
            };
        }

        overlay.querySelectorAll('.nf-setting-checkbox').forEach(cb => {
            cb.checked = !!settings[cb.dataset.key];
        });
        if (overlay._nfSyncRanges) overlay._nfSyncRanges();
        if (overlay._nfSyncBlacklist) overlay._nfSyncBlacklist();

        overlay._nfOpen();
    }

    // ==========================================================================
    // 15. SPA ROUTER (EVENT-DRIVEN, ZERO POLLING)
    // ==========================================================================

    let routerInstalled = false;
    const OWN_UI_SELECTOR = '.nf-gf-dock, .queue-dock, .nf-dock-backdrop, .nf-modal-overlay, .nh-context-menu, .nh-cm-backdrop, .saved-search-extension, .nh-ss-quickrail, #nh-scroll-progress-wrap, .comments-scroll-btn, #nf-continue-shelf, #nf-grid-filter-bar, .nf-gl-view, .nf-split-bar';

    const routeCleanups = new Set();
    function registerRouteCleanup(fn) {
        if (typeof fn === 'function') routeCleanups.add(fn);
    }
    function unregisterRouteCleanup(fn) {
        if (typeof fn === 'function') routeCleanups.delete(fn);
    }
    function runRouteCleanups() {
        routeCleanups.forEach(fn => { try { fn(); } catch (_) {} });
        routeCleanups.clear();
    }

    function cleanupGhostElements() {
        pageCountMetaFetched = 0;
        queuePageReorderMode = false;
        nextQueueAfterCurrent = null;
        clearTimeout(blMetaPumpTimer);
        blMetaPumpTimer = null;
        blMetaQueue.length = 0;
        blMetaQueuedIds.clear();
        setBodyScrollLock('queue-sheet', false);
        setBodyScrollLock('action-sheet', false);
        setBodyScrollLock('history-modal', false);
        setBodyScrollLock('settings-modal', false);
        setBodyScrollLock('data-summary', false);
        setBodyScrollLock('shortcuts-modal', false);
        document.getElementById('nf-settings-modal')?.classList.remove('active');
        document.getElementById('nf-stats-modal')?.remove();
        document.getElementById('nf-shortcuts-modal')?.remove();
        document.querySelectorAll('.queue-panel, .nf-dock-backdrop, .nh-context-menu, .nh-cm-backdrop').forEach(el => {
            el.classList.remove('is-visible', 'is-sheet');
            if (el.style) { el.style.transform = ''; el.style.transition = ''; }
        });
        const histModal = document.getElementById('nf-history-modal');
        if (histModal) {
            histModal.classList.remove('active');
            if (histModal._nfOnHistKey) document.removeEventListener('keydown', histModal._nfOnHistKey, true);
            if (histModal._nfReleaseHistFocus) histModal._nfReleaseHistFocus();
        }
        document.querySelector('.queue-toggle-btn')?.classList.remove('active');
        document.body.classList.remove('nf-queue-sheet-open', 'nf-sheet-open', 'nf-end-prompt-open');
        hoveredGallery = null;
        tagSelectLastAppliedQuery = '';
        runRouteCleanups();
        if (typeof nfToggleBatchMode === 'function') nfToggleBatchMode(true);
        clearReaderLongStrip();
        stopStripAutoScroll();
        clearReaderSpread(document.querySelector(SEL.imageContainer));
        if (isBatchQueueMode) setBatchQueueMode(false);
        syncReaderDimmer();
        syncReaderProgressBar();
        syncReaderWakeLock();
        lastRestoredScrollKey = '';
        document.querySelectorAll('.reader-bar.nf-reader-tools-open').forEach(el => el.classList.remove('nf-reader-tools-open'));
        document.querySelectorAll('.btn-next-queue, .btn-random-fav, .btn-copy-page-link, .nf-reader-jump, .btn-reader-fit, .btn-reader-strip, .btn-reader-autoscroll, .btn-reader-spread, .btn-reader-bookmark, .btn-reader-filmstrip, #nf-reader-filmstrip, .btn-reader-cache-all, .nf-reader-auto-wrap, .nf-reader-menu-toggle, .btn-tag-selector, .btn-tag-search, .btn-tag-blacklist, .btn-resume-read, .btn-queue-add, #nf-reader-end-prompt, #nf-autoflip-pill, #nf-card-peek-modal, #nf-parody-strip, #nf-reader-eta-pill').forEach(el => el.remove());
        readerDirty = true;
        lastPreloadedReaderHref = '';
        if (document.body.classList.contains('nf-reader-theater')) setReaderTheater(false);
        if (readerAutoActive) {
            const curGid = window.location.pathname.match(/^\/g\/(\d+)\/\d+\/?$/)?.[1] || '';
            if (!curGid || (readerAutoGalleryId && curGid !== readerAutoGalleryId)) {
                stopReaderAutoAdvance();
            }
        }
        deactivateTouchCard();

        document.querySelectorAll(`${SEL.gallery}[data-init="1"], ${SEL.gallery}[data-observed="1"]`).forEach(gal => {
            if (cardObserver && gal.dataset.observed === '1') {
                try { cardObserver.unobserve(gal); } catch (_) {}
            }
            const gid = gal.dataset.gid;
            if (gid) {
                const st = states.get(gid);
                if (st && st.loader) {
                    st.loader.onload = null;
                    st.loader.onerror = null;
                    st.loader.src = '';
                }
                states.delete(gid);
            }
            gal.classList.remove('nf-two-markers', 'is-previewing', 'touch-active', 'nf-tags-open', 'nf-read', 'nf-blacklisted-dim', 'nf-blacklisted-hide', 'nf-blacklisted-placeholder', 'nf-bl-revealed', 'nf-gf-hidden');
            gal.style.width = '';
            gal.style.height = '';
            gal.removeAttribute('data-fixed-dimensions');
            gal.removeAttribute('data-observed');
            gal.removeAttribute('data-init');
            gal.removeAttribute('data-bl-checked');
            gal.querySelectorAll('.reading-marker, .inline-preview-ui, .nf-page-count, .nf-resume-badge, .nf-bl-placeholder').forEach(m => m.remove());
        });
    }

    function isQueueView() {
        return window.location.pathname === '/' && new URLSearchParams(window.location.search).get('view') === 'queue';
    }

    function getQueueRoot(create) {
        let root = document.getElementById('nf-queue-root');
        if (root && !root.isConnected) root = null;
        if (!root && create) {
            const content = document.querySelector(SEL.content);
            if (!content || !content.parentNode) return null;
            root = document.createElement('div');
            root.id = 'nf-queue-root';
            root.className = content.className;
            content.parentNode.insertBefore(root, content.nextSibling);
        }
        return root;
    }

    function syncQueueView() {
        if (isQueueView()) {
            document.body.classList.add('nf-queue-view');
            const root = getQueueRoot(true);
            if (root && (root.dataset.rendered !== window.location.search || root.dataset.pagSig !== pagSig())) renderQueuePage();
        } else {
            document.body.classList.remove('nf-queue-view');
            const root = document.getElementById('nf-queue-root');
            if (root) root.remove();
            if (nfQueuePrevTitle != null) {
                document.title = nfQueuePrevTitle;
                nfQueuePrevTitle = null;
            }
        }
    }

    function computeReadingStats() {
        const now = new Date();
        const startOfToday = new Date(now.getFullYear(), now.getMonth(), now.getDate()).getTime();
        const weekAgo = Date.now() - 7 * 86400000;
        const todayIds = new Set();
        const weekIds = new Set();
        const addTs = (id, ts) => {
            const sid = String(id || '');
            const t = Number(ts) || 0;
            if (!sid || !t) return;
            if (t >= startOfToday) todayIds.add(sid);
            if (t >= weekAgo) weekIds.add(sid);
        };
        Object.entries(readProgressMap).forEach(([id, prog]) => {
            if (prog && prog.ts) addTs(id, prog.ts);
        });
        readHistoryList.forEach(h => {
            if (h && h.id && h.ts) addTs(h.id, h.ts);
        });
        return { todayCount: todayIds.size, weekCount: weekIds.size };
    }

    function checkReadingGoalToast() {
        const dailyGoal = Math.max(0, parseInt(settings.readingDailyGoal, 10) || 0);
        const weeklyGoal = Math.max(0, parseInt(settings.readingWeeklyGoal, 10) || 0);
        if (!dailyGoal && !weeklyGoal) return;
        const stats = computeReadingStats();
        const now = new Date();
        const dayKey = `nf_goal_day_${now.getFullYear()}-${now.getMonth() + 1}-${now.getDate()}`;
        const weekKey = `nf_goal_week_${now.getFullYear()}-${Math.ceil((now.getDate() + 6 - now.getDay()) / 7)}-${now.getMonth()}`;
        try {
            const breakKey = `nf_goal_break_${now.getFullYear()}-${now.getMonth() + 1}-${now.getDate()}`;
            if (settings.enableBreakReminder && isReader && dailyGoal > 0 && stats.todayCount >= Math.ceil(dailyGoal * 0.75) && stats.todayCount < dailyGoal && !sessionStorage.getItem(breakKey) && !document.getElementById('nf-break-bar')) {
                const markBreakShown = () => { try { sessionStorage.setItem(breakKey, '1'); } catch (_) {} };
                const bar = document.createElement('div');
                bar.id = 'nf-break-bar';
                bar.setAttribute('role', 'status');
                const lbl = document.createElement('span');
                lbl.textContent = `Nearly at your daily goal (${stats.todayCount}/${dailyGoal}) — take a break?`;
                const exitBtn = document.createElement('button');
                exitBtn.type = 'button';
                exitBtn.className = 'nf-btn nf-btn-primary';
                exitBtn.textContent = 'Bookmark & Exit';
                exitBtn.onclick = () => {
                    markBreakShown();
                    bar.remove();
                    const bm = window.location.pathname.match(/^\/g\/(\d+)\/(\d+)/);
                    if (bm) {
                        const known = getKnownGalleryInfo(bm[1]);
                        const pgNum = parseInt(bm[2], 10) || 1;
                        if (!isPageBookmarked(bm[1], pgNum)) togglePageBookmark(bm[1], pgNum, 0, known.title || '', known.coverUrl || '');
                        window.location.assign(`/g/${bm[1]}/`);
                    }
                };
                const keepBtn = document.createElement('button');
                keepBtn.type = 'button';
                keepBtn.className = 'nf-btn nf-btn-ghost';
                keepBtn.textContent = 'Keep reading';
                keepBtn.onclick = () => { markBreakShown(); bar.remove(); };
                bar.append(lbl, exitBtn, keepBtn);
                document.body.appendChild(bar);
            }
        } catch (_) {}
        try {
            if (dailyGoal > 0 && stats.todayCount >= dailyGoal && !sessionStorage.getItem(dayKey)) {
                sessionStorage.setItem(dayKey, '1');
                showToast(`Daily reading goal reached (${stats.todayCount}/${dailyGoal})!`);
            } else if (weeklyGoal > 0 && stats.weekCount >= weeklyGoal && !sessionStorage.getItem(weekKey)) {
                sessionStorage.setItem(weekKey, '1');
                showToast(`Weekly reading goal reached (${stats.weekCount}/${weeklyGoal})!`);
            }
        } catch (_) {}
    }

    function initSearchQueryChips() {
        const existing = document.getElementById('nf-search-chips-bar');
        if (!settings.enableSearchQueryChips || !window.location.pathname.startsWith('/search')) {
            if (existing) existing.remove();
            return;
        }
        const q = (new URLSearchParams(window.location.search).get('q') || '').trim();
        if (!q) {
            if (existing) existing.remove();
            return;
        }
        const tokens = q.match(/-?(?:\w+:)?(?:"[^"]*"|\S+)/g) || [];
        if (!tokens.length) {
            if (existing) existing.remove();
            return;
        }
        const anchor = document.getElementById('nf-continue-shelf')
            || document.querySelector('#content .index-container:not(.index-popular)')
            || document.querySelector('#content div.container');
        if (!anchor || !anchor.parentNode) return;

        const bar = existing || document.createElement('div');
        bar.id = 'nf-search-chips-bar';
        bar.className = 'nf-search-chips-bar';
        const key = q;
        if (bar.dataset.qKey !== key) {
            bar.dataset.qKey = key;
            bar.innerHTML = tokens.map((tok, i) => {
                const isNeg = tok.startsWith('-');
                return `<span class="nf-sq-chip${isNeg ? ' is-neg' : ''}" data-idx="${i}"><button type="button" class="nf-sq-flip" title="Click to toggle include/exclude">${escHtml(tok)}</button><button type="button" class="nf-sq-mute" title="Mute tag in Blacklist" aria-label="Mute">&#8856;</button><button type="button" class="nf-sq-del" title="Remove term" aria-label="Remove">&times;</button></span>`;
            }).join('');
            bar.onclick = (e) => {
                const chip = e.target.closest('.nf-sq-chip');
                if (!chip) return;
                const idx = parseInt(chip.dataset.idx, 10);
                if (!Number.isFinite(idx)) return;
                const next = tokens.slice();
                if (e.target.closest('.nf-sq-mute')) {
                    const rawTok = next[idx].replace(/^-/, '').replace(/^(?:tag|artist|group|parody|character):/, '').replace(/^"|"$/g, '');
                    if (rawTok) {
                        addBlacklistRule('tag', rawTok);
                        applyBlacklistToAllCards(false);
                        showToast(`Muted "${rawTok}"`);
                    }
                    return;
                } else if (e.target.closest('.nf-sq-del')) {
                    next.splice(idx, 1);
                } else if (e.target.closest('.nf-sq-flip')) {
                    const cur = next[idx];
                    next[idx] = cur.startsWith('-') ? cur.slice(1) : `-${cur}`;
                } else {
                    return;
                }
                const nextQ = next.join(' ').trim();
                window.location.assign(nextQ ? `/search/?q=${encodeURIComponent(nextQ)}` : '/');
            };
        }
        if (!bar.isConnected) {
            anchor.parentNode.insertBefore(bar, anchor);
        }
    }

    let backToTopBtn = null;
    let listingScrollInit = false;
    let scrollSaveTimer = null;
    let lastUserScrollAt = 0;
    let lastRestoredScrollKey = '';
    let pendingScrollRestore = false;

    function syncBackToTopButton() {
        if (!backToTopBtn) return;
        const show = !!settings.enableBackToTop && !isReader && !CB.shown && window.scrollY > 600;
        backToTopBtn.classList.toggle('is-visible', show);
    }

    function restoreListingScrollIfAny() {
        const isBackNav = (() => { try { return performance.getEntriesByType('navigation')[0]?.type === 'back_forward'; } catch (_) { return false; } })();
        if ((!pendingScrollRestore && !isBackNav) || !settings.rememberListingScroll || isReader || /^\/g\/\d+/.test(window.location.pathname)) return;
        const key = `nf_scroll_${window.location.pathname}${window.location.search}`;
        if (lastRestoredScrollKey === key) return;
        try {
            const raw = sessionStorage.getItem(key);
            if (!raw) return;
            const y = parseInt(raw, 10);
            if (Number.isFinite(y) && y > 120) {
                lastRestoredScrollKey = key;
                pendingScrollRestore = false;
                const tryRestoreScroll = () => {
                    if (isReader) return;
                    if (performance.now() - lastUserScrollAt < 700) return;
                    if (window.scrollY < 80 || Math.abs(window.scrollY - y) > 120) window.scrollTo({ top: y, behavior: 'auto' });
                };
                setTimeout(tryRestoreScroll, 90);
                setTimeout(tryRestoreScroll, 600);
            }
        } catch (_) {}
    }

    function initListingEnhancements() {
        if (!listingScrollInit) {
            listingScrollInit = true;
            backToTopBtn = document.createElement('button');
            backToTopBtn.type = 'button';
            backToTopBtn.className = 'nf-back-to-top';
            backToTopBtn.title = 'Back to top';
            backToTopBtn.setAttribute('aria-label', 'Back to top');
            backToTopBtn.innerHTML = '<i class="fa fa-arrow-up"></i>';
            backToTopBtn.onclick = () => window.scrollTo({ top: 0, behavior: 'smooth' });
            document.body?.appendChild(backToTopBtn);

            ['wheel', 'touchstart'].forEach((evtName) => window.addEventListener(evtName, () => { lastUserScrollAt = performance.now(); }, { passive: true }));
            window.addEventListener('scroll', () => {
                syncBackToTopButton();
                if (!settings.rememberListingScroll || isReader || /^\/g\/\d+/.test(window.location.pathname)) return;
                clearTimeout(scrollSaveTimer);
                scrollSaveTimer = setTimeout(() => {
                    try {
                        const key = `nf_scroll_${window.location.pathname}${window.location.search}`;
                        sessionStorage.setItem(key, String(Math.round(window.scrollY)));
                    } catch (_) {}
                }, 200);
            }, { passive: true });
        }
        syncBackToTopButton();
        restoreListingScrollIfAny();
    }

    function initInlineLoadMore() {
        const existing = document.getElementById('nf-load-more-wrap');
        if (!settings.enableInlineLoadMore || isReader || isQueueView() || /^\/g\/\d+/.test(window.location.pathname)) {
            if (existing) existing.remove();
            return;
        }
        const pag = document.querySelector(SEL.pagination);
        const nextA = document.querySelector(SEL.paginationNext);
        const grid = document.querySelector('#content .index-container:not(.index-popular)');
        if (!pag || !nextA || !nextA.href || !grid) {
            if (existing) existing.remove();
            return;
        }
        const wrap = existing || document.createElement('div');
        wrap.id = 'nf-load-more-wrap';
        wrap.className = 'nf-load-more-wrap';
        if (!wrap.querySelector('.nf-load-more-btn')) {
            wrap.innerHTML = '<button type="button" class="nf-load-more-btn"><i class="fa fa-plus-circle"></i> Load Next Page</button>';
        }
        const btn = wrap.querySelector('.nf-load-more-btn');
        btn.dataset.nextUrl = nextA.href;
        btn.onclick = async () => {
            if (btn.dataset.busy === '1') return;
            const targetUrl = btn.dataset.nextUrl;
            if (!targetUrl) { wrap.remove(); return; }
            btn.dataset.busy = '1';
            btn.innerHTML = '<i class="fa fa-circle-notch fa-spin"></i> Loading...';
            try {
                const res = await fetchRetry(targetUrl, { credentials: 'same-origin' });
                if (!res.ok) throw new Error('HTTP ' + res.status);
                const html = await res.text();
                const doc = new DOMParser().parseFromString(html, 'text/html');
                const existingGids = new Set(Array.from(grid.querySelectorAll(`${SEL.gallery}[data-gid]`)).map(g => g.dataset.gid));
                const newCards = doc.querySelectorAll(`#content .index-container:not(.index-popular) ${SEL.gallery}`);
                const frag = document.createDocumentFragment();
                newCards.forEach(c => {
                    const href = c.querySelector(SEL.cover)?.getAttribute('href') || '';
                    const gid = href.match(/\/g\/(\d+)/)?.[1];
                    if (gid && existingGids.has(gid)) return;
                    if (gid) existingGids.add(gid);
                    frag.appendChild(document.importNode(c, true));
                });
                grid.appendChild(frag);
                const newNext = doc.querySelector(SEL.paginationNext);
                const nextAttr = newNext?.getAttribute('href');
                if (nextAttr) {
                    btn.dataset.nextUrl = new URL(nextAttr, targetUrl).href;
                    btn.innerHTML = '<i class="fa fa-plus-circle"></i> Load Next Page';
                } else {
                    wrap.remove();
                }
                scan();
            } catch (_) {
                btn.innerHTML = '<i class="fa fa-redo"></i> Retry Load Next Page';
            } finally {
                delete btn.dataset.busy;
            }
        };
        if (!wrap.isConnected && pag.parentNode) {
            pag.parentNode.insertBefore(wrap, pag);
        }
        if (typeof nfEnhanceLoadMoreBtn === 'function') nfEnhanceLoadMoreBtn();
    }

    function checkPeriodicBackupReminder() {
        if (!settings.enableBackupReminder) return;
        if (readingQueue.length < 3 && readHistoryList.length < 10) return;
        try {
            if (sessionStorage.getItem('nf_backup_reminded')) return;
            const last = Number(backupMeta?.lastExportAt) || 0;
            if (!last || (Date.now() - last) > 14 * 24 * 60 * 60 * 1000) {
                sessionStorage.setItem('nf_backup_reminded', '1');
                setTimeout(() => showToast('Tip: export a Flow backup in Settings to keep your data safe', 4200), 1800);
            }
        } catch (_) {}
    }

    function openShortcutsModal() {
        document.getElementById('nf-shortcuts-modal')?.remove();
        const overlay = document.createElement('div');
        overlay.id = 'nf-shortcuts-modal';
        overlay.className = 'nf-modal-overlay active';
        const rows = [
            ['/', 'Focus search bar'],
            ['?', 'Open this shortcuts cheat sheet'],
            ['Esc', 'Close modals, menus, or theater mode'],
            ['← / → (Hover card)', 'Flip card preview pages'],
            ['Q (Hover card)', 'Toggle card in Reading Queue'],
            ['L (Hover card)', 'Copy card link to clipboard'],
            ['T (Reader)', 'Toggle Fullscreen / Theater mode'],
            ['Z (Reader)', 'Cycle image fit mode'],
            ['C (Reader)', 'Copy current page link']
        ];
        overlay.innerHTML = `
            <div class="nf-modal" role="dialog" aria-modal="true" aria-label="Keyboard Shortcuts" tabindex="-1">
                <div class="nf-modal-header">
                    <h2><i class="fa fa-keyboard"></i> Keyboard Shortcuts</h2>
                    <button type="button" class="nf-modal-close" aria-label="Close"><i class="fa fa-times"></i></button>
                </div>
                <div class="nf-modal-body">
                    ${rows.map(([k, d]) => `<div class="nf-shortcut-row"><span>${escHtml(d)}</span><kbd class="nf-kbd">${escHtml(k)}</kbd></div>`).join('')}
                </div>
            </div>`;
        document.body.appendChild(overlay);
        const prevScFocus = document.activeElement instanceof HTMLElement ? document.activeElement : null;
        setBodyScrollLock('shortcuts-modal', true);
        const onKey = (e) => { if (e.key === 'Escape') { e.preventDefault(); close(); } };
        const release = trapFocus(overlay.querySelector('.nf-modal') || overlay);
        const close = () => {
            document.removeEventListener('keydown', onKey, true);
            release();
            setBodyScrollLock('shortcuts-modal', false);
            overlay.remove();
            if (prevScFocus?.isConnected) prevScFocus.focus({ preventScroll: true });
        };
        document.addEventListener('keydown', onKey, true);
        overlay.querySelector('.nf-modal-close').onclick = close;
        overlay.onclick = (e) => { if (e.target === overlay) close(); };
    }

    function initSaveTaxonomyButton() {
        document.querySelectorAll('.nf-save-taxonomy-btn').forEach(b => b.remove());
        const m = window.location.pathname.match(/^\/(tag|artist|group|parody|character)\/([^/]+)\/?$/);
        if (!m || !settings.enableSavedSearch) return;
        const h1 = document.querySelector('#content h1, #content h2');
        if (!h1) return;
        const type = m[1];
        const slugName = decodeURIComponent(m[2]).replace(/-/g, ' ');
        const term = `${type}:"${slugName}"`;
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'nf-save-taxonomy-btn';
        btn.innerHTML = '<i class="fa fa-bookmark"></i> Save Search';
        btn.onclick = () => {
            const data = readJSON('nhentai_search_flow', { saved: [] });
            if (!Array.isArray(data.saved)) data.saved = [];
            if (data.saved.includes(term)) { showToast('Already in Saved Searches'); return; }
            data.saved.push(term);
            try {
                const serialized = JSON.stringify(data);
                localStorage.setItem('nhentai_search_flow', serialized);
                window.dispatchEvent(new StorageEvent('storage', { key: 'nhentai_search_flow', newValue: serialized }));
            } catch (e) { reportStorageError('saved searches', e); }
            showToast(`Saved: ${term}`);
        };
        h1.appendChild(btn);
    }

    function runRouteInit() {
        if (isReader) {
            syncCommentsButton();
            scan();
            return;
        }
        captureNativePagination();
        syncQueueView();
        syncCommentsButton();
        if (/^\/g\/\d+\/?$/.test(window.location.pathname)) decorateGalleryTagBlockButtons();
        initInlineLoadMore();
        scan();
        initSearchQueryChips();
        initListingEnhancements();
        initSaveTaxonomyButton();
        checkPeriodicBackupReminder();
        if (window.location.pathname === '/') initPopularShortcut();
    }

    function initSPARouter() {
        if (routerInstalled) return;
        routerInstalled = true;

        let lastUrl = location.href;
        let lastPath = location.pathname;
        let lastRouteKey = location.pathname + location.search;
        let routeTimers = [];

        const clearRouteTimers = () => {
            while (routeTimers.length) clearTimeout(routeTimers.pop());
        };

        const onRouteChanged = () => {
            if (window.__nfSkipRouteUntil && performance.now() < window.__nfSkipRouteUntil) {
                lastUrl = location.href;
                lastPath = location.pathname;
                lastRouteKey = location.pathname + location.search;
                return;
            }
            if (lastUrl === location.href) return;
            lastUrl = location.href;
            const routeKey = location.pathname + location.search;
            if (lastRouteKey === routeKey) return;
            lastRouteKey = routeKey;

            if (lastPath !== location.pathname) {
                lastPath = location.pathname;
                closeTagSelection?.();
            }

            clearRouteTimers();
            pagTplCapturedOnRoute = false;
            cleanupGhostElements();
            checkPage();
            if (isReader && settings.readerAutoSkipCover) {
                const rm = window.location.pathname.match(/^\/g\/(\d+)\/(\d+)\/?$/);
                if (rm && parseInt(rm[2], 10) === 1) {
                    const gid = rm[1];
                    let skipDone = false;
                    try { skipDone = !!sessionStorage.getItem(`nf_skip_${gid}`); } catch (_) {}
                    const prog = getReadProgress(gid);
                    const knownTotal = prog?.total || getCachedPageCount(gid) || 0;
                    if ((!prog || prog.page <= 1) && !skipDone && knownTotal !== 1) {
                        try { sessionStorage.setItem(`nf_skip_${gid}`, '1'); } catch (_) {}
                        window.location.replace(`/g/${gid}/2/`);
                        return;
                    }
                }
            }
            smartNavOnRoute();

            runRouteInit();
            if (!isReader || !document.querySelector(SEL.imageContainer)) {
                routeTimers.push(setTimeout(runRouteInit, 250), setTimeout(runRouteInit, 600), setTimeout(runRouteInit, 1100));
            }
        };

        const pageHistory = (typeof unsafeWindow !== 'undefined' && unsafeWindow.history) ? unsafeWindow.history : history;
        ['pushState', 'replaceState'].forEach((fn) => {
            const original = pageHistory[fn];
            if (typeof original !== 'function') return;
            if (fn === 'replaceState') {
                window.__nfSilentReplaceUrl = (nextUrl) => {
                    try { original.call(pageHistory, pageHistory.state, '', nextUrl); } catch (_) {}
                    lastUrl = location.href;
                    lastPath = location.pathname;
                    lastRouteKey = location.pathname + location.search;
                };
            }
            pageHistory[fn] = function() {
                const result = original.apply(this, arguments);
                setTimeout(onRouteChanged, 0);
                setTimeout(onRouteChanged, 120);
                return result;
            };
        });
        window.addEventListener('popstate', () => { pendingScrollRestore = true; setTimeout(onRouteChanged, 0); });
        window.addEventListener('pageshow', (e) => { if (e.persisted) { pendingScrollRestore = true; restoreListingScrollIfAny(); } });
        window.addEventListener('hashchange', () => setTimeout(onRouteChanged, 0));
        if (window.navigation && typeof window.navigation.addEventListener === 'function') {
            window.navigation.addEventListener('navigate', () => setTimeout(onRouteChanged, 0));
        }
        window.addEventListener('pagehide', () => closeTagSelection?.());

        const observerWork = () => {
            if (document.hidden) return;
            if (lastUrl !== location.href) {
                onRouteChanged();
                return;
            }

            if (isReader) {
                const ic = document.querySelector(SEL.imageContainer);
                const needToolsBtn = !document.querySelector('.nf-reader-menu-toggle');
                if (readerDirty || needToolsBtn || (ic && !ic.dataset.readerInit)) initReaderMode();
                if (ic && ic.dataset.nfExtBound !== '1') {
                    try { nfInitReaderEnhancements(); } catch (err) { console.error('[NHentai Flow] observer step failed: nfInitReaderEnhancements', err); }
                }
                if (ic && (settings.readerDoubleTapCenter === 'zoom' || (settings.readerDoubleTapZoom && !settings.readerDoubleTapTheater)) && ic.dataset.nfZoomBound !== '1') {
                    try { nfEnhanceExtrasDom(); } catch (err) { console.error('[NHentai Flow] observer step failed: nfEnhanceExtrasDom', err); }
                }
                if (settings.readerSafeExitConfirm && document.querySelector('.reader-bar a.go-back:not([data-nf-safe-exit]), .reader-bar .back-to-gallery:not([data-nf-safe-exit])')) {
                    try { nfEnhanceExtrasDom(); } catch (err) { console.error('[NHentai Flow] observer step failed: nfEnhanceExtrasDom', err); }
                }
                const nfBtn = document.getElementById('nf-settings-btn');
                if (!nfBtn || nfBtn.dataset.nfFallback === '1') initSettingsMenu();
                return;
            }
            const ranScan = hasUnsyncedCards();
            if (ranScan) {
                scan();
            } else {
                initFavoritesPage();
            }

            if (window.location.pathname === '/' && !document.querySelector('.btn-view-all-popular')) initPopularShortcut();
            const nfBtn = document.getElementById('nf-settings-btn');
            if (!nfBtn || nfBtn.dataset.nfFallback === '1') initSettingsMenu();

            const form = document.querySelector(SEL.searchForm);
            if (form && settings.enableSavedSearch && (!form.dataset.savedInit || !document.querySelector('.saved-search-extension'))) {
                delete form.dataset.savedInit;
                initSearchFlow();
            }
            observeNavGutter();
            if (!document.querySelector('.search-slash-hint')) initGlobalShortcuts();

            captureNativePagination();
            if (isQueueView()) syncQueueView();
            syncCommentsButton();
            if (!ranScan) {
                initGridQuickFilterBar();
                initContinueShelf();
            }

            if (isReader) {
                const ic = document.querySelector(SEL.imageContainer);
                const needNextQueue = settings.enableQueue && readingQueue.length > 0 && !document.querySelector('.btn-next-queue');
                const needCopyLink = !document.querySelector('.btn-copy-page-link');
                const needJump = !document.querySelector('.nf-reader-jump');
                const needFit = !document.querySelector('.btn-reader-fit');
                const needStrip = !document.querySelector('.btn-reader-strip');
                const needAutoScroll = !document.querySelector('.btn-reader-autoscroll');
                const needSpread = !document.querySelector('.btn-reader-spread');
                const needBm = !document.querySelector('.btn-reader-bookmark');
                const needCacheAll = !document.querySelector('.btn-reader-cache-all');
                const needFilmstrip = !document.querySelector('.btn-reader-filmstrip');
                const needAuto = !document.querySelector('.nf-reader-auto-wrap');
                const needToolsBtn = !document.querySelector('.nf-reader-menu-toggle');
                const needRandomFav = !!document.querySelector(SEL.favoritesLink) && !document.querySelector('.btn-random-fav');
                if (readerDirty || needRandomFav || needNextQueue || needCopyLink || needJump || needFit || needStrip || needAutoScroll || needSpread || needBm || needFilmstrip || needCacheAll || needAuto || needToolsBtn || (ic && !ic.dataset.readerInit)) initReaderMode();
            } else if (/^\/g\/\d+\/?$/.test(window.location.pathname) && getGalleryButtonsContainer()) {
                const gid = window.location.pathname.match(/^\/g\/(\d+)/)?.[1];
                const prog = settings.enableReadProgress && gid ? getReadProgress(gid) : null;
                const needResumeBtn = !!(prog && prog.page > 1 && !document.querySelector('.btn-resume-read'));
                const needQueueBtn = settings.enableQueue && !document.querySelector('.btn-queue-add');
                const needTagBtn = settings.enableTagSelect && getGalleryTagsRoot() && !document.querySelector('.btn-tag-selector');
                if (needResumeBtn || needQueueBtn || needTagBtn) {
                    initGalleryPageFeatures();
                } else if (isTagSelectionMode) {
                    const tc = getGalleryTagsRoot();
                    if (tc && !tc.classList.contains('tags-selecting-mode')) tc.classList.add('tags-selecting-mode');
                }
            }
        };

        let observerPending = false;
        let sawRelevantMutation = false;
        const domObserver = new MutationObserver((mutations) => {
            if (isReader && lastUrl === location.href && document.querySelector('.nf-reader-menu-toggle') && document.querySelector(SEL.imageContainer)?.dataset.readerInit === '1' && document.querySelector(SEL.imageContainer)?.dataset.nfExtBound === '1' && (!settings.readerSafeExitConfirm || !document.querySelector('.reader-bar a.go-back:not([data-nf-safe-exit]), .reader-bar .back-to-gallery:not([data-nf-safe-exit])'))) return;
            for (let i = 0; i < mutations.length && !sawRelevantMutation; i++) {
                const m = mutations[i];
                if (!m.addedNodes.length) continue;
                const tgt = m.target instanceof Element ? m.target : null;
                if (tgt && tgt.closest(OWN_UI_SELECTOR)) continue;
                if (isReader && tgt && !tgt.closest('#content')) continue;

                for (let j = 0; j < m.addedNodes.length; j++) {
                    const n = m.addedNodes[j];
                    if (n.nodeType !== 1) continue;
                    if (n.closest && n.closest('.reading-marker, .inline-preview-ui, .nf-page-count, .nf-resume-badge, .nf-bl-placeholder')) continue;
                    if (n.matches && n.matches(OWN_UI_SELECTOR)) continue;

                    sawRelevantMutation = true;
                    break;
                }
            }
            if (!sawRelevantMutation && lastUrl === location.href) return;
            if (observerPending) return;
            observerPending = true;
            setTimeout(() => {
                observerPending = false;
                sawRelevantMutation = false;
                try { observerWork(); } catch (err) { console.error('[NHentai Flow] observer error:', err); }
            }, 140);
        });

        domObserver.observe(document.body, {
            childList: true,
            subtree: true
        });
    }

    // ==========================================================================
    // 16. INIT & OBSERVERS
    // ==========================================================================

    let navGutterObserver = null;
    let navGutterResizeHandler = null;
    let navGutterObservedNav = null;
    let lastNavGutterKey = '';

    function updateNavGutter() {
        const root = document.documentElement;
        if (!root) return;
        const clearNavGutter = () => {
            if (lastNavGutterKey === 'off') return;
            lastNavGutterKey = 'off';
            root.style.removeProperty('--nf-nav-gutter');
            root.style.removeProperty('--nf-hamburger-right');
            root.style.removeProperty('--nf-nav-control-y');
        };
        const nav = document.querySelector('nav');
        const form = nav?.querySelector('form.search') || nav?.querySelector('form');
        const hamburger = nav?.querySelector('#hamburger');
        const mobileNav = typeof window.matchMedia === 'function'
            ? window.matchMedia('(max-width: 644px)').matches
            : window.innerWidth <= 644;
        if (!nav || !form || !hamburger || !mobileNav) {
            clearNavGutter();
            return;
        }
        const navRect = nav.getBoundingClientRect();
        const formRect = form.getBoundingClientRect();
        const gutter = navRect.right - formRect.right;
        if (!Number.isFinite(gutter) || gutter < 44 || gutter > 160 || navRect.width < 200) {
            clearNavGutter();
            return;
        }
        const rootStyle = getComputedStyle(root);
        const safeRight = parseFloat(rootStyle.getPropertyValue('--nf-sar')) || 0;
        const touch = parseFloat(rootStyle.getPropertyValue('--nf-touch')) || 44;
        const right = Math.max(0, Math.round((gutter + safeRight - touch) * 5) / 10);
        // Align to the search row, not expanded nav height. When the mobile menu opens,
        // nav height grows and (navHeight-touch)/2 would push the hamburger far down.
        const rawControlY = formRect.top - navRect.top;
        const controlY = Math.max(0, Math.min(24, Math.round((Number.isFinite(rawControlY) ? rawControlY : 0) * 10) / 10));
        const gutterPx = Math.round(gutter);
        const nextKey = `${gutterPx}|${right}|${controlY}`;
        if (lastNavGutterKey === nextKey) return;
        lastNavGutterKey = nextKey;
        root.style.setProperty('--nf-nav-gutter', `${gutterPx}px`);
        root.style.setProperty('--nf-hamburger-right', `${right}px`);
        root.style.setProperty('--nf-nav-control-y', `${controlY}px`);
    }

    function observeNavGutter() {
        const nav = document.querySelector('nav');
        if (!nav) {
            if (navGutterObserver) {
                try { navGutterObserver.disconnect(); } catch (_) {}
                navGutterObserver = null;
            }
            navGutterObservedNav = null;
            updateNavGutter();
            return;
        }
        if (navGutterObservedNav !== nav) {
            if (navGutterObserver) {
                try { navGutterObserver.disconnect(); } catch (_) {}
                navGutterObserver = null;
            }
            navGutterObservedNav = nav;
            if (typeof ResizeObserver === 'function') {
                navGutterObserver = new ResizeObserver(() => updateNavGutter());
                navGutterObserver.observe(nav);
                const form = nav.querySelector('form.search') || nav.querySelector('form');
                if (form) navGutterObserver.observe(form);
            }
        }
        updateNavGutter();
    }

    function nfSyncOrientationProfile() {
        if (!isReader || !settings.readerOrientationProfiles) return;
        const fitMap = { width: 'fit-width', height: 'fit-height', original: 'original', 'fit-width': 'fit-width', 'fit-height': 'fit-height', default: 'default' };
        const rawDesired = window.innerWidth < window.innerHeight
            ? (settings.readerPortraitFit || 'width')
            : (settings.readerLandscapeFit || 'height');
        const desired = fitMap[rawDesired] || (window.innerWidth < window.innerHeight ? 'fit-width' : 'fit-height');
        if (settings.readerFitMode !== desired) {
            settings.readerFitMode = desired;
            saveSettings();
        }
    }

    function installNavGutterObserver() {
        if (navGutterResizeHandler) return;
        navGutterResizeHandler = () => {
            observeNavGutter();
            nfSyncOrientationProfile();
        };
        window.addEventListener('resize', navGutterResizeHandler, { passive: true });
        window.addEventListener('orientationchange', navGutterResizeHandler, { passive: true });
    }

    function scan() {
        const step = (fn) => {
            try { fn(); } catch (err) { console.error('[NHentai Flow] scan step failed:', fn.name || 'anonymous', err); }
        };
        if (isReader) {
            step(observeNavGutter);
            step(initReaderMode);
            step(initGlobalShortcuts);
            step(initQueueWidget);
            step(nfApplyStealthTabMode);
            step(nfInitPrivacyPinLock);
            step(nfInitReaderEnhancements);
            step(nfInitGesturePad);
            step(nfEnhanceExtrasDom);
            return;
        }

        step(initSearchFlow);
        step(nfInitForYouSearchChips);
        step(initSearchQueryChips);
        step(observeNavGutter);
        step(observeGalleryCards);
        step(initReaderMode);
        step(initGalleryPageFeatures);
        step(initFavoriteButtonWatcher);
        step(initGlobalShortcuts);
        step(initQueueWidget);
        step(initRandomContextual);
        step(initFavoritesPage);
        step(initContextMenu);
        step(() => applyBlacklistToAllCards(true));
        step(initGridQuickFilterBar);
        const scheduleIdle = window.requestIdleCallback || ((cb) => setTimeout(cb, 80));
        scheduleIdle(() => {
            step(initContinueShelf);
            step(nfExtOnScan);
        });
        step(updateAllMarkers);
    }

    let lastArrowNav = 0;
    document.addEventListener('keydown', (e) => {
        const target = e.target;
        if (target && (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA' || target.isContentEditable)) {
            return;
        }
        if (e.ctrlKey || e.metaKey || e.altKey || e.isComposing) return;
        if (document.querySelector('.nf-modal-overlay.active')) return;

        if (hoveredGallery && !document.fullscreenElement) {
            if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
                if (!settings.previewNav) return;
                e.preventDefault();
                const now = performance.now();
                if (now - lastArrowNav < 180) return;
                lastArrowNav = now;
                update(hoveredGallery, e.key === 'ArrowRight' ? 1 : -1);
            } else if (e.key === 'q' || e.key === 'Q') {
                if (!settings.enableQueue) return;
                const btn = hoveredGallery.querySelector('.queue-trigger');
                if (btn) btn.click();
            } else if (e.key === 'l' || e.key === 'L') {
                const href = hoveredGallery.querySelector(SEL.cover)?.href;
                if (href) { copyToClipboard(href); showToast('Link copied'); }
            }
        } else if (e.key === '?') {
            e.preventDefault();
            openShortcutsModal();
        }
    });

    let favWatcherInstalled = false;

    function cardIdFrom(el) {
        const directCard = el?.closest?.('[data-gid]');
        if (directCard?.dataset?.gid) return directCard.dataset.gid;
        let node = el;
        for (let depth = 0; node && node !== document.body && depth < 8; depth++) {
            node = node.parentElement;
            if (!node) break;
            const ids = new Set();
            node.querySelectorAll(SEL.galleryLink).forEach(a => {
                const m = a.getAttribute('href')?.match(RE_GALLERY_ID);
                if (m) ids.add(m[1]);
            });
            if (ids.size === 1) return [...ids][0];
            if (ids.size > 1) return null;
        }
        return null;
    }

    function initFavClickWatcher() {
        if (favWatcherInstalled) return;
        favWatcherInstalled = true;

        window.addEventListener('click', (e) => {
            if (!e.target || !e.target.closest) return;
            const removeBtn = e.target.closest(SEL.removeButton);
            if (!removeBtn) return;
            const id = cardIdFrom(removeBtn);
            if (id) removeFav(id);
        }, true);
    }

    let unifiedClickInstalled = false;
    function installUnifiedClickDelegation() {
        if (unifiedClickInstalled) return;
        unifiedClickInstalled = true;

        document.addEventListener('click', (e) => {
            const target = e.target instanceof Element ? e.target : null;
            if (!target) return;

            if (!target.closest('.tag-trigger, .tag-popup') && openTagUi) {
                setTagsOpen(openTagUi, false);
            }

            const blkBtn = target.closest('.nf-tag-block-mini');
            if (blkBtn) {
                stopEvent(e);
                const type = blkBtn.dataset.blkType || 'any';
                const term = blkBtn.dataset.blkTerm || '';
                const label = type === 'any' ? term : `${type}: ${term}`;
                const added = addBlacklistRule(type, term);
                showToast(added ? `Blocked ${label}` : 'That rule is already on the list');
                return;
            }

            const blPlaceholder = target.closest('.nf-bl-placeholder');
            if (blPlaceholder) {
                stopEvent(e);
                const gal = blPlaceholder.closest(SEL.gallery);
                if (gal) {
                    gal.classList.add('nf-bl-revealed');
                    gal.classList.remove('nf-blacklisted-placeholder', 'nf-blacklisted-dim', 'nf-blacklisted-hide');
                    blPlaceholder.remove();
                }
                return;
            }

            const spoilerEl = target.closest('.nf-spoiler-shield');
            if (spoilerEl && !spoilerEl.classList.contains('nf-spoiler-revealed') && target.closest('.cover')) {
                stopEvent(e);
                spoilerEl.classList.add('nf-spoiler-revealed');
                return;
            }

            const cardPeekBtn = target.closest('.nf-q-card-peek-btn');
            if (cardPeekBtn) {
                stopEvent(e);
                const it = readingQueue.find(x => String(x.id) === String(cardPeekBtn.dataset.cardpeekGid));
                if (it) nfOpenPeekForInfo({ gid: it.id, title: it.title, href: it.galleryUrl || `/g/${it.id}/`, coverUrl: it.coverUrl });
                return;
            }

            const pinCardBtn = target.closest('.nf-q-card-pin-btn');
            if (pinCardBtn) {
                stopEvent(e);
                toggleQueuePin(pinCardBtn.dataset.pinGid);
                return;
            }

            const moveCardBtn = target.closest('.nf-q-card-move-btn');
            if (moveCardBtn) {
                stopEvent(e);
                const dir = parseInt(moveCardBtn.dataset.moveDir, 10);
                moveQueueItemBy(moveCardBtn.dataset.moveGid, dir);
                return;
            }

            const topCardBtn = target.closest('.nf-q-card-top-btn');
            if (topCardBtn) {
                stopEvent(e);
                moveQueueItemToTop(topCardBtn.dataset.topGid);
                return;
            }

            const resumeBadgeEl = target.closest('.nf-resume-badge');
            if (resumeBadgeEl && (e.button === 0 || e.button === 1)) {
                const targetUrl = resumeBadgeEl.dataset.resumeUrl || resumeBadgeEl.getAttribute('href');
                if (targetUrl) {
                    stopEvent(e);
                    openUrlInNewTab(targetUrl, true);
                    return;
                }
            }

            const ui = target.closest('.inline-preview-ui');
            if (ui) {
                const gallery = ui.closest(SEL.gallery);
                if (gallery) {
                    if (target.closest('.queue-trigger')) {
                        stopEvent(e);
                        const id = gallery.dataset.gid;
                        const link = gallery.querySelector(SEL.cover);
                        const imgEl = gallery.querySelector(SEL.coverImage);
                        if (!id || !link || !imgEl) return;
                        const coverUrl = imgEl.dataset.originalSrc || imgEl.dataset.src || imgEl.src;
                        const capEl = gallery.querySelector(SEL.caption);
                        const cardTitle = capEl ? capEl.textContent.trim() : '';

                        if (metaCache.has(id)) {
                            toggleQueueItem(id, metaCache.get(id).title, coverUrl, link.href);
                        } else if (cardTitle) {
                            toggleQueueItem(id, cardTitle, coverUrl, link.href);
                        } else {
                            const qBtn = ui.querySelector('.queue-trigger');
                            if (qBtn) qBtn.innerHTML = '<i class="fas fa-ellipsis-h"></i>';
                            getMeta(id, false, { wait: false }).then(meta => {
                                if (!meta) {
                                    if (qBtn) qBtn.innerHTML = '<i class="fa fa-exclamation"></i>';
                                    return;
                                }
                                toggleQueueItem(id, meta.title, coverUrl, link.href);
                            });
                        }
                        setTimeout(() => { if (gallery.updateMarkersFn) gallery.updateMarkersFn(); }, 50);
                        return;
                    }

                    if (target.closest('.tag-trigger')) {
                        stopEvent(e);
                        const tagPopup = ui.querySelector('.tag-popup');
                        if (!tagPopup) return;
                        const open = !tagPopup.classList.contains('is-open');
                        setTagsOpen(ui, open);
                        if (open) loadTagsForUi(ui, gallery.dataset.gid);
                        return;
                    }

                    if (target.closest('.tag-popup')) {
                        const pill = target.closest('.tag-pill');
                        if (pill) {
                            const tagUrl = pill.getAttribute('href');
                            if (tagUrl) {
                                stopEvent(e);
                                if (settings.openInNewTab || e.ctrlKey || e.metaKey || e.button === 1) {
                                    openUrlInNewTab(tagUrl, true);
                                } else {
                                    window.location.href = tagUrl;
                                }
                                return;
                            }
                        }
                        stopEvent(e);
                        return;
                    }

                    if (target.closest('.hotzone-left')) {
                        stopEvent(e);
                        update(gallery, -1);
                        return;
                    }

                    if (target.closest('.hotzone-right')) {
                        stopEvent(e);
                        update(gallery, 1);
                        return;
                    }
                }
            }

            const queueAddBtn = target.closest('.btn-queue-add');
            if (queueAddBtn) {
                stopEvent(e);
                const match = window.location.pathname.match(/\/g\/(\d+)/);
                const gid = queueAddBtn.dataset.gid || (match ? match[1] : null);
                if (gid) {
                    const title = document.querySelector(SEL.galleryTitle)?.textContent?.trim() || `#${gid}`;
                    const coverImg = document.querySelector(SEL.bigCover);
                    const coverUrl = coverImg ? (coverImg.dataset.src || coverImg.src) : '';
                    toggleQueueItem(gid, title, coverUrl, window.location.href);
                }
                return;
            }

            if (target.closest('.btn-tag-selector')) {
                stopEvent(e);
                setTagSelectionMode(!isTagSelectionMode);
                return;
            }

            if (target.closest('.btn-tag-search')) {
                stopEvent(e);
                const { query } = getTagSelectQuery();
                if (query) {
                    setTagSelectionMode(false);
                    window.location.href = `/search/?q=${encodeURIComponent(query)}`;
                }
                return;
            }

            if (target.closest('.btn-tag-blacklist')) {
                stopEvent(e);
                const tagsRoot = getGalleryTagsRoot();
                const selected = tagsRoot ? Array.from(tagsRoot.querySelectorAll(SEL.tagLinkSelected)) : [];
                const terms = selected.map(extractTagSearchTerm).filter(Boolean).map(t => {
                    const m = t.match(/^(\w+):"([\s\S]*)"$/);
                    return m ? `${m[1]}:${m[2]}` : t.replace(/^["']|["']$/g, '');
                }).filter(Boolean);
                if (terms.length) {
                    const existingLines = String(settings.blacklistTerms || '').split(/\r?\n/).map(s => s.trim()).filter(Boolean);
                    const existingLower = new Set(existingLines.map(s => s.toLowerCase()));
                    let added = 0;
                    terms.forEach(term => {
                        if (!existingLower.has(term.toLowerCase())) {
                            existingLower.add(term.toLowerCase());
                            existingLines.push(term);
                            added++;
                        }
                    });
                    settings.blacklistTerms = existingLines.join('\n');
                    settings.enableBlacklist = true;
                    saveSettings();
                    applySettings();
                    decorateGalleryTagBlockButtons();
                    selected.forEach(el => el.classList.remove('tag-selected'));
                    setTagSelectionMode(false);
                    showToast(added ? `Blocked ${added} tag${added === 1 ? '' : 's'}` : 'Selected tags already in blacklist');
                }
                return;
            }

            if (isTagSelectionMode) {
                const tagsRoot = getGalleryTagsRoot();
                const tagLink = tagsRoot && tagsRoot.contains(target) ? target.closest(SEL.tagLink) : null;
                if (tagLink) {
                    e.preventDefault();
                    e.stopPropagation();
                    e.stopImmediatePropagation();

                    const href = tagLink.getAttribute('href') || '';
                    if (!href.includes('q=pages')) {
                        if (!tagLink.classList.contains('tag-selected')) {
                            tagLink.classList.add('tag-selected');
                            tagLink.classList.remove('tag-excluded');
                        } else if (!tagLink.classList.contains('tag-excluded')) {
                            tagLink.classList.add('tag-excluded');
                        } else {
                            tagLink.classList.remove('tag-selected', 'tag-excluded');
                        }
                        tagsRoot.classList.add('tags-selecting-mode');
                        syncTagSelectSearchBar();
                        requestAnimationFrame(() => {
                            if (document.activeElement && document.activeElement.matches?.(SEL.searchInput)) {
                                document.activeElement.blur();
                            }
                        });
                    }
                    return;
                }
            }

            if (isBatchQueueMode && e.button === 0) {
                const gal = target.closest(SEL.gallery);
                if (gal && gal.dataset.gid) {
                    stopEvent(e);
                    const gid = String(gal.dataset.gid);
                    if (batchSelectedIds.has(gid)) {
                        batchSelectedIds.delete(gid);
                        gal.classList.remove('nf-batch-selected');
                    } else {
                        batchSelectedIds.add(gid);
                        gal.classList.add('nf-batch-selected');
                    }
                    syncBatchBar();
                    return;
                }
            }

            if ((settings.openInNewTab || settings.directResumeOnTap) && e.button === 0 && !e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey) {
                const cardLink = target.closest(`${SEL.gallery} ${SEL.cover}, .queue-item a.cover-link`);
                if (cardLink && !target.closest('.tag-trigger, .tag-popup, .queue-trigger, .queue-remove, .hotzone, .seek-container, .remove-button, .nf-resume-badge, .nf-q-top-btn, .nf-q-card-top-btn, .nf-q-card-pin-btn, .nf-q-card-move-btn, .nf-q-pin-btn, .nf-card-peek-btn, .nf-q-card-peek-btn, .nf-q-peek-btn')) {
                    if (settings.directResumeOnTap) {
                        const gal = cardLink.closest(SEL.gallery);
                        const gid = gal?.dataset?.gid || cardLink.getAttribute('href')?.match(/\/g\/(\d+)/)?.[1] || '';
                        const prog = gid && settings.enableReadProgress ? getReadProgress(gid) : null;
                        const knownTotal = prog ? (Number(prog.total) || getCachedPageCount(gid) || 0) : 0;
                        const isFinished = !!(prog && knownTotal > 0 && prog.page >= knownTotal);
                        if (prog && prog.page > 1 && !isFinished) {
                            const resumeHref = `/g/${gid}/${prog.page}/`;
                            if (settings.openInNewTab) {
                                stopEvent(e);
                                openUrlInNewTab(resumeHref, true);
                            } else {
                                stopEvent(e);
                                window.location.assign(resumeHref);
                            }
                            return;
                        }
                    }
                    if (settings.openInNewTab) {
                        if (cardLink.getAttribute('target') !== '_blank') {
                            cardLink.setAttribute('target', '_blank');
                            cardLink.setAttribute('rel', 'noopener noreferrer');
                        }
                        e.stopPropagation();
                    }
                }
            }
        }, true);
    }

    // ==========================================================================
    // 14. LIGHT & EXTREME POWER-UP MODULE (v56)
    // ==========================================================================

    const NF_EXT_KEYS = {
        recentSearches: 'nhentai_flow_recent_searches_v1',
        readerProfiles: 'nhentai_flow_reader_profiles_v1',
        watchlist: 'nhentai_flow_watchlist_v1',
        autoRules: 'nhentai_flow_auto_rules_v1',
        paceStats: 'nhentai_flow_pace_v1',
        filterProfiles: 'nhentai_flow_filter_profiles_v1'
    };

    const nfExtJsonCache = new Map();
    const nfExtDirtyKeys = new Map();
    let nfExtFlushTimer = null;

    function nfExtFlushJsonNow() {
        if (nfExtFlushTimer) {
            clearTimeout(nfExtFlushTimer);
            nfExtFlushTimer = null;
        }
        if (!nfExtDirtyKeys.size) return;
        nfExtDirtyKeys.forEach((val, k) => {
            try { localStorage.setItem(k, JSON.stringify(val)); } catch (_) {}
        });
        nfExtDirtyKeys.clear();
    }
    window.addEventListener('pagehide', nfExtFlushJsonNow);
    document.addEventListener('visibilitychange', () => { if (document.hidden) nfExtFlushJsonNow(); });
    window.addEventListener('storage', (e) => {
        if (e && e.key && nfExtJsonCache.has(e.key)) {
            nfExtJsonCache.delete(e.key);
            nfExtDirtyKeys.delete(e.key);
        }
    });

    function nfExtReadJson(k, fb) {
        if (nfExtJsonCache.has(k)) return nfExtJsonCache.get(k);
        try {
            const raw = localStorage.getItem(k);
            if (raw === null) return fb;
            const parsed = JSON.parse(raw);
            nfExtJsonCache.set(k, parsed);
            return parsed;
        } catch (_) { return fb; }
    }
    function nfExtWriteJson(k, val) {
        nfExtJsonCache.set(k, val);
        nfExtDirtyKeys.set(k, val);
        if (!nfExtFlushTimer) {
            nfExtFlushTimer = setTimeout(nfExtFlushJsonNow, 400);
        }
    }

    // --- Pace / Read Time Estimator ---
    function nfGetAvgSecPerPage() {
        const p = nfExtReadJson(NF_EXT_KEYS.paceStats, { totalSec: 0, pages: 0 });
        if (p && p.pages >= 5 && p.totalSec > 0) {
            return Math.max(4, Math.min(45, p.totalSec / p.pages));
        }
        return 12;
    }
    let nfReaderEnterTs = Date.now();
    let nfReaderLastUrl = '';
    function nfRecordPaceOnPage() {
        if (!isReader) return;
        const cur = window.location.pathname;
        if (nfReaderLastUrl && nfReaderLastUrl !== cur) {
            const dt = (Date.now() - nfReaderEnterTs) / 1000;
            if (dt >= 1.5 && dt <= 120) {
                const p = nfExtReadJson(NF_EXT_KEYS.paceStats, { totalSec: 0, pages: 0 });
                p.totalSec = (Number(p.totalSec) || 0) + dt;
                p.pages = (Number(p.pages) || 0) + 1;
                if (p.pages > 500) {
                    p.totalSec = (p.totalSec / p.pages) * 200;
                    p.pages = 200;
                }
                nfExtWriteJson(NF_EXT_KEYS.paceStats, p);
            }
        }
        nfReaderLastUrl = cur;
        nfReaderEnterTs = Date.now();
    }
    function nfFormatReadTime(pages) {
        const n = Number(pages) || 0;
        if (n <= 0) return '';
        const mins = Math.max(1, Math.round((n * nfGetAvgSecPerPage()) / 60));
        return `~${mins}m`;
    }

    // --- Stealth Tab Mode & Privacy PIN Lock ---
    let nfOrigTitle = null;
    let nfOrigFavicon = null;
    function nfApplyStealthTabMode() {
        if (settings.stealthTabMode) {
            if (nfOrigTitle === null) nfOrigTitle = document.title;
            if (!document.title.startsWith('Notes')) document.title = 'Notes — Untitled Document';
            const icon = document.querySelector('link[rel*="icon"]');
            if (icon) {
                if (nfOrigFavicon === null) nfOrigFavicon = icon.getAttribute('href') || '';
                icon.setAttribute('href', 'data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16"><rect width="16" height="16" rx="3" fill="%234a90e2"/><path d="M4 5h8M4 8h8M4 11h5" stroke="white" stroke-width="1.5"/></svg>');
            }
        } else if (nfOrigTitle !== null) {
            document.title = nfOrigTitle;
            nfOrigTitle = null;
            const icon = document.querySelector('link[rel*="icon"]');
            if (icon && nfOrigFavicon !== null) {
                icon.setAttribute('href', nfOrigFavicon);
                nfOrigFavicon = null;
            }
        }
    }

    let nfPinUnlocked = false;
    function nfInitPrivacyPinLock() {
        const pin = String(settings.privacyPin || '').trim();
        const existing = document.getElementById('nf-pin-lock-overlay');
        let pinOk = false; try { pinOk = sessionStorage.getItem('nf_pin_ok') === pin; } catch (_) {} if (!pin || nfPinUnlocked || pinOk) {
            if (existing) existing.remove();
            return;
        }
        if (existing) return;
        const ov = document.createElement('div');
        ov.id = 'nf-pin-lock-overlay';
        ov.innerHTML = `
            <i class="fa fa-lock" style="font-size:32px;color:var(--nf-accent,#ed2553);"></i>
            <div style="font-size:16px;font-weight:800;">Enter Privacy PIN</div>
            <input type="password" inputmode="numeric" maxlength="12" placeholder="••••" autocomplete="off">
            <div id="nf-pin-err" style="font-size:12px;color:#ff7b93;min-height:16px;"></div>
        `;
        const inp = ov.querySelector('input');
        const err = ov.querySelector('#nf-pin-err');
        inp.addEventListener('input', () => {
            if (inp.value === pin) {
                nfPinUnlocked = true;
                try { sessionStorage.setItem('nf_pin_ok', pin); } catch (_) {}
                ov.remove();
            } else if (inp.value.length >= pin.length) {
                err.textContent = 'Incorrect PIN';
                inp.value = '';
            } else {
                err.textContent = '';
            }
        });
        (document.body || document.documentElement).appendChild(ov);
        setTimeout(() => inp.focus(), 60);
    }

    // --- CORS-Safe Blob Fetcher + Pure-JS ZIP / CBZ / EPUB / PDF Builders ---
    const nfCorsBlobCache = new Map();
    const nfCorsInFlight = new Map();
    function nfFetchBlobCors(url) {
        const abs = safeUrl(url);
        if (!abs) return Promise.reject(new Error('Invalid URL'));
        if (nfCorsBlobCache.has(abs)) return Promise.resolve(nfCorsBlobCache.get(abs));
        if (nfCorsInFlight.has(abs)) return nfCorsInFlight.get(abs);
        const p = new Promise((resolve, reject) => {
            const store = (blob) => {
                if (nfCorsBlobCache.size >= 8) {
                    const first = nfCorsBlobCache.keys().next().value;
                    if (first) nfCorsBlobCache.delete(first);
                }
                nfCorsBlobCache.set(abs, blob);
                resolve(blob);
            };
            if (typeof GM_xmlhttpRequest === 'function') {
                GM_xmlhttpRequest({
                    method: 'GET',
                    url: abs,
                    responseType: 'blob',
                    timeout: 25000,
                    onload: (res) => {
                        if (res.status >= 200 && res.status < 300 && res.response) store(res.response);
                        else reject(new Error(`HTTP ${res.status}`));
                    },
                    onerror: () => reject(new Error('Network error')),
                    ontimeout: () => reject(new Error('Timeout'))
                });
            } else {
                fetch(abs).then(r => r.ok ? r.blob() : Promise.reject(new Error(`HTTP ${r.status}`))).then(store, reject);
            }
        }).finally(() => nfCorsInFlight.delete(abs));
        nfCorsInFlight.set(abs, p);
        return p;
    }

    const NF_CRC32_WASM_B64 = 'AGFzbQEAAAABBwFgAn9/AX8DAgEABQMBAAEHEgIGbWVtb3J5AgAFY3JjMzIAAApiAWABA39BfyECIAAgAWohAwJAA0AgACADTw0BIAIgAC0AAHMhAkEAIQQDQCACQQF2QaCG4u1+cyACQQF2IAJBAXEbIQIgBEEBaiIEQQhJDQALIABBAWohAAwACwsgAkF/cws=';
    let nfCrcTable = null;
    function nfCrc32(bytes) {
        if (!nfCrcTable) {
            nfCrcTable = new Uint32Array(256);
            for (let n = 0; n < 256; n++) {
                let c = n;
                for (let k = 0; k < 8; k++) c = (c & 1) ? (0xedb88320 ^ (c >>> 1)) : (c >>> 1);
                nfCrcTable[n] = c >>> 0;
            }
        }
        let crc = 0xffffffff;
        for (let i = 0; i < bytes.length; i++) crc = nfCrcTable[(crc ^ bytes[i]) & 0xff] ^ (crc >>> 8);
        return (crc ^ 0xffffffff) >>> 0;
    }

    function nfBuildZipBlobSync(entries, mime = 'application/zip') {
        const enc = new TextEncoder();
        const localParts = [];
        const centralParts = [];
        let offset = 0;

        entries.forEach(entry => {
            const nameBytes = enc.encode(entry.name);
            const dataBytes = entry.bytes;
            const crc = nfCrc32(dataBytes);

            const lh = new ArrayBuffer(30);
            const lv = new DataView(lh);
            lv.setUint32(0, 0x04034b50, true);
            lv.setUint16(4, 20, true);
            lv.setUint16(6, 0x0800, true);
            lv.setUint16(8, 0, true);
            lv.setUint16(10, 0, true);
            lv.setUint16(12, 0, true);
            lv.setUint32(14, crc, true);
            lv.setUint32(18, dataBytes.length, true);
            lv.setUint32(22, dataBytes.length, true);
            lv.setUint16(26, nameBytes.length, true);
            lv.setUint16(28, 0, true);

            localParts.push(new Uint8Array(lh), nameBytes, dataBytes);

            const ch = new ArrayBuffer(46);
            const cv = new DataView(ch);
            cv.setUint32(0, 0x02014b50, true);
            cv.setUint16(4, 20, true);
            cv.setUint16(6, 20, true);
            cv.setUint16(8, 0x0800, true);
            cv.setUint16(10, 0, true);
            cv.setUint16(12, 0, true);
            cv.setUint16(14, 0, true);
            cv.setUint32(16, crc, true);
            cv.setUint32(20, dataBytes.length, true);
            cv.setUint32(24, dataBytes.length, true);
            cv.setUint16(28, nameBytes.length, true);
            cv.setUint16(30, 0, true);
            cv.setUint16(32, 0, true);
            cv.setUint16(34, 0, true);
            cv.setUint16(36, 0, true);
            cv.setUint32(38, 0, true);
            cv.setUint32(42, offset, true);

            centralParts.push(new Uint8Array(ch), nameBytes);
            offset += 30 + nameBytes.length + dataBytes.length;
        });

        const centralSize = centralParts.reduce((s, p) => s + p.length, 0);
        const eocd = new ArrayBuffer(22);
        const ev = new DataView(eocd);
        ev.setUint32(0, 0x06054b50, true);
        ev.setUint16(4, 0, true);
        ev.setUint16(6, 0, true);
        ev.setUint16(8, entries.length, true);
        ev.setUint16(10, entries.length, true);
        ev.setUint32(12, centralSize, true);
        ev.setUint32(16, offset, true);
        ev.setUint16(20, 0, true);

        return new Blob([...localParts, ...centralParts, new Uint8Array(eocd)], { type: mime });
    }

    function nfBuildZipBlob(entries, mime = 'application/zip') {
        if (typeof Worker === 'undefined' || typeof Blob === 'undefined') {
            return Promise.resolve(nfBuildZipBlobSync(entries, mime));
        }
        return new Promise((resolve) => {
            let workerUrl = '';
            try {
                const workerSrc = `
                    const WASM_B64 = '${NF_CRC32_WASM_B64}';
                    let wasmPromise = null;
                    function getWasm() {
                        if (wasmPromise) return wasmPromise;
                        wasmPromise = (async () => {
                            try {
                                const raw = atob(WASM_B64);
                                const bin = new Uint8Array(raw.length);
                                for (let i = 0; i < raw.length; i++) bin[i] = raw.charCodeAt(i);
                                const { instance } = await WebAssembly.instantiate(bin, {});
                                return instance.exports;
                            } catch (_) {
                                return null;
                            }
                        })();
                        return wasmPromise;
                    }
                    let crcTable = null;
                    function jsCrc32(bytes) {
                        if (!crcTable) {
                            crcTable = new Uint32Array(256);
                            for (let n = 0; n < 256; n++) {
                                let c = n;
                                for (let k = 0; k < 8; k++) c = (c & 1) ? (0xedb88320 ^ (c >>> 1)) : (c >>> 1);
                                crcTable[n] = c >>> 0;
                            }
                        }
                        let crc = 0xffffffff;
                        for (let i = 0; i < bytes.length; i++) crc = crcTable[(crc ^ bytes[i]) & 0xff] ^ (crc >>> 8);
                        return (crc ^ 0xffffffff) >>> 0;
                    }
                    self.onmessage = async (ev) => {
                        try {
                            const { entries: items, mime: outMime } = ev.data;
                            const wasm = await getWasm();
                            const enc = new TextEncoder();
                            const localParts = [];
                            const centralParts = [];
                            let offset = 0;
                            for (let idx = 0; idx < items.length; idx++) {
                                const entry = items[idx];
                                const nameBytes = enc.encode(entry.name);
                                const dataBytes = entry.bytes;
                                let crc;
                                if (wasm && wasm.memory && wasm.crc32) {
                                    try {
                                        const need = dataBytes.length;
                                        if (need > wasm.memory.buffer.byteLength) {
                                            wasm.memory.grow(Math.ceil((need - wasm.memory.buffer.byteLength) / 65536));
                                        }
                                        new Uint8Array(wasm.memory.buffer, 0, need).set(dataBytes);
                                        crc = wasm.crc32(0, need) >>> 0;
                                    } catch (_) {
                                        crc = jsCrc32(dataBytes);
                                    }
                                } else {
                                    crc = jsCrc32(dataBytes);
                                }
                                const lh = new ArrayBuffer(30);
                                const lv = new DataView(lh);
                                lv.setUint32(0, 0x04034b50, true);
                                lv.setUint16(4, 20, true);
                                lv.setUint16(6, 0x0800, true);
                                lv.setUint16(8, 0, true);
                                lv.setUint16(10, 0, true);
                                lv.setUint16(12, 0, true);
                                lv.setUint32(14, crc, true);
                                lv.setUint32(18, dataBytes.length, true);
                                lv.setUint32(22, dataBytes.length, true);
                                lv.setUint16(26, nameBytes.length, true);
                                lv.setUint16(28, 0, true);
                                localParts.push(new Uint8Array(lh), nameBytes, dataBytes);

                                const ch = new ArrayBuffer(46);
                                const cv = new DataView(ch);
                                cv.setUint32(0, 0x02014b50, true);
                                cv.setUint16(4, 20, true);
                                cv.setUint16(6, 20, true);
                                cv.setUint16(8, 0x0800, true);
                                cv.setUint16(10, 0, true);
                                cv.setUint16(12, 0, true);
                                cv.setUint16(14, 0, true);
                                cv.setUint32(16, crc, true);
                                cv.setUint32(20, dataBytes.length, true);
                                cv.setUint32(24, dataBytes.length, true);
                                cv.setUint16(28, nameBytes.length, true);
                                cv.setUint16(30, 0, true);
                                cv.setUint16(32, 0, true);
                                cv.setUint16(34, 0, true);
                                cv.setUint16(36, 0, true);
                                cv.setUint32(38, 0, true);
                                cv.setUint32(42, offset, true);
                                centralParts.push(new Uint8Array(ch), nameBytes);
                                offset += 30 + nameBytes.length + dataBytes.length;
                            }
                            const centralSize = centralParts.reduce((s, p) => s + p.length, 0);
                            const eocd = new ArrayBuffer(22);
                            const ev2 = new DataView(eocd);
                            ev2.setUint32(0, 0x06054b50, true);
                            ev2.setUint16(4, 0, true);
                            ev2.setUint16(6, 0, true);
                            ev2.setUint16(8, items.length, true);
                            ev2.setUint16(10, items.length, true);
                            ev2.setUint32(12, centralSize, true);
                            ev2.setUint32(16, offset, true);
                            ev2.setUint16(20, 0, true);
                            self.postMessage({ ok: true, blob: new Blob([...localParts, ...centralParts, new Uint8Array(eocd)], { type: outMime }) });
                        } catch (err) {
                            self.postMessage({ ok: false });
                        }
                    };
                `;
                workerUrl = URL.createObjectURL(new Blob([workerSrc], { type: 'application/javascript' }));
                const w = new Worker(workerUrl);
                w.onmessage = (e) => {
                    w.terminate();
                    URL.revokeObjectURL(workerUrl);
                    if (e.data && e.data.ok && e.data.blob) resolve(e.data.blob);
                    else resolve(nfBuildZipBlobSync(entries, mime));
                };
                w.onerror = () => {
                    w.terminate();
                    URL.revokeObjectURL(workerUrl);
                    resolve(nfBuildZipBlobSync(entries, mime));
                };
                const transferList = [];
                const seenBufs = new Set();
                for (let i = 0; i < entries.length; i++) {
                    const b = entries[i]?.bytes;
                    if (b && b.buffer instanceof ArrayBuffer && b.byteOffset === 0 && b.byteLength === b.buffer.byteLength && !seenBufs.has(b.buffer)) {
                        seenBufs.add(b.buffer);
                        transferList.push(b.buffer);
                    }
                }
                w.postMessage({ entries, mime }, transferList);
            } catch (_) {
                if (workerUrl) try { URL.revokeObjectURL(workerUrl); } catch (_) {}
                resolve(nfBuildZipBlobSync(entries, mime));
            }
        });
    }

    async function nfBlobToJpegBytes(blob) {
        const bytes = new Uint8Array(await blob.arrayBuffer());
        if (bytes[0] === 0xff && bytes[1] === 0xd8) {
            const img = await createImageBitmap(blob);
            const w = img.width, h = img.height;
            img.close();
            return { bytes, w, h };
        }
        const bmp = await createImageBitmap(blob);
        const w = bmp.width, h = bmp.height;
        let jpgBlob;
        if (typeof OffscreenCanvas !== 'undefined') {
            const oc = new OffscreenCanvas(w, h);
            oc.getContext('2d').drawImage(bmp, 0, 0);
            bmp.close();
            jpgBlob = await oc.convertToBlob({ type: 'image/jpeg', quality: 0.92 });
        } else {
            const c = document.createElement('canvas');
            c.width = w;
            c.height = h;
            c.getContext('2d').drawImage(bmp, 0, 0);
            bmp.close();
            jpgBlob = await new Promise(res => c.toBlob(res, 'image/jpeg', 0.92));
        }
        return { bytes: new Uint8Array(await jpgBlob.arrayBuffer()), w, h };
    }

    async function nfBuildPdfBlob(title, blobs) {
        const enc = new TextEncoder();
        const chunks = [];
        const offsets = [0];
        let pos = 0;
        const pushStr = (s) => { const b = enc.encode(s); chunks.push(b); pos += b.length; };
        const pushBytes = (b) => { chunks.push(b); pos += b.length; };

        pushStr('%PDF-1.4\n%\xFF\xFF\xFF\xFF\n');
        const pageIds = [];
        let nextId = 3;
        const pageEntries = [];

        const BATCH = 4;
        for (let i = 0; i < blobs.length; i += BATCH) {
            const slice = blobs.slice(i, i + BATCH);
            const converted = await Promise.all(slice.map(b => nfBlobToJpegBytes(b).catch(() => null)));
            for (let j = 0; j < converted.length; j++) {
                const res = converted[j];
                if (!res) continue;
                const imgId = nextId++;
                const contId = nextId++;
                const pageId = nextId++;
                pageIds.push(pageId);
                pageEntries.push({ imgId, contId, pageId, bytes: res.bytes, w: res.w, h: res.h });
            }
        }
        if (!pageEntries.length) return null;

        offsets[1] = pos;
        pushStr(`1 0 obj\n<< /Type /Catalog /Pages 2 0 R >>\nendobj\n`);
        offsets[2] = pos;
        pushStr(`2 0 obj\n<< /Type /Pages /Kids [${pageIds.map(id => `${id} 0 R`).join(' ')}] /Count ${pageIds.length} >>\nendobj\n`);

        for (const p of pageEntries) {
            offsets[p.imgId] = pos;
            pushStr(`${p.imgId} 0 obj\n<< /Type /XObject /Subtype /Image /Width ${p.w} /Height ${p.h} /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ${p.bytes.length} >>\nstream\n`);
            pushBytes(p.bytes);
            pushStr('\nendstream\nendobj\n');

            const drawCmd = `q ${p.w} 0 0 ${p.h} 0 0 cm /Im0 Do Q\n`;
            offsets[p.contId] = pos;
            pushStr(`${p.contId} 0 obj\n<< /Length ${drawCmd.length} >>\nstream\n${drawCmd}endstream\nendobj\n`);

            offsets[p.pageId] = pos;
            pushStr(`${p.pageId} 0 obj\n<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${p.w} ${p.h}] /Resources << /XObject << /Im0 ${p.imgId} 0 R >> >> /Contents ${p.contId} 0 R >>\nendobj\n`);
        }

        const xrefPos = pos;
        pushStr(`xref\n0 ${nextId}\n0000000000 65535 f \n`);
        for (let i = 1; i < nextId; i++) {
            pushStr(`${String(offsets[i]).padStart(10, '0')} 00000 n \n`);
        }
        pushStr(`trailer\n<< /Size ${nextId} /Root 1 0 R >>\nstartxref\n${xrefPos}\n%%EOF`);
        return new Blob(chunks, { type: 'application/pdf' });
    }

    async function nfBuildEpubBlob(title, id, blobsExt) {
        const enc = new TextEncoder();
        const safeTitle = escHtml(title || `Gallery ${id}`);
        const entries = [
            { name: 'mimetype', bytes: enc.encode('application/epub+zip') },
            { name: 'META-INF/container.xml', bytes: enc.encode('<?xml version="1.0" encoding="UTF-8"?><container version="1.0" xmlns="urn:oasis:names:tc:opendocument:xmlns:container"><rootfiles><rootfile full-path="OEBPS/content.opf" media-type="application/oebps-package+xml"/></rootfiles></container>') }
        ];
        const manifestItems = [];
        const spineItems = [];
        blobsExt.forEach(({ bytes, ext, mime }, idx) => {
            const p = String(idx + 1).padStart(4, '0');
            const imgPath = `images/${p}.${ext}`;
            const xhtmlPath = `pages/${p}.xhtml`;
            entries.push({ name: `OEBPS/${imgPath}`, bytes });
            entries.push({
                name: `OEBPS/${xhtmlPath}`,
                bytes: enc.encode(`<?xml version="1.0" encoding="utf-8"?><html xmlns="http://www.w3.org/1999/xhtml"><head><title>${safeTitle} - ${idx + 1}</title><style>body{margin:0;background:#000;text-align:center;}img{max-width:100%;max-height:100vh;object-fit:contain;}</style></head><body><img src="../${imgPath}" alt="Page ${idx + 1}"/></body></html>`)
            });
            manifestItems.push(`<item id="img_${p}" href="${imgPath}" media-type="${mime}"/>`);
            manifestItems.push(`<item id="pg_${p}" href="${xhtmlPath}" media-type="application/xhtml+xml"/>`);
            spineItems.push(`<itemref idref="pg_${p}"/>`);
        });
        const nav = `<?xml version="1.0" encoding="utf-8"?><html xmlns="http://www.w3.org/1999/xhtml" xmlns:epub="http://www.idpf.org/2007/ops"><head><title>Nav</title></head><body><nav epub:type="toc"><ol><li><a href="pages/0001.xhtml">${safeTitle}</a></li></ol></nav></body></html>`;
        entries.push({ name: 'OEBPS/nav.xhtml', bytes: enc.encode(nav) });
        const opf = `<?xml version="1.0" encoding="utf-8"?><package xmlns="http://www.idpf.org/2007/opf" version="3.0" unique-identifier="uid"><metadata xmlns:dc="http://purl.org/dc/elements/1.1/"><dc:identifier id="uid">nhentai-${id}</dc:identifier><dc:title>${safeTitle}</dc:title><dc:language>en</dc:language><meta property="rendition:layout">pre-paginated</meta></metadata><manifest><item id="nav" href="nav.xhtml" media-type="application/xhtml+xml" properties="nav"/>${manifestItems.join('')}</manifest><spine>${spineItems.join('')}</spine></package>`;
        entries.push({ name: 'OEBPS/content.opf', bytes: enc.encode(opf) });
        return nfBuildZipBlob(entries, 'application/epub+zip');
    }

    // --- IndexedDB Offline Library ---
    const NF_IDB_NAME = 'NHentaiFlowOfflineDB';
    function nfOpenOfflineDB() {
        return new Promise((resolve, reject) => {
            if (!window.indexedDB) return reject(new Error('IndexedDB unavailable'));
            const req = indexedDB.open(NF_IDB_NAME, 1);
            req.onupgradeneeded = () => {
                const db = req.result;
                if (!db.objectStoreNames.contains('galleries')) db.createObjectStore('galleries', { keyPath: 'id' });
                if (!db.objectStoreNames.contains('pages')) db.createObjectStore('pages', { keyPath: 'key' });
            };
            req.onsuccess = () => resolve(req.result);
            req.onerror = () => reject(req.error || new Error('IDB error'));
        });
    }

    async function nfIdbPutGallery(record, pageBlobs) {
        const db = await nfOpenOfflineDB();
        await new Promise((resolve, reject) => {
            const tx = db.transaction(['galleries', 'pages'], 'readwrite');
            tx.objectStore('galleries').put(record);
            const pStore = tx.objectStore('pages');
            pageBlobs.forEach((blob, idx) => pStore.put({ key: `${record.id}:${idx + 1}`, gid: record.id, page: idx + 1, blob }));
            tx.oncomplete = () => resolve();
            tx.onerror = () => reject(tx.error);
        });
        db.close();
        await nfEnforceOfflineBudget();
    }

    async function nfIdbListGalleries() {
        const db = await nfOpenOfflineDB();
        const rows = await new Promise((resolve, reject) => {
            const tx = db.transaction('galleries', 'readonly');
            const req = tx.objectStore('galleries').getAll();
            req.onsuccess = () => resolve(req.result || []);
            req.onerror = () => reject(req.error);
        });
        db.close();
        return rows.sort((a, b) => (b.savedAt || 0) - (a.savedAt || 0));
    }

    async function nfIdbGetPages(gid, total) {
        const db = await nfOpenOfflineDB();
        const blobs = [];
        await new Promise((resolve) => {
            const tx = db.transaction('pages', 'readonly');
            const store = tx.objectStore('pages');
            let done = 0;
            if (!total) return resolve();
            for (let p = 1; p <= total; p++) {
                const req = store.get(`${gid}:${p}`);
                req.onsuccess = () => {
                    blobs[p - 1] = req.result ? req.result.blob : null;
                    if (++done === total) resolve();
                };
                req.onerror = () => { if (++done === total) resolve(); };
            }
        });
        db.close();
        return blobs.filter(Boolean);
    }

    async function nfIdbDeleteGallery(gid) {
        const db = await nfOpenOfflineDB();
        await new Promise((resolve, reject) => {
            const tx = db.transaction(['galleries', 'pages'], 'readwrite');
            tx.objectStore('galleries').delete(String(gid));
            const pStore = tx.objectStore('pages');
            const curReq = pStore.openCursor();
            curReq.onsuccess = (e) => {
                const cur = e.target.result;
                if (!cur) return;
                if (cur.value && String(cur.value.gid) === String(gid)) cur.delete();
                cur.continue();
            };
            tx.oncomplete = () => resolve();
            tx.onerror = () => reject(tx.error);
        });
        db.close();
    }

    async function nfEnforceOfflineBudget() {
        const maxBytes = (numSetting('offlineCacheBudgetMB') || 500) * 1024 * 1024;
        const rows = await nfIdbListGalleries();
        let total = rows.reduce((s, r) => s + (Number(r.bytes) || 0), 0);
        if (total <= maxBytes) return;
        const evictable = rows.slice().sort((a, b) => (a.savedAt || 0) - (b.savedAt || 0));
        for (const r of evictable) {
            if (total <= maxBytes) break;
            if (favCache.has(String(r.id))) continue;
            await nfIdbDeleteGallery(r.id);
            total -= (Number(r.bytes) || 0);
        }
    }

    async function nfExportOrSaveGallery(gid, mode) {
        const sid = String(gid || '');
        if (!sid) return;
        showToast(`Preparing ${mode.toUpperCase()} for #${sid}...`);
        const meta = await getMeta(sid, false, { wait: true });
        if (!meta || !Array.isArray(meta.pagesData) || !meta.pagesData.length) {
            showToast('Could not fetch gallery page list');
            return;
        }
        const urls = meta.pagesData.map(pd => cdnUrl('image', pd.path));
        const blobs = new Array(urls.length);
        let done = 0;
        let cursor = 0;
        const worker = async () => {
            while (cursor < urls.length) {
                const idx = cursor++;
                try {
                    blobs[idx] = await nfFetchBlobCors(urls[idx]);
                } catch (_) { blobs[idx] = null; }
                done++;
                if (done % 5 === 0 || done === urls.length) {
                    showToast(`${mode.toUpperCase()}: ${done}/${urls.length} pages`, 1500);
                }
            }
        };
        await Promise.all([worker(), worker(), worker(), worker()]);
        const validBlobs = blobs.filter(Boolean);
        if (!validBlobs.length) {
            showToast('Failed to download pages (network/CORS)');
            return;
        }
        const safeName = (meta.title || `nhentai_${sid}`).replace(/[\\/:*?"<>|]+/g, '_').slice(0, 70);

        if (mode === 'offline') {
            const totalBytes = validBlobs.reduce((s, b) => s + b.size, 0);
            await nfIdbPutGallery({
                id: sid,
                title: meta.title || `#${sid}`,
                total: validBlobs.length,
                bytes: totalBytes,
                savedAt: Date.now()
            }, validBlobs);
            showToast(`Saved #${sid} offline (${(totalBytes / 1048576).toFixed(1)} MB)`);
            return;
        }

        let outBlob;
        let ext = mode;
        if (mode === 'cbz') {
            const entries = [];
            for (let i = 0; i < validBlobs.length; i++) {
                const b = validBlobs[i];
                const u8 = new Uint8Array(await b.arrayBuffer());
                const imgExt = (b.type || '').includes('png') ? 'png' : ((b.type || '').includes('webp') ? 'webp' : 'jpg');
                entries.push({ name: `${String(i + 1).padStart(4, '0')}.${imgExt}`, bytes: u8 });
            }
            outBlob = await nfBuildZipBlob(entries, 'application/vnd.comicbook+zip');
        } else if (mode === 'epub') {
            const items = [];
            for (let i = 0; i < validBlobs.length; i++) {
                const b = validBlobs[i];
                const u8 = new Uint8Array(await b.arrayBuffer());
                const mime = b.type || 'image/jpeg';
                const imgExt = mime.includes('png') ? 'png' : (mime.includes('webp') ? 'webp' : 'jpg');
                items.push({ bytes: u8, ext: imgExt, mime });
            }
            outBlob = await nfBuildEpubBlob(meta.title || `#${sid}`, sid, items);
        } else if (mode === 'pdf') {
            outBlob = await nfBuildPdfBlob(meta.title || `#${sid}`, validBlobs);
        }

        if (outBlob) {
            const a = document.createElement('a');
            a.href = URL.createObjectURL(outBlob);
            a.download = `${safeName}_${sid}.${ext}`;
            document.body.appendChild(a);
            a.click();
            setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 4000);
            showToast(`Exported ${ext.toUpperCase()} (${validBlobs.length}p)`);
        }
    }

    async function nfOpenOfflineReaderOverlay(gid, title, total) {
        const blobs = await nfIdbGetPages(gid, total);
        if (!blobs.length) { showToast('No offline pages found'); return; }
        const ov = document.createElement('div');
        ov.className = 'nf-offline-reader';
        ov.innerHTML = `
            <div class="nf-offline-reader-head">
                <strong style="font-size:13px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${escHtml(title)} (${blobs.length}p)</strong>
                <button type="button" class="nf-btn nf-btn-ghost nf-off-close"><i class="fa fa-times"></i> Close</button>
            </div>
            <div class="nf-offline-reader-pages"></div>
        `;
        const host = ov.querySelector('.nf-offline-reader-pages');
        const urls = [];
        const imgEls = [];
        blobs.forEach((b, i) => {
            if (!b) return;
            const u = URL.createObjectURL(b);
            urls.push(u);
            const im = document.createElement('img');
            im.src = u;
            im.dataset.nfOffPage = String(i + 1);
            im.loading = i < 3 ? 'eager' : 'lazy';
            host.appendChild(im);
            imgEls.push(im);
        });
        let offObs = null;
        if (typeof IntersectionObserver === 'function' && settings.enableReadProgress) {
            offObs = new IntersectionObserver((entries) => {
                let topPg = 0;
                entries.forEach(en => {
                    if (en.isIntersecting) {
                        const pg = parseInt(en.target.dataset.nfOffPage, 10) || 0;
                        if (pg > topPg) topPg = pg;
                    }
                });
                if (topPg > 0) setReadProgress(gid, topPg, blobs.length, title, '', true);
            }, { root: ov, threshold: 0.35 });
            imgEls.forEach(im => offObs.observe(im));
        }
        ov.querySelector('.nf-off-close').onclick = () => {
            if (offObs) offObs.disconnect();
            urls.forEach(u => URL.revokeObjectURL(u));
            ov.remove();
        };
        document.body.appendChild(ov);
        const savedProg = settings.enableReadProgress ? getReadProgress(gid) : null;
        if (savedProg && savedProg.page > 1 && imgEls[savedProg.page - 1]) {
            requestAnimationFrame(() => imgEls[savedProg.page - 1].scrollIntoView({ block: 'start' }));
        }
    }

    async function openOfflineLibraryModal() {
        let rows = [];
        try { rows = await nfIdbListGalleries(); } catch (e) { showToast('IndexedDB unavailable'); return; }
        const totalBytes = rows.reduce((s, r) => s + (Number(r.bytes) || 0), 0);
        const totalMB = (totalBytes / 1048576).toFixed(1);
        const budget = numSetting('offlineCacheBudgetMB') || 500;
        const pct = Math.min(100, Math.round((Number(totalMB) / budget) * 100));
        const modal = document.createElement('div');
        modal.className = 'nf-modal-overlay active';
        modal.innerHTML = `
            <div class="nf-modal" role="dialog" aria-modal="true">
                <div class="nf-modal-header">
                    <h2><i class="fa fa-hdd"></i> Offline Library (${totalMB} / ${budget} MB)</h2>
                    <button type="button" class="nf-modal-close"><i class="fa fa-times"></i></button>
                </div>
                <div class="nf-modal-body">
                    <div class="nf-quota-bar-wrap" title="${pct}% of offline budget used"><div class="nf-quota-bar-fill" style="width:${pct}%"></div></div>
                    <div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:10px;">
                        <button type="button" class="nf-btn nf-btn-ghost nf-off-keepfav"><i class="fa fa-heart"></i> Keep Favorites Only</button>
                        <button type="button" class="nf-btn nf-btn-ghost nf-off-pruneread"><i class="fa fa-broom"></i> Remove Completed</button>
                    </div>
                    <div class="nf-off-list" style="display:flex;flex-direction:column;gap:8px;">
                        ${rows.length ? rows.map(r => `
                            <div style="display:flex;align-items:center;justify-content:space-between;gap:6px;background:#202026;padding:8px 10px;border-radius:8px;border:1px solid #30303a;">
                                <div style="min-width:0;flex:1;">
                                    <div style="font-size:13px;font-weight:700;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${escHtml(r.title)}</div>
                                    <div style="font-size:11px;color:#999;">#${escHtml(r.id)} · ${r.total}p · ${((r.bytes || 0) / 1048576).toFixed(1)} MB</div>
                                </div>
                                <button type="button" class="nf-btn nf-btn-primary nf-off-read" data-id="${escHtml(r.id)}" data-title="${escHtml(r.title)}" data-total="${r.total}">Read</button>
                                <button type="button" class="nf-btn nf-btn-ghost nf-off-cbz" data-id="${escHtml(r.id)}" data-title="${escHtml(r.title)}" data-total="${r.total}" title="Export CBZ"><i class="fa fa-file-archive"></i></button>
                                <button type="button" class="nf-btn nf-btn-ghost nf-off-del" data-id="${escHtml(r.id)}"><i class="fa fa-trash"></i></button>
                            </div>
                        `).join('') : '<div style="color:#888;font-size:13px;">No galleries saved offline yet. Open any gallery or reader menu and tap Save Offline.</div>'}
                    </div>
                </div>
            </div>
        `;
        modal.querySelector('.nf-modal-close').onclick = () => modal.remove();
        modal.onclick = (e) => { if (e.target === modal) modal.remove(); };
        modal.querySelector('.nf-off-keepfav').onclick = async () => {
            for (const r of rows) {
                if (!favCache.has(String(r.id))) await nfIdbDeleteGallery(r.id);
            }
            modal.remove();
            openOfflineLibraryModal();
        };
        modal.querySelector('.nf-off-pruneread').onclick = async () => {
            let pruned = 0;
            for (const r of rows) {
                const p = getReadProgress(r.id);
                if (p && r.total > 0 && p.page >= r.total) {
                    await nfIdbDeleteGallery(r.id);
                    pruned++;
                }
            }
            showToast(pruned ? `Removed ${pruned} completed offline gallery(ies)` : 'No completed offline galleries');
            modal.remove();
            openOfflineLibraryModal();
        };
        modal.querySelectorAll('.nf-off-read').forEach(btn => {
            btn.onclick = () => nfOpenOfflineReaderOverlay(btn.dataset.id, btn.dataset.title, Number(btn.dataset.total));
        });
        modal.querySelectorAll('.nf-off-cbz').forEach(btn => {
            btn.onclick = async () => {
                const id = btn.dataset.id;
                const tot = Number(btn.dataset.total) || 0;
                const title = (btn.dataset.title || id).replace(/[\\/:*?"<>|]/g, '_').slice(0, 60);
                const blobs = await nfIdbGetPages(id, tot);
                const entries = [];
                for (let i = 0; i < blobs.length; i++) {
                    if (!blobs[i]) continue;
                    const ext = /png/i.test(blobs[i].type) ? 'png' : (/webp/i.test(blobs[i].type) ? 'webp' : 'jpg');
                    entries.push({ name: `${String(i + 1).padStart(3, '0')}.${ext}`, bytes: new Uint8Array(await blobs[i].arrayBuffer()) });
                }
                if (!entries.length) { showToast('No cached pages found'); return; }
                const cbz = await nfBuildZipBlob(entries, 'application/vnd.comicbook+zip');
                const a = document.createElement('a');
                a.href = URL.createObjectURL(cbz);
                a.download = `${title} [${id}].cbz`;
                a.click();
                setTimeout(() => URL.revokeObjectURL(a.href), 5000);
                showToast(`Exported ${title}.cbz`);
            };
        });
        modal.querySelectorAll('.nf-off-del').forEach(btn => {
            btn.onclick = async () => {
                await nfIdbDeleteGallery(btn.dataset.id);
                modal.remove();
                openOfflineLibraryModal();
            };
        });
        document.body.appendChild(modal);
    }

    // --- Recent Search Chips ---
    function nfRecordRecentSearch(q) {
        const clean = String(q || '').trim();
        if (!clean) return;
        const list = nfExtReadJson(NF_EXT_KEYS.recentSearches, []).filter(x => x !== clean);
        list.unshift(clean);
        nfExtWriteJson(NF_EXT_KEYS.recentSearches, list.slice(0, 10));
    }

    function nfInitRecentSearchChips() {
        const form = document.querySelector(SEL.searchForm);
        const input = form?.querySelector('input[name="q"], input[type="search"], input[type="text"]');
        if (!form || !input || input.dataset.nfRecentBound === '1') return;
        input.dataset.nfRecentBound = '1';
        let qPreview = form.parentElement?.querySelector('.nf-q-preview');
        if (!qPreview) {
            qPreview = document.createElement('div');
            qPreview.className = 'nf-q-preview';
            qPreview.style.cssText = 'font-size:11px;color:#888;padding:2px 4px;min-height:13px;';
            form.insertAdjacentElement('afterend', qPreview);
        }
        const updQPreview = () => {
            const suf = String(settings.defaultSearchSuffix || '').trim();
            const cur = (input.value || '').trim();
            if (!cur) { qPreview.textContent = ''; return; }
            if (!suf) { qPreview.textContent = `→ ${cur}`; return; }
            const missing = suf.split(/\s+/).filter(Boolean).filter(t => !cur.toLowerCase().includes(t.toLowerCase()));
            qPreview.textContent = missing.length ? `→ ${cur} ${missing.join(' ')}` : `→ ${cur}`;
        };
        input.addEventListener('input', updQPreview);
        updQPreview();
        form.addEventListener('submit', () => {
            const suf = String(settings.defaultSearchSuffix || '').trim();
            if (suf && input) {
                const cur = input.value.trim();
                if (cur) {
                    const missing = suf.split(/\s+/).filter(Boolean).filter(t => !cur.toLowerCase().includes(t.toLowerCase()));
                    if (missing.length) setInputValue(input, `${cur} ${missing.join(' ')}`.trim());
                }
            }
            nfRecordRecentSearch(input.value);
        });
        input.addEventListener('focus', () => {
            if (!settings.enableRecentSearchChips) return;
            const list = nfExtReadJson(NF_EXT_KEYS.recentSearches, []);
            if (!list.length) return;
            let host = document.getElementById('nf-recent-searches');
            if (!host) {
                host = document.createElement('div');
                host.id = 'nf-recent-searches';
                host.className = 'nf-recent-searches';
                form.insertAdjacentElement('afterend', host);
            }
            host.innerHTML = `<span style="font-size:11px;color:#888;align-self:center;">Recent:</span>` +
                list.map(q => `<button type="button" class="nf-recent-chip" data-q="${escHtml(q)}">${escHtml(q)}</button>`).join('') +
                `<button type="button" class="nf-recent-chip nf-recent-clear" title="Clear recent">✕</button>`;
            host.querySelectorAll('.nf-recent-chip[data-q]').forEach(btn => {
                btn.onmousedown = (e) => {
                    e.preventDefault();
                    setInputValue(input, btn.dataset.q);
                    form.requestSubmit ? form.requestSubmit() : form.submit();
                };
            });
            host.querySelector('.nf-recent-clear').onmousedown = (e) => {
                e.preventDefault();
                nfExtWriteJson(NF_EXT_KEYS.recentSearches, []);
                host.remove();
            };
        });
        input.addEventListener('blur', () => {
            setTimeout(() => {
                const host = document.getElementById('nf-recent-searches');
                if (host) host.remove();
            }, 180);
        });
    }

    function nfInitForYouSearchChips() {
        const form = document.querySelector(SEL.searchForm);
        const input = form?.querySelector('input[name="q"], input[type="search"], input[type="text"]');
        if (!form || !input) return;
        const curQ = (input.value || '').trim() || (new URLSearchParams(window.location.search).get('q') || '').trim();
        if (curQ) return;
        let host = document.getElementById('nf-foryou-searches');
        const top = [...nfGetTagAffinityMap().entries()].sort((a, b) => b[1] - a[1]).slice(0, 3).map(([n]) => n);
        if (!top.length) { host?.remove(); return; }
        const sig = top.join('|');
        if (!host) {
            host = document.createElement('div');
            host.id = 'nf-foryou-searches';
            host.className = 'nf-recent-searches';
            form.insertAdjacentElement('afterend', host);
        }
        if (host.dataset.sig === sig) return;
        host.dataset.sig = sig;
        host.innerHTML = `<span style="font-size:11px;color:#888;align-self:center;">Because you read:</span>` + top.map(n => `<button type="button" class="nf-recent-chip nf-foryou-chip" data-q="${escHtml(n)}">${escHtml(n)}</button>`).join('');
        host.querySelectorAll('.nf-foryou-chip').forEach(btn => {
            btn.onmousedown = (e) => { e.preventDefault(); setInputValue(input, btn.dataset.q); form.requestSubmit ? form.requestSubmit() : form.submit(); };
        });
    }

    let _nfAffinityCache = null;
    let _nfAffinityTs = 0;
    function nfGetTagAffinityMap() {
        if (_nfAffinityCache && (Date.now() - _nfAffinityTs) < 15000) return _nfAffinityCache;
        const weights = new Map();
        const addMeta = (meta, w) => {
            if (!meta || !Array.isArray(meta.tags)) return;
            meta.tags.forEach(t => {
                if (!t || !t.name || IGNORE_DISCOVER_TAGS.has(t.name)) return;
                if (t.type !== 'tag' && t.type !== 'artist' && t.type !== 'parody') return;
                weights.set(t.name, (weights.get(t.name) || 0) + w);
            });
        };
        favCache.forEach(fid => addMeta(metaCache.get(fid) || metaStoreGet(fid), 3));
        const ratings = nfExtReadJson(NF_EXT_KEYS.ratings, {});
        Object.keys(ratings).forEach(gid => { if (ratings[gid] >= 4) addMeta(metaCache.get(gid) || metaStoreGet(gid), ratings[gid]); });
        readHistoryList.slice(0, 40).forEach(h => { if (h && h.id) addMeta(metaCache.get(String(h.id)) || metaStoreGet(String(h.id)), 1); });
        _nfAffinityCache = weights;
        _nfAffinityTs = Date.now();
        return weights;
    }

    function nfCleanTitleText(raw) {
        const str = String(raw || '').trim();
        if (!str) return '';
        let cleaned = str.replace(/^(?:\s*(?:\[[^\]]*\]|\([^)]*\)|\{[^}]*\})\s*)+/, '').trim();
        // Strip all trailing groups: languages, credits, events, and parodies.
        let trail;
        while ((trail = cleaned.match(/\s*(?:\[[^\]]*\]|\{[^}]*\}|\([^)]*\))\s*$/))) {
            cleaned = cleaned.slice(0, trail.index).trim();
            if (!cleaned) break;
        }
        cleaned = cleaned.replace(/\s{2,}/g, ' ').trim();
        return cleaned || str;
    }

    // --- Card Light Enhancements ---
    let nfEnhancedCardSet = new WeakSet();
    let nfEnhancedDupSeen = new Set();
    let nfEnhancedSig = '';
    function nfEnhanceCards() {
        const cards = document.querySelectorAll(`#content ${SEL.gallery}`);
        if (!cards.length) return;
        const sig = `${window.location.pathname}${window.location.search}|${settings.cleanCardTitles?1:0}|${settings.showCodeCopyPill?1:0}|${settings.showLanguageFlag?1:0}|${settings.autoBlurTags||''}|${settings.detectDuplicateCards?1:0}|${settings.markDuplicateCards?1:0}|${settings.showReadTimeBadge?1:0}|${settings.showReadTimeEstimate?1:0}|${settings.showTagAffinityBadge?1:0}`;
        if (sig !== nfEnhancedSig) {
            nfEnhancedSig = sig;
            nfEnhancedCardSet = new WeakSet();
            nfEnhancedDupSeen.clear();
        }
        const blurList = String(settings.autoBlurTags || '').split(',').map(s => s.trim().toLowerCase()).filter(Boolean);
        const dupSeen = nfEnhancedDupSeen;
        cards.forEach(card => {
            if (nfEnhancedCardSet.has(card)) return;
            nfEnhancedCardSet.add(card);
            const id = card.dataset.gid || card.querySelector(SEL.cover)?.getAttribute('href')?.match(/\/g\/(\d+)/)?.[1] || '';
            if (!id) return;
            const meta = metaCache.get(id) || metaStoreGet(id);

            // Clean card titles (reversible, flag-safe)
            const cap = card.querySelector(SEL.caption);
            if (cap) {
                const textNodes = [...cap.childNodes].filter(n => n.nodeType === 3 && n.nodeValue.trim());
                const targetNode = textNodes.length === 1 ? textNodes[0] : null;
                if (settings.cleanCardTitles) {
                    const rawCap = cap.dataset.nfOrigCap || (targetNode ? targetNode.nodeValue : cap.textContent);
                    if (!cap.dataset.nfOrigCap) cap.dataset.nfOrigCap = rawCap;
                    const cleaned = nfCleanTitleText(rawCap);
                    if (cleaned) {
                        if (targetNode) { if (targetNode.nodeValue.trim() !== cleaned) targetNode.nodeValue = ` ${cleaned}`; }
                        else if (cap.textContent !== cleaned) cap.textContent = cleaned;
                    }
                } else if (cap.dataset.nfOrigCap) {
                    if (targetNode) { if (targetNode.nodeValue !== cap.dataset.nfOrigCap) targetNode.nodeValue = cap.dataset.nfOrigCap; }
                    else if (cap.textContent !== cap.dataset.nfOrigCap) cap.textContent = cap.dataset.nfOrigCap;
                }
            }

            // One-tap #ID copy pill
            let existingCode = card.querySelector('.nf-code-pill');
            if (settings.showCodeCopyPill) {
                if (!existingCode) {
                    existingCode = document.createElement('button');
                    existingCode.type = 'button';
                    existingCode.className = 'nf-code-pill';
                    existingCode.textContent = `#${id}`;
                    existingCode.title = 'Tap to copy gallery code';
                    existingCode.onclick = (e) => {
                        stopEvent(e);
                        copyToClipboard(id);
                        nfHaptic(12);
                        showToast(`Copied #${id}`);
                    };
                    card.appendChild(existingCode);
                }
                existingCode.style.display = '';
            } else if (existingCode) {
                existingCode.style.display = 'none';
            }

            // Estimated read time
            const pages = getCachedPageCount(id) || meta?.total || 0;
            let existingRt = card.querySelector('.nf-readtime-pill');
            if (settings.showReadTimeEstimate && pages > 0) {
                if (!existingRt) {
                    existingRt = document.createElement('span');
                    existingRt.className = 'nf-readtime-pill';
                    card.appendChild(existingRt);
                }
                existingRt.textContent = nfFormatReadTime(pages);
                existingRt.style.display = '';
            } else if (existingRt) {
                existingRt.style.display = 'none';
            }

            // Smart Tag Affinity badge
            let existingAff = card.querySelector('.nf-affinity-pill');
            if (settings.showTagAffinityBadge && meta && Array.isArray(meta.tags)) {
                const affMap = nfGetTagAffinityMap();
                let hits = 0, totalW = 0;
                meta.tags.forEach(t => {
                    if (!t?.name || IGNORE_DISCOVER_TAGS.has(t.name)) return;
                    const w = affMap.get(t.name) || 0;
                    if (w > 0) { hits++; totalW += Math.min(8, w); }
                });
                const score = hits ? Math.min(99, Math.round(45 + hits * 11 + totalW * 1.4)) : 0;
                if (score >= 60) {
                    if (!existingAff) {
                        existingAff = document.createElement('span');
                        existingAff.className = 'nf-affinity-pill';
                        card.appendChild(existingAff);
                    }
                    existingAff.textContent = `${score}%`;
                    existingAff.title = 'Tag affinity match';
                    existingAff.style.display = '';
                } else if (existingAff) {
                    existingAff.style.display = 'none';
                }
            } else if (existingAff) {
                existingAff.style.display = 'none';
            }

            // Smart Duplicate / Re-Upload detector
            let existingDup = card.querySelector('.nf-dup-pill');
            if (settings.detectDuplicateCards && cap) {
                const rawTitle = cap.dataset.nfOrigCap || cap.textContent || '';
                const normKey = nfNormalizeSeriesTitle(rawTitle);
                const chNum = nfExtractChapterNum(rawTitle);
                const dupKey = normKey.length >= 6 ? `${normKey}|${chNum}` : '';
                // Compare against cards currently in the DOM (not a persistent seen-set:
                // hydration replaces card nodes, which made every card flag its former self).
                let isDup = false;
                if (dupKey) {
                    isDup = [...document.querySelectorAll(`#content ${SEL.gallery}`)].some(other => {
                        if (other === card) return false;
                        const oc = other.querySelector(SEL.caption);
                        const oRaw = oc?.dataset.nfOrigCap || oc?.textContent || '';
                        const oNorm = nfNormalizeSeriesTitle(oRaw);
                        return oNorm.length >= 6 && `${oNorm}|${nfExtractChapterNum(oRaw)}` === dupKey;
                    });
                }
                if (isDup) {
                    if (!existingDup) {
                        existingDup = document.createElement('span');
                        existingDup.className = 'nf-dup-pill';
                        existingDup.textContent = 'Dup';
                        existingDup.title = 'Possible duplicate / re-upload in this list';
                        card.appendChild(existingDup);
                    }
                    existingDup.style.display = '';
                } else if (existingDup) {
                    existingDup.style.display = 'none';
                }
            } else if (existingDup) {
                existingDup.style.display = 'none';
            }

            // Auto-blur tags
            const coverImg = card.querySelector(SEL.coverImage);
            if (coverImg) {
                const hit = !!(blurList.length && meta && Array.isArray(meta.tags) && meta.tags.some(t => blurList.includes(String(t.name || '').toLowerCase())));
                if (hit) {
                    coverImg.style.filter = 'blur(14px)';
                    coverImg.dataset.nfAutoBlurred = '1';
                } else if (coverImg.dataset.nfAutoBlurred === '1') {
                    coverImg.style.filter = '';
                    delete coverImg.dataset.nfAutoBlurred;
                }
            }

            // Blacklist reason badge on dimmed cards
            if (card.classList.contains('nf-blacklisted') && !card.querySelector('.nf-bl-reason')) {
                const reason = card.dataset.nfBlReason || 'Blacklisted';
                const rb = document.createElement('span');
                rb.className = 'nf-bl-reason';
                rb.textContent = reason;
                card.appendChild(rb);
            }
        });
    }

    // --- Quick-Filter Extras (Page Presets, Deep Search, Tag Roulette) ---
    function nfInjectQuickFilterExtras() {
        const bar = document.getElementById('nf-grid-filter-bar');
        if (!bar || bar.querySelector('.nf-gf-preset-row')) return;
        const row = document.createElement('div');
        row.className = 'nf-gf-preset-row';
        row.innerHTML = `
            <button type="button" class="nf-gf-chip nf-gf-mini" data-min="" data-max="24">Short &lt;25p</button>
            <button type="button" class="nf-gf-chip nf-gf-mini" data-min="25" data-max="60">Med 25–60p</button>
            <button type="button" class="nf-gf-chip nf-gf-mini" data-min="61" data-max="">Long 60p+</button>
            <button type="button" class="nf-gf-chip nf-gf-mini nf-gf-roulette"><i class="fa fa-dice"></i> Fav Tag</button>
            <button type="button" class="nf-gf-chip nf-gf-mini nf-gf-foryou"><i class="fa fa-sparkles"></i> For You</button>
            <button type="button" class="nf-gf-chip nf-gf-mini nf-gf-fprof"><i class="fa fa-filter"></i> Profile</button>
            <button type="button" class="nf-gf-chip nf-gf-mini nf-gf-batch"><i class="fa fa-check-square"></i> Select</button>
            <button type="button" class="nf-gf-chip nf-gf-mini nf-gf-deep"><i class="fa fa-spider"></i> Deep</button>
        `;
        row.querySelectorAll('[data-min]').forEach(btn => {
            btn.onclick = () => {
                const active = btn.classList.contains('active');
                row.querySelectorAll('[data-min]').forEach(b => b.classList.remove('active'));
                if (active) {
                    gridFilterState.minPages = '';
                    gridFilterState.maxPages = '';
                } else {
                    btn.classList.add('active');
                    gridFilterState.minPages = btn.dataset.min;
                    gridFilterState.maxPages = btn.dataset.max;
                }
                const minInp = bar.querySelector('.nf-gf-pages[data-bound="min"]');
                const maxInp = bar.querySelector('.nf-gf-pages[data-bound="max"]');
                if (minInp) minInp.value = gridFilterState.minPages;
                if (maxInp) maxInp.value = gridFilterState.maxPages;
                applyGridQuickFilter();
            };
        });
        row.querySelector('.nf-gf-roulette').onclick = () => {
            const tags = [];
            favCache.forEach(fid => {
                const m = metaCache.get(fid) || metaStoreGet(fid);
                if (m && Array.isArray(m.tags)) {
                    m.tags.forEach(t => { if (t.type === 'tag' && !IGNORE_DISCOVER_TAGS.has(t.name)) tags.push(t.name); });
                }
            });
            if (!tags.length) { showToast('Cache or favorite a few galleries first'); return; }
            const chosen = tags[Math.floor(Math.random() * tags.length)];
            window.location.assign(`/search/?q=${encodeURIComponent(`"${chosen}"`)}`);
        };
        const minInp = bar.querySelector('.nf-gf-pages[data-bound="min"]');
        const maxInp = bar.querySelector('.nf-gf-pages[data-bound="max"]');
        [minInp, maxInp].forEach(inp => {
            if (inp && !inp.dataset.nfPresetSync) {
                inp.dataset.nfPresetSync = '1';
                inp.addEventListener('input', () => row.querySelectorAll('[data-min]').forEach(b => b.classList.remove('active')));
            }
        });
        row.querySelector('.nf-gf-foryou').onclick = () => {
            const top = [...nfGetTagAffinityMap().entries()].sort((a, b) => b[1] - a[1]).slice(0, 6).map(e => e[0]);
            if (!top.length) { showToast('Favorite or read a few galleries first'); return; }
            const picks = top.sort(() => Math.random() - 0.5).slice(0, 2);
            window.location.assign(`/search/?q=${encodeURIComponent(picks.map(t => `"${t}"`).join(' '))}`);
        };
        row.querySelector('.nf-gf-fprof').onclick = () => openFilterProfilesModal();
        row.querySelector('.nf-gf-batch').onclick = () => {
            bar.classList.remove('is-open');
            nfToggleBatchMode();
        };
        row.querySelector('.nf-gf-deep').onclick = () => {
            bar.classList.remove('is-open');
            openDeepSearchModal();
        };
        bar.appendChild(row);
    }

    // --- Multi-Page Batch Loader (+3 Pages) ---
    function nfEnhanceLoadMoreBtn() {
        const btn = document.querySelector('.nf-load-more-btn');
        if (!btn || btn.parentElement?.querySelector('.nf-load-more-batch')) return;
        const batch = document.createElement('button');
        batch.type = 'button';
        batch.className = 'nf-btn nf-btn-ghost nf-load-more-batch';
        batch.style.marginLeft = '8px';
        batch.textContent = '+3 Pages';
        batch.onclick = async () => {
            batch.disabled = true;
            for (let i = 0; i < 3; i++) {
                const curBtn = document.querySelector('.nf-load-more-btn');
                if (!curBtn || curBtn.disabled) break;
                curBtn.click();
                for (let t = 0; t < 24; t++) {
                    await new Promise(r => setTimeout(r, 250));
                    const b2 = document.querySelector('.nf-load-more-btn');
                    if (!b2 || !b2.disabled) break;
                }
            }
            if (batch.isConnected) batch.disabled = false;
        };
        btn.insertAdjacentElement('afterend', batch);
    }

    // --- Sequel / Anthology Detector on Gallery Page ---
    function nfSeriesKey(title) {
        const raw = String(title || '').trim();
        if (!raw) return '';
        const base = nfNormalizeSeriesTitle(raw);
        if (!base) return '';
        let artist = '';
        const lead = raw.match(/^\s*(?:\[([^\]]*)\]|\{([^}]*)\}|\(([^)]*)\))\s*/);
        if (lead) {
            const inside = (lead[1] ?? lead[2] ?? lead[3] ?? '').trim().toLowerCase();
            if (inside && !/^(english|japanese|chinese|korean|digital|color|colour|uncensored|censored)$/i.test(inside)) artist = inside;
        }
        let parody = '';
        const parenGroups = [...raw.matchAll(/\(([^)]*)\)/g)];
        if (parenGroups.length) {
            const last = parenGroups[parenGroups.length - 1][1].trim().toLowerCase();
            if (last && !/^c\d{2,3}$/i.test(last) && !/^(comic|comiket)/i.test(last) && last !== 'ai translation' && last !== 'ai translated') parody = last;
        }
        return `${artist}|${base}|${parody}`;
    }

    function nfNormalizeSeriesTitle(s) {
        return String(s || '').toLowerCase()
            .replace(/\[[^\]]+\]|\([^)]+\)|\{[^}]+\}/g, ' ')
            .replace(/\b(?:vol\.?|volume|ch\.?|chapter|pt\.?|part|ep\.?|episode|no\.?|#)\s*(?:\d+(?:\.\d+)?|[ivx]{1,5})\b/gi, ' ')
            .replace(/(?:前編|中編|後編|その\d+|第\d+話|\d+話)/g, ' ')
            .replace(/\b(?:[ivx]{2,5}|\d+(?:\.\d+)?(?:st|nd|rd|th)?)\s*$/gi, ' ')
            .replace(/[^a-z0-9\u3040-\u30ff\u4e00-\u9faf]+/g, ' ')
            .trim();
    }

    function nfExtractChapterNum(s) {
        const str = String(s || '').replace(/\[[^\]]*\]|\([^)]*\)/g, ' ').trim();
        if (/前編/.test(str)) return 1;
        if (/中編/.test(str)) return 2;
        if (/後編/.test(str)) return 3;
        const m = str.match(/(?:vol\.?|volume|ch\.?|chapter|pt\.?|part|ep\.?|episode|no\.?|#|その|第)\s*(\d+(?:\.\d+)?)/i)
            || str.match(/(\d+)話/i)
            || str.match(/\b(\d+(?:\.\d+)?)\s*(?:\||$)/);
        if (m) return parseFloat(m[1]) || 0;
        const rom = str.match(/(?:vol\.?|volume|ch\.?|chapter|pt\.?|part|ep\.?|episode)\s+(i|ii|iii|iv|v|vi|vii|viii|ix|x)\b|\s+(ii|iii|iv|v|vi|vii|viii|ix|x)\s*(?:\||$)/i);
        if (rom) {
            const map = { i: 1, ii: 2, iii: 3, iv: 4, v: 5, vi: 6, vii: 7, viii: 8, ix: 9, x: 10 };
            return map[(rom[1] || rom[2] || '').toLowerCase()] || 0;
        }
        return 0;
    }

    function nfGetCurrentGalleryLangArtist(curId) {
        let lang = '', artist = '', jpTitle = '';
        const meta = metaCache.get(String(curId)) || metaStoreGet(String(curId));
        if (meta && Array.isArray(meta.tags)) {
            const l = meta.tags.find(t => t.type === 'language' && t.name !== 'translated');
            const a = meta.tags.find(t => t.type === 'artist');
            if (l) lang = l.name;
            if (a) artist = a.name;
        }
        if (!lang) {
            const lEl = [...document.querySelectorAll('#tags a[href*="/language/"] .name')].find(el => el.textContent.trim().toLowerCase() !== 'translated');
            if (lEl) lang = lEl.textContent.trim().toLowerCase();
            else {
                const lTag = document.querySelector('#tags a[href*="/language/"]');
                if (lTag) {
                    const lt = lTag.textContent.replace(/\s*\d+(?:\.\d+)?[km]?\s*$/i, '').trim().toLowerCase();
                    if (lt && lt !== 'translated') lang = lt;
                }
            }
        }
        if (!artist) {
            const aEl = document.querySelector('#tags a[href*="/artist/"] .name');
            if (aEl) artist = aEl.textContent.trim().toLowerCase();
            else {
                const aTag = document.querySelector('#tags a[href*="/artist/"]');
                if (aTag) artist = aTag.textContent.replace(/\s*\d+(?:\.\d+)?[km]?\s*$/i, '').trim().toLowerCase();
            }
        }
        const h2 = document.querySelector('#info h2.title .pretty, #info h2.title');
        if (h2) jpTitle = h2.textContent.trim();
        return { lang, artist, jpTitle };
    }

    async function nfFindNextChapter(curId, rawTitle) {
        const cleanRaw = String(rawTitle || '').trim();
        const base = nfNormalizeSeriesTitle(cleanRaw);
        if (base.length < 4) return null;
        const cacheKey = `nf_seq5_${curId}`;
        try {
            const cached = sessionStorage.getItem(cacheKey);
            if (cached) return JSON.parse(cached);
        } catch (_) {}
        const curNum = nfExtractChapterNum(cleanRaw);
        const { lang, artist, jpTitle } = nfGetCurrentGalleryLangArtist(curId);
        const jpBase = jpTitle ? nfNormalizeSeriesTitle(jpTitle) : '';
        const words = base.split(/\s+/).filter(w => w.length >= 2);
        const coreWords = (words.length > 5 ? words.slice(0, 5) : words).join(' ') || base;
        const baseSet = new Set(words);
        const scoreTitle = (t, b, bSet) => {
            const cb = nfNormalizeSeriesTitle(t);
            if (!cb || cb.length < 3 || !b || b.length < 3) return 0;
            if (cb === b) return 100;
            if (cb.startsWith(b) || b.startsWith(cb)) return 88;
            if (cb.includes(b) || b.includes(cb)) return 80;
            if (bSet && bSet.size >= 2) {
                const cw = cb.split(/\s+/).filter(w => w.length >= 2);
                const shared = cw.filter(w => bSet.has(w)).length;
                const ratio = shared / Math.max(bSet.size, cw.length || 1);
                if (ratio >= 0.65) return Math.round(ratio * 100);
            }
            return 0;
        };
        const seenIds = new Set([String(curId)]);
        const cands = [];
        const collectItems = (items) => {
            items.forEach(item => {
                const sid = String(item.id || '');
                if (!sid || seenIds.has(sid)) return;
                const normTitle = normalizeApiGallery(item).title || '';
                const rawJp = (item.title && typeof item.title === 'object' ? item.title.japanese : '') || item.japanese_title || '';
                const simEn = scoreTitle(normTitle, base, baseSet);
                const simJp = jpBase ? scoreTitle(rawJp, jpBase, null) : 0;
                const sim = Math.max(simEn, simJp);
                if (sim >= 65) {
                    seenIds.add(sid);
                    const num = nfExtractChapterNum(normTitle) || nfExtractChapterNum(rawJp);
                    cands.push({ id: sid, title: normTitle, num, sim });
                }
            });
        };
        const langPart = lang ? ` language:${lang}` : '';
        const queries = [`${coreWords}${langPart}`];
        if (artist) queries.push(`artist:"${artist}"${langPart}`);
        if (jpBase && jpBase.length >= 3) queries.push(`${jpBase}${langPart}`);

        try {
            for (const q of queries) {
                const res = await apiJson(`/api/v2/search?query=${encodeURIComponent(q)}&page=1`);
                collectItems(listFromApi(res));
                if (curNum > 0 && cands.some(c => c.num === curNum + 1)) break;
                if (pagesFromApi(res) > 1) {
                    const sec = await apiJson(`/api/v2/search?query=${encodeURIComponent(q)}&page=2`);
                    collectItems(listFromApi(sec));
                    if (curNum > 0 && cands.some(c => c.num === curNum + 1)) break;
                }
            }
            cands.sort((a, b) => {
                const aExact = curNum > 0 && a.num === curNum + 1 ? 1 : 0;
                const bExact = curNum > 0 && b.num === curNum + 1 ? 1 : 0;
                if (aExact !== bExact) return bExact - aExact;
                const aAfter = curNum > 0 && a.num > curNum ? 1 : 0;
                const bAfter = curNum > 0 && b.num > curNum ? 1 : 0;
                if (aAfter !== bAfter) return bAfter - aAfter;
                if (aAfter && bAfter && a.num !== b.num) return a.num - b.num;
                if (a.sim !== b.sim) return b.sim - a.sim;
                return a.num - b.num;
            });
            const minNext = curNum > 0 ? curNum : 1;
            const nextCh = cands.find(c => c.num > minNext) || null;
            try { sessionStorage.setItem(cacheKey, JSON.stringify(nextCh)); } catch (_) {}
            return nextCh;
        } catch (_) { return null; }
    }

    function openFilterProfilesModal() {
        const data = nfExtReadJson(NF_EXT_KEYS.filterProfiles, { active: 'Default', profiles: { Default: settings.blacklistTerms || '' } });
        if (!data.profiles || typeof data.profiles !== 'object') data.profiles = { Default: settings.blacklistTerms || '' };
        const modal = document.createElement('div');
        modal.className = 'nf-modal-overlay active';
        const renderList = () => {
            const names = Object.keys(data.profiles);
            return names.map(name => `
                <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;padding:6px 8px;background:#1e1e26;border-radius:8px;">
                    <span style="font-size:12.5px;font-weight:700;">${escHtml(name)}${data.active === name ? ' <small style="color:var(--nf-accent,#ed2553)">(Active)</small>' : ''}</span>
                    <div style="display:flex;gap:6px;">
                        <button type="button" class="nf-btn nf-btn-primary nf-fp-use" data-name="${escHtml(name)}">Use</button>
                        ${name !== 'Default' ? `<button type="button" class="nf-btn nf-btn-ghost nf-fp-del" data-name="${escHtml(name)}">Del</button>` : ''}
                    </div>
                </div>
            `).join('');
        };
        modal.innerHTML = `
            <div class="nf-modal" role="dialog" aria-modal="true">
                <div class="nf-modal-header"><h3 class="nf-modal-title"><i class="fa fa-filter"></i> Filter Profiles</h3><button type="button" class="nf-modal-close">&times;</button></div>
                <div class="nf-modal-body" style="display:flex;flex-direction:column;gap:10px;">
                    <div style="display:flex;gap:6px;">
                        <input type="text" class="nf-setting-input nf-fp-newname" placeholder="New profile name (e.g. Strict)" style="flex:1;">
                        <button type="button" class="nf-btn nf-btn-primary nf-fp-save">Save Current</button>
                        <button type="button" class="nf-btn nf-btn-ghost nf-fp-clear">Unfiltered</button>
                    </div>
                    <div class="nf-fp-list" style="display:flex;flex-direction:column;gap:6px;">${renderList()}</div>
                </div>
            </div>
        `;
        const bindList = () => {
            modal.querySelectorAll('.nf-fp-use').forEach(b => {
                b.onclick = () => {
                    const n = b.dataset.name;
                    data.active = n;
                    nfExtWriteJson(NF_EXT_KEYS.filterProfiles, data);
                    settings.blacklistTerms = data.profiles[n] || '';
                    settings.enableBlacklist = !!settings.blacklistTerms.trim();
                    saveSettings(); applySettings(); applyBlacklistToAllCards(true);
                    showToast(`Filter profile: ${n}`);
                    modal.remove();
                };
            });
            modal.querySelectorAll('.nf-fp-del').forEach(b => {
                b.onclick = () => {
                    delete data.profiles[b.dataset.name];
                    nfExtWriteJson(NF_EXT_KEYS.filterProfiles, data);
                    modal.querySelector('.nf-fp-list').innerHTML = renderList();
                    bindList();
                };
            });
        };
        bindList();
        modal.querySelector('.nf-fp-save').onclick = () => {
            const n = modal.querySelector('.nf-fp-newname').value.trim();
            if (!n) return;
            data.profiles[n] = settings.blacklistTerms || '';
            data.active = n;
            nfExtWriteJson(NF_EXT_KEYS.filterProfiles, data);
            modal.querySelector('.nf-fp-newname').value = '';
            modal.querySelector('.nf-fp-list').innerHTML = renderList();
            bindList();
            showToast(`Saved profile "${n}"`);
        };
        modal.querySelector('.nf-fp-clear').onclick = () => {
            settings.enableBlacklist = false;
            saveSettings(); applySettings(); applyBlacklistToAllCards(true);
            showToast('Unfiltered mode active');
            modal.remove();
        };
        modal.querySelector('.nf-modal-close').onclick = () => modal.remove();
        modal.onclick = (e) => { if (e.target === modal) modal.remove(); };
        document.body.appendChild(modal);
    }

    function nfToggleBatchMode(forceOff = false) {
        // Single batch system: delegate to the Set-based implementation
        // (setBatchQueueMode) so card delegation, bar and count stay in sync.
        if (forceOff) setBatchQueueMode(false);
        else setBatchQueueMode(!isBatchQueueMode);
    }

    function nfInitArtistWorksStrip() {
        if (!settings.showArtistWorksStrip || !/^\/g\/\d+\/?$/.test(window.location.pathname)) return;
        const curId = window.location.pathname.match(/^\/g\/(\d+)/)?.[1];
        if (!curId || document.querySelector('.nf-artist-strip')) return;
        const { artist, lang } = nfGetCurrentGalleryLangArtist(curId);
        if (!artist) return;
        const infoBlock = document.querySelector('#info-block');
        const anchor = infoBlock || document.querySelector('#thumbnail-container') || document.querySelector('#related-container');
        if (!anchor) return;
        const pos = infoBlock ? 'afterend' : 'beforebegin';
        const cacheKey = `nf_art2_${artist}_${lang || 'all'}`;
        const render = (items) => {
            const filtered = (items || []).filter(g => String(g.id) !== String(curId)).slice(0, 12);
            if (!filtered.length || !anchor.isConnected || document.querySelector('.nf-artist-strip')) return;
            const box = document.createElement('div');
            box.className = 'nf-artist-strip';
            box.innerHTML = `
                <div class="nf-artist-strip-head">
                    <span><i class="fa fa-palette"></i> More by ${escHtml(artist)}</span>
                    <a href="/artist/${encodeURIComponent(artist.replace(/\s+/g, '-'))}/" style="font-size:11px;color:var(--nf-accent,#ed2553);">View all</a>
                </div>
                <div class="nf-artist-strip-row">
                    ${filtered.map(g => `<a class="nf-artist-card" href="/g/${escHtml(g.id)}/"><img src="${escHtml(g.coverUrl || '')}" loading="lazy" alt=""><span>${escHtml(g.title)}</span></a>`).join('')}
                </div>
            `;
            anchor.insertAdjacentElement(pos, box);
        };
        try {
            const cached = sessionStorage.getItem(cacheKey);
            if (cached) { render(JSON.parse(cached)); return; }
        } catch (_) {}
        const qPrimary = lang ? `artist:"${artist}" language:${lang}` : `artist:"${artist}"`;
        apiJson(`/api/v2/search?query=${encodeURIComponent(qPrimary)}&page=1`).then(async res => {
            let items = listFromApi(res).map(normalizeApiGallery);
            if (lang && items.filter(g => String(g.id) !== String(curId)).length === 0) {
                const fb = await apiJson(`/api/v2/search?query=${encodeURIComponent(`artist:"${artist}"`)}&page=1`);
                items = listFromApi(fb).map(normalizeApiGallery);
            }
            try { sessionStorage.setItem(cacheKey, JSON.stringify(items)); } catch (_) {}
            render(items);
        }).catch(() => {});
    }

    function nfInitTaxonomyWatchBtn() {
        const m = window.location.pathname.match(/^\/(artist|tag|parody|group|character)\/([^/]+)\/?$/);
        if (!m) return;
        const type = m[1];
        const slug = decodeURIComponent(m[2] || '').replace(/-/g, ' ').trim();
        const h1 = document.querySelector('h1');
        if (!h1 || h1.querySelector('.nf-tax-watch')) return;
        let name = slug;
        const h1Text = h1.textContent.trim();
        if (h1Text && h1Text.length <= 60 && !/^(artists?|tags?|parodies|groups?|characters?)\b/i.test(h1Text)) name = h1Text;
        if (!name) return;
        const q = `${type}:"${name}"`;
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'nf-btn nf-btn-ghost nf-tax-watch';
        btn.style.marginLeft = '8px';
        const syncLbl = () => {
            const list = nfExtReadJson(NF_EXT_KEYS.watchlist, []);
            const watched = Array.isArray(list) && list.some(w => (w.q || w.query || '') === q);
            btn.innerHTML = watched ? '<i class="fa fa-bell"></i> Watching' : '<i class="fa fa-bell-o"></i> Watch';
        };
        syncLbl();
        btn.onclick = () => {
            const list = nfExtReadJson(NF_EXT_KEYS.watchlist, []);
            const arr = Array.isArray(list) ? list : [];
            const idx = arr.findIndex(w => (w.q || w.query || '') === q);
            if (idx > -1) { arr.splice(idx, 1); showToast(`Stopped watching ${name}`); }
            else { arr.push({ q, lastTopId: '' }); showToast(`Watching ${name}`); }
            nfExtWriteJson(NF_EXT_KEYS.watchlist, arr);
            syncLbl();
        };
        h1.appendChild(btn);
    }

    function nfInitSequelBanner() {
        if (!/^\/g\/\d+\/?$/.test(window.location.pathname)) return;
        const curId = window.location.pathname.match(/^\/g\/(\d+)/)?.[1];
        if (!curId || document.querySelector('.nf-sequel-banner')) return;
        const h1 = document.querySelector('#info h1, h1.title');
        if (!h1) return;
        const coreTitle = h1.querySelector('.pretty')?.textContent || h1.textContent;
        const base = nfNormalizeSeriesTitle(coreTitle);
        if (base.length < 5) return;

        const matches = [];
        const seen = new Set([curId]);
        const checkItem = (id, title, source) => {
            const sid = String(id || '');
            if (!sid || seen.has(sid)) return;
            if (nfNormalizeSeriesTitle(title) === base) {
                seen.add(sid);
                matches.push({ id: sid, title: title || `#${sid}`, source });
            }
        };
        readingQueue.forEach(q => checkItem(q.id, q.title, 'Queue'));
        readHistoryList.forEach(h => checkItem(h.id, h.title, 'History'));
        favCache.forEach(fid => {
            const m = metaCache.get(fid) || metaStoreGet(fid);
            if (m && m.title) checkItem(fid, m.title, 'Favorites');
        });
        if (matches.length) {
            const banner = document.createElement('div');
            banner.className = 'nf-sequel-banner';
            const first = matches[0];
            banner.innerHTML = `<span><i class="fa fa-layer-group"></i> Related in <strong>${escHtml(first.source)}</strong> (${matches.length}):</span> <a href="/g/${escHtml(first.id)}/">${escHtml(first.title.slice(0, 65))}</a>`;
            h1.insertAdjacentElement('afterend', banner);
            return;
        }
        if (settings.enableSeriesAutoLink) {
            nfFindNextChapter(curId, coreTitle).then(ch => {
                if (!ch || !h1.isConnected || document.querySelector('.nf-sequel-banner')) return;
                const banner = document.createElement('div');
                banner.className = 'nf-sequel-banner';
                banner.innerHTML = `<span><i class="fa fa-step-forward"></i> Next Chapter:</span> <a href="/g/${escHtml(ch.id)}/">${escHtml(ch.title.slice(0, 65))}</a>`;
                h1.insertAdjacentElement('afterend', banner);
            }).catch(() => {});
        }
    }

    // --- Gallery Page Export & Offline Buttons ---
    function nfInjectGalleryExportButtons() {
        if (!/^\/g\/\d+\/?$/.test(window.location.pathname)) return;
        const gid = window.location.pathname.match(/^\/g\/(\d+)/)?.[1];
        const info = document.querySelector('#info .buttons, #info');
        if (!gid || !info || info.querySelector('.nf-gal-ext-bar')) return;
        const bar = document.createElement('div');
        bar.className = 'nf-gal-ext-bar';
        bar.style.cssText = 'display:flex;flex-wrap:wrap;gap:6px;margin-top:8px;';
        bar.innerHTML = `
            <button type="button" class="btn btn-secondary nf-g-offline"><i class="fa fa-hdd"></i> Save Offline</button>
            <button type="button" class="btn btn-secondary nf-g-cbz"><i class="fa fa-file-archive"></i> CBZ</button>
            <button type="button" class="btn btn-secondary nf-g-pdf"><i class="fa fa-file-pdf"></i> PDF</button>
            <button type="button" class="btn btn-secondary nf-g-epub"><i class="fa fa-book"></i> EPUB</button>
            <button type="button" class="btn btn-secondary nf-g-share"><i class="fa fa-share-alt"></i> Copy Info</button>
        `;
        bar.querySelector('.nf-g-offline').onclick = () => nfExportOrSaveGallery(gid, 'offline');
        bar.querySelector('.nf-g-cbz').onclick = () => nfExportOrSaveGallery(gid, 'cbz');
        bar.querySelector('.nf-g-pdf').onclick = () => nfExportOrSaveGallery(gid, 'pdf');
        bar.querySelector('.nf-g-epub').onclick = () => nfExportOrSaveGallery(gid, 'epub');
        bar.querySelector('.nf-g-share').onclick = () => {
            const title = document.querySelector('#info h1.title')?.textContent?.trim() || `#${gid}`;
            const tags = [...document.querySelectorAll('#tags .tag-container a .name')].filter(n => !/^\s*pages\b/i.test(n.textContent || '')).slice(0, 10).map(n => n.textContent.trim()).join(', ');
            const txt = `${title}\n#${gid} · ${window.location.href}${tags ? `\nTags: ${tags}` : ''}`;
            copyToClipboard(txt);
            showToast('Copied share summary');
        };
        info.appendChild(bar);
    }

    // --- Reader Light & Extreme Enhancements ---
    let nfReaderPrevJumpPage = null;
    function nfInitReaderEnhancements() {
        if (!isReader) return;
        const m = window.location.pathname.match(/^\/g\/(\d+)\/(\d+)/);
        if (!m) return;
        const [, gid, pageStr] = m;
        const curPage = parseInt(pageStr, 10) || 1;
        nfRecordPaceOnPage();
        nfSyncOrientationProfile();
        if (settings.showReaderRemainingTime) {
            const prog = getReadProgress(gid);
            const tot = prog?.total || parsePageTotal(document.querySelector('.reader-pagination .num-pages, .num-pages')?.textContent || '') || getCachedPageCount(gid) || 0;
            const remPages = tot > curPage ? (tot - curPage) : 0;
            let etaPill = document.getElementById('nf-reader-eta-pill');
            if (remPages > 0) {
                if (!etaPill) {
                    etaPill = document.createElement('div');
                    etaPill.id = 'nf-reader-eta-pill';
                    document.body.appendChild(etaPill);
                }
                const mins = Math.max(1, Math.round((remPages * nfGetAvgSecPerPage()) / 60));
                etaPill.textContent = `~${mins}m left`;
                etaPill.classList.add('visible');
                clearTimeout(window.__nfEtaFadeTimer);
                window.__nfEtaFadeTimer = setTimeout(() => etaPill?.classList.remove('visible'), 2500);
            } else if (etaPill) {
                etaPill.classList.remove('visible');
            }
        }

        if (settings.readerAutoSkipCover && curPage === 1) {
            let skipDone = false;
            try { skipDone = !!sessionStorage.getItem(`nf_skip_${gid}`); } catch (_) {}
            const prog = getReadProgress(gid);
            const knownTotal = prog?.total
                || parsePageTotal(document.querySelector('.reader-pagination .num-pages, .num-pages')?.textContent || '')
                || getCachedPageCount(gid)
                || 0;
            if ((!prog || prog.page <= 1) && !skipDone && knownTotal !== 1) {
                try { sessionStorage.setItem(`nf_skip_${gid}`, '1'); } catch (_) {}
                if (!settings.readerLongStrip && typeof window.__nfInstantStep === 'function') {
                    window.__nfInstantStep(true, 2);
                } else {
                    window.location.replace(`/g/${gid}/2/`);
                }
                return;
            }
        }

        const ic = document.querySelector(SEL.imageContainer);
        if (ic) {
            if (settings.readerLongStrip && !ic.dataset.nfStripSaveBound) {
                ic.dataset.nfStripSaveBound = '1';
                let lastStripSave = 0;
                window.addEventListener('scroll', () => {
                    if (!settings.readerLongStrip) return;
                    const now = Date.now();
                    if (now - lastStripSave < 300) return;
                    lastStripSave = now;
                    try { sessionStorage.setItem(`nf_strip_scroll_${gid}`, String(Math.round(window.scrollY))); } catch (_) {}
                }, { passive: true });
                try {
                    const savedY = parseInt(sessionStorage.getItem(`nf_strip_scroll_${gid}`) || '0', 10) || 0;
                    if (savedY > 120 && !ic.dataset.nfStripRestored) {
                        ic.dataset.nfStripRestored = '1';
                        let restoreTries = 0;
                        const tryRestore = () => {
                            try { window.scrollTo(0, savedY); } catch (_) {}
                            restoreTries++;
                            if (window.scrollY < savedY - 10 && restoreTries < 6) setTimeout(tryRestore, 700);
                        };
                        setTimeout(tryRestore, 900);
                    }
                } catch (_) {}
            }
            ic.querySelectorAll('.nf-reader-zoomed').forEach(z => {
                z.classList.remove('nf-reader-zoomed');
                z.style.transformOrigin = '';
            });
        }
        if (ic && ic.dataset.nfExtBound !== '1') {
            ic.dataset.nfExtBound = '1';

            if (settings.enableTapZoneGhost) {
                let ghostTimer = null;
                const hideGhost = () => { document.getElementById('nf-tapzones')?.remove(); };
                const showGhost = () => {
                    hideGhost();
                    const rtl = settings.readerTapDirection === 'rtl';
                    const host = document.createElement('div');
                    host.id = 'nf-tapzones';
                    host.innerHTML = `<div class="nf-tz">${rtl ? 'Next' : 'Prev'}</div><div class="nf-tz nf-tz-c">Center</div><div class="nf-tz">${rtl ? 'Prev' : 'Next'}</div>`;
                    document.body.appendChild(host);
                };
                ic.addEventListener('touchstart', (e) => {
                    if (e.touches.length !== 1) return;
                    const x = e.touches[0].clientX;
                    const w = window.innerWidth || 1;
                    const zone = (numSetting('readerTapZonePct') || 32) / 100;
                    if (x < w * zone || x > w * (1 - zone)) ghostTimer = setTimeout(showGhost, numSetting('longPressMs') + 150);
                }, { passive: true });
                ic.addEventListener('touchend', () => { clearTimeout(ghostTimer); hideGhost(); }, { passive: true });
                ic.addEventListener('touchcancel', hideGhost, { passive: true });
            }

            // Brightness Edge-Swipe + Horizontal Page Swipe + Two-Finger Bookmark
            let tStartX = 0, tStartY = 0, isLeftEdge = false, baseBright = numSetting('readerBrightness');
            ic.addEventListener('touchstart', (e) => {
                if (e.touches.length === 2 && settings.readerTwoFingerBookmark) {
                    togglePageBookmark(gid, curPage);
                    syncReaderBookmarkButtons();
                    nfHaptic(18);
                    showToast(isPageBookmarked(gid, curPage) ? `Bookmarked p.${curPage}` : `Removed bookmark p.${curPage}`);
                    return;
                }
                if (e.touches.length !== 1) return;
                tStartX = e.touches[0].clientX;
                tStartY = e.touches[0].clientY;
                isLeftEdge = settings.readerBrightnessSwipe && tStartX < window.innerWidth * 0.14;
                baseBright = numSetting('readerBrightness');
            }, { passive: true });

            ic.addEventListener('touchmove', (e) => {
                if (!isLeftEdge || e.touches.length !== 1) return;
                const dy = tStartY - e.touches[0].clientY;
                if (Math.abs(dy) < 12) return;
                const next = Math.max(30, Math.min(100, Math.round(baseBright + dy / 2.2)));
                settings.readerBrightness = next;
                syncReaderDimmer();
                let hud = document.getElementById('nf-brightness-hud');
                if (!hud) {
                    hud = document.createElement('div');
                    hud.id = 'nf-brightness-hud';
                    hud.className = 'nf-brightness-hud';
                    document.body.appendChild(hud);
                }
                hud.textContent = `Brightness ${next}%`;
            }, { passive: true });

            const clearBrightHud = () => {
                const hud = document.getElementById('nf-brightness-hud');
                if (hud) { hud.remove(); saveSettings(); }
            };
            ic.addEventListener('touchcancel', clearBrightHud, { passive: true });
            ic.addEventListener('touchend', clearBrightHud, { passive: true });
        }

        // Tap-to-Peek Scrubber on .num-pages / .page-number
        const pageNumEl = document.querySelector('.reader-bar .page-number, .num-pages')?.closest('button, span, div');
        if (pageNumEl && pageNumEl.dataset.nfScrubBound !== '1') {
            pageNumEl.dataset.nfScrubBound = '1';
            let lpTimer = null;
            pageNumEl.addEventListener('pointerdown', () => {
                lpTimer = setTimeout(() => {
                    const total = parsePageTotal(document.querySelector('.num-pages')?.textContent || '') || getCachedPageCount(gid) || 1;
                    if (total < 2) return;
                    let pop = document.querySelector('.nf-scrubber-pop');
                    if (pop) { pop.remove(); return; }
                    pop = document.createElement('div');
                    pop.className = 'nf-scrubber-pop';
                    const bms = pageBookmarksList.filter(b => String(b.id) === String(gid)).map(b => Number(b.page)).filter(Boolean).sort((a, b) => a - b);
                    pop.innerHTML = `
                        <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;font-size:12px;font-weight:700;">
                            <span>Page: <input type="number" class="nf-scrub-num" min="1" max="${total}" value="${curPage}"> / ${total}</span>
                            <button type="button" class="nf-btn nf-btn-primary nf-scrub-go" style="padding:3px 10px;font-size:11px;">Go</button>
                        </div>
                        <input type="range" class="nf-scrub-range" min="1" max="${total}" value="${curPage}">
                        ${bms.length ? `<div class="nf-scrub-bms">${bms.map(bp => `<button type="button" class="nf-scrub-bm-chip" data-pg="${bp}">★ p.${bp}</button>`).join('')}</div>` : ''}
                    `;
                    const rng = pop.querySelector('.nf-scrub-range');
                    const numInp = pop.querySelector('.nf-scrub-num');
                    rng.oninput = () => { numInp.value = rng.value; };
                    numInp.oninput = () => {
                        const v = Math.max(1, Math.min(total, parseInt(numInp.value, 10) || 1));
                        rng.value = String(v);
                    };
                    const jumpTo = (targetPg) => {
                        if (Math.abs(targetPg - curPage) > 5) nfReaderPrevJumpPage = curPage;
                        pop.remove();
                        if (!settings.readerLongStrip && typeof window.__nfInstantStep === 'function') {
                            window.__nfInstantStep(true, targetPg);
                        } else {
                            window.location.assign(`/g/${gid}/${targetPg}/`);
                        }
                    };
                    pop.querySelector('.nf-scrub-go').onclick = () => jumpTo(Math.max(1, Math.min(total, parseInt(numInp.value, 10) || 1)));
                    pop.querySelectorAll('.nf-scrub-bm-chip').forEach(ch => {
                        ch.onclick = () => jumpTo(parseInt(ch.dataset.pg, 10) || 1);
                    });
                    document.body.appendChild(pop);
                    const dismissPop = (ev) => {
                        if (!pop.isConnected) { document.removeEventListener('pointerdown', dismissPop, true); return; }
                        if (!pop.contains(ev.target)) { pop.remove(); document.removeEventListener('pointerdown', dismissPop, true); }
                    };
                    setTimeout(() => document.addEventListener('pointerdown', dismissPop, true), 50);
                }, 420);
            });
            ['pointerup', 'pointercancel', 'pointerleave'].forEach(ev => pageNumEl.addEventListener(ev, () => clearTimeout(lpTimer)));
        }

        // Undo Page Jump toast
        if (nfReaderPrevJumpPage !== null && nfReaderPrevJumpPage !== curPage) {
            const backPg = nfReaderPrevJumpPage;
            nfReaderPrevJumpPage = null;
            showToast(`Jumped to p.${curPage} (Back to p.${backPg} via browser Back)`);
        }

        // Long-Strip Floating Page Pill
        if (settings.readerLongStrip) {
            let pill = document.getElementById('nf-strip-page-pill');
            if (!pill) {
                pill = document.createElement('div');
                pill.id = 'nf-strip-page-pill';
                document.body.appendChild(pill);
            }
            if (!window.__nfStripPillBound) {
                window.__nfStripPillBound = true;
                let fadeT = null;
                window.addEventListener('scroll', () => {
                    const pEl = document.getElementById('nf-strip-page-pill');
                    if (!pEl || !isReader || !settings.readerLongStrip) return;
                    const mm = window.location.pathname.match(/^\/g\/(\d+)\/(\d+)/);
                    const g = mm ? mm[1] : gid;
                    const cp = mm ? (parseInt(mm[2], 10) || 1) : curPage;
                    const prog = getReadProgress(g);
                    const total = prog?.total || getCachedPageCount(g) || '?';
                    const pg = prog?.page || cp;
                    pEl.textContent = `p.${pg} / ${total}`;
                    pEl.classList.add('visible');
                    clearTimeout(fadeT);
                    fadeT = setTimeout(() => pEl.classList.remove('visible'), 1200);
                }, { passive: true });
            }
        }

        // WebGL Sharpen / Auto-Crop / Ambient Tint (runs before Split-Wide when Auto-Crop is active)
        const mainImg = ic?.querySelector('img:not(.nf-long-strip-img)');
        if (mainImg && (settings.readerWebglSharpen || settings.readerAutoCrop || settings.readerAmbientTint) && !mainImg.dataset.nfGpuProcessed) {
            mainImg.dataset.nfGpuProcessed = '1';
            nfProcessReaderImageEffects(mainImg);
        } else if (mainImg && settings.readerSplitWide && window.innerWidth < window.innerHeight) {
            const activeView = ic.querySelector('.nf-gl-view');
            if (activeView) {
                nfApplySplitWide(activeView, ic);
            } else if (mainImg.complete) {
                nfApplySplitWide(mainImg, ic);
            } else {
                mainImg.addEventListener('load', () => nfApplySplitWide(mainImg, ic), { once: true });
            }
        }

        // Extra tools in Reader Drawer
        let drawer = document.querySelector('.nf-reader-tools-drawer');
        if (!drawer) {
            const bars = document.querySelectorAll('.reader-bar');
            const bar = bars[bars.length - 1];
            if (bar) {
                drawer = document.createElement('div');
                drawer.className = 'nf-reader-tools-drawer';
                bar.appendChild(drawer);
            }
        }
        if (drawer && !drawer.querySelector('.btn-reader-tags')) {
            const addTool = (cls, icon, label, fn) => {
                const b = document.createElement('button');
                b.type = 'button';
                b.className = `btn btn-unstyled ${cls}`;
                b.style.marginRight = '5px';
                b.innerHTML = `<i class="fa ${icon}"></i> ${label}`;
                b.onclick = fn;
                drawer.appendChild(b);
            };
            addTool('btn-reader-tags', 'fa-tags', 'Tags', () => openInReaderTagsModal(gid));
            addTool('btn-reader-offline', 'fa-hdd', 'Offline', () => nfExportOrSaveGallery(gid, 'offline'));
            addTool('btn-reader-cbz', 'fa-file-archive', 'CBZ', () => nfExportOrSaveGallery(gid, 'cbz'));
            addTool('btn-reader-translate', 'fa-language', 'Translate', () => nfEnableBubbleTranslateTap(ic));
            addTool('btn-reader-contrast', 'fa-adjust', 'Filter', () => {
                const order = ['none', 'grayscale', 'soft-contrast', 'sepia'];
                const cur = order.indexOf(settings.readerColorFilter || 'none');
                settings.readerColorFilter = order[(cur + 1) % order.length];
                applySettings();
                saveSettings();
                showToast(`Reader Filter: ${settings.readerColorFilter}`);
            });
            addTool('btn-reader-pin-note', 'fa-thumbtack', 'Pin Note', () => {
                const pm = window.location.pathname.match(/^\/g\/(\d+)\/(\d+)/);
                const curP = pm ? (parseInt(pm[2], 10) || 1) : curPage;
                const txt = window.prompt(`Pin scene note for p.${curP}:`, '');
                if (!txt || !txt.trim()) return;
                const prev = getGalleryNote(gid);
                const line = `[p.${curP}] ${txt.trim()}`;
                setGalleryNote(gid, prev ? `${prev}\n${line}` : line);
                showToast(`Pinned note on p.${curP}`);
            });
            addTool('btn-reader-profile', 'fa-sliders-h', 'Save Profile', () => {
                const profs = nfExtReadJson(NF_EXT_KEYS.readerProfiles, {});
                profs[gid] = { fitMode: settings.readerFitMode, longStrip: !!settings.readerLongStrip, tapDirection: settings.readerTapDirection, brightness: numSetting('readerBrightness') };
                nfExtWriteJson(NF_EXT_KEYS.readerProfiles, profs);
                showToast(`Saved reader profile for #${gid}`);
            });
        }

        // Apply saved per-gallery profile once per session
        let profDone = false; try { profDone = !!sessionStorage.getItem(`nf_prof_${gid}`); } catch (_) {}
        if (!profDone) {
            const profs = nfExtReadJson(NF_EXT_KEYS.readerProfiles, {});
            if (profs[gid]) {
                try { sessionStorage.setItem(`nf_prof_${gid}`, '1'); } catch (_) {}
                Object.assign(settings, {
                    readerFitMode: profs[gid].fitMode || settings.readerFitMode,
                    readerLongStrip: !!profs[gid].longStrip,
                    readerTapDirection: profs[gid].tapDirection || settings.readerTapDirection,
                    readerBrightness: profs[gid].brightness || settings.readerBrightness
                });
                applySettings();
            }
        }
    }

    function nfApplySplitWide(el, ic) {
        if (!el || !ic || !settings.readerSplitWide || window.innerWidth >= window.innerHeight) return;
        const w = el.tagName === 'CANVAS' ? el.width : el.naturalWidth;
        const h = el.tagName === 'CANVAS' ? el.height : el.naturalHeight;
        if (!w || !h || w <= h * 1.2 || ic.querySelector('.nf-split-bar')) return;
        const wrap = document.createElement('div');
        wrap.className = 'nf-split-wrap';
        el.parentNode.insertBefore(wrap, el);
        wrap.appendChild(el);
        el.classList.add(settings.readerTapDirection === 'rtl' ? 'nf-split-right' : 'nf-split-left');
        const sb = document.createElement('div');
        sb.className = 'nf-split-bar';
        sb.innerHTML = `<button type="button" class="nf-btn nf-btn-ghost nf-sp-l">Left Half</button><button type="button" class="nf-btn nf-btn-ghost nf-sp-r">Right Half</button><button type="button" class="nf-btn nf-btn-ghost nf-sp-full">Full</button>`;
        sb.querySelector('.nf-sp-l').onclick = () => { el.classList.remove('nf-split-right'); el.classList.add('nf-split-left'); };
        sb.querySelector('.nf-sp-r').onclick = () => { el.classList.remove('nf-split-left'); el.classList.add('nf-split-right'); };
        sb.querySelector('.nf-sp-full').onclick = () => { el.classList.remove('nf-split-left', 'nf-split-right'); };
        wrap.insertAdjacentElement('afterend', sb);
    }

    let nfSharedGl = null;
    function nfGetSharedGl() {
        if (nfSharedGl && nfSharedGl.gl && !nfSharedGl.gl.isContextLost()) return nfSharedGl;
        const canvas = document.createElement('canvas');
        const gl = canvas.getContext('webgl', { preserveDrawingBuffer: true, antialias: false });
        if (!gl) return null;
        const vs = gl.createShader(gl.VERTEX_SHADER);
        gl.shaderSource(vs, 'attribute vec2 p;varying vec2 v;void main(){v=p*0.5+0.5;v.y=1.0-v.y;gl_Position=vec4(p,0,1);}');
        gl.compileShader(vs);
        const fs = gl.createShader(gl.FRAGMENT_SHADER);
        gl.shaderSource(fs, 'precision mediump float;uniform sampler2D t;uniform vec2 px;varying vec2 v;void main(){vec4 c=texture2D(t,v);vec4 n=texture2D(t,v+vec2(0,px.y))+texture2D(t,v-vec2(0,px.y))+texture2D(t,v+vec2(px.x,0))+texture2D(t,v-vec2(px.x,0));gl_FragColor=clamp(c*1.85-n*0.2125,0.0,1.0);}');
        gl.compileShader(fs);
        const prog = gl.createProgram();
        gl.attachShader(prog, vs); gl.attachShader(prog, fs); gl.linkProgram(prog); gl.useProgram(prog);
        const buf = gl.createBuffer();
        gl.bindBuffer(gl.ARRAY_BUFFER, buf);
        gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
        const loc = gl.getAttribLocation(prog, 'p');
        gl.enableVertexAttribArray(loc);
        gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
        const tex = gl.createTexture();
        gl.bindTexture(gl.TEXTURE_2D, tex);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
        nfSharedGl = { canvas, gl, prog, tex, pxLoc: gl.getUniformLocation(prog, 'px') };
        return nfSharedGl;
    }

    const nfGlReadyCache = new Map();
    const nfGlPrepInFlight = new Map();

    function nfGetGlCacheKey(abs) {
        return `${abs}|s=${settings.readerWebglSharpen ? 1 : 0}|c=${settings.readerAutoCrop ? 1 : 0}|t=${settings.readerAmbientTint ? 1 : 0}`;
    }

    function nfBlitCachedGlSync(img, rawUrl) {
        const abs = safeUrl(rawUrl || img?.src);
        if (!abs) return false;
        const res = nfGlReadyCache.get(nfGetGlCacheKey(abs));
        if (!res) return false;
        if (res.ambientColor && settings.readerAmbientTint) {
            document.body.style.backgroundColor = res.ambientColor;
        }
        if (res.bmp && (settings.readerWebglSharpen || settings.readerAutoCrop)) {
            let view = img.parentNode?.querySelector('.nf-gl-view');
            if (!view) {
                view = document.createElement('canvas');
                view.className = 'nf-gl-view';
                view.style.cssText = 'max-width:100%;height:auto;display:block;margin:0 auto;';
                img.insertAdjacentElement('afterend', view);
            }
            view.width = res.w;
            view.height = res.h;
            view.getContext('2d').drawImage(res.bmp, 0, 0);
            img.style.display = 'none';
            nfApplySplitWide(view, img.closest(SEL.imageContainer));
            return true;
        }
        return false;
    }

    async function nfPreprocessUrl(rawUrl) {
        const abs = safeUrl(rawUrl);
        if (!abs) return null;
        const cacheKey = `${abs}|s=${settings.readerWebglSharpen ? 1 : 0}|c=${settings.readerAutoCrop ? 1 : 0}|t=${settings.readerAmbientTint ? 1 : 0}`;
        if (nfGlReadyCache.has(cacheKey)) return nfGlReadyCache.get(cacheKey);
        if (nfGlPrepInFlight.has(cacheKey)) return nfGlPrepInFlight.get(cacheKey);

        const job = (async () => {
            const blob = await nfFetchBlobCors(abs);
            const bmp = await createImageBitmap(blob);
            let sourceEl = bmp;
            let croppedBmp = null;
            let ambientColor = '';

            if (settings.readerAmbientTint || settings.readerAutoCrop) {
                const maxDim = 256;
                const scale = Math.min(1, maxDim / Math.max(bmp.width, bmp.height));
                const sw = Math.max(1, Math.round(bmp.width * scale));
                const sh = Math.max(1, Math.round(bmp.height * scale));
                const c = document.createElement('canvas');
                c.width = sw;
                c.height = sh;
                const ctx = c.getContext('2d', { willReadFrequently: true });
                ctx.drawImage(bmp, 0, 0, sw, sh);

                if (settings.readerAmbientTint) {
                    const px = ctx.getImageData(Math.min(2, sw - 1), Math.min(2, sh - 1), 1, 1).data;
                    ambientColor = `rgb(${Math.round(px[0] * 0.16)}, ${Math.round(px[1] * 0.16)}, ${Math.round(px[2] * 0.16)})`;
                }

                if (settings.readerAutoCrop && sw > 16 && sh > 16) {
                    const d = ctx.getImageData(0, 0, sw, sh).data;
                    let top = 0, bottom = sh - 1, left = 0, right = sw - 1;
                    const minSpan = Math.max(8, Math.round(20 * scale));
                    const step = Math.max(1, Math.round(8 * scale));
                    const isBg = (x, y) => {
                        const i = (y * sw + x) * 4;
                        const lum = (d[i] + d[i + 1] + d[i + 2]) / 3;
                        return lum > 246 || lum < 10;
                    };
                    while (top < bottom - minSpan) {
                        let rowBg = true;
                        for (let x = 0; x < sw; x += step) { if (!isBg(x, top)) { rowBg = false; break; } }
                        if (!rowBg) break;
                        top++;
                    }
                    while (bottom > top + minSpan) {
                        let rowBg = true;
                        for (let x = 0; x < sw; x += step) { if (!isBg(x, bottom)) { rowBg = false; break; } }
                        if (!rowBg) break;
                        bottom--;
                    }
                    while (left < right - minSpan) {
                        let colBg = true;
                        for (let y = top; y <= bottom; y += step) { if (!isBg(left, y)) { colBg = false; break; } }
                        if (!colBg) break;
                        left++;
                    }
                    while (right > left + minSpan) {
                        let colBg = true;
                        for (let y = top; y <= bottom; y += step) { if (!isBg(right, y)) { colBg = false; break; } }
                        if (!colBg) break;
                        right--;
                    }
                    const fullLeft = Math.max(0, Math.floor(left / scale));
                    const fullTop = Math.max(0, Math.floor(top / scale));
                    const fullRight = Math.min(bmp.width - 1, Math.ceil((right + 1) / scale) - 1);
                    const fullBottom = Math.min(bmp.height - 1, Math.ceil((bottom + 1) / scale) - 1);
                    const cw = fullRight - fullLeft + 1;
                    const ch = fullBottom - fullTop + 1;
                    if (cw > 40 && ch > 40 && (cw < bmp.width * 0.96 || ch < bmp.height * 0.96)) {
                        croppedBmp = await createImageBitmap(bmp, fullLeft, fullTop, cw, ch);
                        sourceEl = croppedBmp;
                    }
                }
            }

            let finalBmp = null;
            if (settings.readerWebglSharpen) {
                const shared = nfGetSharedGl();
                if (shared) {
                    const { canvas, gl, tex, pxLoc } = shared;
                    const w = sourceEl.width;
                    const h = sourceEl.height;
                    if (canvas.width !== w || canvas.height !== h) {
                        canvas.width = w;
                        canvas.height = h;
                    }
                    gl.viewport(0, 0, w, h);
                    gl.bindTexture(gl.TEXTURE_2D, tex);
                    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, sourceEl);
                    gl.uniform2f(pxLoc, 1 / w, 1 / h);
                    gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
                    finalBmp = await createImageBitmap(canvas);
                    if (croppedBmp) croppedBmp.close();
                } else if (croppedBmp) {
                    finalBmp = croppedBmp;
                }
            } else if (croppedBmp) {
                finalBmp = croppedBmp;
            }

            bmp.close();
            if (!finalBmp && !ambientColor) return null;
            const res = { bmp: finalBmp, w: finalBmp ? finalBmp.width : 0, h: finalBmp ? finalBmp.height : 0, ambientColor };
            if (nfGlReadyCache.size >= 5) {
                const firstKey = nfGlReadyCache.keys().next().value;
                const old = nfGlReadyCache.get(firstKey);
                nfGlReadyCache.delete(firstKey);
                try { old?.bmp?.close(); } catch (_) {}
            }
            nfGlReadyCache.set(cacheKey, res);
            return res;
        })().finally(() => nfGlPrepInFlight.delete(cacheKey));

        nfGlPrepInFlight.set(cacheKey, job);
        return job;
    }

    async function nfProcessReaderImageEffects(img) {
        try {
            const origSrc = img.src;
            if (!origSrc) return;
            const res = await nfPreprocessUrl(origSrc);
            if (!img.isConnected || img.src !== origSrc) return;
            if (!res) {
                img.style.display = '';
                img.parentNode?.querySelectorAll('.nf-gl-view').forEach(v => v.remove());
                return;
            }

            if (res.ambientColor && settings.readerAmbientTint) {
                document.body.style.backgroundColor = res.ambientColor;
            }
            if (res.bmp && (settings.readerWebglSharpen || settings.readerAutoCrop)) {
                let view = img.parentNode?.querySelector('.nf-gl-view');
                if (!view) {
                    view = document.createElement('canvas');
                    view.className = 'nf-gl-view';
                    view.style.cssText = 'max-width:100%;height:auto;display:block;margin:0 auto;';
                    img.insertAdjacentElement('afterend', view);
                }
                view.width = res.w;
                view.height = res.h;
                view.getContext('2d').drawImage(res.bmp, 0, 0);
                img.style.display = 'none';
                nfApplySplitWide(view, img.closest(SEL.imageContainer));
            } else if (settings.readerSplitWide) {
                nfApplySplitWide(img, img.closest(SEL.imageContainer));
            }
        } catch (_) {
            if (img && img.isConnected) {
                img.style.display = '';
                img.parentNode?.querySelectorAll('.nf-gl-view').forEach(v => v.remove());
            }
        }
    }

    function nfEnableBubbleTranslateTap(ic) {
        if (!ic) return;
        ic.dataset.nfTranslateArmed = '1';
        showToast('Tap any speech bubble to crop & translate');
        const handler = async (e) => {
            delete ic.dataset.nfTranslateArmed;
            ic.removeEventListener('click', handler, true);
            stopEvent(e);
            const rect = ic.getBoundingClientRect();
            const relX = e.clientX - rect.left;
            const relY = e.clientY - rect.top;
            let cropDataUrl = '';
            try {
                const glCanvas = ic.querySelector('.nf-gl-view');
                const mainImg = ic.querySelector('img:not(.nf-long-strip-img):not(.nf-spread-companion)');
                const disp = (glCanvas && glCanvas.style.display !== 'none') ? glCanvas : mainImg;
                if (disp) {
                    const dr = disp.getBoundingClientRect();
                    if (dr.width > 0 && dr.height > 0) {
                        let srcBmp = null;
                        if (disp.tagName === 'CANVAS') {
                            srcBmp = disp;
                        } else if (disp.src) {
                            const blob = await nfFetchBlobCors(disp.src);
                            srcBmp = await createImageBitmap(blob);
                        }
                        if (srcBmp) {
                            const natW = srcBmp.width || disp.naturalWidth;
                            const natH = srcBmp.height || disp.naturalHeight;
                            const sx = Math.round(((e.clientX - dr.left) / dr.width) * natW);
                            const sy = Math.round(((e.clientY - dr.top) / dr.height) * natH);
                            const cw = Math.min(260, Math.round(natW * 0.28));
                            const ch = Math.min(180, Math.round(natH * 0.22));
                            const rx = Math.max(0, Math.min(natW - cw, sx - Math.round(cw / 2)));
                            const ry = Math.max(0, Math.min(natH - ch, sy - Math.round(ch / 2)));
                            const c = document.createElement('canvas');
                            c.width = cw;
                            c.height = ch;
                            c.getContext('2d').drawImage(srcBmp, rx, ry, cw, ch, 0, 0, cw, ch);
                            cropDataUrl = c.toDataURL('image/jpeg', 0.88);
                            if (typeof srcBmp.close === 'function') srcBmp.close();
                        }
                    }
                }
            } catch (_) {}

            const text = window.prompt('Enter bubble text (or leave empty to send cropped image to API):', '');
            if (text === null) return;
            let result = text;
            if (settings.translateApiUrl && (text.trim() || cropDataUrl)) {
                try {
                    const res = await fetch(settings.translateApiUrl, {
                        method: 'POST',
                        headers: Object.assign({ 'Content-Type': 'application/json' }, settings.translateApiKey ? { Authorization: `Bearer ${settings.translateApiKey}` } : {}),
                        body: JSON.stringify({ q: text, imageDataUrl: cropDataUrl || undefined, source: 'auto', target: settings.translateTargetLang || 'en', format: 'text' })
                    });
                    const data = await res.json();
                    result = data.translatedText || data.choices?.[0]?.message?.content || result;
                } catch (_) { showToast('Translation API request failed'); }
            }
            const bubble = document.createElement('div');
            bubble.className = 'nf-translate-bubble';
            bubble.style.left = `${Math.max(8, Math.min(rect.width - 220, relX - 80))}px`;
            bubble.style.top = `${Math.max(8, relY - 30)}px`;
            if (cropDataUrl) {
                const preview = document.createElement('img');
                preview.className = 'nf-translate-crop';
                preview.src = cropDataUrl;
                bubble.appendChild(preview);
            }
            const txtEl = document.createElement('div');
            txtEl.textContent = result || (cropDataUrl ? 'Cropped (configure Translate API for OCR)' : '(No text entered)');
            bubble.appendChild(txtEl);
            bubble.onclick = () => bubble.remove();
            ic.style.position = 'relative';
            ic.appendChild(bubble);
        };
        ic.addEventListener('click', handler, true);
    }

    async function openInReaderTagsModal(gid) {
        const meta = await getMeta(gid, false, { wait: true });
        if (!meta || !Array.isArray(meta.tags)) { showToast('Tags unavailable'); return; }
        const modal = document.createElement('div');
        modal.className = 'nf-modal-overlay active';
        modal.innerHTML = `
            <div class="nf-modal" role="dialog" aria-modal="true">
                <div class="nf-modal-header">
                    <h2><i class="fa fa-tags"></i> Gallery Tags (#${escHtml(gid)})</h2>
                    <button type="button" class="nf-modal-close"><i class="fa fa-times"></i></button>
                </div>
                <div class="nf-modal-body" style="display:flex;flex-wrap:wrap;gap:6px;">
                    ${meta.tags.map(t => `<a class="nf-stats-tag-chip" href="/search/?q=${encodeURIComponent(`${t.type}:"${t.name}"`)}">${escHtml(t.type)}: ${escHtml(t.name)}</a>`).join('')}
                </div>
            </div>
        `;
        modal.querySelector('.nf-modal-close').onclick = () => modal.remove();
        modal.onclick = (e) => { if (e.target === modal) modal.remove(); };
        document.body.appendChild(modal);
    }

    function nfSyncLastPageRatingBar(promptEl, gid) {
        if (!promptEl || !gid || promptEl.querySelector('.nf-rate-next-row')) return;
        const cur = getGalleryRating(gid) || 0;
        const row = document.createElement('div');
        row.className = 'nf-rate-next-row';
        row.innerHTML = `<span style="font-size:12px;color:#bbb;">Rate:</span>` +
            [1, 2, 3, 4, 5].map(n => `<button type="button" class="nf-rate-star-btn${n <= cur ? ' is-lit' : ''}" data-star="${n}">★</button>`).join('');
        row.querySelectorAll('.nf-rate-star-btn').forEach(btn => {
            btn.onclick = () => {
                const val = Number(btn.dataset.star);
                setGalleryRating(gid, val);
                row.querySelectorAll('.nf-rate-star-btn').forEach(b => b.classList.toggle('is-lit', Number(b.dataset.star) <= val));
                nfRunAutomationRules('rate', { id: gid, rating: val });
                showToast(`Rated ${val}★`);
            };
        });
        promptEl.appendChild(row);
    }

    // --- Automation Rules Engine (IFTTT) ---
    const NF_AUTO_LOG_KEY = 'nhentai_flow_auto_log_v1';
    function nfLogAutomationFire(r, event, sid) {
        try {
            const log = nfExtReadJson(NF_AUTO_LOG_KEY, []);
            const arr = Array.isArray(log) ? log : [];
            arr.unshift({ ts: Date.now(), event: String(event || ''), id: String(sid || ''), trigger: String(r?.trigger || ''), action: String(r?.action || ''), target: String(r?.target || '') });
            nfExtWriteJson(NF_AUTO_LOG_KEY, arr.slice(0, 20));
        } catch (_) {}
    }

    function nfRunAutomationRules(event, ctx) {
        const rules = nfExtReadJson(NF_EXT_KEYS.autoRules, []);
        if (!Array.isArray(rules) || !rules.length) return;
        const sid = String(ctx?.id || '');
        if (!sid) return;
        rules.forEach(r => {
            if (!r || !r.enabled) return;
            if (event === 'rate' && r.trigger === 'rate_gte' && Number(ctx.rating) >= Number(r.val || 4)) {
                nfLogAutomationFire(r, event, sid);
                if (r.action === 'move_folder' && r.target) setQueueFolder(sid, r.target);
                else if (r.action === 'remove_queue' && isQueued(sid)) toggleQueueItem(sid);
            }
            if (event === 'rate' && r.trigger === 'rate_lte' && Number(ctx.rating) <= Number(r.val ?? 2)) {
                nfLogAutomationFire(r, event, sid);
                if (r.action === 'move_folder' && r.target) setQueueFolder(sid, r.target);
                else if (r.action === 'remove_queue' && isQueued(sid)) toggleQueueItem(sid);
            }
            if (event === 'complete' && r.trigger === 'on_complete') {
                nfLogAutomationFire(r, event, sid);
                if (r.action === 'move_folder' && r.target) setQueueFolder(sid, r.target);
                else if (r.action === 'remove_queue' && isQueued(sid)) toggleQueueItem(sid);
            }
            if (event === 'watch_hit' && r.trigger === 'on_watch_hit') {
                nfLogAutomationFire(r, event, sid);
                if (r.action === 'queue_add' && !isQueued(sid)) toggleQueueItem(sid, ctx.title || `#${sid}`, ctx.coverUrl || '', `/g/${sid}/`);
                else if (r.action === 'move_folder' && r.target) setQueueFolder(sid, r.target);
            }
            if (event === 'queue_add' && r.trigger === 'pages_gt' && Number(ctx.pages) > Number(r.val || 80)) {
                nfLogAutomationFire(r, event, sid);
                if (r.action === 'move_folder' && r.target) setQueueFolder(sid, r.target);
            }
        });
    }

    function nfRunStaleQueueAutomations() {
        const rules = nfExtReadJson(NF_EXT_KEYS.autoRules, []).filter(r => r && r.enabled && r.trigger === 'queue_stale');
        if (!rules.length) return;
        try {
            const todayKey = `nf_auto_stale_done_${new Date().getFullYear()}-${new Date().getMonth() + 1}-${new Date().getDate()}`;
            if (sessionStorage.getItem(todayKey)) return;
            sessionStorage.setItem(todayKey, '1');
        } catch (_) {}
        rules.forEach(r => {
            const days = Math.max(1, parseInt(r.val, 10) || 30);
            readingQueue.forEach(it => {
                if (!it || !Number.isFinite(it.addedAt)) return;
                if ((Date.now() - it.addedAt) <= days * 86400000) return;
                if (getQueueItemStatus(it) !== 'unread') return;
                nfLogAutomationFire(r, 'stale_check', it.id);
                if (r.action === 'move_folder' && r.target) setQueueFolder(it.id, r.target);
                else if (r.action === 'remove_queue') toggleQueueItem(it.id);
            });
        });
    }

    function openAutomationRulesModal() {
        const storedRules = nfExtReadJson(NF_EXT_KEYS.autoRules, null);
        const rules = Array.isArray(storedRules) ? storedRules : [
            { enabled: true, trigger: 'rate_gte', val: 4, action: 'move_folder', target: 'Top Picks' },
            { enabled: false, trigger: 'pages_gt', val: 80, action: 'move_folder', target: 'Read Later' },
            { enabled: false, trigger: 'on_complete', val: 0, action: 'move_folder', target: 'Finished' }
        ];
        if (!Array.isArray(storedRules)) nfExtWriteJson(NF_EXT_KEYS.autoRules, rules);
        const modal = document.createElement('div');
        modal.className = 'nf-modal-overlay active';
        const render = () => {
            const autoLog = nfExtReadJson(NF_AUTO_LOG_KEY, []);
            const autoLogHtml = Array.isArray(autoLog) && autoLog.length ? `<div style="background:#1a1a20;border-radius:8px;padding:8px 10px;"><div style="font-size:11px;font-weight:800;color:#bbb;text-transform:uppercase;margin-bottom:4px;">Last fired</div>${autoLog.slice(0, 5).map(e => `<div style="color:#999;font-size:11.5px;">${new Date(e.ts).toLocaleString()} — ${escHtml(e.trigger)} → ${escHtml(e.action)} (#${escHtml(e.id)})</div>`).join('')}</div>` : '';
            modal.innerHTML = `
                <div class="nf-modal" role="dialog" aria-modal="true">
                    <div class="nf-modal-header"><h2><i class="fa fa-bolt"></i> Automation Rules</h2><button type="button" class="nf-modal-close"><i class="fa fa-times"></i></button></div>
                    <div class="nf-modal-body" style="display:flex;flex-direction:column;gap:8px;">
                        ${rules.map((r, i) => `
                            <div style="display:flex;gap:6px;align-items:center;flex-wrap:wrap;background:#202026;padding:8px;border-radius:8px;">
                                <input type="checkbox" class="nf-ar-en" data-i="${i}" ${r.enabled ? 'checked' : ''}>
                                <span style="font-size:12px;">${r.trigger === 'rate_gte' ? `If Rating ≥ ${r.val}★` : r.trigger === 'rate_lte' ? `If Rating ≤ ${r.val ?? 2}★` : r.trigger === 'on_complete' ? 'When finished (last page)' : r.trigger === 'on_watch_hit' ? 'When watchlist finds new' : r.trigger === 'queue_stale' ? `If queued > ${r.val || 30}d & unread` : `If Pages > ${r.val}`}</span>
                                <span style="font-size:12px;color:#aaa;">→ ${r.action === 'move_folder' ? `Folder "${escHtml(r.target)}"` : r.action === 'queue_add' ? 'Add to Queue' : 'Remove from Queue'}</span>
                                <button type="button" class="nf-btn nf-btn-ghost nf-ar-del" data-i="${i}" style="margin-left:auto;">✕</button>
                            </div>
                        `).join('')}
                        <button type="button" class="nf-btn nf-btn-primary nf-ar-add">+ Add Rule (Rating ≥ 4★ → Top Picks)</button>
                        <button type="button" class="nf-btn nf-btn-ghost nf-ar-add-complete">+ Add Rule (On Finish → Finished)</button>
                        <div style="display:flex;gap:6px;flex-wrap:wrap;align-items:center;">
                            <span style="font-size:11px;color:#888;">Templates:</span>
                            <button type="button" class="nf-btn nf-btn-ghost nf-ar-tpl-rate">5★ → Top Picks</button>
                            <button type="button" class="nf-btn nf-btn-ghost nf-ar-tpl-low">≤2★ → Remove</button>
                            <button type="button" class="nf-btn nf-btn-ghost nf-ar-tpl-watch">New watch hit → Queue</button>
                            <button type="button" class="nf-btn nf-btn-ghost nf-ar-tpl-stale">Stale 30d → Read Later</button>
                        </div>
                        ${autoLogHtml}
                    </div>
                </div>
            `;
            modal.querySelector('.nf-modal-close').onclick = () => modal.remove();
            modal.querySelectorAll('.nf-ar-en').forEach(cb => {
                cb.onchange = () => { rules[cb.dataset.i].enabled = cb.checked; nfExtWriteJson(NF_EXT_KEYS.autoRules, rules); };
            });
            modal.querySelectorAll('.nf-ar-del').forEach(b => {
                b.onclick = () => { rules.splice(Number(b.dataset.i), 1); nfExtWriteJson(NF_EXT_KEYS.autoRules, rules); render(); };
            });
            modal.querySelector('.nf-ar-add').onclick = () => {
                const target = window.prompt('Target Queue Folder name:', 'Top Picks');
                if (!target) return;
                rules.push({ enabled: true, trigger: 'rate_gte', val: 4, action: 'move_folder', target });
                nfExtWriteJson(NF_EXT_KEYS.autoRules, rules);
                render();
            };
            const addCompleteBtn = modal.querySelector('.nf-ar-add-complete');
            if (addCompleteBtn) {
                addCompleteBtn.onclick = () => {
                    const target = window.prompt('Folder to move gallery into when finished:', 'Finished');
                    if (target === null) return;
                    rules.push({ enabled: true, trigger: 'on_complete', val: 0, action: 'move_folder', target: target.trim() || 'Finished' });
                    nfExtWriteJson(NF_EXT_KEYS.autoRules, rules);
                    render();
                };
            }
            const tplBind = (cls, rule) => {
                const b = modal.querySelector(cls);
                if (b) b.onclick = () => { rules.push({ ...rule }); nfExtWriteJson(NF_EXT_KEYS.autoRules, rules); render(); showToast('Rule added'); };
            };
            tplBind('.nf-ar-tpl-rate', { enabled: true, trigger: 'rate_gte', val: 5, action: 'move_folder', target: 'Top Picks' });
            tplBind('.nf-ar-tpl-low', { enabled: true, trigger: 'rate_lte', val: 2, action: 'remove_queue', target: '' });
            tplBind('.nf-ar-tpl-watch', { enabled: true, trigger: 'on_watch_hit', val: 0, action: 'queue_add', target: '' });
            tplBind('.nf-ar-tpl-stale', { enabled: true, trigger: 'queue_stale', val: 30, action: 'move_folder', target: 'Read Later' });
        };
        modal.onclick = (e) => { if (e.target === modal) modal.remove(); };
        render();
        document.body.appendChild(modal);
    }

    // --- Deep Multi-Page Crawler + Boolean Query Engine ---
    function openDeepSearchModal() {
        const modal = document.createElement('div');
        modal.className = 'nf-modal-overlay active';
        modal.innerHTML = `
            <div class="nf-modal" role="dialog" aria-modal="true">
                <div class="nf-modal-header"><h2><i class="fa fa-spider"></i> Deep Multi-Page Crawler</h2><button type="button" class="nf-modal-close"><i class="fa fa-times"></i></button></div>
                <div class="nf-modal-body" style="display:flex;flex-direction:column;gap:8px;">
                    <input type="text" class="nf-setting-input nf-ds-q" placeholder="Base nhentai query (e.g. english)" value="english">
                    <input type="text" class="nf-setting-input nf-ds-bool" placeholder="Filter: pages>30 AND -ntr AND unread">
                    <div style="display:flex;gap:8px;align-items:center;">
                        <label style="font-size:12px;">Pages to crawl (1–10): <input type="number" class="nf-ds-pages" min="1" max="10" value="3" style="width:60px;"></label>
                        <button type="button" class="nf-btn nf-btn-primary nf-ds-run">Crawl &amp; Filter</button>
                    </div>
                    <div style="display:flex;gap:6px;align-items:center;flex-wrap:wrap;">
                        <input type="text" class="nf-setting-input nf-ds-preset-name" placeholder="Preset name..." style="flex:1;min-width:110px;">
                        <button type="button" class="nf-btn nf-btn-ghost nf-ds-preset-save">Save preset</button>
                    </div>
                    <div class="nf-ds-presets" style="display:flex;gap:6px;flex-wrap:wrap;"></div>
                    <div class="nf-ds-res" style="display:flex;flex-direction:column;gap:6px;max-height:50vh;overflow-y:auto;"></div>
                </div>
            </div>
        `;
        modal.querySelector('.nf-modal-close').onclick = () => modal.remove();
        modal.onclick = (e) => { if (e.target === modal) modal.remove(); };
        const nfDsPresetsKey = 'nhentai_flow_ds_presets_v1';
        const renderDsPresets = () => {
            const host = modal.querySelector('.nf-ds-presets');
            if (!host) return;
            const presets = nfExtReadJson(nfDsPresetsKey, []);
            const arr = Array.isArray(presets) ? presets : [];
            host.innerHTML = arr.map((p, i) => `<button type="button" class="nf-btn nf-btn-ghost nf-ds-preset-chip" data-i="${i}" title="${escHtml(p.q || '')}">${escHtml(p.name || 'Preset')}</button>`).join('');
            host.querySelectorAll('.nf-ds-preset-chip').forEach(btn => {
                btn.onclick = () => {
                    const p = arr[parseInt(btn.dataset.i, 10)];
                    if (!p) return;
                    const qEl = modal.querySelector('.nf-ds-q'); if (qEl) qEl.value = p.q || '';
                    const bEl = modal.querySelector('.nf-ds-bool'); if (bEl) bEl.value = p.bool || '';
                    const pgEl = modal.querySelector('.nf-ds-pages'); if (pgEl) pgEl.value = String(p.pages || 3);
                    showToast(`Preset applied: ${p.name}`);
                };
            });
        };
        renderDsPresets();
        const dsPresetSave = modal.querySelector('.nf-ds-preset-save');
        if (dsPresetSave) {
            dsPresetSave.onclick = () => {
                const nameEl = modal.querySelector('.nf-ds-preset-name');
                const name = (nameEl?.value || '').trim();
                if (!name) { showToast('Name your preset first'); return; }
                const existing = nfExtReadJson(nfDsPresetsKey, []);
                const list2 = Array.isArray(existing) ? existing : [];
                list2.push({ name, q: modal.querySelector('.nf-ds-q')?.value.trim() || '', bool: modal.querySelector('.nf-ds-bool')?.value.trim() || '', pages: Math.max(1, Math.min(10, parseInt(modal.querySelector('.nf-ds-pages')?.value, 10) || 3)) });
                nfExtWriteJson(nfDsPresetsKey, list2.slice(-12));
                if (nameEl) nameEl.value = '';
                renderDsPresets();
                showToast(`Saved preset: ${name}`);
            };
        }
        modal.querySelector('.nf-ds-run').onclick = async () => {
            const q = modal.querySelector('.nf-ds-q').value.trim();
            const boolRaw = modal.querySelector('.nf-ds-bool').value.trim().toLowerCase();
            const maxP = Math.max(1, Math.min(10, parseInt(modal.querySelector('.nf-ds-pages').value, 10) || 3));
            const resBox = modal.querySelector('.nf-ds-res');
            resBox.innerHTML = '<div style="color:#aaa;font-size:12px;">Crawling...</div>';
            const all = [];
            for (let p = 1; p <= maxP; p++) {
                try {
                    const data = await apiJson(`/api/v2/search?query=${encodeURIComponent(q || 'english')}&page=${p}`);
                    const list = listFromApi(data).map(g => ({
                        id: String(g.id || ''),
                        title: String(g.english_title || g.japanese_title || g.title?.english || g.title?.pretty || `#${g.id}`),
                        pages: Number(g.num_pages) || 0,
                        tags: (g.tags || []).map(t => String(t.name || '').toLowerCase())
                    })).filter(g => g.id);
                    all.push(...list);
                    resBox.innerHTML = `<div style="color:#aaa;font-size:12px;">Crawled page ${p}/${maxP} (${all.length} galleries)...</div>`;
                    await new Promise(r => setTimeout(r, 350));
                } catch (_) { break; }
            }
            const andGroups = boolRaw.split(/\s+and\s+/i).map(s => s.trim()).filter(Boolean);
            const evalTerm = (tok, title, tags, pages, gid) => {
                const clean = tok.replace(/^\(|\)$/g, '').trim();
                if (!clean) return true;
                if (clean === 'unread') return !readHistoryIdSet.has(gid) && !getReadProgress(gid);
                const pm = clean.match(/^pages\s*([><]=?)\s*(\d+)$/);
                if (pm) {
                    const n = Number(pm[2]);
                    return pm[1] === '>' ? pages > n : pm[1] === '>=' ? pages >= n : pm[1] === '<' ? pages < n : pages <= n;
                }
                if (clean.startsWith('-')) {
                    const neg = clean.slice(1).replace(/^\w+:/, '');
                    return !title.includes(neg) && !tags.some(t => t.includes(neg));
                }
                const term = clean.replace(/^\w+:/, '');
                return title.includes(term) || tags.some(t => t.includes(term));
            };
            const filtered = all.filter(g => {
                const title = String(g.title || '').toLowerCase();
                const tags = g.tags || [];
                const pages = Number(g.pages) || 0;
                const gid = String(g.id || '');
                return andGroups.every(grp => {
                    const orParts = grp.split(/\s+or\s+/i).map(s => s.trim()).filter(Boolean);
                    return orParts.some(p => evalTerm(p, title, tags, pages, gid));
                });
            });
            resBox.innerHTML = filtered.length
                ? filtered.slice(0, 80).map(g => `<a href="/g/${g.id}/" style="display:flex;justify-content:space-between;padding:7px 9px;background:#202026;border-radius:7px;color:#eee;font-size:12.5px;text-decoration:none;"><span style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${escHtml(g.title || `#${g.id}`)}</span><span style="color:#999;margin-left:8px;">${g.pages || '?'}p</span></a>`).join('')
                : '<div style="color:#888;font-size:12px;">No matches found.</div>';
        };
        document.body.appendChild(modal);
    }

    // --- Followed Artists & Query Watchlist ---
    function nfCheckWatchlistUpdatesIdle() {
        if (!settings.enableWatchlistBadge) {
            document.getElementById('nf-settings-btn')?.classList.remove('nf-wl-has-new');
            return;
        }
        const list = nfExtReadJson(NF_EXT_KEYS.watchlist, []);
        if (!list.length) return;
        let lastChk = 0;
        try { lastChk = parseInt(localStorage.getItem('nhentai_flow_wl_last_check') || '0', 10) || 0; } catch (_) {}
        if (Date.now() - lastChk < 3 * 60 * 60 * 1000) {
            try {
                if (localStorage.getItem('nhentai_flow_wl_has_new') === '1') {
                    document.getElementById('nf-settings-btn')?.classList.add('nf-wl-has-new');
                }
            } catch (_) {}
            return;
        }
        try { localStorage.setItem('nhentai_flow_wl_last_check', String(Date.now())); } catch (_) {}
        (async () => {
            let anyNew = false;
            let wlDirty = false;
            for (const item of list.slice(0, 2)) {
                try {
                    if (item.muted) continue;
                    const wq = item.q || item.query || '';
                    if (!wq) continue;
                    const base = String(item.lastTopId || item.latestId || '');
                    const res = await apiJson(`/api/v2/search?query=${encodeURIComponent(wq)}&page=1`);
                    const top = listFromApi(res)[0];
                    const topId = top ? String(top.id || '') : '';
                    if (topId && (!base || base === '0')) { item.q = wq; item.query = wq; item.lastTopId = topId; item.latestId = topId; wlDirty = true; }
                    else if (topId && topId !== base) {
                        anyNew = true; item.q = wq; item.query = wq; item.lastTopId = topId; item.latestId = topId; wlDirty = true;
                        try { const ng = normalizeApiGallery(top); nfRunAutomationRules('watch_hit', { id: topId, title: ng.title, coverUrl: ng.coverUrl }); } catch (_) {}
                    }
                } catch (_) {}
            }
            if (wlDirty) nfExtWriteJson(NF_EXT_KEYS.watchlist, list);
            try { localStorage.setItem('nhentai_flow_wl_has_new', anyNew ? '1' : '0'); } catch (_) {}
            document.getElementById('nf-settings-btn')?.classList.toggle('nf-wl-has-new', anyNew);
        })();
    }

    function openWatchlistModal() {
        try { localStorage.setItem('nhentai_flow_wl_has_new', '0'); } catch (_) {}
        document.getElementById('nf-settings-btn')?.classList.remove('nf-wl-has-new');
        const list = nfExtReadJson(NF_EXT_KEYS.watchlist, []);
        const modal = document.createElement('div');
        modal.className = 'nf-modal-overlay active';
        const render = () => {
            modal.innerHTML = `
                <div class="nf-modal" role="dialog" aria-modal="true">
                    <div class="nf-modal-header"><h2><i class="fa fa-bell"></i> Artist &amp; Query Watchlist</h2><button type="button" class="nf-modal-close"><i class="fa fa-times"></i></button></div>
                    <div class="nf-modal-body" style="display:flex;flex-direction:column;gap:8px;">
                        <div style="display:flex;gap:6px;">
                            <input type="text" class="nf-setting-input nf-wl-inp" placeholder="e.g. artist:&quot;shindol&quot; or wholesome" style="flex:1;">
                            <button type="button" class="nf-btn nf-btn-primary nf-wl-add">Follow</button>
                        </div>
                        <div style="display:flex;gap:6px;flex-wrap:wrap;">
                            <button type="button" class="nf-btn nf-btn-ghost nf-wl-check">Check New Uploads Now</button>
                            <button type="button" class="nf-btn nf-btn-ghost nf-wl-digest"><i class="fa fa-newspaper"></i> Digest: Check All</button>
                        </div>
                        <div class="nf-wl-items" style="display:flex;flex-direction:column;gap:6px;">
                            ${list.map((w, i) => `<div style="display:flex;justify-content:space-between;align-items:center;background:#202026;padding:7px 10px;border-radius:8px;"><a href="/search/?q=${encodeURIComponent(w.q || w.query || '')}" style="color:#eee;font-size:12.5px;">${escHtml(w.q || w.query || '')}</a><span style="display:flex;gap:4px;flex:0 0 auto;"><button type="button" class="nf-btn nf-btn-ghost nf-wl-mute" data-i="${i}" title="${w.muted ? 'Unmute watch' : 'Mute watch'}"><i class="fa ${w.muted ? 'fa-eye-slash' : 'fa-eye'}"></i></button><button type="button" class="nf-btn nf-btn-ghost nf-wl-del" data-i="${i}">✕</button></span></div>`).join('') || '<div style="color:#888;font-size:12px;">No followed queries yet.</div>'}
                        </div>
                        <div class="nf-wl-feed" style="display:flex;flex-direction:column;gap:5px;"></div>
                    </div>
                </div>
            `;
            modal.querySelector('.nf-modal-close').onclick = () => modal.remove();
            modal.querySelector('.nf-wl-add').onclick = () => {
                const q = modal.querySelector('.nf-wl-inp').value.trim();
                if (!q) return;
                list.push({ q, lastTopId: '' });
                nfExtWriteJson(NF_EXT_KEYS.watchlist, list);
                render();
            };
            modal.querySelectorAll('.nf-wl-del').forEach(b => {
                b.onclick = () => { list.splice(Number(b.dataset.i), 1); nfExtWriteJson(NF_EXT_KEYS.watchlist, list); render(); };
            });
            modal.querySelectorAll('.nf-wl-mute').forEach(b => {
                b.onclick = () => {
                    const i = Number(b.dataset.i);
                    if (list[i]) {
                        list[i].muted = !list[i].muted;
                        nfExtWriteJson(NF_EXT_KEYS.watchlist, list);
                        showToast(list[i].muted ? 'Watch muted' : 'Watch unmuted');
                        render();
                    }
                };
            });
            modal.querySelector('.nf-wl-check').onclick = async () => {
                const feed = modal.querySelector('.nf-wl-feed');
                feed.innerHTML = '<div style="color:#aaa;font-size:12px;">Checking watchlist...</div>';
                const hits = [];
                for (const w of list) {
                    try {
                        if (w.muted) continue;
                        const wq = w.q || w.query || '';
                        if (!wq) continue;
                        const data = await apiJson(`/api/v2/search?query=${encodeURIComponent(wq)}&page=1`);
                        const top = listFromApi(data)[0];
                        if (top) hits.push({ q: wq, id: top.id, title: top.english_title || top.japanese_title || top.title?.pretty || top.title?.english || `#${top.id}` });
                    } catch (_) {}
                }
                feed.innerHTML = hits.map(h => `<a href="/g/${h.id}/" style="padding:6px 8px;background:#1a1a20;border-radius:6px;color:#eee;font-size:12px;text-decoration:none;"><strong>${escHtml(h.q)}:</strong> ${escHtml(h.title)}</a>`).join('') || '<div style="color:#888;font-size:12px;">No updates found.</div>';
            };
            modal.querySelector('.nf-wl-digest').onclick = async () => {
                const feed = modal.querySelector('.nf-wl-feed');
                if (!list.length) { feed.innerHTML = '<div style="color:#888;font-size:12px;">No followed queries yet.</div>'; return; }
                feed.innerHTML = '<div style="color:#aaa;font-size:12px;">Building digest...</div>';
                const seen = new Map();
                const topByQuery = [];
                for (const w of list) {
                    try {
                        if (w.muted) continue;
                        const wq = w.q || w.query || '';
                        if (!wq) continue;
                        const data = await apiJson(`/api/v2/search?query=${encodeURIComponent(wq)}&page=1`);
                        const tops = listFromApi(data).slice(0, 3).map(normalizeApiGallery);
                        if (tops[0]) topByQuery.push({ q: wq, topId: tops[0].id });
                        tops.forEach(g => { if (!seen.has(g.id)) seen.set(g.id, { ...g, q: wq }); });
                    } catch (_) {}
                }
                const hits = [...seen.values()];
                feed.innerHTML = (hits.length ? `<div style="display:flex;justify-content:space-between;align-items:center;"><strong style="font-size:12.5px;">Digest (${hits.length})</strong><button type="button" class="nf-btn nf-btn-ghost nf-wl-seen">Mark all seen</button></div>` : '')
                    + hits.map((h, i) => `
                    <div style="display:flex;gap:8px;align-items:center;padding:6px 8px;background:#1a1a20;border-radius:6px;">
                        ${h.coverUrl ? `<img src="${escHtml(safeUrl(h.coverUrl))}" alt="" loading="lazy" style="width:38px;height:52px;object-fit:cover;border-radius:4px;flex:0 0 auto;">` : ''}
                        <a href="/g/${h.id}/" style="color:#eee;font-size:12px;text-decoration:none;flex:1;min-width:0;"><strong>${escHtml(h.q)}:</strong> ${escHtml(h.title)}</a>
                        <button type="button" class="nf-btn nf-btn-ghost nf-wl-peek" data-i="${i}" title="Quick peek" aria-label="Quick peek"><i class="fa fa-eye"></i></button>
                        <button type="button" class="nf-btn nf-btn-ghost nf-wl-q" data-i="${i}" title="Queue this gallery" aria-label="Queue gallery"><i class="fa fa-clock"></i></button>
                    </div>`).join('')
                    || '<div style="color:#888;font-size:12px;">No updates found.</div>';
                feed.querySelectorAll('.nf-wl-peek').forEach(btn => {
                    btn.onclick = (e) => {
                        e.preventDefault();
                        e.stopPropagation();
                        const h = hits[parseInt(btn.dataset.i, 10)];
                        if (h) nfOpenPeekForInfo({ gid: h.id, title: h.title, href: `/g/${h.id}/`, coverUrl: h.coverUrl });
                    };
                });
                feed.querySelectorAll('.nf-wl-q').forEach(btn => {
                    btn.onclick = (e) => {
                        e.preventDefault();
                        e.stopPropagation();
                        const h = hits[parseInt(btn.dataset.i, 10)];
                        if (!h) return;
                        if (isQueued(h.id)) { showToast(`#${h.id} already in queue`); return; }
                        toggleQueueItem(h.id, h.title, h.coverUrl, `/g/${h.id}/`);
                        showToast(`Queued #${h.id}`);
                    };
                });
                const seenBtn = feed.querySelector('.nf-wl-seen');
                if (seenBtn) {
                    seenBtn.onclick = () => {
                        topByQuery.forEach(({ q, topId }) => {
                            const it = list.find(w => (w.q || w.query || '') === q);
                            if (it) { it.q = q; it.query = q; it.lastTopId = String(topId); it.latestId = String(topId); }
                        });
                        nfExtWriteJson(NF_EXT_KEYS.watchlist, list);
                        try { localStorage.setItem('nhentai_flow_wl_has_new', '0'); } catch (_) {}
                        document.getElementById('nf-settings-btn')?.classList.remove('nf-wl-has-new');
                        showToast('Watchlist marked seen');
                    };
                }
            };
        };
        modal.onclick = (e) => { if (e.target === modal) modal.remove(); };
        render();
        document.body.appendChild(modal);
    }

    // --- Session Time Builder ---
    function openSessionBuilderModal() {
        const mins = parseInt(window.prompt('How many minutes do you have to read?', '20'), 10);
        if (!Number.isFinite(mins) || mins <= 0) return;
        const secPerPage = nfGetAvgSecPerPage();
        const maxPages = Math.max(10, Math.round((mins * 60) / secPerPage));
        const pool = readingQueue.filter(q => {
            const p = getCachedPageCount(q.id) || 24;
            return p > 0;
        });
        let used = 0;
        const picks = [];
        for (const item of pool) {
            const p = getCachedPageCount(item.id) || 24;
            if (used + p <= maxPages || !picks.length) {
                picks.push({ item, p });
                used += p;
            }
            if (used >= maxPages) break;
        }
        const modal = document.createElement('div');
        modal.className = 'nf-modal-overlay active';
        modal.innerHTML = `
            <div class="nf-modal" role="dialog" aria-modal="true">
                <div class="nf-modal-header"><h2><i class="fa fa-hourglass-half"></i> ${mins}m Session (${used}p)</h2><button type="button" class="nf-modal-close"><i class="fa fa-times"></i></button></div>
                <div class="nf-modal-body" style="display:flex;flex-direction:column;gap:6px;">
                    ${picks.length ? picks.map(x => `<a href="/g/${escHtml(x.item.id)}/" style="padding:8px 10px;background:#202026;border-radius:8px;color:#eee;font-size:12.5px;text-decoration:none;display:flex;justify-content:space-between;"><span>${escHtml(x.item.title || `#${x.item.id}`)}</span><span style="color:#999;">${x.p}p</span></a>`).join('') : '<div style="color:#888;font-size:12.5px;">Add a few galleries to your Queue first.</div>'}
                </div>
            </div>
        `;
        modal.querySelector('.nf-modal-close').onclick = () => modal.remove();
        modal.onclick = (e) => { if (e.target === modal) modal.remove(); };
        document.body.appendChild(modal);
    }

    // --- Drop-Pattern Blacklist Suggester ---
    function openDropPatternSuggesterModal() {
        const tagCounts = new Map();
        Object.entries(galleryRatingsMap).forEach(([id, r]) => {
            if (Number(r) > 2) return;
            const m = metaCache.get(id) || metaStoreGet(id);
            if (m && Array.isArray(m.tags)) m.tags.forEach(t => { if (t.type === 'tag' && !IGNORE_DISCOVER_TAGS.has(t.name)) tagCounts.set(t.name, (tagCounts.get(t.name) || 0) + 1); });
        });
        Object.entries(readProgressMap).forEach(([id, p]) => {
            const tot = Number(p?.total) || getCachedPageCount(id) || 0;
            if (tot > 10 && p.page / tot < 0.15) {
                const m = metaCache.get(id) || metaStoreGet(id);
                if (m && Array.isArray(m.tags)) m.tags.forEach(t => { if (t.type === 'tag' && !IGNORE_DISCOVER_TAGS.has(t.name)) tagCounts.set(t.name, (tagCounts.get(t.name) || 0) + 1); });
            }
        });
        const top = [...tagCounts.entries()].sort((a, b) => b[1] - a[1]).slice(0, 15);
        const modal = document.createElement('div');
        modal.className = 'nf-modal-overlay active';
        modal.innerHTML = `
            <div class="nf-modal" role="dialog" aria-modal="true">
                <div class="nf-modal-header"><h2><i class="fa fa-ban"></i> Drop-Pattern Blacklist Suggester</h2><button type="button" class="nf-modal-close"><i class="fa fa-times"></i></button></div>
                <div class="nf-modal-body" style="display:flex;flex-wrap:wrap;gap:6px;">
                    ${top.length ? top.map(([name, cnt]) => `<button type="button" class="nf-btn nf-btn-ghost nf-dsug-btn" data-tag="${escHtml(name)}">+ Block "${escHtml(name)}" (${cnt})</button>`).join('') : '<div style="color:#888;font-size:12.5px;">No low-rated (1–2★) or abandoned galleries with cached tags found yet.</div>'}
                </div>
            </div>
        `;
        modal.querySelector('.nf-modal-close').onclick = () => modal.remove();
        modal.onclick = (e) => { if (e.target === modal) modal.remove(); };
        modal.querySelectorAll('.nf-dsug-btn').forEach(b => {
            b.onclick = () => {
                const rule = `tag:${b.dataset.tag}`;
                const existing = String(settings.blacklistTerms || '').trim();
                if (!existing.includes(rule)) {
                    settings.enableBlacklist = true;
                    settings.blacklistTerms = existing ? `${existing}\n${rule}` : rule;
                    saveSettings();
                    applySettings();
                }
                b.disabled = true;
                b.textContent = `Blocked: ${b.dataset.tag}`;
            };
        });
        document.body.appendChild(modal);
    }

    // --- Clipboard Backup & Mihon Bridge & Serverless WebRTC P2P Sync ---
    function nfCopyBackupToClipboard() {
        const payload = {
            version: 1,
            exportedAt: Date.now(),
            settings,
            queue: readingQueue,
            readProgress: readProgressMap,
            readHistory: readHistoryList,
            ratings: galleryRatingsMap,
            bookmarks: pageBookmarksList,
            notes: galleryNotesMap
        };
        copyToClipboard(JSON.stringify(payload));
        showToast('Full Flow backup copied to clipboard!');
    }

    function nfRestoreBackupFromClipboard() {
        const raw = window.prompt('Paste your Flow backup JSON here:');
        if (!raw) return;
        try {
            const data = JSON.parse(raw);
            if (data.settings) Object.assign(settings, data.settings);
            if (Array.isArray(data.queue)) { readingQueue = data.queue; saveQueue(); }
            if (data.readProgress) { readProgressMap = data.readProgress; saveReadProgressMap(); }
            if (Array.isArray(data.readHistory)) { readHistoryList = data.readHistory; saveReadHistoryList(); }
            if (data.ratings && typeof data.ratings === 'object') { galleryRatingsMap = data.ratings; saveGalleryRatingsMap(); }
            if (Array.isArray(data.bookmarks)) { pageBookmarksList = data.bookmarks; savePageBookmarksList(); }
            if (data.notes && typeof data.notes === 'object') { galleryNotesMap = data.notes; saveGalleryNotesMap(); }
            saveSettings();
            applySettings();
            showToast('Backup restored! Reloading...');
            setTimeout(() => location.reload(), 600);
        } catch (_) { showToast('Invalid JSON backup'); }
    }

    function openMihonBridgeModal() {
        const modal = document.createElement('div');
        modal.className = 'nf-modal-overlay active';
        modal.innerHTML = `
            <div class="nf-modal" role="dialog" aria-modal="true">
                <div class="nf-modal-header"><h2><i class="fa fa-exchange-alt"></i> Mihon / Tachiyomi Bridge</h2><button type="button" class="nf-modal-close"><i class="fa fa-times"></i></button></div>
                <div class="nf-modal-body" style="display:flex;flex-direction:column;gap:10px;">
                    <button type="button" class="nf-btn nf-btn-primary nf-mh-exp">Export Queue &amp; Favs as Mihon JSON</button>
                    <button type="button" class="nf-btn nf-btn-ghost nf-mh-imp">Import Mihon JSON to Queue</button>
                </div>
            </div>
        `;
        modal.querySelector('.nf-modal-close').onclick = () => modal.remove();
        modal.onclick = (e) => { if (e.target === modal) modal.remove(); };
        modal.querySelector('.nf-mh-exp').onclick = () => {
            const ids = new Set(readingQueue.map(q => String(q.id)));
            favCache.forEach(f => ids.add(String(f)));
            const backup = {
                backupManga: [...ids].map(id => {
                    const q = readingQueue.find(x => String(x.id) === id);
                    return { source: 'nhentai', url: `/g/${id}/`, title: q?.title || `#${id}` };
                })
            };
            copyToClipboard(JSON.stringify(backup, null, 2));
            showToast(`Copied ${ids.size} entries in Mihon JSON format`);
        };
        modal.querySelector('.nf-mh-imp').onclick = () => {
            const raw = window.prompt('Paste Mihon/Tachiyomi backup JSON:');
            if (!raw) return;
            try {
                const parsed = JSON.parse(raw);
                const list = Array.isArray(parsed?.backupManga) ? parsed.backupManga : [];
                let added = 0;
                list.forEach(m => {
                    const id = String(m?.url || '').match(/\/g\/(\d+)/)?.[1];
                    if (id && !isQueued(id)) {
                        readingQueue.push({ id, title: m.title || `#${id}`, galleryUrl: `${location.origin}/g/${id}/`, coverUrl: '', addedAt: Date.now() });
                        added++;
                    }
                });
                saveQueue();
                showToast(`Imported ${added} galleries to Queue`);
            } catch (_) { showToast('Invalid Mihon JSON'); }
        };
        document.body.appendChild(modal);
    }

    function openP2pSyncModal() {
        const modal = document.createElement('div');
        modal.className = 'nf-modal-overlay active';
        modal.innerHTML = `
            <div class="nf-modal" role="dialog" aria-modal="true">
                <div class="nf-modal-header"><h2><i class="fa fa-project-diagram"></i> Serverless WebRTC P2P Sync</h2><button type="button" class="nf-modal-close"><i class="fa fa-times"></i></button></div>
                <div class="nf-modal-body" style="display:flex;flex-direction:column;gap:8px;">
                    <div style="font-size:12px;color:#aaa;">1. Sender taps Create Offer &amp; copies SDP. 2. Receiver pastes Offer, taps Accept &amp; copies Answer back to Sender.</div>
                    <div style="display:flex;gap:6px;flex-wrap:wrap;">
                        <button type="button" class="nf-btn nf-btn-primary nf-p2p-offer">1. Create Offer (Sender)</button>
                        <button type="button" class="nf-btn nf-btn-ghost nf-p2p-accept">2. Accept Offer (Receiver)</button>
                        <button type="button" class="nf-btn nf-btn-ghost nf-p2p-finish">3. Apply Answer (Sender)</button>
                    </div>
                    <textarea class="nf-setting-input nf-p2p-sdp" rows="4" placeholder="Offer / Answer JSON appears here..."></textarea>
                </div>
            </div>
        `;
        let pc = null;
        const sdpBox = modal.querySelector('.nf-p2p-sdp');
        const closeAll = () => { try { pc?.close(); } catch (_) {} modal.remove(); };
        modal.querySelector('.nf-modal-close').onclick = closeAll;
        modal.onclick = (e) => { if (e.target === modal) closeAll(); };

        modal.querySelector('.nf-p2p-offer').onclick = async () => {
            pc = new RTCPeerConnection({ iceServers: [{ urls: 'stun:stun.l.google.com:19302' }] });
            const dc = pc.createDataChannel('nf-sync');
            dc.onopen = () => {
                dc.send(JSON.stringify({ settings, queue: readingQueue, readProgress: readProgressMap, readHistory: readHistoryList }));
                showToast('P2P Sync: Sent library to peer!');
            };
            pc.onicecandidate = (e) => { if (!e.candidate) sdpBox.value = JSON.stringify(pc.localDescription); };
            await pc.setLocalDescription(await pc.createOffer());
        };
        modal.querySelector('.nf-p2p-accept').onclick = async () => {
            try {
                const offer = JSON.parse(sdpBox.value.trim());
                pc = new RTCPeerConnection({ iceServers: [{ urls: 'stun:stun.l.google.com:19302' }] });
                pc.ondatachannel = (ev) => {
                    ev.channel.onmessage = (msg) => {
                        try {
                            const data = JSON.parse(msg.data);
                            if (Array.isArray(data.queue)) { readingQueue = data.queue; saveQueue(); }
                            if (data.readProgress) { readProgressMap = data.readProgress; saveReadProgressMap(); }
                            if (Array.isArray(data.readHistory)) { readHistoryList = data.readHistory; saveReadHistoryList(); }
                            showToast('P2P Sync: Received library from peer!');
                        } catch (_) { showToast('P2P Sync: Invalid payload'); }
                    };
                };
                pc.onicecandidate = (e) => { if (!e.candidate) sdpBox.value = JSON.stringify(pc.localDescription); };
                await pc.setRemoteDescription(offer);
                await pc.setLocalDescription(await pc.createAnswer());
            } catch (_) { showToast('Invalid Offer JSON'); }
        };
        modal.querySelector('.nf-p2p-finish').onclick = async () => {
            try {
                if (!pc) return;
                await pc.setRemoteDescription(JSON.parse(sdpBox.value.trim()));
                showToast('Connected! Syncing...');
            } catch (_) { showToast('Invalid Answer JSON'); }
        };
        document.body.appendChild(modal);
    }

    // --- Taste Graph & Heatmap SVG for Stats ---
    function nfRenderTasteHeatmapHtml() {
        const hours = new Array(24).fill(0);
        readHistoryList.forEach(h => {
            if (h && h.ts) hours[new Date(h.ts).getHours()]++;
        });
        const maxH = Math.max(1, ...hours);
        const bars = hours.map((c, i) => {
            const h = Math.max(2, Math.round((c / maxH) * 36));
            return `<rect x="${i * 12}" y="${40 - h}" width="9" height="${h}" rx="2" fill="var(--nf-accent, #ed2553)" opacity="${0.25 + (c / maxH) * 0.75}"><title>${i}:00 (${c})</title></rect>`;
        }).join('');
        return `
            <div class="nf-heatmap-box">
                <div style="font-size:12px;font-weight:800;color:#bbb;margin-bottom:6px;text-transform:uppercase;">24h Reading Activity Heatmap</div>
                <svg viewBox="0 0 288 44" style="width:100%;height:52px;display:block;">${bars}</svg>
                <div style="display:flex;justify-content:space-between;font-size:10px;color:#888;"><span>00:00</span><span>06:00</span><span>12:00</span><span>18:00</span><span>23:00</span></div>
            </div>
        `;
    }

    // --- Draggable 4-Way Thumb Gesture Pad ---
    function nfInitGesturePad() {
        const existing = document.getElementById('nf-gesture-pad');
        if (!settings.enableGesturePad) { if (existing) existing.remove(); return; }
        if (existing) return;
        const pad = document.createElement('div');
        pad.id = 'nf-gesture-pad';
        pad.title = 'Swipe Up: Top | Down: Bottom | Left: Prev/Back | Right: Next/Random';
        pad.innerHTML = '<i class="fa fa-arrows-alt"></i>';
        const savedPos = nfExtReadJson('nhentai_flow_gpad_pos', null);
        if (savedPos && Number.isFinite(savedPos.left) && Number.isFinite(savedPos.top)) {
            pad.style.left = `${savedPos.left}px`;
            pad.style.top = `${savedPos.top}px`;
            pad.style.right = 'auto';
            pad.style.bottom = 'auto';
        } else if (settings.enableLeftHandDock) {
            pad.style.left = '12px';
            pad.style.bottom = '110px';
            pad.style.right = 'auto';
        }
        let sx = 0, sy = 0, dragMode = false, dragTimer = null;
        pad.addEventListener('touchstart', (e) => {
            if (!e.touches.length) return;
            sx = e.touches[0].clientX;
            sy = e.touches[0].clientY;
            dragMode = false;
            dragTimer = setTimeout(() => { dragMode = true; nfHaptic(20); }, 350);
        }, { passive: true });
        pad.addEventListener('touchmove', (e) => {
            if (!dragMode || !e.touches.length) return;
            const nx = Math.max(8, Math.min(window.innerWidth - 66, e.touches[0].clientX - 29));
            const ny = Math.max(8, Math.min(window.innerHeight - 66, e.touches[0].clientY - 29));
            pad.style.left = `${nx}px`;
            pad.style.top = `${ny}px`;
            pad.style.right = 'auto';
            pad.style.bottom = 'auto';
        }, { passive: true });
        pad.addEventListener('touchend', (e) => {
            clearTimeout(dragTimer);
            if (dragMode) {
                dragMode = false;
                const r = pad.getBoundingClientRect();
                nfExtWriteJson('nhentai_flow_gpad_pos', { left: Math.round(r.left), top: Math.round(r.top) });
                return;
            }
            if (!e.changedTouches.length) return;
            const dx = e.changedTouches[0].clientX - sx;
            const dy = e.changedTouches[0].clientY - sy;
            if (Math.abs(dx) < 25 && Math.abs(dy) < 25) {
                settings.privacyBlur = !settings.privacyBlur; saveSettings(); applySettings(); showToast(settings.privacyBlur ? 'Privacy blur ON' : 'Privacy blur OFF');
                return;
            }
            const runPadAction = (act) => {
                if (!act || act === 'none') return;
                if (act === 'top') { window.scrollTo({ top: 0, behavior: 'smooth' }); return; }
                if (act === 'bottom') { window.scrollTo({ top: document.documentElement.scrollHeight, behavior: 'smooth' }); return; }
                if (act === 'fullscreen' && isReader) { toggleReaderFullscreen(); return; }
                if (act === 'bookmark' && isReader) {
                    const bm = window.location.pathname.match(/^\/g\/(\d+)\/(\d+)/);
                    if (bm) togglePageBookmark(bm[1], parseInt(bm[2], 10) || 1);
                    return;
                }
                if (act === 'tags' && isReader) {
                    const tm = window.location.pathname.match(/^\/g\/(\d+)/);
                    if (tm) openInReaderTagsModal(tm[1]);
                    return;
                }
                const goNext = act === 'next';
                if (isReader && !settings.readerLongStrip && typeof window.__nfInstantStep === 'function') {
                    window.__nfInstantStep(goNext);
                    return;
                }
                if (goNext) {
                    const nxt = document.querySelector('a.next, .btn-next-queue');
                    if (nxt && !nxt.classList.contains('disabled')) nxt.click();
                } else {
                    const prv = document.querySelector('a.previous');
                    if (prv && !prv.classList.contains('disabled')) prv.click();
                    else history.back();
                }
            };
            if (Math.abs(dx) > Math.abs(dy)) {
                runPadAction(dx > 0 ? (settings.gesturePadRight || 'next') : (settings.gesturePadLeft || 'prev'));
            } else {
                runPadAction(dy < 0 ? (settings.gesturePadUp || 'top') : (settings.gesturePadDown || 'bottom'));
            }
        }, { passive: true });
        document.body.appendChild(pad);
    }

    function nfOnQueueAdded(gid, title) {
        const sid = String(gid || '');
        if (!sid) return;
        const meta = metaCache.get(sid) || metaStoreGet(sid);
        const pages = getCachedPageCount(sid) || meta?.total || 0;
        nfRunAutomationRules('queue_add', { id: sid, pages });

        const rawRules = String(settings.autoFolderRules || '').trim();
        if (!rawRules) return;
        const tagNames = (meta && Array.isArray(meta.tags)) ? meta.tags.map(t => String(t.name || '').toLowerCase()) : [];
        const lowTitle = String(title || meta?.title || '').toLowerCase();
        rawRules.split(';').forEach(pair => {
            const eq = pair.indexOf('=');
            if (eq < 1) return;
            const kw = pair.slice(0, eq).trim().toLowerCase();
            const folder = pair.slice(eq + 1).trim();
            if (!kw || !folder) return;
            if (lowTitle.includes(kw) || tagNames.some(t => t.includes(kw))) {
                setQueueFolder(sid, folder);
            }
        });
    }

    function nfSyncNightSchedule() {
        if (!isReader || !settings.readerNightDimEnabled) return;
        const hr = new Date().getHours();
        const st = numSetting('readerNightStartHour');
        const en = numSetting('readerNightEndHour');
        const isNight = st > en ? (hr >= st || hr < en) : (hr >= st && hr < en);
        if (isNight) {
            const dimmer = document.getElementById('nf-reader-dimmer') || (() => {
                const d = document.createElement('div');
                d.id = 'nf-reader-dimmer';
                document.body?.appendChild(d);
                return d;
            })();
            const nb = numSetting('readerNightBrightness');
            dimmer.style.opacity = String(Math.max(0, Math.min(0.7, (100 - nb) / 100)));
            dimmer.style.display = 'block';
        } else {
            syncReaderDimmer();
        }
    }

    function nfOpenCardPeekModal(card) {
        if (!card) return;
        nfOpenPeekForInfo({
            gid: card.dataset.gid || '',
            title: card.querySelector('.caption')?.textContent?.trim() || '',
            href: card.querySelector('a.cover')?.getAttribute('href') || '',
            coverUrl: card.querySelector('img')?.src || ''
        });
    }

    function nfOpenPeekForInfo(info) {
        const gid = String(info?.gid || '');
        if (!gid) return;
        const title = info.title || `#${gid}`;
        const href = info.href || `/g/${gid}/`;
        const coverUrl = info.coverUrl || '';
        const pg = getCachedPageCount(gid) || '?';
        const rating = getGalleryRating(gid);
        const note = getGalleryNote(gid);
        const queued = isQueued(gid);
        document.getElementById('nf-card-peek-modal')?.remove();
        const m = document.createElement('div');
        m.id = 'nf-card-peek-modal';
        m.className = 'nf-modal-overlay active';
        m.innerHTML = `
            <div class="nf-modal" role="dialog" aria-modal="true" style="max-width:420px;">
                <div class="nf-modal-header">
                    <h2>#${escHtml(gid)} · ${pg}p</h2>
                    <button type="button" class="nf-modal-close"><i class="fa fa-times"></i></button>
                </div>
                <div class="nf-modal-body">
                    <div style="font-size:14px;font-weight:700;margin-bottom:8px;line-height:1.35;">${escHtml(title)}</div>
                    ${coverUrl ? `<img src="${escHtml(safeUrl(coverUrl))}" alt="" loading="lazy" style="width:100%;max-height:150px;object-fit:cover;border-radius:8px;margin-bottom:10px;">` : ''}
                    ${rating ? `<div style="color:#f5c26b;font-size:13px;margin-bottom:6px;">${'★'.repeat(rating)}</div>` : ''}
                    ${note ? `<div style="font-size:12px;color:#b8bfd4;background:#1d1d26;padding:8px;border-radius:8px;margin-bottom:10px;">${escHtml(note)}</div>` : ''}
                    <div style="display:flex;gap:8px;flex-wrap:wrap;">
                        <a href="${escHtml(href)}" class="nf-btn nf-btn-primary">Open</a>
                        <button type="button" class="nf-btn nf-btn-ghost nf-pk-q">${queued ? 'In Queue' : '+ Queue'}</button>
                        <button type="button" class="nf-btn nf-btn-ghost nf-pk-copy"># Copy ID</button>
                        <button type="button" class="nf-btn nf-btn-ghost nf-pk-rand"><i class="fa fa-dice"></i> Random page</button>
                    </div>
                </div>
            </div>
        `;
        const closePeek = () => { document.removeEventListener('keydown', onPeekKey, true); m.remove(); };
        const onPeekKey = (e) => { if (e.key === 'Escape') { e.preventDefault(); e.stopImmediatePropagation(); closePeek(); } };
        document.addEventListener('keydown', onPeekKey, true);
        m.querySelector('.nf-modal-close').onclick = closePeek;
        m.onclick = (e) => { if (e.target === m) closePeek(); };
        m.querySelector('.nf-pk-q').onclick = () => {
            toggleQueueItem(gid, title, coverUrl, href);
            closePeek();
        };
        m.querySelector('.nf-pk-copy').onclick = () => { copyToClipboard(gid); showToast(`Copied #${gid}`); };
        m.querySelector('.nf-pk-rand').onclick = async () => {
            let total = getCachedPageCount(gid) || 0;
            if (!total) {
                try { const meta = await getMeta(gid); total = meta?.total || 0; } catch (_) {}
            }
            if (!total) { showToast('Page count unknown yet'); return; }
            const rp = 1 + Math.floor(Math.random() * total);
            window.location.assign(`/g/${gid}/${rp}/`);
        };
        document.body.appendChild(m);
    }

    function nfEnhanceExtrasDom() {
        // #23 Language cycle pill next to #hamburger in nav
        document.querySelectorAll('form[action="/search/"]').forEach(form => {
            const inp = form.querySelector('input[name="q"]');
            const nav = form.closest('nav') || document.querySelector('nav');
            if (!inp || !nav) return;
            const getCurQ = () => inp.value || (window.location.pathname.startsWith('/search') ? (new URLSearchParams(window.location.search).get('q') || '') : '');
            const syncLbl = (btn) => {
                const v = getCurQ();
                const mm = v.match(/language:\s*["']?(english|japanese|chinese)["']?\b/i);
                btn.textContent = mm ? (mm[1].toLowerCase() === 'english' ? 'EN' : mm[1].toLowerCase() === 'japanese' ? 'JP' : 'CN') : 'ALL';
            };
            if (!inp.dataset.nfLangPillBound) {
                inp.dataset.nfLangPillBound = '1';
                inp.addEventListener('input', () => {
                    const b = nav.querySelector('.nf-lang-cycle-pill');
                    if (b) syncLbl(b);
                });
            }
            const existingPill = nav.querySelector('.nf-lang-cycle-pill');
            if (existingPill) { syncLbl(existingPill); return; }
            const btn = document.createElement('button');
            btn.type = 'button';
            btn.className = 'nf-lang-cycle-pill';
            btn.title = 'Cycle search language (ALL / EN / JP)';
            syncLbl(btn);
            btn.onclick = () => {
                let v = getCurQ().replace(/\s*-?language:\s*["']?(?:english|japanese|chinese)["']?/gi, '').trim();
                if (btn.textContent === 'ALL') v = `${v} language:english`.trim();
                else if (btn.textContent === 'EN') v = `${v} language:japanese`.trim();
                inp.value = v;
                syncLbl(btn);
                if (v) window.location.assign(`/search/?q=${encodeURIComponent(v)}`);
                else window.location.assign('/');
            };
            const hamburger = nav.querySelector('#hamburger');
            if (hamburger) {
                hamburger.insertAdjacentElement('beforebegin', btn);
            } else {
                form.insertAdjacentElement('afterend', btn);
            }
            nav.classList.add('nf-has-lang-pill');
        });

        // #21 Jump to Random Page button beside pagination
        if (!isReader && !isQueueView()) {
            const pag = document.querySelector('.pagination');
            const lastHref = pag?.querySelector('a.last')?.getAttribute('href') || '';
            const maxPm = lastHref.match(/[?&]page=(\d+)/);
            if (pag && maxPm && !pag.querySelector('.nf-rand-page-btn')) {
                const maxP = parseInt(maxPm[1], 10) || 1;
                if (maxP > 2) {
                    const rb = document.createElement('button');
                    rb.type = 'button';
                    rb.className = 'nf-rand-page-btn';
                    rb.title = `Jump to random page (1–${maxP})`;
                    rb.innerHTML = '<i class="fa fa-dice"></i>';
                    rb.onclick = () => {
                        const rp = 1 + Math.floor(Math.random() * maxP);
                        const u = new URL(window.location.href);
                        u.searchParams.set('page', String(rp));
                        window.location.assign(u.toString());
                    };
                    pag.appendChild(rb);
                }
            }
        }

        // #25 "+ Watch" pill on Artist/Group tags + #29 Read-Time badge next to #ID + #28 Parody Strip
        if (/^\/g\/\d+\/?$/.test(window.location.pathname)) {
            const idEl = document.getElementById('gallery_id');
            const pgText = document.querySelector('#tags .tag-container a[href*="pages"] .name, #tags')?.textContent || '';
            const pgM = pgText.match(/(\d+)\s*pages/i) || document.body.textContent.match(/Pages:\s*(\d+)/i);
            if (settings.showReadTimeEstimate && idEl && pgM && !idEl.querySelector('.nf-gal-readtime-badge')) {
                const pages = parseInt(pgM[1], 10) || 0;
                if (pages > 0) {
                    const sp = document.createElement('span');
                    sp.className = 'nf-gal-readtime-badge';
                    sp.textContent = `· ${nfFormatReadTime(pages)}`;
                    idEl.appendChild(sp);
                }
            }
            document.querySelectorAll('#tags .tag-container').forEach(tc => {
                const lbl = tc.childNodes[0]?.textContent?.trim()?.toLowerCase() || '';
                const kind = lbl.startsWith('artist') ? 'artist' : (lbl.startsWith('group') ? 'group' : '');
                if (!kind) return;
                tc.querySelectorAll('a[href*="/artist/"], a[href*="/group/"]').forEach(a => {
                    if (a.nextElementSibling?.classList.contains('nf-watch-pill')) return;
                    const nm = a.querySelector('.name')?.textContent?.trim();
                    if (!nm) return;
                    const qTerm = `${kind}:"${nm}"`;
                    const wb = document.createElement('button');
                    wb.type = 'button';
                    const getList = () => nfExtReadJson(NF_EXT_KEYS.watchlist, []);
                    const syncW = () => {
                        const on = getList().some(w => (w.q || w.query) === qTerm);
                        wb.className = `nf-watch-pill${on ? ' is-watching' : ''}`;
                        wb.textContent = on ? '✓ Watching' : '+ Watch';
                    };
                    syncW();
                    wb.onclick = (e) => {
                        e.preventDefault();
                        const list = getList();
                        const idx = list.findIndex(w => (w.q || w.query) === qTerm);
                        if (idx >= 0) { list.splice(idx, 1); showToast(`Removed ${nm} from Watchlist`); }
                        else { list.push({ q: qTerm, query: qTerm, lastTopId: '', latestId: '0', hasNew: false }); showToast(`Watching ${nm}`); }
                        nfExtWriteJson(NF_EXT_KEYS.watchlist, list);
                        syncW();
                    };
                    a.insertAdjacentElement('afterend', wb);
                });
            });
            if (settings.showParodyWorksStrip && !document.getElementById('nf-parody-strip')) {
                const pLink = [...document.querySelectorAll('#tags .tag-container')].find(tc => /parod|character/i.test(tc.textContent))?.querySelector('a .name');
                const pName = pLink?.textContent?.trim();
                const anchor = document.getElementById('nf-artist-strip') || document.getElementById('info-block');
                if (pName && pName.toLowerCase() !== 'original' && anchor) {
                    const strip = document.createElement('div');
                    strip.id = 'nf-parody-strip';
                    strip.className = 'nf-artist-strip';
                    strip.innerHTML = `<div style="font-size:12px;font-weight:800;margin-bottom:6px;">More in "${escHtml(pName)}"</div><div class="nf-artist-row"><span style="font-size:11px;color:#888;">Loading...</span></div>`;
                    anchor.insertAdjacentElement('afterend', strip);
                    apiJson(`/api/v2/search?query=${encodeURIComponent(`"${pName}"`)}&page=1`).then(d => {
                        const curId = window.location.pathname.match(/^\/g\/(\d+)/)?.[1] || '';
                        const list = (d?.result || []).filter(g => String(g.id) !== curId).slice(0, 10);
                        const row = strip.querySelector('.nf-artist-row');
                        if (!row) return;
                        if (!list.length) { strip.remove(); return; }
                        row.innerHTML = list.map(g => {
                            const cov = g.cover?.path ? cdnUrl('thumb', g.cover.path) : (g.media_id ? `https://t.nhentai.net/galleries/${g.media_id}/cover.jpg` : '');
                            const t = g.title?.english || g.title?.pretty || `#${g.id}`;
                            return `<a href="/g/${g.id}/" class="nf-artist-card">${cov ? `<img src="${escHtml(cov)}" loading="lazy">` : ''}<span>${escHtml(t)}</span></a>`;
                        }).join('');
                    }).catch(() => strip.remove());
                }
            }
        }

        // #22 Series Pill & #20 Card Quick Peek on grid cards
        if (!isReader && !isQueueView()) {
            const knownSeries = new Map();
            if (settings.showCardSeriesPill) {
                const addKnown = (it) => {
                    const k = nfSeriesKey(it?.title);
                    if (!k) return;
                    if (!knownSeries.has(k)) knownSeries.set(k, new Set());
                    knownSeries.get(k).add(String(it.id));
                };
                readingQueue.forEach(addKnown);
                readHistoryList.slice(0, 120).forEach(addKnown);
            }
            document.querySelectorAll('.gallery[data-gid]').forEach(card => {
                const gid = card.dataset.gid;
                if (settings.enableCardQuickPeek && !card.querySelector('.nf-card-peek-btn')) {
                    const pb = document.createElement('button');
                    pb.type = 'button';
                    pb.className = 'nf-card-peek-btn';
                    pb.title = 'Quick Peek';
                    pb.innerHTML = '<i class="fa fa-info"></i>';
                    pb.onclick = (e) => { e.preventDefault(); e.stopPropagation(); nfOpenCardPeekModal(card); };
                    card.appendChild(pb);
                }
                const existingSeriesPill = card.querySelector('.nf-series-card-pill');
                if (settings.showCardSeriesPill) {
                    const capEl = card.querySelector('.caption');
                    const cap = capEl?.dataset.nfOrigCap || capEl?.textContent || '';
                    const key = nfSeriesKey(cap);
                    const ids = key ? knownSeries.get(key) : null;
                    const matched = !!(ids && [...ids].some(id => id !== String(gid)));
                    if (matched && !existingSeriesPill) {
                        const sp = document.createElement('span');
                        sp.className = 'nf-series-card-pill';
                        sp.textContent = 'Series';
                        card.appendChild(sp);
                    } else if (!matched && existingSeriesPill) {
                        existingSeriesPill.remove();
                    }
                } else if (existingSeriesPill) {
                    existingSeriesPill.remove();
                }
            });
        }

        // #5 Double-tap 2x zoom + #7 Long-strip dividers + #6 Auto-flip pill + #10 Safe exit
        if (isReader) {
            nfSyncNightSchedule();
            const ic = document.querySelector(SEL.imageContainer);
            if (ic && (settings.readerDoubleTapCenter === 'zoom' || (settings.readerDoubleTapZoom && !settings.readerDoubleTapTheater)) && ic.dataset.nfZoomBound !== '1') {
                ic.dataset.nfZoomBound = '1';
                let lastZTap = 0;
                ic.addEventListener('touchend', (e) => {
                    if (e.changedTouches.length !== 1) return;
                    const now = Date.now();
                    if (now - lastZTap < 280) {
                        const img = ic.querySelector('img:not(.nf-long-strip-img), .nf-gl-view');
                        if (img) {
                            const rect = img.getBoundingClientRect();
                            const ox = Math.round(((e.changedTouches[0].clientX - rect.left) / Math.max(1, rect.width)) * 100);
                            const oy = Math.round(((e.changedTouches[0].clientY - rect.top) / Math.max(1, rect.height)) * 100);
                            img.style.transformOrigin = `${ox}% ${oy}%`;
                            img.classList.toggle('nf-reader-zoomed');
                        }
                        lastZTap = 0;
                    } else {
                        lastZTap = now;
                    }
                }, { passive: true });
            }
            if (settings.readerLongStrip && settings.readerStripPageDividers) {
                const imgs = document.querySelectorAll('.nf-long-strip-img');
                const dm2 = window.location.pathname.match(/^\/g\/(\d+)\//);
                const tot = parsePageTotal(document.querySelector('.num-pages')?.textContent || '') || (dm2 ? getCachedPageCount(dm2[1]) : 0) || imgs.length;
                imgs.forEach((im, idx) => {
                    if (im.previousElementSibling?.classList.contains('nf-strip-divider')) return;
                    const dv = document.createElement('div');
                    dv.className = 'nf-strip-divider';
                    dv.textContent = `Page ${im.dataset.nfStripPage || (idx + 2)} / ${tot}`;
                    im.insertAdjacentElement('beforebegin', dv);
                });
            }
            const pill = document.getElementById('nf-autoflip-pill');
            if (readerAutoActive && !pill) {
                const ap = document.createElement('button');
                ap.id = 'nf-autoflip-pill';
                ap.type = 'button';
                ap.innerHTML = `<i class="fa fa-pause"></i> Auto ${numSetting('readerAutoAdvanceSec')}s`;
                ap.onclick = () => { stopReaderAutoAdvance(); ap.remove(); };
                document.body.appendChild(ap);
            } else if (!readerAutoActive && pill) {
                pill.remove();
            }
            if (settings.readerSafeExitConfirm) {
                document.querySelectorAll('.reader-bar .back-to-gallery, a.back, .reader-bar a.go-back').forEach(a => {
                    if (a.dataset.nfSafeExit === '1') return;
                    a.dataset.nfSafeExit = '1';
                    a.addEventListener('click', (e) => {
                        const m = window.location.pathname.match(/^\/g\/(\d+)\/(\d+)/);
                        if (!m) return;
                        const tot = parsePageTotal(document.querySelector('.num-pages')?.textContent || '') || getCachedPageCount(m[1]) || 0;
                        const cur = parseInt(m[2], 10) || 1;
                        if (tot >= 50 && cur < tot && !window.confirm(`You're on page ${cur}/${tot}. Leave reader?`)) {
                            e.preventDefault();
                        }
                    });
                });
            }
        }
    }

    let nfExtIdleHandle = null;
    function nfScheduleIdle(fn, timeoutMs = 250) {
        if (typeof requestIdleCallback === 'function') {
            return requestIdleCallback(fn, { timeout: timeoutMs });
        }
        return setTimeout(fn, 16);
    }

    function nfExtOnScan() {
        nfApplyStealthTabMode();
        nfInitPrivacyPinLock();
        if (isReader) {
            nfInitReaderEnhancements();
            nfInitGesturePad();
            nfEnhanceExtrasDom();
            return;
        }
        const pill = document.getElementById('nf-strip-page-pill');
        if (pill) pill.remove();
        const eta = document.getElementById('nf-reader-eta-pill');
        if (eta) eta.remove();
        nfEnhanceCards();
        if (nfExtIdleHandle !== null) {
            if (typeof cancelIdleCallback === 'function') cancelIdleCallback(nfExtIdleHandle);
            else clearTimeout(nfExtIdleHandle);
        }
        nfExtIdleHandle = nfScheduleIdle(() => {
            nfExtIdleHandle = null;
            [
                nfInitRecentSearchChips,
                nfInjectQuickFilterExtras,
                nfEnhanceLoadMoreBtn,
                nfInitSequelBanner,
                nfInitArtistWorksStrip,
                nfInjectGalleryExportButtons,
                nfCheckWatchlistUpdatesIdle,
                nfInitTaxonomyWatchBtn,
                nfRunStaleQueueAutomations,
                nfEnhanceExtrasDom
            ].forEach(fn => {
                try { fn(); } catch (err) { console.error('[NHentai Flow] idle scan step failed:', fn.name, err); }
            });
        }, 250);
    }

    function boot() {
        document.addEventListener('keydown', (e) => {
            if (e.key !== 'Escape') return;
            const overlays = [...document.querySelectorAll('.nf-modal-overlay.active')];
            if (!overlays.length) return;
            const skipIds = ['nf-settings-modal', 'nf-stats-modal', 'nf-history-modal', 'nf-shortcuts-modal', 'nf-card-peek-modal'];
            for (let i = overlays.length - 1; i >= 0; i--) {
                if (skipIds.includes(overlays[i].id)) continue;
                e.preventDefault();
                overlays[i].remove();
                break;
            }
        }, true);
        const criticalSteps = [
            installUnifiedClickDelegation,
            installCardDelegation,
            installTagSelectDelegation,
            ensureCdn,
            initSettingsMenu,
            runRouteInit,
            initSPARouter
        ];
        criticalSteps.forEach(fn => {
            try { fn(); } catch (err) { console.error('[NHentai Flow] boot step failed:', fn.name, err); }
        });
        nfScheduleIdle(() => {
            [
                initFavClickWatcher,
                installNavGutterObserver,
                initSmartNavigation
            ].forEach(fn => {
                try { fn(); } catch (err) { console.error('[NHentai Flow] deferred boot step failed:', fn.name, err); }
            });
        }, 300);

        // Re-run route initialization shortly after boot if hydration hasn't finished yet
        [150, 500, 1200].forEach(delay => setTimeout(() => {
            const nfBtn = document.getElementById('nf-settings-btn');
            if (!nfBtn || nfBtn.dataset.nfFallback === '1') {
                try { initSettingsMenu(); } catch (err) { console.error('[NHentai Flow] settings retry failed:', err); }
            }
            if (settings.enableQueue && !document.querySelector('.queue-dock')) {
                try { initQueueWidget(); } catch (err) { console.error('[NHentai Flow] queue retry failed:', err); }
            }
            if ((!isReader && hasUnsyncedCards()) || !document.getElementById('nf-settings-btn')) {
                runRouteInit();
            } else if (!isReader && settings.enableInlineLoadMore && (!document.getElementById('nf-load-more-wrap') || !document.querySelector('.nf-load-more-batch'))) {
                try { initInlineLoadMore(); } catch (err) { console.error('[NHentai Flow] load-more retry failed:', err); }
            }
        }, delay));
    }

    function nfApplyLeanMode(reason) {
        settings.readerWebglSharpen = false;
        settings.readerAutoCrop = false;
        settings.readerAmbientTint = false;
        settings.readerPreloadCount = 1;
        settings.autoPageCount = false;
        window.__nfSaveDataLean = { at: Date.now(), saveData: true, reason: String(reason || 'Save-Data') };
        setTimeout(() => showToast(reason === 'Low battery' ? 'Low battery: lean reader mode for this session' : 'Save-Data detected: lean reader mode for this session'), 1200);
    }

    const startScript = () => {
        try { checkPage(); } catch (err) { console.error('[NHentai Flow] checkPage failed:', err); }
        if (isReader) {
            const rm = window.location.pathname.match(/^\/g\/(\d+)\/(\d+)/);
            if (rm) {
                const gid = rm[1];
                const curPage = parseInt(rm[2], 10) || 1;
                if (settings.readerAutoSkipCover && curPage === 1) {
                    let skipDone = false;
                    try { skipDone = !!sessionStorage.getItem(`nf_skip_${gid}`); } catch (_) {}
                    const prog = getReadProgress(gid);
                    const knownTotal = prog?.total || getCachedPageCount(gid) || 0;
                    if ((!prog || prog.page <= 1) && !skipDone && knownTotal !== 1) {
                        try { sessionStorage.setItem(`nf_skip_${gid}`, '1'); } catch (_) {}
                        window.location.replace(`/g/${gid}/2/`);
                        return;
                    }
                }
                getMeta(gid, false, { wait: true }).catch(() => {});
            }
        }
        try {
            if (settings.enableSaveDataLean && navigator.connection?.saveData) {
                nfApplyLeanMode('Save-Data');
            } else if (settings.enableSaveDataLean && navigator.getBattery) {
                navigator.getBattery().then(b => { if (b && b.level < 0.2) nfApplyLeanMode('Low battery'); }).catch(() => {});
            }
        } catch (_) {}
        try { applySettings(); } catch (err) { console.error('[NHentai Flow] applySettings failed:', err); }
        boot();
    };

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', startScript, { once: true });
    } else {
        startScript();
    }

    if (document.readyState !== 'complete') {
        window.addEventListener('load', () => {
            applySettings();
            runRouteInit();
        }, { once: true });
    }
})();