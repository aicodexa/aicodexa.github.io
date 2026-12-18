// ==========================================
// 1. ඔයාගේ Contact, WhatsApp & Visitor Counter Key මෙතනට දාන්න
// ==========================================
const developerEmail = "dilan.96ghost@gmail.com";
const developerPhone = "+94 77 2 007740";
const developerWhatsApp = "94772007740"; // country code without +
const visitorCounterNamespace = "aicodexa_isuru_rathnayake_site";
const visitorCounterKey = "total_visits";
const homeLatestLimit = 3; // මුල් පිටුවේ පෙන්වන අලුත් apps ගණන

// ==========================================
// 2. ඔයාගේ Apps මෙතනට එකතු කරන්න (FULL ACCESS)
// ==========================================
const myApps = [
    {
        id: 1,
        name: "AI Video Grabber",
        category: "AI & Media",
        version: "v1.2.0",
        releaseDate: "2026-12-10",
        size: "24.5 MB",
        platform: "Windows 10/11 (64-bit)",
        badge: "Download",
        featured: true,
        latestOnHome: true,
        screenshot: "apps/screens/ai_vidgrab.png",
        description: "Multi-quality video downloader desktop build. Ready to download or customize with your brand, presets, or extra features.",
        downloadLink: "apps/ai_vidgrab.zip",
        mirrorLink: "",
        changelog: [
            "4K & 1080p MP4 merge workflow",
            "Clean dark desktop interface ready to rebrand",
            "Customizable download folder & rules"
        ],
        sha256: "Ready Build • Customizable"
    },
    {
        id: 2,
        name: "Smart POS System",
        category: "Windows Tools",
        version: "v2.0.1",
        releaseDate: "2026-12-01",
        size: "42.0 MB",
        platform: "Windows (64-bit)",
        badge: "Download",
        featured: false,
        latestOnHome: true,
        screenshot: "apps/screens/smart_pos.png",
        description: "Retail shop POS & stock build. We can tailor fields, receipts, discounts, and reports for your shop.",
        downloadLink: "apps/smart_pos.zip",
        mirrorLink: "",
        changelog: [
            "Billing & item lookup screen",
            "Customizable receipt header & layout",
            "Adaptable to retail, hardware, or mini-mart"
        ],
        sha256: "Ready Build • Tailorable"
    },
    {
        id: 3,
        name: "LED Controller Pro",
        category: "Hardware & LED",
        version: "v1.0.5",
        releaseDate: "2026-11-22",
        size: "18.2 MB",
        platform: "Windows / Arduino",
        badge: "Download",
        featured: false,
        latestOnHome: true,
        screenshot: "apps/screens/led_controller.png",
        description: "Desktop controller for addressable LED strips & hardware cues. Customizable for your exact pin/strip setup.",
        downloadLink: "apps/led_controller.zip",
        mirrorLink: "",
        changelog: [
            "COM port & animation preview",
            "Customizable strip count & effects",
            "Great base for event/display setups"
        ],
        sha256: "Ready Build • Customizable"
    }
];

// ==========================================
// පහත කෝඩ් වෙනස් කිරීමට අවශ්‍ය නැත
// ==========================================
const STATS_STORAGE_KEY = "aicodexa_download_stats_v1";
const LOCAL_VISITOR_KEY = "aicodexa_local_visitor_count_v1";

const homeAppsContainer = document.getElementById('homeAppsContainer');
const homeCountBadge = document.getElementById('homeCountBadge');
const downloadsContainer = document.getElementById('downloadsContainer');
const downloadCountBadge = document.getElementById('downloadCountBadge');
const downloadStatusMsg = document.getElementById('downloadStatusMsg');
const searchInput = document.getElementById('searchInput');
const sortSelect = document.getElementById('sortSelect');
const clearFiltersBtn = document.getElementById('clearFiltersBtn');
const latestBanner = document.getElementById('latestBanner');
const reqSampleSelect = document.getElementById('reqSample');
const reqTypeSelect = document.getElementById('reqType');
const formStatusMsg = document.getElementById('formStatusMsg');
const shareStatusMsg = document.getElementById('shareStatusMsg');
const connectStatusMsg = document.getElementById('connectStatusMsg');
const copyRequestBtn = document.getElementById('copyRequestBtn');
const copyEmailBtn = document.getElementById('copyEmailBtn');
const whatsappShareBtn = document.getElementById('whatsappShareBtn');
const networkCanvas = document.getElementById('networkCanvas');
const sampleInfoContainer = document.getElementById('sampleInfoContainer');
const mobileMenuBtn = document.getElementById('mobileMenuBtn');
const mobileMenuDropdown = document.getElementById('mobileMenuDropdown');
const menuIconOpen = document.getElementById('menuIconOpen');
const menuIconClose = document.getElementById('menuIconClose');

let currentCategory = 'All';
let currentSort = 'featured';
let activeAppModalEl = null;
let lastFocusedBeforeModal = null;

const yearEl = document.getElementById('year');
if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
}

// Mobile Menu Dropdown Toggle
function setMobileMenuState(isOpen) {
    if (!mobileMenuDropdown || !mobileMenuBtn) return;
    mobileMenuDropdown.classList.toggle('hidden', !isOpen);
    mobileMenuBtn.setAttribute('aria-expanded', String(isOpen));
    if (menuIconOpen) menuIconOpen.classList.toggle('hidden', isOpen);
    if (menuIconClose) menuIconClose.classList.toggle('hidden', !isOpen);
}

