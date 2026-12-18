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

let currentCategory = 'All';
let currentSort = 'featured';

const yearEl = document.getElementById('year');
if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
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
    const shareText = `Check out aicodexa: ${homeUrl}`;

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
    void shareText;
}

// Auto-Detect Date, Time & Time Zone
function updateDateTimeAndTimezone() {
    const dateEl = document.getElementById('liveDateDisplay');
    const timeEl = document.getElementById('liveTimeDisplay');
    const tzEl = document.getElementById('liveTzDisplay');
    if (!dateEl && !timeEl && !tzEl) return;

    const now = new Date();
    const detectedTz = Intl.DateTimeFormat().resolvedOptions().timeZone || "Local Time";

    if (dateEl) {
        dateEl.textContent = now.toLocaleDateString(undefined, {
            weekday: "short",
            year: "numeric",
            month: "short",
            day: "numeric"
        });
    }
    if (timeEl) {
        timeEl.textContent = now.toLocaleTimeString(undefined, {
            hour: "2-digit",
            minute: "2-digit",
            second: "2-digit"
        });
    }
    if (tzEl) {
        tzEl.textContent = detectedTz;
    }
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
    const visitorEl = document.getElementById('visitorCountDisplay');
    if (!visitorEl) return;

    const fallbackCount = incrementLocalVisitorCount();
    visitorEl.textContent = fallbackCount.toLocaleString();

    const endpoint = `https://api.counterapi.dev/v1/${encodeURIComponent(visitorCounterNamespace)}/${encodeURIComponent(visitorCounterKey)}/up`;
    try {
        const res = await fetch(endpoint, { cache: "no-store" });
        if (!res.ok) return;
        const data = await res.json();
        if (typeof data.count === "number") {
            visitorEl.textContent = data.count.toLocaleString();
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
    card.className = `app-card ${app.featured ? 'featured-card' : ''} border border-slate-800 rounded-2xl p-6 flex flex-col justify-between`;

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
    const name = document.getElementById('reqName').value.trim() || "(Not entered)";
    const contact = document.getElementById('reqContact').value.trim() || "(Not entered)";
    const selectedApp = document.getElementById('reqSample').value;
    const appType = document.getElementById('reqType').value;
    const timeline = document.getElementById('reqTimeline').value.trim() || "Not specified";
    const details = document.getElementById('reqDetails').value.trim() || "(No details entered)";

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
        const name = document.getElementById('reqName').value.trim();
        const appType = document.getElementById('reqType').value;

        const subject = encodeURIComponent(`[aicodexa Request] ${appType} - ${name}`);
        const body = encodeURIComponent(buildRequestMessage());
        setFormStatus("Opening your email app...");
        window.location.href = `mailto:${developerEmail}?subject=${subject}&body=${body}`;
    });
}

// Simple and Slow Abstract Network Animation Background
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
        const count = Math.max(18, Math.min(36, Math.floor((width * height) / 48000)));
        nodes = Array.from({ length: count }, () => ({
            x: Math.random() * width,
            y: Math.random() * height,
            vx: (Math.random() - 0.5) * 0.14,
            vy: (Math.random() - 0.5) * 0.14,
            radius: Math.random() * 1.4 + 1.1,
            phase: Math.random() * Math.PI * 2
        }));
    }

    function step(time) {
        ctx.clearRect(0, 0, width, height);
        const maxLinkDist = Math.min(185, Math.max(120, width * 0.14));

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
                    const strength = (1 - dist / maxLinkDist) * 0.12;
                    ctx.beginPath();
                    ctx.moveTo(a.x, a.y);
                    ctx.lineTo(b.x, b.y);
                    ctx.strokeStyle = `rgba(56, 189, 248, ${strength.toFixed(3)})`;
                    ctx.lineWidth = 0.8;
                    ctx.stroke();
                }
            }

            const pulse = 0.25 + 0.12 * Math.sin(time * 0.001 + a.phase);
            ctx.beginPath();
            ctx.arc(a.x, a.y, a.radius, 0, Math.PI * 2);
            ctx.fillStyle = `rgba(34, 211, 238, ${pulse.toFixed(3)})`;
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

// ==========================================
// Mobile Hamburger Menu & Dropdown Toggle
// ==========================================
function closeMobileMenu() {
    const mobileMenu = document.getElementById('mobileMenu');
    const menuBtn = document.getElementById('mobileMenuBtn');
    if (mobileMenu) {
        mobileMenu.classList.add('hidden');
    }
    if (menuBtn) {
        menuBtn.setAttribute('aria-expanded', 'false');
    }
}

function toggleMobileMenu() {
    const mobileMenu = document.getElementById('mobileMenu');
    const menuBtn = document.getElementById('mobileMenuBtn');
    if (!mobileMenu) return;

    const isHidden = mobileMenu.classList.contains('hidden');
    if (isHidden) {
        mobileMenu.classList.remove('hidden');
        if (menuBtn) menuBtn.setAttribute('aria-expanded', 'true');
    } else {
        closeMobileMenu();
    }
}

function initMobileMenu() {
    const menuBtn = document.getElementById('mobileMenuBtn');
    const mobileMenu = document.getElementById('mobileMenu');
    if (!menuBtn || !mobileMenu) return;

    menuBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        toggleMobileMenu();
    });

    mobileMenu.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => {
            closeMobileMenu();
        });
    });

    document.addEventListener('click', (e) => {
        if (!mobileMenu.contains(e.target) && !menuBtn.contains(e.target)) {
            closeMobileMenu();
        }
    });

    window.addEventListener('resize', () => {
        if (window.innerWidth >= 768) {
            closeMobileMenu();
        }
    });
}

// Initial Render
initLiveClock();
initVisitorCounter();
populateAppDropdown();
applyQueryPrefill();
renderLatestBanner();
renderHomeRecentApps();
renderDownloadsPage();
renderSampleInfoPage();
initAbstractNetworkBackground();
initMobileMenu();
```[span_0](start_span)[span_0](end_span)

---

### 2. `index.html` (සම්පූර්ණ කෝඩ් එක)
```html
<!DOCTYPE html>
<html lang="en" class="dark">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>aicodexa | Home & Custom Software by Isuru Rathnayake</title>
    <!-- Tailwind CSS -->
    <script src="https://cdn.tailwindcss.com"></script>
    <!-- Google Fonts -->
    <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;600;700;800&display=swap" rel="stylesheet">
    <!-- Custom CSS -->
    <link rel="stylesheet" href="style.css">
    <script>
        tailwind.config = {
            darkMode: 'class',
            theme: {
                extend: {
                    fontFamily: {
                        sans: ['Inter', 'sans-serif'],
                    }
                }
            }
        }
    </script>
