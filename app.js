// ==========================================
// 1. ඔයාගේ Email & WhatsApp Number මෙතනට දාන්න
// ==========================================
const developerEmail = "dilan.96ghost@gmail.com";
const developerWhatsApp = "+94772007740"; // e.g. "94771234567" (country code without +; leave empty to open WhatsApp share)

// ==========================================
// 2. ඔයාගේ Sample Apps මෙතනට එකතු කරන්න (FULL ACCESS)
// ==========================================
const myApps = [
    {
        id: 1,
        name: "AI Video Grabber (Sample)",
        category: "AI & Media",
        version: "v1.2.0",
        releaseDate: "2026-12-10",
        size: "24.5 MB",
        platform: "Windows 10/11 (64-bit)",
        badge: "Sample",
        featured: true,
        description: "Sample multi-quality video downloader UI & workflow. Can be customized with your brand, presets, or extra features.",
        downloadLink: "apps/ai_vidgrab.zip",
        mirrorLink: "",
        changelog: [
            "Sample 4K & 1080p MP4 merge workflow",
            "Clean dark desktop interface ready to rebrand",
            "Customizable download folder & rules"
        ],
        sha256: "Sample Build • Customizable"
    },
    {
        id: 2,
        name: "Smart POS System (Sample)",
        category: "Windows Tools",
        version: "v2.0.1",
        releaseDate: "2026-12-01",
        size: "42.0 MB",
        platform: "Windows (64-bit)",
        badge: "Sample",
        featured: false,
        description: "Starter retail shop POS & stock sample. We can tailor fields, receipts, discounts, and reports for your shop.",
        downloadLink: "apps/smart_pos.zip",
        mirrorLink: "",
        changelog: [
            "Sample billing & item lookup screen",
            "Customizable receipt header & layout",
            "Adaptable to retail, hardware, or mini-mart"
        ],
        sha256: "Sample Build • Tailorable"
    },
    {
        id: 3,
        name: "LED Controller Pro (Sample)",
        category: "Hardware & LED",
        version: "v1.0.5",
        releaseDate: "2026-11-22",
        size: "18.2 MB",
        platform: "Windows / Arduino",
        badge: "Sample",
        featured: false,
        description: "Sample desktop controller for addressable LED strips & hardware cues. Customizable for your exact pin/strip setup.",
        downloadLink: "apps/led_controller.zip",
        mirrorLink: "",
        changelog: [
            "Sample COM port & animation preview",
            "Customizable strip count & effects",
            "Great starter base for event/display setups"
        ],
        sha256: "Sample Build • Customizable"
    }
];

// ==========================================
// පහත කෝඩ් වෙනස් කිරීමට අවශ්‍ය නැත
// ==========================================
const STATS_STORAGE_KEY = "aicodexa_sample_stats_v1";

const appsContainer = document.getElementById('appsContainer');
const searchInput = document.getElementById('searchInput');
const sortSelect = document.getElementById('sortSelect');
const clearFiltersBtn = document.getElementById('clearFiltersBtn');
const sampleCountBadge = document.getElementById('sampleCountBadge');
const latestBanner = document.getElementById('latestBanner');
const reqSampleSelect = document.getElementById('reqSample');
const reqTypeSelect = document.getElementById('reqType');
const formStatusMsg = document.getElementById('formStatusMsg');
const copyRequestBtn = document.getElementById('copyRequestBtn');
const copyEmailBtn = document.getElementById('copyEmailBtn');
const whatsappShareBtn = document.getElementById('whatsappShareBtn');

let currentCategory = 'All';
let currentSort = 'featured';

document.getElementById('year').textContent = new Date().getFullYear();