function initMobileMenu() {
    if (!mobileMenuBtn || !mobileMenuDropdown) return;

    mobileMenuBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        const isCurrentlyOpen = !mobileMenuDropdown.classList.contains('hidden');
        setMobileMenuState(!isCurrentlyOpen);
    });

    mobileMenuDropdown.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => {
            setMobileMenuState(false);
        });
    });

    document.addEventListener('click', (e) => {
        if (!mobileMenuDropdown.classList.contains('hidden')) {
            const clickedInsideMenu = mobileMenuDropdown.contains(e.target);
            const clickedToggle = mobileMenuBtn.contains(e.target);
            if (!clickedInsideMenu && !clickedToggle) {
                setMobileMenuState(false);
            }
        }
    });

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && !mobileMenuDropdown.classList.contains('hidden')) {
            setMobileMenuState(false);
        }
    });

    window.addEventListener('resize', () => {
        if (window.innerWidth >= 768) {
            setMobileMenuState(false);
        }
    });
}

function escapeJsString(str) {
    return String(str).replace(/\\/g, "\\\\").replace(/'/g, "\\'");
}

function escapeHtml(str) {
    return String(str || "")
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;");
}

function parseSizeToMb(sizeStr) {
    const match = String(sizeStr || "").match(/([\d.]+)\s*(GB|MB|KB)/i);
    if (!match) return 0;
    const val = parseFloat(match[1]);
    const unit = match[2].toUpperCase();
    if (unit === "GB") return val * 1024;
    if (unit === "KB") return val / 1024;
    return val;
}

// Auto-detect Site Home URL for Sharing
function getHomeUrl() {
    try {
        const url = new URL(window.location.href);
        const dirPath = url.pathname.endsWith("/")
            ? url.pathname
            : url.pathname.substring(0, url.pathname.lastIndexOf("/") + 1);
        return `${url.origin}${dirPath}index.html`;
    } catch {
        return window.location.href;
    }
}

function notifyShareStatus(msg) {
    if (shareStatusMsg) shareStatusMsg.textContent = msg;
    if (connectStatusMsg) connectStatusMsg.textContent = msg;
    if (formStatusMsg) formStatusMsg.textContent = msg;
}

async function shareHomeLink() {
    const homeUrl = getHomeUrl();
    const shareTitle = "aicodexa | Custom Software & Downloads by Isuru Rathnayake";

    if (navigator.share) {
        try {
            await navigator.share({
                title: shareTitle,
                text: shareTitle,
                url: homeUrl
            });
            notifyShareStatus(`Shared home link: ${homeUrl}`);
            return;
        } catch (err) {
            if (err && err.name === "AbortError") {
                notifyShareStatus("Share cancelled.");
                return;
            }
        }
    }

    copyToClipboard(homeUrl, `Home link copied: ${homeUrl}`);
    notifyShareStatus(`Home link copied: ${homeUrl}`);
}

// Auto-Detect Date, Time & Time Zone
function updateDateTimeAndTimezone() {
    const dateEls = document.querySelectorAll('#liveDateDisplay');
    const timeEls = document.querySelectorAll('#liveTimeDisplay');
    const tzEls = document.querySelectorAll('#liveTzDisplay');
    if (!dateEls.length && !timeEls.length && !tzEls.length) return;

    const now = new Date();
    const detectedTz = Intl.DateTimeFormat().resolvedOptions().timeZone || "Local Time";
    const formattedDate = now.toLocaleDateString(undefined, {
        weekday: "short",
        year: "numeric",
        month: "short",
        day: "numeric"
    });
    const formattedTime = now.toLocaleTimeString(undefined, {
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit"
    });

    dateEls.forEach(el => { el.textContent = formattedDate; });
    timeEls.forEach(el => { el.textContent = formattedTime; });
    tzEls.forEach(el => { el.textContent = detectedTz; });
}

function initLiveClock() {
    updateDateTimeAndTimezone();
    setInterval(updateDateTimeAndTimezone, 1000);
}

// Auto Visitor Counter (Global API with Local Fallback)
function incrementLocalVisitorCount() {
    try {
        const current = parseInt(localStorage.getItem(LOCAL_VISITOR_KEY) || "0", 10) || 0;
        const next = current + 1;
        localStorage.setItem(LOCAL_VISITOR_KEY, String(next));
        return next;
    } catch {
        return 1;
    }
}

async function initVisitorCounter() {
    const visitorEls = document.querySelectorAll('#visitorCountDisplay');
    if (!visitorEls.length) return;

    const fallbackCount = incrementLocalVisitorCount();
    visitorEls.forEach(el => { el.textContent = fallbackCount.toLocaleString(); });

    const endpoint = `https://api.counterapi.dev/v1/${encodeURIComponent(visitorCounterNamespace)}/${encodeURIComponent(visitorCounterKey)}/up`;
    try {
        const res = await fetch(endpoint, { cache: "no-store" });
        if (!res.ok) return;
        const data = await res.json();
        if (typeof data.count === "number") {
            visitorEls.forEach(el => { el.textContent = data.count.toLocaleString(); });
        }
    } catch {
        // Keep local fallback count when offline or blocked
    }
}

function loadStats() {
    try {
        const raw = localStorage.getItem(STATS_STORAGE_KEY);
        return raw ? JSON.parse(raw) : {};
    } catch {
        return {};
    }
}

function saveStats(stats) {
    try {
        localStorage.setItem(STATS_STORAGE_KEY, JSON.stringify(stats));
    } catch {
        // Ignore storage quota / privacy mode errors
    }
}

function getAppStats(appId) {
    const allStats = loadStats();
    return allStats[appId] || { downloads: 0, customizes: 0 };
}

function recordAppAction(appId, actionType) {
    const allStats = loadStats();
    const current = allStats[appId] || { downloads: 0, customizes: 0 };
    if (actionType === "download") current.downloads += 1;
    if (actionType === "customize") current.customizes += 1;
    allStats[appId] = current;
    saveStats(allStats);
}

function getDownloadUrl(app) {
    if (app.downloadLink && app.downloadLink.trim() !== "") return app.downloadLink.trim();
    if (app.mirrorLink && app.mirrorLink.trim() !== "") return app.mirrorLink.trim();
    return "#";
}

function getInfoUrl(appId) {
    return `sample-info.html?id=${encodeURIComponent(appId)}`;
}

function handleAppDownload(event, appId) {
    const app = myApps.find(a => a.id === appId);
    if (!app) return;
    const targetUrl = getDownloadUrl(app);
    if (targetUrl === "#") {
        event.preventDefault();
        if (downloadStatusMsg) downloadStatusMsg.textContent = "No download link configured for this item yet.";
        setFormStatus("No download link configured for this item yet.");
        return;
    }
    recordAppAction(appId, "download");
    if (downloadStatusMsg) {
        downloadStatusMsg.textContent = `Starting download: ${app.name} (${app.version})`;
    }
    renderHomeRecentApps();
    renderDownloadsPage();
    renderSampleInfoPage();
}

// Populate Base App Dropdown in Custom Development Form
function populateAppDropdown() {
    if (!reqSampleSelect) return;
    myApps.forEach(app => {
        const option = document.createElement('option');
        option.value = `${app.name} (${app.version})`;
        option.textContent = `${app.name} (${app.version})`;
        reqSampleSelect.appendChild(option);
    });
}

// Apply URL query prefill when arriving from another page
function applyQueryPrefill() {
    const params = new URLSearchParams(window.location.search);
    const appParam = params.get("app") || params.get("sample");
    const typeParam = params.get("type");

    if (appParam && reqSampleSelect) {
        const matchingOption = Array.from(reqSampleSelect.options).find(opt => opt.value === appParam);
        if (matchingOption) {
            reqSampleSelect.value = appParam;
        }
    }
    if (typeParam && reqTypeSelect) {
        const matchingType = Array.from(reqTypeSelect.options).find(opt => opt.value === typeParam);
        if (matchingType) {
            reqTypeSelect.value = typeParam;
        }
    }
}

// Select an App & Navigate/Scroll to Custom Development Form
function selectAppForCustomization(appName, appVersion, appId = null, redirectIfNeeded = false) {
    if (appId !== null) {
        recordAppAction(appId, "customize");
    }
    const label = `${appName} (${appVersion})`;

    if (redirectIfNeeded || !document.getElementById('custom-app')) {
        const target = `custom-development.html?app=${encodeURIComponent(label)}&type=${encodeURIComponent("Modify Selected App")}`;
        window.location.href = target;
        return;
    }

    if (reqSampleSelect) {
        reqSampleSelect.value = label;
    }
    if (reqTypeSelect) {
        reqTypeSelect.value = "Modify Selected App";
    }
    renderHomeRecentApps();

    const customSection = document.getElementById('custom-app');
    if (customSection) {
        customSection.scrollIntoView({ behavior: 'smooth' });
    }
}

// ==========================================
// App Popup Modal (Desktop + Mobile Sheet)
// ==========================================
function ensureAppModal() {
    if (activeAppModalEl) return activeAppModalEl;

    const backdrop = document.createElement('div');
    backdrop.id = 'appQuickModal';
    backdrop.className = 'app-modal-backdrop';
    backdrop.setAttribute('role', 'dialog');
    backdrop.setAttribute('aria-modal', 'true');
    backdrop.setAttribute('aria-hidden', 'true');
    backdrop.setAttribute('aria-labelledby', 'appModalTitle');

    backdrop.innerHTML = `
        <div class="app-modal-panel p-5 sm:p-7 text-slate-100" onclick="event.stopPropagation()">
            <!-- Mobile drag indicator -->
            <div class="sm:hidden w-11 h-1.5 rounded-full bg-slate-700 mx-auto mb-4"></div>

            <div class="flex items-start justify-between gap-4 mb-4">
                <div>
                    <div class="flex flex-wrap items-center gap-2 mb-2">
                        <span id="appModalBadge" class="px-2.5 py-1 text-xs font-semibold rounded-md bg-cyan-500/10 text-cyan-400 border border-cyan-500/20"></span>
                        <span id="appModalMeta" class="text-xs text-slate-400 font-mono"></span>
                    </div>
                    <h2 id="appModalTitle" class="text-2xl sm:text-3xl font-extrabold text-white"></h2>
                    <p id="appModalSub" class="text-xs text-slate-400 mt-1"></p>
                </div>
                <button type="button" id="appModalCloseBtn" aria-label="Close popup"
                    class="shrink-0 w-9 h-9 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700 text-slate-300 hover:text-white flex items-center justify-center transition">
                    ✕
                </button>
            </div>

            <p id="appModalDesc" class="text-sm sm:text-base text-slate-300 leading-relaxed mb-5"></p>

            <!-- Screenshot Preview -->
            <div class="rounded-2xl overflow-hidden border border-slate-800 bg-slate-950 p-2.5 mb-5">
                <img id="appModalImg" src="" alt="" class="w-full max-h-64 sm:max-h-80 object-contain rounded-xl bg-slate-900/60 mx-auto">
                <div id="appModalImgFallback" class="hidden py-10 px-4 text-center rounded-xl border border-dashed border-slate-800 text-xs sm:text-sm text-slate-400"></div>
            </div>

            <!-- Highlights & Stats -->
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
                <div class="bg-slate-950/90 border border-slate-800 rounded-2xl p-4">
                    <h3 class="text-xs font-bold uppercase tracking-wider text-cyan-400 mb-2.5">Highlights</h3>
                    <ul id="appModalChangelog" class="text-xs sm:text-sm text-slate-300 space-y-1.5"></ul>
                </div>
                <div class="bg-slate-950/90 border border-slate-800 rounded-2xl p-4 text-xs sm:text-sm text-slate-300 space-y-1.5">
                    <h3 class="text-xs font-bold uppercase tracking-wider text-slate-400 mb-2.5">Build Info</h3>
                    <p><span class="text-slate-500">Platform:</span> <span id="appModalPlatform"></span></p>
                    <p><span class="text-slate-500">Note:</span> <span id="appModalSha"></span></p>
                    <p><span class="text-slate-500">Local Stats:</span> <span id="appModalStats" class="font-mono text-cyan-400"></span></p>
                </div>
            </div>

            <!-- Sticky Action Bar -->
            <div class="sticky bottom-0 pt-3 pb-1 bg-gradient-to-t from-slate-950 via-slate-950/95 to-transparent flex flex-col sm:flex-row gap-2.5">
                <a id="appModalDownloadBtn" href="#" download
                    class="flex-1 py-3 px-4 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold text-xs sm:text-sm text-center transition">
                    Download
                </a>
                <button type="button" id="appModalCustomizeBtn"
                    class="flex-1 py-3 px-4 rounded-xl bg-slate-800 hover:bg-slate-700 text-white font-semibold text-xs sm:text-sm transition">
                    Customize
                </button>
                <a id="appModalFullPageBtn" href="#"
                    class="py-3 px-4 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700 text-cyan-400 font-semibold text-xs sm:text-sm text-center transition">
                    Full Page →
                </a>
            </div>
        </div>
    `;

    backdrop.addEventListener('click', closeAppPopup);
    backdrop.querySelector('#appModalCloseBtn').addEventListener('click', closeAppPopup);

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && activeAppModalEl && activeAppModalEl.classList.contains('is-open')) {
            closeAppPopup();
        }
    });

    document.body.appendChild(backdrop);
    activeAppModalEl = backdrop;
    return backdrop;
}