</head>
<body class="bg-slate-950 text-slate-100 antialiased selection:bg-cyan-500 selection:text-white">

    <!-- Slow Abstract Network Background Layer -->
    <div class="animated-bg" aria-hidden="true">
        <canvas id="networkCanvas" class="bg-network"></canvas>
        <div class="bg-vignette"></div>
    </div>

    <!-- Navbar -->
    <nav class="fixed w-full z-50 glass-nav border-b border-slate-800/80">
        <div class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div class="flex items-center justify-between h-16">
                <a href="index.html" class="flex items-center gap-2.5">
                    <div class="w-8 h-8 rounded-lg bg-gradient-to-tr from-cyan-500 to-blue-600 flex items-center justify-center font-bold text-white shadow-lg shadow-cyan-500/30">
                        &lt;/&gt;
                    </div>
                    <span class="text-xl font-extrabold tracking-tight bg-gradient-to-r from-white to-slate-400 bg-clip-text text-transparent">
                        aicodexa
                    </span>
                </a>
                <div class="hidden md:flex items-center space-x-7 text-sm font-medium text-slate-300">
                    <a href="index.html" class="text-cyan-400 font-semibold transition">Home</a>
                    <a href="downloads.html" class="hover:text-cyan-400 transition">Downloads</a>
                    <a href="custom-development.html" class="hover:text-cyan-400 transition">Custom Development</a>
                    <a href="connect-us.html" class="hover:text-cyan-400 transition">Connect Us</a>
                </div>
                <div class="flex items-center gap-2">
                    <button type="button" onclick="shareHomeLink()" class="px-3 py-2 rounded-lg bg-slate-900 hover:bg-slate-800 border border-slate-700 text-slate-200 font-semibold text-xs sm:text-sm transition">
                        Share
                    </button>
                    <a href="custom-development.html" class="hidden sm:inline-flex px-3.5 py-2 rounded-lg bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-semibold text-xs sm:text-sm transition shadow-lg shadow-cyan-500/20">
                        Order App
                    </a>
                    <button type="button" id="mobileMenuBtn" aria-label="Toggle Menu" aria-expanded="false" aria-controls="mobileMenu"
                        class="md:hidden p-2 rounded-lg bg-slate-900 hover:bg-slate-800 border border-slate-700 text-slate-200 transition">
                        <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16"></path>
                        </svg>
                    </button>
                </div>
            </div>

            <!-- Mobile Dropdown Menu -->
            <div id="mobileMenu" class="hidden md:hidden py-3 border-t border-slate-800/80 space-y-1 text-sm font-medium text-slate-300">
                <a href="index.html" class="block px-3 py-2.5 rounded-xl bg-cyan-500/10 text-cyan-400 font-semibold transition">Home</a>
                <a href="downloads.html" class="block px-3 py-2.5 rounded-xl hover:bg-slate-900 hover:text-cyan-400 transition">Downloads</a>
                <a href="custom-development.html" class="block px-3 py-2.5 rounded-xl hover:bg-slate-900 hover:text-cyan-400 transition">Custom Development</a>
                <a href="connect-us.html" class="block px-3 py-2.5 rounded-xl hover:bg-slate-900 hover:text-cyan-400 transition">Connect Us</a>
                <div class="pt-2">
                    <a href="custom-development.html" class="block w-full text-center px-3.5 py-2.5 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold text-xs transition">
                        Order App
                    </a>
                </div>
            </div>
        </div>
    </nav>

    <!-- Hero Section -->
    <section id="home" class="pt-28 pb-16 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
        <div class="max-w-4xl mx-auto text-center relative z-10">
            <!-- Live Date, Time, Timezone & Visitor Count Bar -->
            <div class="inline-flex flex-wrap items-center justify-center gap-x-4 gap-y-1.5 px-4 py-2 rounded-2xl bg-slate-900/90 border border-slate-800 text-xs text-slate-300 mb-6">
                <span class="flex items-center gap-1.5">
                    <span class="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
                    <span id="liveDateDisplay" class="font-medium text-white">--</span>
                    <span id="liveTimeDisplay" class="font-mono text-cyan-400">--:--:--</span>
                    <span id="liveTzDisplay" class="px-1.5 py-0.5 rounded bg-slate-800 text-slate-300 font-mono text-[11px]">TZ</span>
                </span>
                <span class="hidden sm:inline text-slate-700">|</span>
                <span class="flex items-center gap-1.5">
                    <span class="text-slate-400">Visitors:</span>
                    <strong id="visitorCountDisplay" class="font-mono text-cyan-300">...</strong>
                </span>
            </div>

            <div class="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-900 border border-slate-800 text-cyan-400 text-xs font-semibold mb-6">
                <span class="w-2 h-2 rounded-full bg-cyan-400 animate-pulse"></span>
                Independent Software Studio by Isuru Rathnayake
            </div>
            <h1 class="text-4xl sm:text-6xl font-extrabold tracking-tight mb-6 leading-tight">
                Latest Releases & <span class="bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">Custom Desktop Apps</span>
            </h1>
            <p class="text-slate-400 text-lg sm:text-xl max-w-2xl mx-auto mb-8">
                Check out recently added software builds on the home page, open Downloads for everything available, or submit a custom development request.
            </p>

            <!-- Featured / Latest Release Banner -->
            <div id="latestBanner" class="max-w-xl mx-auto mb-8 p-3.5 rounded-2xl bg-slate-900/85 border border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-3 text-left">
                <!-- Populated dynamically via app.js -->
            </div>

            <p id="shareStatusMsg" class="text-xs text-cyan-400 mb-4 min-h-[1rem]"></p>

            <div class="flex flex-wrap items-center justify-center gap-3 sm:gap-4">
                <a href="downloads.html" class="w-full sm:w-auto px-7 py-3.5 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white font-bold shadow-lg shadow-cyan-500/25 transition">
                    Downloads
                </a>
                <a href="custom-development.html" class="w-full sm:w-auto px-7 py-3.5 rounded-xl bg-slate-900 hover:bg-slate-800 border border-cyan-500/40 text-cyan-300 font-semibold transition">
                    Custom Development
                </a>
                <button type="button" onclick="shareHomeLink()" class="w-full sm:w-auto px-7 py-3.5 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700 text-slate-200 font-semibold transition">
                    Share Site Link
                </button>
            </div>
        </div>
    </section>

    <!-- Recently Added Apps Section (Limited on Home Page) -->
    <section id="latest-apps" class="py-14 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto">
        <div class="flex flex-col sm:flex-row sm:items-end justify-between mb-8 gap-4">
            <div>
                <div class="flex items-center gap-3 flex-wrap">
                    <h2 class="text-2xl sm:text-3xl font-bold">Recently Added</h2>
                    <span id="homeCountBadge" class="px-2.5 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/25 text-cyan-400 text-xs font-semibold">
                        Latest
                    </span>
                </div>
                <p class="text-slate-400 text-sm mt-1">Showing recently added builds here. Open Downloads to view and download all available items.</p>
            </div>
            <a href="downloads.html" class="inline-flex items-center justify-center px-4 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700 text-cyan-400 font-semibold text-xs sm:text-sm transition">
                View All Downloads →
            </a>
        </div>

        <!-- Dynamic Recent Apps Grid -->
        <div id="homeAppsContainer" class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <!-- Populated automatically from app.js -->
        </div>
    </section>

    <!-- Custom Development Form Section (Kept on Home Page as well) -->
    <section id="custom-app" class="py-16 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto">
        <div class="bg-slate-900/75 border border-slate-800 rounded-2xl p-6 sm:p-10 shadow-xl">
            <div class="text-center mb-8">
                <span class="inline-block px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 text-xs font-semibold mb-3">
                    Custom Development
                </span>
                <h2 class="text-2xl sm:text-3xl font-bold mb-2">Customer Development Application</h2>
                <p class="text-slate-400 text-sm sm:text-base max-w-2xl mx-auto">
                    Pick an existing app as a base to customize, or start a fresh app from scratch. Your request goes straight to <strong class="text-white">Isuru Rathnayake</strong> via email.
                </p>
            </div>

            <form id="customAppForm" class="space-y-4">
                <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                        <label class="block text-xs font-semibold text-slate-300 mb-1.5">Your Name *</label>
                        <input type="text" id="reqName" required placeholder="e.g. Kasun Perera" 
                            class="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-cyan-500 transition">
                    </div>
                    <div>
                        <label class="block text-xs font-semibold text-slate-300 mb-1.5">Your Email / Phone *</label>
                        <input type="text" id="reqContact" required placeholder="e.g. kasun@mail.com or 07X XXX XXXX" 
                            class="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-cyan-500 transition">
                    </div>
                </div>

                <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                        <label class="block text-xs font-semibold text-slate-300 mb-1.5">Base App to Modify (Optional)</label>
                        <select id="reqSample" class="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-cyan-500 transition">
                            <option value="None (Build a Brand New App)">None (Build a Brand New App)</option>
                            <!-- App options populated automatically from app.js -->
                        </select>
                    </div>
                    <div>
                        <label class="block text-xs font-semibold text-slate-300 mb-1.5">Project Type</label>
                        <select id="reqType" class="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-cyan-500 transition">
                            <option value="Modify Selected App">Modify Selected App</option>
                            <option value="Custom Windows Desktop App">Custom Windows Desktop App</option>
                            <option value="Shop POS & Inventory System">Shop POS & Inventory System</option>
                            <option value="Automation / Utility Tool">Automation / Utility Tool</option>
                            <option value="Hardware / LED Controller">Hardware / LED Controller</option>
                        </select>
                    </div>
                </div>

                <div>
                    <label class="block text-xs font-semibold text-slate-300 mb-1.5">Expected Timeline / Budget (Optional)</label>
                    <input type="text" id="reqTimeline" placeholder="e.g. Within 1–2 weeks / Startup budget" 
                        class="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-cyan-500 transition">
                </div>

                <div>
                    <label class="block text-xs font-semibold text-slate-300 mb-1.5">Changes Needed / App Requirements *</label>
                    <textarea id="reqDetails" rows="4" required placeholder="Tell us what changes you want on the chosen app (branding, features, fields, reports) or describe your new app idea..." 
                        class="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-cyan-500 transition"></textarea>
                </div>

                <button type="submit" class="w-full py-3.5 px-6 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white font-bold text-sm shadow-lg shadow-cyan-500/20 transition">
                    Send Customization / App Request via Email
                </button>

                <!-- Quick Copy Email & WhatsApp Helper -->
                <div class="pt-2 flex flex-col sm:flex-row items-center justify-between gap-2.5 text-xs text-slate-400">
                    <span id="formStatusMsg" class="text-cyan-400 font-medium"></span>
                    <div class="flex flex-wrap items-center gap-2">
                        <button type="button" id="copyRequestBtn" class="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 font-semibold transition">
                            Copy Request Text
                        </button>
                        <button type="button" id="copyEmailBtn" class="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 font-semibold transition">
                            Copy Developer Email
                        </button>
                        <a id="whatsappShareBtn" href="#" target="_blank" rel="noopener noreferrer" class="px-3 py-1.5 rounded-lg bg-emerald-500/15 hover:bg-emerald-500/25 border border-emerald-500/30 text-emerald-300 font-semibold transition">
                            Send via WhatsApp
                        </a>
                    </div>
                </div>
            </form>
        </div>
    </section>

    <!-- Footer -->
    <footer class="border-t border-slate-900 py-8 px-4 text-center text-slate-500 text-sm relative z-10">
        <p>&copy; <span id="year"></span> <strong class="text-slate-300">aicodexa</strong>. All Rights Reserved. Owned & Developed by <strong class="text-cyan-400">Isuru Rathnayake</strong>.</p>
    </footer>

    <script src="app.js"></script>
