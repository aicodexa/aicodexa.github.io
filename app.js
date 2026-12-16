// ==========================================
// 1. ඔයාගේ Email එක මෙතනට දාන්න (Custom App Requests ලැබෙන්න)
// ==========================================
const developerEmail = "dilan.96ghost@gmail.com";

// ==========================================
// 2. ඔයාගේ අලුත් Apps මෙතනට එකතු කරන්න (FULL ACCESS)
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
        badge: "Popular",
        featured: true,
        description: "Fast multi-quality video downloader with a clean dark interface and instant link detection.",
        downloadLink: "apps/ai_vidgrab.zip",
        mirrorLink: "",
        changelog: [
            "Added 4K & 1080p MP4 direct merge support",
            "Improved download speed & progress bar UI",
            "Fixed minor link parsing bug"
        ],
        sha256: "Verified Safe • No Adware"
    },
    {
        id: 2,
        name: "Smart POS System",
        category: "Windows Tools",
        version: "v2.0.1",
        releaseDate: "2026-12-01",
        size: "42.0 MB",
        platform: "Windows (64-bit)",
        badge: "New",
        featured: false,
        description: "Complete retail shop inventory and Point of Sale management tool with thermal receipt printing.",
        downloadLink: "apps/smart_pos.zip",
        mirrorLink: "",
        changelog: [
            "Added barcode scanner quick-billing mode",
            "Thermal 80mm receipt printer support",
            "Daily sales report export"
        ],
        sha256: "Verified Safe • Offline Ready"
    },
    {
        id: 3,
        name: "LED Controller Pro",
        category: "Hardware & LED",
        version: "v1.0.5",
        releaseDate: "2026-11-22",
        size: "18.2 MB",
        platform: "Windows / Arduino",
        badge: "Tool",
        featured: false,
        description: "Design and sync custom addressable LED strip animations directly from your desktop.",
        downloadLink: "apps/led_controller.zip",
        mirrorLink: "",
        changelog: [
            "Auto-detects Arduino COM ports",
            "Live multi-strip preview visualizer",
            "One-click firmware uploader"
        ],
        sha256: "Verified Safe • Portable ZIP"
    }
];

// ==========================================
// පහත කෝඩ් වෙනස් කිරීමට අවශ්‍ය නැත
// ==========================================
const appsContainer = document.getElementById('appsContainer');
const searchInput = document.getElementById('searchInput');
const latestBanner = document.getElementById('latestBanner');
let currentCategory = 'All';

document.getElementById('year').textContent = new Date().getFullYear();

// Featured / Latest Banner Render
function renderLatestBanner() {
    const featuredApp = myApps.find(a => a.featured) || myApps[0];
    if (!featuredApp || !latestBanner) return;
    latestBanner.innerHTML = `
        <div class="flex items-center gap-3">
            <span class="px-2.5 py-1 rounded-lg bg-cyan-500/15 text-cyan-400 text-xs font-bold">LATEST</span>
            <div>
                <p class="text-sm font-bold text-white">${featuredApp.name} <span class="text-xs text-slate-400 font-mono">(${featuredApp.version})</span></p>
                <p class="text-xs text-slate-400">Updated: ${featuredApp.releaseDate} • ${featuredApp.size}</p>
            </div>
        </div>
        <a href="${featuredApp.downloadLink}" download class="w-full sm:w-auto text-center px-4 py-2 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold text-xs transition">
            Direct Download
        </a>
    `;
}