function escapeJsString(str) {
    return String(str).replace(/\\/g, "\\\\").replace(/'/g, "\\'");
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

function handleSampleDownload(event, appId) {
    const app = myApps.find(a => a.id === appId);
    if (!app) return;
    const targetUrl = getDownloadUrl(app);
    if (targetUrl === "#") {
        event.preventDefault();
        setFormStatus("No download file link configured for this sample yet.");
        return;
    }
    recordAppAction(appId, "download");
    renderApps();
}

// Populate Sample Dropdown in Custom Development Form
function populateSampleDropdown() {
    if (!reqSampleSelect) return;
    myApps.forEach(app => {
        const option = document.createElement('option');
        option.value = `${app.name} (${app.version})`;
        option.textContent = `${app.name} (${app.version})`;
        reqSampleSelect.appendChild(option);
    });
}

// Select a Sample & Scroll Smoothly to Custom Development Section
function selectSampleForCustomization(appName, appVersion, appId = null) {
    if (appId !== null) {
        recordAppAction(appId, "customize");
    }
    const label = `${appName} (${appVersion})`;
    if (reqSampleSelect) {
        reqSampleSelect.value = label;
    }
    if (reqTypeSelect) {
        reqTypeSelect.value = "Modify Selected Sample App";
    }
    renderApps();
    const customSection = document.getElementById('custom-app');
    if (customSection) {
        customSection.scrollIntoView({ behavior: 'smooth' });
    }
}

// Featured / Latest Sample Banner Render
function renderLatestBanner() {
    const featuredApp = myApps.find(a => a.featured) || myApps[0];
    if (!featuredApp || !latestBanner) return;
    latestBanner.innerHTML = `
        <div class="flex items-center gap-3">
            <span class="px-2.5 py-1 rounded-lg bg-cyan-500/15 text-cyan-400 text-xs font-bold">SAMPLE</span>
            <div>
                <p class="text-sm font-bold text-white">${featuredApp.name} <span class="text-xs text-slate-400 font-mono">(${featuredApp.version})</span></p>
                <p class="text-xs text-slate-400">Try sample or customize for your business • ${featuredApp.size}</p>
            </div>
        </div>
        <button type="button" onclick="selectSampleForCustomization('${escapeJsString(featuredApp.name)}', '${escapeJsString(featuredApp.version)}', ${featuredApp.id})" class="w-full sm:w-auto text-center px-4 py-2 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold text-xs transition">
            Customize Sample
        </button>
    `;
}

function getFilteredAndSortedApps() {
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
            return (sb.downloads + sb.customizes) - (sa.downloads + sa.customizes);
        });
    }
    return sorted;
}

// Render Sample Apps Grid
function renderApps() {
    const list = getFilteredAndSortedApps();

    if (sampleCountBadge) {
        sampleCountBadge.textContent = `${list.length} ${list.length === 1 ? "Sample" : "Samples"}`;
    }

    appsContainer.innerHTML = '';

    if (list.length === 0) {
        appsContainer.innerHTML = `<p class="text-slate-400 col-span-full text-center py-10">No sample applications found matching your filter.</p>`;
        return;
    }

    list.forEach(app => {
        const stats = getAppStats(app.id);
        const dlUrl = getDownloadUrl(app);
        const card = document.createElement('div');
        card.className = `app-card ${app.featured ? 'featured-card' : ''} border border-slate-800 rounded-2xl p-6 flex flex-col justify-between`;

        card.innerHTML = `
            <div>
                <div class="flex items-center justify-between mb-3">
                    <span class="px-2.5 py-1 text-xs font-semibold rounded-md bg-cyan-500/10 text-cyan-400 border border-cyan-500/20">
                        ${app.badge}${app.featured ? ' • Featured' : ''}
                    </span>
                    <span class="text-xs text-slate-400 font-mono">${app.version} • ${app.size}</span>
                </div>
                <h3 class="text-xl font-bold text-white mb-1">${app.name}</h3>
                <p class="text-xs text-slate-500 mb-3">${app.category} • Updated ${app.releaseDate}</p>
                <p class="text-slate-400 text-sm leading-relaxed mb-5">${app.description}</p>
            </div>
            
            <div>
                <div class="text-xs text-slate-500 mb-2 flex items-center justify-between">
                    <span>💻 ${app.platform}</span>
                    <button type="button" onclick="openAppModal(${app.id})" class="text-cyan-400 hover:underline font-medium">Sample Info →</button>
                </div>
                <div class="text-[11px] text-slate-500 mb-3 flex items-center justify-between">
                    <span>⬇ ${stats.downloads} local downloads</span>
                    <span>🛠 ${stats.customizes} custom clicks</span>
                </div>
                <div class="flex gap-2">
                    <a href="${dlUrl}" download onclick="handleSampleDownload(event, ${app.id})"
                       class="px-3.5 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 font-semibold text-xs flex items-center justify-center gap-1.5 transition duration-200">
                        <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"></path></svg>
                        Sample
                    </a>
                    <button type="button" onclick="selectSampleForCustomization('${escapeJsString(app.name)}', '${escapeJsString(app.version)}', ${app.id})" 
                       class="flex-1 py-2.5 px-4 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold text-xs flex items-center justify-center gap-1.5 transition duration-200">
                        Customize This Sample
                    </button>
                </div>
            </div>
        `;
        appsContainer.appendChild(card);
    });
}