</body>
</html>
```[span_1](start_span)[span_1](end_span)

---

### 3. `downloads.html` (සම්පූර්ණ කෝඩ් එක)
```html
<!DOCTYPE html>
<html lang="en" class="dark">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Downloads | aicodexa</title>
    <!-- Tailwind CSS -->
    <script src="https://cdn.tailwindcss.com"></script>
    <!-- Google Fonts -->
    <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;600;700;800&display=swap" rel="stylesheet">
    <!-- Custom CSS -->
    <link rel="stylesheet" href="style.css">
    <script>
        tailwind.config = {
            darkMode: 'class',
            theme: {
                extend: {
                    fontFamily: {
                        sans: ['Inter', 'sans-serif'],
                    }
                }
            }
        }
    </script>
</head>
<body class="bg-slate-950 text-slate-100 antialiased selection:bg-cyan-500 selection:text-white">

    <!-- Slow Abstract Network Background Layer -->
    <div class="animated-bg" aria-hidden="true">
        <canvas id="networkCanvas" class="bg-network"></canvas>
        <div class="bg-vignette"></div>
    </div>

    <!-- Navbar -->
    <nav class="fixed w-full z-50 glass-nav border-b border-slate-800/80">
        <div class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div class="flex items-center justify-between h-16">
                <a href="index.html" class="flex items-center gap-2.5">
                    <div class="w-8 h-8 rounded-lg bg-gradient-to-tr from-cyan-500 to-blue-600 flex items-center justify-center font-bold text-white shadow-lg shadow-cyan-500/30">
                        &lt;/&gt;
                    </div>
                    <span class="text-xl font-extrabold tracking-tight bg-gradient-to-r from-white to-slate-400 bg-clip-text text-transparent">
                        aicodexa
                    </span>
                </a>
                <div class="hidden md:flex items-center space-x-7 text-sm font-medium text-slate-300">
                    <a href="index.html" class="hover:text-cyan-400 transition">Home</a>
                    <a href="downloads.html" class="text-cyan-400 font-semibold transition">Downloads</a>
                    <a href="custom-development.html" class="hover:text-cyan-400 transition">Custom Development</a>
                    <a href="connect-us.html" class="hover:text-cyan-400 transition">Connect Us</a>
                </div>
                <div class="flex items-center gap-2">
                    <button type="button" onclick="shareHomeLink()" class="px-3 py-2 rounded-lg bg-slate-900 hover:bg-slate-800 border border-slate-700 text-slate-200 font-semibold text-xs sm:text-sm transition">
                        Share
                    </button>
                    <a href="custom-development.html" class="hidden sm:inline-flex px-3.5 py-2 rounded-lg bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-semibold text-xs sm:text-sm transition shadow-lg shadow-cyan-500/20">
                        Order App
                    </a>
                    <button type="button" id="mobileMenuBtn" aria-label="Toggle Menu" aria-expanded="false" aria-controls="mobileMenu"
                        class="md:hidden p-2 rounded-lg bg-slate-900 hover:bg-slate-800 border border-slate-700 text-slate-200 transition">
                        <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16"></path>
                        </svg>
                    </button>
                </div>
            </div>

            <!-- Mobile Dropdown Menu -->
            <div id="mobileMenu" class="hidden md:hidden py-3 border-t border-slate-800/80 space-y-1 text-sm font-medium text-slate-300">
                <a href="index.html" class="block px-3 py-2.5 rounded-xl hover:bg-slate-900 hover:text-cyan-400 transition">Home</a>
                <a href="downloads.html" class="block px-3 py-2.5 rounded-xl bg-cyan-500/10 text-cyan-400 font-semibold transition">Downloads</a>
                <a href="custom-development.html" class="block px-3 py-2.5 rounded-xl hover:bg-slate-900 hover:text-cyan-400 transition">Custom Development</a>
                <a href="connect-us.html" class="block px-3 py-2.5 rounded-xl hover:bg-slate-900 hover:text-cyan-400 transition">Connect Us</a>
                <div class="pt-2">
                    <a href="custom-development.html" class="block w-full text-center px-3.5 py-2.5 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold text-xs transition">
                        Order App
                    </a>
                </div>
            </div>
        </div>
    </nav>

    <!-- Downloads Directory Section -->
    <main id="downloads" class="pt-28 pb-20 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto relative z-10">
        <!-- Live Date, Time, Timezone & Visitor Count Bar -->
        <div class="mb-6 flex flex-wrap items-center justify-between gap-3 px-4 py-2.5 rounded-2xl bg-slate-900/85 border border-slate-800 text-xs text-slate-300">
            <div class="flex flex-wrap items-center gap-2">
                <span class="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
                <span id="liveDateDisplay" class="font-medium text-white">--</span>
                <span id="liveTimeDisplay" class="font-mono text-cyan-400">--:--:--</span>
                <span id="liveTzDisplay" class="px-1.5 py-0.5 rounded bg-slate-800 text-slate-300 font-mono text-[11px]">TZ</span>
            </div>
            <div class="flex items-center gap-1.5">
                <span class="text-slate-400">Visitors:</span>
                <strong id="visitorCountDisplay" class="font-mono text-cyan-300">...</strong>
            </div>
        </div>

        <div class="flex flex-col md:flex-row md:items-center justify-between mb-6 gap-4">
            <div>
                <div class="flex items-center gap-3 flex-wrap">
                    <h1 class="text-2xl sm:text-4xl font-extrabold">Downloads</h1>
                    <span id="downloadCountBadge" class="px-2.5 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/25 text-cyan-400 text-xs font-semibold">
                        0 Available
                    </span>
                </div>
                <p class="text-slate-400 text-sm mt-1">All available files and builds ready to download, inspect details, or request customization.</p>
            </div>

            <!-- Search, Sort & Reset Controls -->
            <div class="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5 w-full md:w-auto">
                <div class="relative w-full sm:w-60">
                    <input type="text" id="searchInput" placeholder="Search downloads..." 
                        class="w-full bg-slate-900 border border-slate-800 rounded-xl px-4 py-2.5 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-cyan-500 transition">
                </div>
                <select id="sortSelect" aria-label="Sort downloads"
                    class="bg-slate-900 border border-slate-800 rounded-xl px-3.5 py-2.5 text-sm text-slate-200 focus:outline-none focus:border-cyan-500 transition">
                    <option value="featured">Sort: Featured</option>
                    <option value="newest">Newest Release</option>
                    <option value="name-asc">Name (A–Z)</option>
                    <option value="size-desc">Size (Largest First)</option>
                    <option value="popular">Most Downloaded</option>
                </select>
                <button type="button" id="clearFiltersBtn"
                    class="px-3.5 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-800 text-slate-300 hover:text-white text-xs font-semibold transition">
                    Reset
                </button>
            </div>
        </div>

        <!-- Category Filter Tabs -->
        <div id="categoryTabs" class="flex flex-wrap items-center gap-2 mb-8">
            <button type="button" data-category="All" class="cat-btn active px-4 py-1.5 rounded-lg text-xs font-semibold bg-cyan-500 text-slate-950 transition">All</button>
            <button type="button" data-category="Windows Tools" class="cat-btn px-4 py-1.5 rounded-lg text-xs font-semibold bg-slate-900 text-slate-300 border border-slate-800 hover:border-cyan-500/50 transition">Windows Tools</button>
            <button type="button" data-category="AI & Media" class="cat-btn px-4 py-1.5 rounded-lg text-xs font-semibold bg-slate-900 text-slate-300 border border-slate-800 hover:border-cyan-500/50 transition">AI & Media</button>
            <button type="button" data-category="Hardware & LED" class="cat-btn px-4 py-1.5 rounded-lg text-xs font-semibold bg-slate-900 text-slate-300 border border-slate-800 hover:border-cyan-500/50 transition">Hardware & LED</button>
        </div>

        <p id="downloadStatusMsg" class="text-xs text-cyan-400 mb-4 min-h-[1rem]"></p>

        <!-- All Downloads Grid -->
        <div id="downloadsContainer" class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <!-- Populated automatically from app.js -->
        </div>
    </main>

    <!-- Footer -->
    <footer class="border-t border-slate-900 py-8 px-4 text-center text-slate-500 text-sm relative z-10">
        <p>&copy; <span id="year"></span> <strong class="text-slate-300">aicodexa</strong>. All Rights Reserved. Owned & Developed by <strong class="text-cyan-400">Isuru Rathnayake</strong>.</p>
    </footer>

    <script src="app.js"></script>