function openAppPopup(appId) {
    const app = myApps.find(a => a.id === appId);
    if (!app) return;

    const modal = ensureAppModal();
    const stats = getAppStats(app.id);
    const dlUrl = getDownloadUrl(app);

    lastFocusedBeforeModal = document.activeElement;

    modal.querySelector('#appModalBadge').textContent = `${app.badge}${app.featured ? ' • Latest' : ''}`;
    modal.querySelector('#appModalMeta').textContent = `${app.version} • ${app.size}`;
    modal.querySelector('#appModalTitle').textContent = app.name;
    modal.querySelector('#appModalSub').textContent = `${app.category} • Added ${app.releaseDate}`;
    modal.querySelector('#appModalDesc').textContent = app.description;
    modal.querySelector('#appModalPlatform').textContent = app.platform;
    modal.querySelector('#appModalSha').textContent = app.sha256 || 'Ready Build';
    modal.querySelector('#appModalStats').textContent = `⬇ ${stats.downloads} • 🛠 ${stats.customizes}`;

    const img = modal.querySelector('#appModalImg');
    const fallback = modal.querySelector('#appModalImgFallback');
    if (app.screenshot) {
        img.classList.remove('hidden');
        fallback.classList.add('hidden');
        img.src = app.screenshot;
        img.alt = `${app.name} Screenshot`;
        img.onerror = () => {
            img.classList.add('hidden');
            fallback.classList.remove('hidden');
            fallback.textContent = `Screenshot not found at ${app.screenshot}`;
        };
    } else {
        img.classList.add('hidden');
        fallback.classList.remove('hidden');
        fallback.textContent = 'No screenshot configured for this build.';
    }

    const listEl = modal.querySelector('#appModalChangelog');
    listEl.innerHTML = (app.changelog || [])
        .map(item => `<li class="flex items-start gap-2"><span class="text-cyan-400 font-bold">•</span><span>${escapeHtml(item)}</span></li>`)
        .join('') || '<li>Ready to download or customize.</li>';

    const dlBtn = modal.querySelector('#appModalDownloadBtn');
    dlBtn.href = dlUrl;
    dlBtn.textContent = `Download (${app.size})`;
    dlBtn.onclick = (ev) => handleAppDownload(ev, app.id);

    const custBtn = modal.querySelector('#appModalCustomizeBtn');
    custBtn.onclick = () => {
        closeAppPopup();
        selectAppForCustomization(app.name, app.version, app.id, true);
    };

    modal.querySelector('#appModalFullPageBtn').href = getInfoUrl(app.id);

    document.body.style.overflow = 'hidden';
    modal.setAttribute('aria-hidden', 'false');
    requestAnimationFrame(() => modal.classList.add('is-open'));
    modal.querySelector('#appModalCloseBtn').focus();
}