// Category Tabs Click
document.querySelectorAll('.cat-btn').forEach(btn => {
    btn.addEventListener('click', () => {
        document.querySelectorAll('.cat-btn').forEach(b => {
            b.classList.remove('bg-cyan-500', 'text-slate-950');
            b.classList.add('bg-slate-900', 'text-slate-300', 'border', 'border-slate-800');
        });
        btn.classList.remove('bg-slate-900', 'text-slate-300', 'border', 'border-slate-800');
        btn.classList.add('bg-cyan-500', 'text-slate-950');
        currentCategory = btn.dataset.category;
        renderApps();
    });
});

// Search, Sort & Clear Filter Listeners
if (searchInput) {
    searchInput.addEventListener('input', renderApps);
}

if (sortSelect) {
    sortSelect.addEventListener('change', (e) => {
        currentSort = e.target.value;
        renderApps();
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
        renderApps();
    });
}

// App Details / Sample Info Modal
function openAppModal(appId) {
    const app = myApps.find(a => a.id === appId);
    if (!app) return;
    const modal = document.getElementById('appModal');
    const content = document.getElementById('modalContent');
    const stats = getAppStats(app.id);
    const dlUrl = getDownloadUrl(app);

    const changesHtml = app.changelog.map(item => `<li class="flex items-start gap-2"><span class="text-cyan-400">•</span><span>${item}</span></li>`).join('');

    content.innerHTML = `
        <span class="px-2.5 py-1 text-xs font-semibold rounded-md bg-cyan-500/10 text-cyan-400">${app.category}</span>
        <h3 class="text-2xl font-bold text-white mt-2">${app.name} <span class="text-sm font-mono text-slate-400">${app.version}</span></h3>
        <p class="text-xs text-slate-400 mt-1 mb-4">Updated: ${app.releaseDate} • Size: ${app.size} • ${app.sha256}</p>
        <p class="text-slate-300 text-sm mb-4">${app.description}</p>
        <div class="bg-slate-950 border border-slate-800 rounded-xl p-4 mb-5">
            <h4 class="text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">Sample Highlights</h4>
            <ul class="text-sm text-slate-300 space-y-1.5">${changesHtml}</ul>
            <p class="text-xs text-slate-500 mt-3 pt-2 border-t border-slate-900">
                Local clicks: ${stats.downloads} downloads • ${stats.customizes} customize actions
            </p>
        </div>
        <div class="flex flex-col sm:flex-row gap-2.5">
            <a href="${dlUrl}" download onclick="handleSampleDownload(event, ${app.id})" class="flex-1 py-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-white font-semibold text-sm flex items-center justify-center gap-2 transition">
                Download Sample
            </a>
            <button type="button" onclick="closeAppModal(); selectSampleForCustomization('${escapeJsString(app.name)}', '${escapeJsString(app.version)}', ${app.id})" class="flex-1 py-3 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold text-sm flex items-center justify-center gap-2 transition">
                Customize This Sample
            </button>
        </div>
    `;
    modal.classList.remove('hidden');
    modal.classList.add('flex');
}

function closeAppModal() {
    const modal = document.getElementById('appModal');
    modal.classList.add('hidden');
    modal.classList.remove('flex');
}

// Close modal with Escape key or backdrop click
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        closeAppModal();
    }
});

const appModalEl = document.getElementById('appModal');
if (appModalEl) {
    appModalEl.addEventListener('click', (e) => {
        if (e.target === appModalEl) {
            closeAppModal();
        }
    });
}

// Build Request Message Text
function buildRequestMessage() {
    const name = document.getElementById('reqName').value.trim() || "(Not entered)";
    const contact = document.getElementById('reqContact').value.trim() || "(Not entered)";
    const selectedSample = document.getElementById('reqSample').value;
    const appType = document.getElementById('reqType').value;
    const timeline = document.getElementById('reqTimeline').value.trim() || "Not specified";
    const details = document.getElementById('reqDetails').value.trim() || "(No details entered)";

    return (
        `Hello Isuru Rathnayake (aicodexa),\n\n` +
        `A customer has sent a request:\n\n` +
        `Name: ${name}\n` +
        `Contact (Email/Phone): ${contact}\n` +
        `Selected Sample Base: ${selectedSample}\n` +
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
            .then(() => setFormStatus(successMsg))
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
    } catch {
        setFormStatus("Could not copy automatically. Please copy manually.");
    }
    document.body.removeChild(ta);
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

// Custom App & Sample Modification Form Submit
document.getElementById('customAppForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('reqName').value.trim();
    const appType = document.getElementById('reqType').value;

    const subject = encodeURIComponent(`[aicodexa Request] ${appType} - ${name}`);
    const body = encodeURIComponent(buildRequestMessage());
    setFormStatus("Opening your email app...");
    window.location.href = `mailto:${developerEmail}?subject=${subject}&body=${body}`;
});

// Initial Render
populateSampleDropdown();
renderLatestBanner();
renderApps();