</body>
</html>
```[span_2](start_span)[span_2](end_span)

---

### 4. `custom-development.html` (සම්පූර්ණ කෝඩ් එක)
```html
<!DOCTYPE html>
<html lang="en" class="dark">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Custom Development | aicodexa</title>
    <!-- Tailwind CSS -->
    <script src="https://cdn.tailwindcss.com"></script>
    <!-- Google Fonts -->
    <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;600;700;800&display=swap" rel="stylesheet">
    <!-- Custom CSS -->
    <link rel="stylesheet" href="style.css">
    <script>
        tailwind.config = {
            darkMode: 'class',
            theme: {
                extend: {
                    fontFamily: {
                        sans: ['Inter', 'sans-serif'],
                    }
                }
            }
        }
    </script>
</head>
<body class="bg-slate-950 text-slate-100 antialiased selection:bg-cyan-500 selection:text-white">

    <!-- Slow Abstract Network Background Layer -->
    <div class="animated-bg" aria-hidden="true">
        <canvas id="networkCanvas" class="bg-network"></canvas>
        <div class="bg-vignette"></div>
    </div>

    <!-- Navbar -->
    <nav class="fixed w-full z-50 glass-nav border-b border-slate-800/80">
        <div class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div class="flex items-center justify-between h-16">
                <a href="index.html" class="flex items-center gap-2.5">
                    <div class="w-8 h-8 rounded-lg bg-gradient-to-tr from-cyan-500 to-blue-600 flex items-center justify-center font-bold text-white shadow-lg shadow-cyan-500/30">
                        &lt;/&gt;
                    </div>
                    <span class="text-xl font-extrabold tracking-tight bg-gradient-to-r from-white to-slate-400 bg-clip-text text-transparent">
                        aicodexa
                    </span>
                </a>
                <div class="hidden md:flex items-center space-x-7 text-sm font-medium text-slate-300">
                    <a href="index.html" class="hover:text-cyan-400 transition">Home</a>
                    <a href="downloads.html" class="hover:text-cyan-400 transition">Downloads</a>
                    <a href="custom-development.html" class="text-cyan-400 font-semibold transition">Custom Development</a>
                    <a href="connect-us.html" class="hover:text-cyan-400 transition">Connect Us</a>
                </div>
                <div class="flex items-center gap-2">
                    <button type="button" onclick="shareHomeLink()" class="px-3 py-2 rounded-lg bg-slate-900 hover:bg-slate-800 border border-slate-700 text-slate-200 font-semibold text-xs sm:text-sm transition">
                        Share
                    </button>
                    <a href="downloads.html" class="hidden sm:inline-flex px-3.5 py-2 rounded-lg bg-slate-900 hover:bg-slate-800 border border-slate-700 text-cyan-400 font-semibold text-xs sm:text-sm transition">
                        Downloads
                    </a>
                    <button type="button" id="mobileMenuBtn" aria-label="Toggle Menu" aria-expanded="false" aria-controls="mobileMenu"
                        class="md:hidden p-2 rounded-lg bg-slate-900 hover:bg-slate-800 border border-slate-700 text-slate-200 transition">
                        <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16"></path>
                        </svg>
                    </button>
                </div>
            </div>

            <!-- Mobile Dropdown Menu -->
            <div id="mobileMenu" class="hidden md:hidden py-3 border-t border-slate-800/80 space-y-1 text-sm font-medium text-slate-300">
                <a href="index.html" class="block px-3 py-2.5 rounded-xl hover:bg-slate-900 hover:text-cyan-400 transition">Home</a>
                <a href="downloads.html" class="block px-3 py-2.5 rounded-xl hover:bg-slate-900 hover:text-cyan-400 transition">Downloads</a>
                <a href="custom-development.html" class="block px-3 py-2.5 rounded-xl bg-cyan-500/10 text-cyan-400 font-semibold transition">Custom Development</a>
                <a href="connect-us.html" class="block px-3 py-2.5 rounded-xl hover:bg-slate-900 hover:text-cyan-400 transition">Connect Us</a>
                <div class="pt-2">
                    <a href="downloads.html" class="block w-full text-center px-3.5 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700 text-cyan-400 font-bold text-xs transition">
                        Downloads
                    </a>
                </div>
            </div>
        </div>
    </nav>

    <!-- Dedicated Custom Development Page -->
    <main class="pt-28 pb-20 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto relative z-10">
        <!-- Live Date, Time, Timezone & Visitor Count Bar -->
        <div class="mb-6 flex flex-wrap items-center justify-between gap-3 px-4 py-2.5 rounded-2xl bg-slate-900/85 border border-slate-800 text-xs text-slate-300">
            <div class="flex flex-wrap items-center gap-2">
                <span class="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
                <span id="liveDateDisplay" class="font-medium text-white">--</span>
                <span id="liveTimeDisplay" class="font-mono text-cyan-400">--:--:--</span>
                <span id="liveTzDisplay" class="px-1.5 py-0.5 rounded bg-slate-800 text-slate-300 font-mono text-[11px]">TZ</span>
            </div>
            <div class="flex items-center gap-1.5">
                <span class="text-slate-400">Visitors:</span>
                <strong id="visitorCountDisplay" class="font-mono text-cyan-300">...</strong>
            </div>
        </div>

        <div class="bg-slate-900/75 border border-slate-800 rounded-2xl p-6 sm:p-10 shadow-xl">
            <div class="text-center mb-8">
                <span class="inline-block px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 text-xs font-semibold mb-3">
                    Custom Development
                </span>
                <h1 class="text-2xl sm:text-4xl font-extrabold mb-2">Customer Development Application</h1>
                <p class="text-slate-400 text-sm sm:text-base max-w-2xl mx-auto">
                    Pick an existing app as a base to customize, or start a fresh app from scratch. Your request goes straight to <strong class="text-white">Isuru Rathnayake</strong> via email.
                </p>
            </div>

            <form id="customAppForm" class="space-y-4">
                <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                        <label class="block text-xs font-semibold text-slate-300 mb-1.5">Your Name *</label>
                        <input type="text" id="reqName" required placeholder="e.g. Kasun Perera" 
                            class="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-cyan-500 transition">
                    </div>
                    <div>
                        <label class="block text-xs font-semibold text-slate-300 mb-1.5">Your Email / Phone *</label>
                        <input type="text" id="reqContact" required placeholder="e.g. kasun@mail.com or 07X XXX XXXX" 
                            class="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-cyan-500 transition">
                    </div>
                </div>

                <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                        <label class="block text-xs font-semibold text-slate-300 mb-1.5">Base App to Modify (Optional)</label>
                        <select id="reqSample" class="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-cyan-500 transition">
                            <option value="None (Build a Brand New App)">None (Build a Brand New App)</option>
                            <!-- App options populated automatically from app.js -->
                        </select>
                    </div>
                    <div>
                        <label class="block text-xs font-semibold text-slate-300 mb-1.5">Project Type</label>
                        <select id="reqType" class="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-cyan-500 transition">
                            <option value="Modify Selected App">Modify Selected App</option>
                            <option value="Custom Windows Desktop App">Custom Windows Desktop App</option>
                            <option value="Shop POS & Inventory System">Shop POS & Inventory System</option>
                            <option value="Automation / Utility Tool">Automation / Utility Tool</option>
                            <option value="Hardware / LED Controller">Hardware / LED Controller</option>
                        </select>
                    </div>
                </div>

                <div>
                    <label class="block text-xs font-semibold text-slate-300 mb-1.5">Expected Timeline / Budget (Optional)</label>
                    <input type="text" id="reqTimeline" placeholder="e.g. Within 1–2 weeks / Startup budget" 
                        class="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-cyan-500 transition">
                </div>

                <div>
                    <label class="block text-xs font-semibold text-slate-300 mb-1.5">Changes Needed / App Requirements *</label>
                    <textarea id="reqDetails" rows="4" required placeholder="Tell us what changes you want on the chosen app (branding, features, fields, reports) or describe your new app idea..." 
                        class="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-cyan-500 transition"></textarea>
                </div>

                <button type="submit" class="w-full py-3.5 px-6 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white font-bold text-sm shadow-lg shadow-cyan-500/20 transition">
                    Send Customization / App Request via Email
                </button>

                <!-- Quick Copy Email & WhatsApp Helper -->
                <div class="pt-2 flex flex-col sm:flex-row items-center justify-between gap-2.5 text-xs text-slate-400">
                    <span id="formStatusMsg" class="text-cyan-400 font-medium"></span>
                    <div class="flex flex-wrap items-center gap-2">
                        <button type="button" id="copyRequestBtn" class="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 font-semibold transition">
                            Copy Request Text
                        </button>
                        <button type="button" id="copyEmailBtn" class="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 font-semibold transition">
                            Copy Developer Email
                        </button>
                        <a id="whatsappShareBtn" href="#" target="_blank" rel="noopener noreferrer" class="px-3 py-1.5 rounded-lg bg-emerald-500/15 hover:bg-emerald-500/25 border border-emerald-500/30 text-emerald-300 font-semibold transition">
                            Send via WhatsApp
                        </a>
                    </div>
                </div>
            </form>
        </div>
    </main>

    <!-- Footer -->
    <footer class="border-t border-slate-900 py-8 px-4 text-center text-slate-500 text-sm relative z-10">
        <p>&copy; <span id="year"></span> <strong class="text-slate-300">aicodexa</strong>. All Rights Reserved. Owned & Developed by <strong class="text-cyan-400">Isuru Rathnayake</strong>.</p>
    </footer>

    <script src="app.js"></script>