function closeAppPopup() {
    if (!activeAppModalEl) return;
    activeAppModalEl.classList.remove('is-open');
    activeAppModalEl.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    if (lastFocusedBeforeModal && typeof lastFocusedBeforeModal.focus === 'function') {
        lastFocusedBeforeModal.focus();
    }
}

// Featured / Latest Banner Render
function renderLatestBanner() {
    const featuredApp = myApps.find(a => a.featured) || myApps[0];
    if (!featuredApp || !latestBanner) return;
    const dlUrl = getDownloadUrl(featuredApp);
    latestBanner.innerHTML = `
        <div class="flex items-center gap-3">
            <span class="px-2.5 py-1 rounded-lg bg-cyan-500/15 text-cyan-400 text-xs font-bold">NEW</span>
            <div>
                <p class="text-sm font-bold text-white">${escapeHtml(featuredApp.name)} <span class="text-xs text-slate-400 font-mono">(${escapeHtml(featuredApp.version)})</span></p>
                <p class="text-xs text-slate-400">Latest release • ${escapeHtml(featuredApp.size)} • ${escapeHtml(featuredApp.platform)}</p>
            </div>
        </div>
        <a href="${dlUrl}" download onclick="handleAppDownload(event, ${featuredApp.id})" class="w-full sm:w-auto text-center px-4 py-2 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold text-xs transition">
            Download
        </a>
    `;
}