// Render Apps Grid
function renderApps() {
    const keyword = searchInput.value.toLowerCase();
    const filtered = myApps.filter(app => {
        const matchesCategory = currentCategory === 'All' || app.category === currentCategory;
        const matchesSearch = app.name.toLowerCase().includes(keyword) || app.description.toLowerCase().includes(keyword);
        return matchesCategory && matchesSearch;
    });

    appsContainer.innerHTML = '';

    if (filtered.length === 0) {
        appsContainer.innerHTML = `<p class="text-slate-400 col-span-full text-center py-10">No applications found matching your filter.</p>`;
        return;
    }

    filtered.forEach(app => {
        const card = document.createElement('div');
        card.className = 'app-card border border-slate-800 rounded-2xl p-6 flex flex-col justify-between';
        
        card.innerHTML = `
            <div>
                <div class="flex items-center justify-between mb-3">
                    <span class="px-2.5 py-1 text-xs font-semibold rounded-md bg-cyan-500/10 text-cyan-400 border border-cyan-500/20">
                        ${app.badge}
                    </span>
                    <span class="text-xs text-slate-400 font-mono">${app.version} • ${app.size}</span>
                </div>
                <h3 class="text-xl font-bold text-white mb-1">${app.name}</h3>
                <p class="text-xs text-slate-500 mb-3">${app.category} • Updated ${app.releaseDate}</p>
                <p class="text-slate-400 text-sm leading-relaxed mb-5">${app.description}</p>
            </div>
            
            <div>
                <div class="text-xs text-slate-500 mb-3 flex items-center justify-between">
                    <span>💻 ${app.platform}</span>
                    <button onclick="openAppModal(${app.id})" class="text-cyan-400 hover:underline font-medium">Release Notes →</button>
                </div>
                <div class="flex gap-2">
                    <a href="${app.downloadLink}" download 
                       class="flex-1 py-2.5 px-4 rounded-xl bg-slate-800 hover:bg-cyan-500 text-white hover:text-slate-950 font-semibold text-sm flex items-center justify-center gap-2 transition duration-200">
                        <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"></path></svg>
                        Download
                    </a>
                    ${app.mirrorLink ? `<a href="${app.mirrorLink}" target="_blank" class="px-3 py-2.5 rounded-xl bg-slate-900 border border-slate-700 hover:border-cyan-500 text-slate-300 text-xs font-semibold flex items-center">Mirror</a>` : ''}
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

// Search Filter
searchInput.addEventListener('input', renderApps);

// App Details / Changelog Modal
function openAppModal(appId) {
    const app = myApps.find(a => a.id === appId);
    if (!app) return;
    const modal = document.getElementById('appModal');
    const content = document.getElementById('modalContent');
    
    const changesHtml = app.changelog.map(item => `<li class="flex items-start gap-2"><span class="text-cyan-400">•</span><span>${item}</span></li>`).join('');
    
    content.innerHTML = `
        <span class="px-2.5 py-1 text-xs font-semibold rounded-md bg-cyan-500/10 text-cyan-400">${app.category}</span>
        <h3 class="text-2xl font-bold text-white mt-2">${app.name} <span class="text-sm font-mono text-slate-400">${app.version}</span></h3>
        <p class="text-xs text-slate-400 mt-1 mb-4">Released: ${app.releaseDate} • Size: ${app.size} • ${app.sha256}</p>
        <p class="text-slate-300 text-sm mb-4">${app.description}</p>
        <div class="bg-slate-950 border border-slate-800 rounded-xl p-4 mb-5">
            <h4 class="text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">What's New (Changelog)</h4>
            <ul class="text-sm text-slate-300 space-y-1.5">${changesHtml}</ul>
        </div>
        <a href="${app.downloadLink}" download class="w-full py-3 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold text-sm flex items-center justify-center gap-2 transition">
            Download ${app.name} (${app.size})
        </a>
    `;
    modal.classList.remove('hidden');
    modal.classList.add('flex');
}

function closeAppModal() {
    const modal = document.getElementById('appModal');
    modal.classList.add('hidden');
    modal.classList.remove('flex');
}

// Custom App Modal
function openCustomAppModal() {
    const modal = document.getElementById('customAppModal');
    modal.classList.remove('hidden');
    modal.classList.add('flex');
}

function closeCustomAppModal() {
    const modal = document.getElementById('customAppModal');
    modal.classList.add('hidden');
    modal.classList.remove('flex');
}

function sendCustomAppEmail(name, contact, appType, timeline, details) {
    const subject = encodeURIComponent(`[aicodexa Custom App Request] ${appType} - ${name}`);
    const body = encodeURIComponent(
        `Hello Isuru Rathnayake (aicodexa),\n\n` +
        `A customer has submitted a custom app request:\n\n` +
        `Name: ${name}\n` +
        `Contact (Email/Phone): ${contact}\n` +
        `App Type: ${appType}\n` +
        `Timeline / Budget: ${timeline || "Not specified"}\n\n` +
        `Requirements & Details:\n${details}\n`
    );
    window.location.href = `mailto:${developerEmail}?subject=${subject}&body=${body}`;
}

// Section Form Submit
document.getElementById('customAppForm').addEventListener('submit', (e) => {
    e.preventDefault();
    sendCustomAppEmail(
        document.getElementById('reqName').value.trim(),
        document.getElementById('reqContact').value.trim(),
        document.getElementById('reqType').value,
        document.getElementById('reqTimeline').value.trim(),
        document.getElementById('reqDetails').value.trim()
    );
});

// Modal Form Submit
document.getElementById('modalCustomAppForm').addEventListener('submit', (e) => {
    e.preventDefault();
    sendCustomAppEmail(
        document.getElementById('mReqName').value.trim(),
        document.getElementById('mReqContact').value.trim(),
        document.getElementById('mReqType').value,
        "",
        document.getElementById('mReqDetails').value.trim()
    );
    closeCustomAppModal();
});

// Initial Render
renderLatestBanner();
renderApps();