</body>
</html>
```[span_3](start_span)[span_3](end_span)

---

### 5. `connect-us.html` (සම්පූර්ණ කෝඩ් එක)
```html
<!DOCTYPE html>
<html lang="en" class="dark">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Connect Us | aicodexa</title>
    <!-- Tailwind CSS -->
    <script src="https://cdn.tailwindcss.com"></script>
    <!-- Google Fonts -->
    <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;600;700;800&display=swap" rel="stylesheet">
    <!-- Custom CSS -->
    <link rel="stylesheet" href="style.css">
    <script>
        tailwind.config = {
            darkMode: 'class',
            theme: {
                extend: {
                    fontFamily: {
                        sans: ['Inter', 'sans-serif'],
                    }
                }
            }
        }
    </script>
</head>
<body class="bg-slate-950 text-slate-100 antialiased selection:bg-cyan-500 selection:text-white">

    <!-- Slow Abstract Network Background Layer -->
    <div class="animated-bg" aria-hidden="true">
        <canvas id="networkCanvas" class="bg-network"></canvas>
        <div class="bg-vignette"></div>
    </div>

    <!-- Navbar -->
    <nav class="fixed w-full z-50 glass-nav border-b border-slate-800/80">
        <div class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div class="flex items-center justify-between h-16">
                <a href="index.html" class="flex items-center gap-2.5">
                    <div class="w-8 h-8 rounded-lg bg-gradient-to-tr from-cyan-500 to-blue-600 flex items-center justify-center font-bold text-white shadow-lg shadow-cyan-500/30">
                        &lt;/&gt;
                    </div>
                    <span class="text-xl font-extrabold tracking-tight bg-gradient-to-r from-white to-slate-400 bg-clip-text text-transparent">
                        aicodexa
                    </span>
                </a>
                <div class="hidden md:flex items-center space-x-7 text-sm font-medium text-slate-300">
                    <a href="index.html" class="hover:text-cyan-400 transition">Home</a>
                    <a href="downloads.html" class="hover:text-cyan-400 transition">Downloads</a>
                    <a href="custom-development.html" class="hover:text-cyan-400 transition">Custom Development</a>
                    <a href="connect-us.html" class="text-cyan-400 font-semibold transition">Connect Us</a>
                </div>
                <div class="flex items-center gap-2">
                    <button type="button" onclick="shareHomeLink()" class="px-3 py-2 rounded-lg bg-slate-900 hover:bg-slate-800 border border-slate-700 text-slate-200 font-semibold text-xs sm:text-sm transition">
                        Share
                    </button>
                    <a href="custom-development.html" class="hidden sm:inline-flex px-3.5 py-2 rounded-lg bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-semibold text-xs sm:text-sm transition shadow-lg shadow-cyan-500/20">
                        Order App
                    </a>
                    <button type="button" id="mobileMenuBtn" aria-label="Toggle Menu" aria-expanded="false" aria-controls="mobileMenu"
                        class="md:hidden p-2 rounded-lg bg-slate-900 hover:bg-slate-800 border border-slate-700 text-slate-200 transition">
                        <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16"></path>
                        </svg>
                    </button>
                </div>
            </div>

            <!-- Mobile Dropdown Menu -->
            <div id="mobileMenu" class="hidden md:hidden py-3 border-t border-slate-800/80 space-y-1 text-sm font-medium text-slate-300">
                <a href="index.html" class="block px-3 py-2.5 rounded-xl hover:bg-slate-900 hover:text-cyan-400 transition">Home</a>
                <a href="downloads.html" class="block px-3 py-2.5 rounded-xl hover:bg-slate-900 hover:text-cyan-400 transition">Downloads</a>
                <a href="custom-development.html" class="block px-3 py-2.5 rounded-xl hover:bg-slate-900 hover:text-cyan-400 transition">Custom Development</a>
                <a href="connect-us.html" class="block px-3 py-2.5 rounded-xl bg-cyan-500/10 text-cyan-400 font-semibold transition">Connect Us</a>
                <div class="pt-2">
                    <a href="custom-development.html" class="block w-full text-center px-3.5 py-2.5 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold text-xs transition">
                        Order App
                    </a>
                </div>
            </div>
        </div>
    </nav>

    <!-- Dedicated Connect Us Page -->
    <main class="pt-28 pb-20 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto relative z-10">
        <!-- Live Date, Time, Timezone & Visitor Count Bar -->
        <div class="mb-6 flex flex-wrap items-center justify-between gap-3 px-4 py-2.5 rounded-2xl bg-slate-900/85 border border-slate-800 text-xs text-slate-300">
            <div class="flex flex-wrap items-center gap-2">
                <span class="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
                <span id="liveDateDisplay" class="font-medium text-white">--</span>
                <span id="liveTimeDisplay" class="font-mono text-cyan-400">--:--:--</span>
                <span id="liveTzDisplay" class="px-1.5 py-0.5 rounded bg-slate-800 text-slate-300 font-mono text-[11px]">TZ</span>
            </div>
            <div class="flex items-center gap-1.5">
                <span class="text-slate-400">Visitors:</span>
                <strong id="visitorCountDisplay" class="font-mono text-cyan-300">...</strong>
            </div>
        </div>

        <div class="bg-slate-900/75 border border-slate-800 rounded-2xl p-6 sm:p-10 shadow-xl text-center">
            <span class="inline-block px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 text-xs font-semibold mb-3">
                Connect Us
            </span>
            <h1 class="text-2xl sm:text-4xl font-extrabold mb-3">Created & Maintained by Isuru Rathnayake</h1>
            <p class="text-slate-400 text-sm sm:text-base max-w-2xl mx-auto leading-relaxed mb-8">
                Welcome to <strong class="text-white">aicodexa</strong>. We build practical desktop tools and customize them for growing businesses, shops, and creators who want reliable software without heavy overhead.
            </p>

            <!-- Direct Mobile & Email Details -->
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-4 text-left mb-8">
                <div class="bg-slate-950/90 border border-slate-800 rounded-2xl p-5">
                    <p class="text-xs font-bold uppercase tracking-wider text-slate-400 mb-1.5">Mobile Number</p>
                    <a href="tel:+94772007740" class="text-lg font-mono font-bold text-cyan-400 hover:underline block mb-3">
                        +94 77 2 007740
                    </a>
                    <button type="button" onclick="copyPhoneNumber()" class="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold transition">
                        Copy Mobile Number
                    </button>
                </div>

                <div class="bg-slate-950/90 border border-slate-800 rounded-2xl p-5">
                    <p class="text-xs font-bold uppercase tracking-wider text-slate-400 mb-1.5">Email Address</p>
                    <a href="mailto:dilan.96ghost@gmail.com" class="text-base sm:text-lg font-mono font-bold text-cyan-400 hover:underline block break-all mb-3">
                        dilan.96ghost@gmail.com
                    </a>
                    <button type="button" onclick="copyDeveloperEmailDirect()" class="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold transition">
                        Copy Email Address
                    </button>
                </div>
            </div>

            <p id="connectStatusMsg" class="text-xs text-cyan-400 mb-6 min-h-[1rem]"></p>

            <!-- Share & Navigation Actions -->
            <div class="flex flex-wrap items-center justify-center gap-3 text-sm">
                <button type="button" onclick="shareHomeLink()" class="px-5 py-2.5 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold transition">
                    Share Website Link
                </button>
                <a href="custom-development.html" class="px-5 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 font-semibold transition">
                    Custom Development
                </a>
                <a href="downloads.html" class="px-5 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700 text-cyan-400 font-semibold transition">
                    Downloads
                </a>
            </div>
        </div>
    </main>

    <!-- Footer -->
    <footer class="border-t border-slate-900 py-8 px-4 text-center text-slate-500 text-sm relative z-10">
        <p>&copy; <span id="year"></span> <strong class="text-slate-300">aicodexa</strong>. All Rights Reserved. Owned & Developed by <strong class="text-cyan-400">Isuru Rathnayake</strong>.</p>
    </footer>

    <script src="app.js"></script>