function buildAppCard(app) {
    const stats = getAppStats(app.id);
    const dlUrl = getDownloadUrl(app);
    const infoUrl = getInfoUrl(app.id);
    const card = document.createElement('div');
    card.className = `app-card app-card-clickable ${app.featured ? 'featured-card' : ''} border border-slate-800 rounded-2xl p-6 flex flex-col justify-between`;
    card.setAttribute('tabindex', '0');
    card.setAttribute('role', 'button');
    card.setAttribute('aria-label', `Open ${app.name} details popup`);

    card.innerHTML = `
        <div>
            <div class="flex items-center justify-between mb-3">
                <span class="px-2.5 py-1 text-xs font-semibold rounded-md bg-cyan-500/10 text-cyan-400 border border-cyan-500/20">
                    ${escapeHtml(app.badge)}${app.featured ? ' • Latest' : ''}
                </span>
                <span class="text-xs text-slate-400 font-mono">${escapeHtml(app.version)} • ${escapeHtml(app.size)}</span>
            </div>
            <h3 class="text-xl font-bold text-white mb-1">${escapeHtml(app.name)}</h3>
            <p class="text-xs text-slate-500 mb-3">${escapeHtml(app.category)} • Added ${escapeHtml(app.releaseDate)}</p>
            <p class="text-slate-400 text-sm leading-relaxed mb-5">${escapeHtml(app.description)}</p>
        </div>
        
        <div>
            <div class="text-xs text-slate-500 mb-2 flex items-center justify-between">
                <span>💻 ${escapeHtml(app.platform)}</span>
                <a href="${infoUrl}" class="text-cyan-400 hover:underline font-medium">Details →</a>
            </div>
            <div class="text-[11px] text-slate-500 mb-3 flex items-center justify-between">
                <span>⬇ ${stats.downloads} local downloads</span>
                <span>🛠 ${stats.customizes} custom clicks</span>
            </div>
            <div class="flex gap-2">
                <a href="${dlUrl}" download onclick="handleAppDownload(event, ${app.id})"
                   class="flex-1 py-2.5 px-4 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold text-xs flex items-center justify-center gap-1.5 transition duration-200">
                    <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"></path></svg>
                    Download
                </a>
                <button type="button" onclick="selectAppForCustomization('${escapeJsString(app.name)}', '${escapeJsString(app.version)}', ${app.id})" 
                   class="px-3.5 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 font-semibold text-xs flex items-center justify-center gap-1.5 transition duration-200">
                    Customize
                </button>
            </div>
        </div>
    `;

    card.addEventListener('click', (e) => {
        if (e.target.closest('a, button')) return;
        openAppPopup(app.id);
    });

    card.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
            if (e.target.closest('a, button')) return;
            e.preventDefault();
            openAppPopup(app.id);
        }
    });

    return card;
}

// Render Only a Few Recently Added Apps on Home Page
function renderHomeRecentApps() {
    if (!homeAppsContainer) return;
    const flagged = myApps.filter(a => a.latestOnHome);
    const sourceList = flagged.length > 0 ? flagged : [...myApps].sort((a, b) => String(b.releaseDate).localeCompare(String(a.releaseDate)));
    const recentApps = sourceList.slice(0, homeLatestLimit);

    if (homeCountBadge) {
        homeCountBadge.textContent = `${recentApps.length} of ${myApps.length} Apps`;
    }

    homeAppsContainer.innerHTML = '';
    recentApps.forEach(app => {
        homeAppsContainer.appendChild(buildAppCard(app));
    });
}

function getFilteredAndSortedDownloads() {
    const keyword = (searchInput ? searchInput.value : "").toLowerCase().trim();
    const filtered = myApps.filter(app => {
        const matchesCategory = currentCategory === 'All' || app.category === currentCategory;
        const matchesSearch =
            !keyword ||
            app.name.toLowerCase().includes(keyword) ||
            app.description.toLowerCase().includes(keyword) ||
            app.category.toLowerCase().includes(keyword);
        return matchesCategory && matchesSearch;
    });

    const sorted = [...filtered];
    if (currentSort === "name-asc") {
        sorted.sort((a, b) => a.name.localeCompare(b.name));
    } else if (currentSort === "newest") {
        sorted.sort((a, b) => String(b.releaseDate).localeCompare(String(a.releaseDate)));
    } else if (currentSort === "size-desc") {
        sorted.sort((a, b) => parseSizeToMb(b.size) - parseSizeToMb(a.size));
    } else if (currentSort === "popular") {
        sorted.sort((a, b) => {
            const sa = getAppStats(a.id);
            const sb = getAppStats(b.id);
            return sb.downloads - sa.downloads;
        });
    }
    return sorted;
}

// Render All Downloads Grid on downloads.html
function renderDownloadsPage() {
    if (!downloadsContainer) return;
    const list = getFilteredAndSortedDownloads();

    if (downloadCountBadge) {
        downloadCountBadge.textContent = `${list.length} ${list.length === 1 ? "Download" : "Downloads"}`;
    }

    downloadsContainer.innerHTML = '';

    if (list.length === 0) {
        downloadsContainer.innerHTML = `<p class="text-slate-400 col-span-full text-center py-10">No downloads found matching your filter.</p>`;
        return;
    }

    list.forEach(app => {
        downloadsContainer.appendChild(buildAppCard(app));
    });
}

// Render Dedicated App Info Page (sample-info.html)
function renderSampleInfoPage() {
    if (!sampleInfoContainer) return;
    const params = new URLSearchParams(window.location.search);
    const idParam = parseInt(params.get("id") || "", 10);
    const app = myApps.find(a => a.id === idParam) || myApps[0];

    if (!app) {
        sampleInfoContainer.innerHTML = `<p class="text-slate-400 text-center py-10">Item not found.</p>`;
        return;
    }

    document.title = `${app.name} | Download Info & Screenshot • aicodexa`;

    const stats = getAppStats(app.id);
    const dlUrl = getDownloadUrl(app);
    const changesHtml = (app.changelog || [])
        .map(item => `<li class="flex items-start gap-2.5"><span class="text-cyan-400 font-bold">•</span><span>${escapeHtml(item)}</span></li>`)
        .join('');

    const screenshotSrc = app.screenshot ? escapeHtml(app.screenshot) : "";
    const otherAppsHtml = myApps
        .filter(item => item.id !== app.id)
        .map(item => `
            <a href="${getInfoUrl(item.id)}" class="px-3.5 py-2 rounded-xl bg-slate-950 hover:bg-slate-800 border border-slate-800 text-xs text-slate-300 transition">
                ${escapeHtml(item.name)} (${escapeHtml(item.version)}) →
            </a>
        `)
        .join('');

    sampleInfoContainer.innerHTML = `
        <div class="flex flex-wrap items-center justify-between gap-2 mb-4">
            <span class="px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/25 text-cyan-400 text-xs font-semibold">
                ${escapeHtml(app.category)} • ${escapeHtml(app.badge)}
            </span>
            <span class="text-xs text-slate-400 font-mono">
                Version ${escapeHtml(app.version)} • ${escapeHtml(app.size)} • Added ${escapeHtml(app.releaseDate)}
            </span>
        </div>

        <h1 class="text-3xl sm:text-4xl font-extrabold text-white mb-3">${escapeHtml(app.name)}</h1>
        <p class="text-slate-300 text-base leading-relaxed mb-8">${escapeHtml(app.description)}</p>

        <!-- Dedicated App Screenshot Section -->
        <div class="mb-8">
            <div class="flex items-center justify-between mb-3">
                <h2 class="text-sm font-bold uppercase tracking-wider text-cyan-400">App Screenshot / Preview</h2>
                <span class="text-xs text-slate-500 font-mono">${escapeHtml(app.platform)}</span>
            </div>

            <div class="rounded-2xl overflow-hidden border border-slate-800 bg-slate-950 p-3">
                <img src="${screenshotSrc}" alt="${escapeHtml(app.name)} Screenshot"
                    class="w-full max-h-[460px] object-contain rounded-xl bg-slate-900/60 mx-auto"
                    onerror="this.classList.add('hidden'); document.getElementById('screenshotFallback').classList.remove('hidden');">

                <div id="screenshotFallback" class="${screenshotSrc ? 'hidden' : ''} py-14 px-6 text-center rounded-xl bg-gradient-to-br from-slate-900 via-slate-950 to-cyan-950/30 border border-dashed border-slate-800">
                    <p class="text-cyan-400 font-mono text-xs uppercase tracking-wider mb-2">Screenshot Preview Placeholder</p>
                    <h3 class="text-xl font-bold text-white mb-2">${escapeHtml(app.name)}</h3>
                    <p class="text-slate-400 text-xs sm:text-sm max-w-md mx-auto">
                        Add an image at <code class="text-cyan-300">${screenshotSrc || "apps/screens/app.png"}</code> to display the live app screenshot here automatically.
                    </p>
                </div>
            </div>
        </div>

        <!-- Highlights & Stats -->
        <div class="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
            <div class="bg-slate-950/90 border border-slate-800 rounded-2xl p-5">
                <h2 class="text-xs font-bold uppercase tracking-wider text-slate-400 mb-3">Key Highlights</h2>
                <ul class="text-sm text-slate-300 space-y-2">${changesHtml}</ul>
            </div>

            <div class="bg-slate-950/90 border border-slate-800 rounded-2xl p-5 flex flex-col justify-between">
                <div>
                    <h2 class="text-xs font-bold uppercase tracking-wider text-slate-400 mb-3">Download & Build Info</h2>
                    <div class="space-y-2 text-sm text-slate-300">
                        <p><span class="text-slate-500">Platform:</span> ${escapeHtml(app.platform)}</p>
                        <p><span class="text-slate-500">Build Note:</span> ${escapeHtml(app.sha256)}</p>
                        <p><span class="text-slate-500">Local Downloads:</span> <strong class="font-mono text-cyan-400">${stats.downloads}</strong></p>
                        <p><span class="text-slate-500">Customize Clicks:</span> <strong class="font-mono text-cyan-400">${stats.customizes}</strong></p>
                    </div>
                </div>
            </div>
        </div>

        <!-- Action Buttons -->
        <div class="flex flex-col sm:flex-row gap-3 mb-8">
            <a href="${dlUrl}" download onclick="handleAppDownload(event, ${app.id})"
                class="flex-1 py-3.5 px-5 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold text-sm flex items-center justify-center gap-2 transition">
                Download (${escapeHtml(app.size)})
            </a>
            <button type="button"
                onclick="selectAppForCustomization('${escapeJsString(app.name)}', '${escapeJsString(app.version)}', ${app.id}, true)"
                class="flex-1 py-3.5 px-5 rounded-xl bg-slate-800 hover:bg-slate-700 text-white font-semibold text-sm flex items-center justify-center gap-2 transition">
                Customize This App
            </button>
        </div>

        <!-- Other Downloads Quick Switch -->
        <div class="pt-6 border-t border-slate-800/80">
            <p class="text-xs font-semibold uppercase tracking-wider text-slate-500 mb-3">More Downloads</p>
            <div class="flex flex-wrap gap-2">${otherAppsHtml}</div>
        </div>
    `;
}