</body>
</html>
```[span_4](start_span)[span_4](end_span)

---

### 6. `sample-info.html` (සම්පූර්ණ කෝඩ් එක)
```html
<!DOCTYPE html>
<html lang="en" class="dark">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>App Details & Screenshot | aicodexa</title>
    <!-- Tailwind CSS -->
    <script src="https://cdn.tailwindcss.com"></script>
    <!-- Google Fonts -->
    <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;600;700;800&display=swap" rel="stylesheet">
    <!-- Custom CSS -->
    <link rel="stylesheet" href="style.css">
    <script>
        tailwind.config = {
            darkMode: 'class',
            theme: {
                extend: {
                    fontFamily: {
                        sans: ['Inter', 'sans-serif'],
                    }
                }
            }
        }
    </script>
</head>
<body class="bg-slate-950 text-slate-100 antialiased selection:bg-cyan-500 selection:text-white">

    <!-- Slow Abstract Network Background Layer -->
    <div class="animated-bg" aria-hidden="true">
        <canvas id="networkCanvas" class="bg-network"></canvas>
        <div class="bg-vignette"></div>
    </div>

    <!-- Navbar -->
    <nav class="fixed w-full z-50 glass-nav border-b border-slate-800/80">
        <div class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div class="flex items-center justify-between h-16">
                <a href="index.html" class="flex items-center gap-2.5">
                    <div class="w-8 h-8 rounded-lg bg-gradient-to-tr from-cyan-500 to-blue-600 flex items-center justify-center font-bold text-white shadow-lg shadow-cyan-500/30">
                        &lt;/&gt;
                    </div>
                    <span class="text-xl font-extrabold tracking-tight bg-gradient-to-r from-white to-slate-400 bg-clip-text text-transparent">
                        aicodexa
                    </span>
                </a>
                <div class="hidden md:flex items-center space-x-7 text-sm font-medium text-slate-300">
                    <a href="index.html" class="hover:text-cyan-400 transition">Home</a>
                    <a href="downloads.html" class="hover:text-cyan-400 transition">Downloads</a>
                    <a href="custom-development.html" class="hover:text-cyan-400 transition">Custom Development</a>
                    <a href="connect-us.html" class="hover:text-cyan-400 transition">Connect Us</a>
                </div>
                <div class="flex items-center gap-2">
                    <button type="button" onclick="shareHomeLink()" class="px-3 py-2 rounded-lg bg-slate-900 hover:bg-slate-800 border border-slate-700 text-slate-200 font-semibold text-xs sm:text-sm transition">
                        Share
                    </button>
                    <a href="downloads.html" class="hidden sm:inline-flex px-3.5 py-2 rounded-lg bg-slate-900 hover:bg-slate-800 border border-slate-700 text-cyan-400 font-semibold text-xs sm:text-sm transition">
                        ← Downloads
                    </a>
                    <button type="button" id="mobileMenuBtn" aria-label="Toggle Menu" aria-expanded="false" aria-controls="mobileMenu"
                        class="md:hidden p-2 rounded-lg bg-slate-900 hover:bg-slate-800 border border-slate-700 text-slate-200 transition">
                        <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16"></path>
                        </svg>
                    </button>
                </div>
            </div>

            <!-- Mobile Dropdown Menu -->
            <div id="mobileMenu" class="hidden md:hidden py-3 border-t border-slate-800/80 space-y-1 text-sm font-medium text-slate-300">
                <a href="index.html" class="block px-3 py-2.5 rounded-xl hover:bg-slate-900 hover:text-cyan-400 transition">Home</a>
                <a href="downloads.html" class="block px-3 py-2.5 rounded-xl hover:bg-slate-900 hover:text-cyan-400 transition">Downloads</a>
                <a href="custom-development.html" class="block px-3 py-2.5 rounded-xl hover:bg-slate-900 hover:text-cyan-400 transition">Custom Development</a>
                <a href="connect-us.html" class="block px-3 py-2.5 rounded-xl hover:bg-slate-900 hover:text-cyan-400 transition">Connect Us</a>
                <div class="pt-2">
                    <a href="downloads.html" class="block w-full text-center px-3.5 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700 text-cyan-400 font-bold text-xs transition">
                        ← Downloads
                    </a>
                </div>
            </div>
        </div>
    </nav>

    <!-- Main App Info Content -->
    <main class="pt-28 pb-20 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto relative z-10">
        <!-- Live Date, Time, Timezone & Visitor Count Bar -->
        <div class="mb-6 flex flex-wrap items-center justify-between gap-3 px-4 py-2.5 rounded-2xl bg-slate-900/85 border border-slate-800 text-xs text-slate-300">
            <div class="flex flex-wrap items-center gap-2">
                <span class="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
                <span id="liveDateDisplay" class="font-medium text-white">--</span>
                <span id="liveTimeDisplay" class="font-mono text-cyan-400">--:--:--</span>
                <span id="liveTzDisplay" class="px-1.5 py-0.5 rounded bg-slate-800 text-slate-300 font-mono text-[11px]">TZ</span>
            </div>
            <div class="flex items-center gap-1.5">
                <span class="text-slate-400">Visitors:</span>
                <strong id="visitorCountDisplay" class="font-mono text-cyan-300">...</strong>
            </div>
        </div>

        <div id="sampleInfoContainer" class="bg-slate-900/75 border border-slate-800 rounded-2xl p-6 sm:p-10 shadow-2xl">
            <!-- Populated dynamically via app.js -->
        </div>
    </main>

    <!-- Footer -->
    <footer class="border-t border-slate-900 py-8 px-4 text-center text-slate-500 text-sm relative z-10">
        <p>&copy; <span id="year"></span> <strong class="text-slate-300">aicodexa</strong>. All Rights Reserved. Owned & Developed by <strong class="text-cyan-400">Isuru Rathnayake</strong>.</p>
    </footer>

    <script src="app.js"></script>