// Category Tabs Click (Downloads Page)
document.querySelectorAll('.cat-btn').forEach(btn => {
    btn.addEventListener('click', () => {
        document.querySelectorAll('.cat-btn').forEach(b => {
            b.classList.remove('bg-cyan-500', 'text-slate-950');
            b.classList.add('bg-slate-900', 'text-slate-300', 'border', 'border-slate-800');
        });
        btn.classList.remove('bg-slate-900', 'text-slate-300', 'border', 'border-slate-800');
        btn.classList.add('bg-cyan-500', 'text-slate-950');
        currentCategory = btn.dataset.category;
        renderDownloadsPage();
    });
});

// Search, Sort & Clear Filter Listeners
if (searchInput) {
    searchInput.addEventListener('input', renderDownloadsPage);
}

if (sortSelect) {
    sortSelect.addEventListener('change', (e) => {
        currentSort = e.target.value;
        renderDownloadsPage();
    });
}

if (clearFiltersBtn) {
    clearFiltersBtn.addEventListener('click', () => {
        currentCategory = 'All';
        currentSort = 'featured';
        if (searchInput) searchInput.value = '';
        if (sortSelect) sortSelect.value = 'featured';

        document.querySelectorAll('.cat-btn').forEach(b => {
            const isAll = b.dataset.category === 'All';
            b.classList.toggle('bg-cyan-500', isAll);
            b.classList.toggle('text-slate-950', isAll);
            b.classList.toggle('bg-slate-900', !isAll);
            b.classList.toggle('text-slate-300', !isAll);
            b.classList.toggle('border', !isAll);
            b.classList.toggle('border-slate-800', !isAll);
        });
        renderDownloadsPage();
    });
}

// Build Request Message Text
function buildRequestMessage() {
    const nameEl = document.getElementById('reqName');
    const contactEl = document.getElementById('reqContact');
    const sampleEl = document.getElementById('reqSample');
    const typeEl = document.getElementById('reqType');
    const timelineEl = document.getElementById('reqTimeline');
    const detailsEl = document.getElementById('reqDetails');

    const name = nameEl ? nameEl.value.trim() || "(Not entered)" : "(Not entered)";
    const contact = contactEl ? contactEl.value.trim() || "(Not entered)" : "(Not entered)";
    const selectedApp = sampleEl ? sampleEl.value : "None";
    const appType = typeEl ? typeEl.value : "Custom Request";
    const timeline = timelineEl ? timelineEl.value.trim() || "Not specified" : "Not specified";
    const details = detailsEl ? detailsEl.value.trim() || "(No details entered)" : "(No details entered)";

    return (
        `Hello Isuru Rathnayake (aicodexa),\n\n` +
        `A customer has sent a request:\n\n` +
        `Name: ${name}\n` +
        `Contact (Email/Phone): ${contact}\n` +
        `Selected Base App: ${selectedApp}\n` +
        `Request Type: ${appType}\n` +
        `Timeline / Budget: ${timeline}\n\n` +
        `Requested Changes / App Requirements:\n${details}\n`
    );
}

function setFormStatus(msg) {
    if (!formStatusMsg) return;
    formStatusMsg.textContent = msg;
}

function copyToClipboard(text, successMsg) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text)
            .then(() => {
                setFormStatus(successMsg);
                if (connectStatusMsg) connectStatusMsg.textContent = successMsg;
            })
            .catch(() => fallbackCopy(text, successMsg));
    } else {
        fallbackCopy(text, successMsg);
    }
}

function fallbackCopy(text, successMsg) {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    try {
        document.execCommand('copy');
        setFormStatus(successMsg);
        if (connectStatusMsg) connectStatusMsg.textContent = successMsg;
    } catch {
        setFormStatus("Could not copy automatically. Please copy manually.");
    }
    document.body.removeChild(ta);
}

function copyPhoneNumber() {
    copyToClipboard(developerPhone, `Copied mobile number: ${developerPhone}`);
}

function copyDeveloperEmailDirect() {
    copyToClipboard(developerEmail, `Copied email: ${developerEmail}`);
}

if (copyRequestBtn) {
    copyRequestBtn.addEventListener('click', () => {
        copyToClipboard(buildRequestMessage(), "Request text copied to clipboard.");
    });
}

if (copyEmailBtn) {
    copyEmailBtn.addEventListener('click', () => {
        copyToClipboard(developerEmail, `Copied ${developerEmail}`);
    });
}

if (whatsappShareBtn) {
    whatsappShareBtn.addEventListener('click', (e) => {
        e.preventDefault();
        const encodedText = encodeURIComponent(buildRequestMessage());
        const cleanNum = developerWhatsApp.replace(/\D/g, "");
        const waUrl = cleanNum
            ? `https://wa.me/${cleanNum}?text=${encodedText}`
            : `https://wa.me/?text=${encodedText}`;
        window.open(waUrl, "_blank", "noopener,noreferrer");
    });
}

// Custom App Modification Form Submit
const customAppForm = document.getElementById('customAppForm');
if (customAppForm) {
    customAppForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const nameInput = document.getElementById('reqName');
        const typeInput = document.getElementById('reqType');
        const name = nameInput ? nameInput.value.trim() : "Customer";
        const appType = typeInput ? typeInput.value : "Request";

        const subject = encodeURIComponent(`[aicodexa Request] ${appType} - ${name}`);
        const body = encodeURIComponent(buildRequestMessage());
        setFormStatus("Opening your email app...");
        window.location.href = `mailto:${developerEmail}?subject=${subject}&body=${body}`;
    });
}

// Slow Abstract Network Animation Background
function initAbstractNetworkBackground() {
    if (!networkCanvas) return;
    const prefersReducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const ctx = networkCanvas.getContext('2d');
    if (!ctx) return;

    let width = 0;
    let height = 0;
    let nodes = [];

    function resizeCanvas() {
        width = networkCanvas.width = window.innerWidth;
        height = networkCanvas.height = window.innerHeight;
    }

    function createNodes() {
        const count = Math.max(24, Math.min(44, Math.floor((width * height) / 38000)));
        nodes = Array.from({ length: count }, () => ({
            x: Math.random() * width,
            y: Math.random() * height,
            vx: (Math.random() - 0.5) * 0.22,
            vy: (Math.random() - 0.5) * 0.22,
            radius: Math.random() * 1.6 + 1.2,
            phase: Math.random() * Math.PI * 2
        }));
    }

    function step(time) {
        ctx.clearRect(0, 0, width, height);
        const maxLinkDist = Math.min(200, Math.max(130, width * 0.15));

        for (let i = 0; i < nodes.length; i++) {
            const a = nodes[i];
            a.x += a.vx;
            a.y += a.vy;

            if (a.x <= 0 || a.x >= width) a.vx *= -1;
            if (a.y <= 0 || a.y >= height) a.vy *= -1;

            for (let j = i + 1; j < nodes.length; j++) {
                const b = nodes[j];
                const dx = a.x - b.x;
                const dy = a.y - b.y;
                const dist = Math.hypot(dx, dy);
                if (dist < maxLinkDist) {
                    const strength = (1 - dist / maxLinkDist) * 0.24;
                    ctx.beginPath();
                    ctx.moveTo(a.x, a.y);
                    ctx.lineTo(b.x, b.y);
                    ctx.strokeStyle = `rgba(34, 211, 238, ${strength.toFixed(3)})`;
                    ctx.lineWidth = 0.9;
                    ctx.stroke();
                }
            }

            const pulse = 0.45 + 0.2 * Math.sin(time * 0.0015 + a.phase);
            ctx.beginPath();
            ctx.arc(a.x, a.y, a.radius, 0, Math.PI * 2);
            ctx.fillStyle = `rgba(56, 189, 248, ${pulse.toFixed(3)})`;
            ctx.fill();
        }

        requestAnimationFrame(step);
    }

    resizeCanvas();
    createNodes();
    window.addEventListener('resize', () => {
        resizeCanvas();
        createNodes();
    });
    requestAnimationFrame(step);
}

// Initial Render
initMobileMenu();
initLiveClock();
initVisitorCounter();
populateAppDropdown();
applyQueryPrefill();
renderLatestBanner();
renderHomeRecentApps();
renderDownloadsPage();
renderSampleInfoPage();
initAbstractNetworkBackground();