</body>
</html>
```[span_5](start_span)[span_5](end_span)

---

### 7. `style.css` (සම්පූර්ණ කෝඩ් එක)
```css
/* Custom Smooth Scroll & Glassmorphism */
html {
    scroll-behavior: smooth;
}

.glass-nav {
    background: rgba(2, 6, 23, 0.78);
    backdrop-filter: blur(12px);
    -webkit-backdrop-filter: blur(12px);
}

.app-card {
    background: linear-gradient(145deg, rgba(15, 23, 42, 0.92), rgba(15, 23, 42, 0.48));
    transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
}

.app-card:hover {
    transform: translateY(-5px);
    border-color: rgba(6, 182, 212, 0.55);
    box-shadow: 0 12px 30px -10px rgba(6, 182, 212, 0.22);
}

.app-card.featured-card {
    border-color: rgba(34, 211, 238, 0.32);
    box-shadow: inset 0 1px 0 0 rgba(34, 211, 238, 0.16);
}

/* Slow Abstract Network Background */
.animated-bg {
    position: fixed;
    inset: 0;
    z-index: 0;
    overflow: hidden;
    pointer-events: none;
    background: linear-gradient(180deg, #030712 0%, #020617 100%);
}

.bg-network {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    pointer-events: none;
}

.bg-vignette {
    position: absolute;
    inset: 0;
    background: radial-gradient(circle at 50% 25%, rgba(6, 182, 212, 0.06) 0%, rgba(2, 6, 23, 0.85) 75%);
    pointer-events: none;
}

/* Keep main sections & modal above background */
body > nav,
body > section,
body > main,
body > footer {
    position: relative;
}

body > nav {
    z-index: 50;
}

body > section,
body > main,
body > footer {
    z-index: 1;
}
```[span_6](start_span)[span_6](end_span)
