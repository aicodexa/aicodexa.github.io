// ==========================================
// 1. ඔයාගේ Email එක මෙතනට දාන්න (Custom App & Sample Requests ලැබෙන්න)
// ==========================================
const developerEmail = "dilan.96ghost@gmail.com";

// ==========================================
// 2. ඔයාගේ Sample Apps සහ Screenshots මෙතනට එකතු කරන්න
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
        screenshot: "screenshots/vidgrab.png",
        description: "Sample multi-quality video downloader UI & workflow. Can be customized with your brand, presets, or extra features.",
        downloadLink: "apps/ai_vidgrab.zip",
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
        screenshot: "screenshots/pos.png",
        description: "Starter retail shop POS & stock sample. We can tailor fields, receipts, discounts, and reports for your shop.",
        downloadLink: "apps/smart_pos.zip",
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
        screenshot: "screenshots/led.png",
        description: "Sample desktop controller for addressable LED strips & hardware cues. Customizable for your exact pin/strip setup.",
        downloadLink: "apps/led_controller.zip",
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
document.addEventListener('DOMContentLoaded', () => {
    const appsContainer = document.getElementById('appsContainer');
    const searchInput = document.getElementById('searchInput');
    const latestBanner = document.getElementById('latestBanner');
    const reqSampleSelect = document.getElementById('reqSample');
    const reqTypeSelect = document.getElementById('reqType');
    const yearEl = document.getElementById('year');
    const appModal = document.getElementById('appModal');
    const modalContent = document.getElementById('modalContent');
    const closeModalBtn = document.getElementById('closeModalBtn');
    const customAppForm = document.getElementById('customAppForm');

    let currentCategory = 'All';

    if (yearEl) {
        yearEl.textContent = new Date().getFullYear();
    }

    function getFallbackPreview(appName) {
        const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="800" height="450" viewBox="0 0 800 450">
            <defs>
                <linearGradient id="bg" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stop-color="#0f172a"/>
                    <stop offset="100%" stop-color="#020617"/>
                </linearGradient>
            </defs>
            <rect width="800" height="450" fill="url(#bg)"/>
            <rect x="24" y="24" width="752" height="402" rx="14" fill="none" stroke="#1e293b" stroke-width="2"/>
            <circle cx="52" cy="50" r="6" fill="#ef4444"/>
            <circle cx="72" cy="50" r="6" fill="#eab308"/>
            <circle cx="92" cy="50" r="6" fill="#22c55e"/>
            <text x="400" y="215" fill="#38bdf8" font-family="sans-serif" font-size="24" font-weight="bold" text-anchor="middle">${appName}</text>
            <text x="400" y="250" fill="#64748b" font-family="sans-serif" font-size="14" text-anchor="middle">Upload screenshot to screenshots/ folder to preview UI</text>
        </svg>`;
        return "data:image/svg+xml;charset=UTF-8," + encodeURIComponent(svg);
    }

    function populateSampleDropdown() {
        if (!reqSampleSelect) return;
        myApps.forEach(app => {
            const option = document.createElement('option');
            option.value = `${app.name} (${app.version})`;
            option.textContent = `${app.name} (${app.version})`;
            reqSampleSelect.appendChild(option);
        });
    }

    function selectSampleForCustomization(app) {
        if (reqSampleSelect) {
            reqSampleSelect.value = `${app.name} (${app.version})`;
        }
        if (reqTypeSelect) {
            reqTypeSelect.value = "Modify Selected Sample App";
        }
        const customSection = document.getElementById('custom-app');
        if (customSection) {
            customSection.scrollIntoView({ behavior: 'smooth' });
        }
    }

    function openAppModal(app) {
        if (!app || !appModal || !modalContent) return;
        const fallbackImg = getFallbackPreview(app.name);
        const changesHtml = app.changelog
            .map(item => `<li class="flex items-start gap-2"><span class="text-cyan-400">•</span><span>${item}</span></li>`)
            .join('');

        modalContent.innerHTML = `
            <div class="rounded-xl overflow-hidden border border-slate-800 bg-slate-950 mb-4 aspect-video">
                <img src="${app.screenshot || fallbackImg}" alt="${app.name} Full Screenshot" class="w-full h-full object-contain modal-preview-img">
            </div>
            <div class="flex flex-wrap items-center justify-between gap-2 mb-1">
                <span class="px-2.5 py-1 text-xs font-semibold rounded-md bg-cyan-500/10 text-cyan-400">${app.category}</span>
                <span class="text-xs text-slate-400">Updated: ${app.releaseDate} • Size: ${app.size} • ${app.sha256}</span>
            </div>
            <h3 class="text-2xl font-bold text-white mt-1">${app.name} <span class="text-sm font-mono text-slate-400">${app.version}</span></h3>
            <p class="text-slate-300 text-sm mt-2 mb-4">${app.description}</p>
            <div class="bg-slate-950 border border-slate-800 rounded-xl p-4 mb-5">
                <h4 class="text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">Sample Highlights</h4>
                <ul class="text-sm text-slate-300 space-y-1.5">${changesHtml}</ul>
            </div>
            <div class="flex flex-col sm:flex-row gap-2.5">
                <a href="${app.downloadLink}" download class="flex-1 py-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-white font-semibold text-sm flex items-center justify-center gap-2 transition">
                    Download Sample (${app.size})
                </a>
                <button type="button" class="modal-customize-btn flex-1 py-3 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold text-sm flex items-center justify-center gap-2 transition">
                    Customize This Sample
                </button>
            </div>
        `;

        const modalImg = modalContent.querySelector('.modal-preview-img');
        if (modalImg) {
            modalImg.addEventListener('error', () => {
                modalImg.src = fallbackImg;
            }, { once: true });
        }

        const modalCustomBtn = modalContent.querySelector('.modal-customize-btn');
        if (modalCustomBtn) {
            modalCustomBtn.addEventListener('click', () => {
                closeAppModal();
                selectSampleForCustomization(app);
            });
        }

        appModal.classList.remove('hidden');
        appModal.classList.add('flex');
    }

    function closeAppModal() {
        if (!appModal) return;
        appModal.classList.add('hidden');
        appModal.classList.remove('flex');
    }

    if (closeModalBtn) {
        closeModalBtn.addEventListener('click', closeAppModal);
    }

    if (appModal) {
        appModal.addEventListener('click', (e) => {
            if (e.target === appModal) {
                closeAppModal();
            }
        });
    }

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
            <button type="button" class="banner-custom-btn w-full sm:w-auto text-center px-4 py-2 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold text-xs transition">
                Customize Sample
            </button>
        `;

        const bannerBtn = latestBanner.querySelector('.banner-custom-btn');
        if (bannerBtn) {
            bannerBtn.addEventListener('click', () => selectSampleForCustomization(featuredApp));
        }
    }

    function renderApps() {
        if (!appsContainer) return;
        const keyword = searchInput ? searchInput.value.toLowerCase() : '';
        const filtered = myApps.filter(app => {
            const matchesCategory = currentCategory === 'All' || app.category === currentCategory;
            const matchesSearch = app.name.toLowerCase().includes(keyword) || app.description.toLowerCase().includes(keyword);
            return matchesCategory && matchesSearch;
        });

        appsContainer.innerHTML = '';

        if (filtered.length === 0) {
            appsContainer.innerHTML = `<p class="text-slate-400 col-span-full text-center py-10">No sample applications found matching your filter.</p>`;
            return;
        }

        filtered.forEach(app => {
            const card = document.createElement('div');
            card.className = 'app-card border border-slate-800 rounded-2xl overflow-hidden flex flex-col justify-between';
            const fallbackImg = getFallbackPreview(app.name);

            card.innerHTML = `
                <div>
                    <div class="preview-trigger relative aspect-video w-full bg-slate-950 border-b border-slate-800/80 overflow-hidden cursor-pointer group">
                        <img src="${app.screenshot || fallbackImg}" alt="${app.name} Screenshot" class="card-preview-img screenshot-thumb w-full h-full object-cover">
                        <div class="absolute inset-0 bg-slate-950/40 opacity-0 group-hover:opacity-100 transition flex items-center justify-center">
                            <span class="px-3 py-1.5 rounded-lg bg-slate-900/90 border border-cyan-500/40 text-cyan-300 text-xs font-semibold shadow-lg">
                                🔍 Preview Screenshot
                            </span>
                        </div>
                        <span class="absolute top-3 left-3 px-2.5 py-1 text-xs font-semibold rounded-md bg-slate-950/85 text-cyan-400 border border-cyan-500/30 backdrop-blur-sm">
                            ${app.badge}
                        </span>
                        <span class="absolute top-3 right-3 px-2 py-1 text-xs text-slate-300 font-mono rounded-md bg-slate-950/85 border border-slate-800 backdrop-blur-sm">
                            ${app.version} • ${app.size}
                        </span>
                    </div>

                    <div class="p-5 pb-3">
                        <h3 class="text-xl font-bold text-white mb-1">${app.name}</h3>
                        <p class="text-xs text-slate-500 mb-3">${app.category} • Updated ${app.releaseDate}</p>
                        <p class="text-slate-400 text-sm leading-relaxed">${app.description}</p>
                    </div>
                </div>
                
                <div class="p-5 pt-2">
                    <div class="text-xs text-slate-500 mb-3 flex items-center justify-between">
                        <span>💻 ${app.platform}</span>
                        <button type="button" class="full-preview-btn text-cyan-400 hover:underline font-medium">Full Preview →</button>
                    </div>
                    <div class="flex gap-2">
                        <a href="${app.downloadLink}" download 
                           class="px-3.5 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 font-semibold text-xs flex items-center justify-center gap-1.5 transition duration-200">
                            <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"></path></svg>
                            Download
                        </a>
                        <button type="button" class="customize-card-btn flex-1 py-2.5 px-4 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold text-xs flex items-center justify-center gap-1.5 transition duration-200">
                            Customize Sample
                        </button>
                    </div>
                </div>
            `;

            const imgEl = card.querySelector('.card-preview-img');
            if (imgEl) {
                imgEl.addEventListener('error', () => {
                    imgEl.src = fallbackImg;
                }, { once: true });
            }

            const previewTrigger = card.querySelector('.preview-trigger');
            if (previewTrigger) {
                previewTrigger.addEventListener('click', () => openAppModal(app));
            }

            const fullPreviewBtn = card.querySelector('.full-preview-btn');
            if (fullPreviewBtn) {
                fullPreviewBtn.addEventListener('click', () => openAppModal(app));
            }

            const customizeBtn = card.querySelector('.customize-card-btn');
            if (customizeBtn) {
                customizeBtn.addEventListener('click', () => selectSampleForCustomization(app));
            }

            appsContainer.appendChild(card);
        });
    }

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

    if (searchInput) {
        searchInput.addEventListener('input', renderApps);
    }

    if (customAppForm) {
        customAppForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const name = document.getElementById('reqName').value.trim();
            const contact = document.getElementById('reqContact').value.trim();
            const selectedSample = reqSampleSelect ? reqSampleSelect.value : '';
            const appType = reqTypeSelect ? reqTypeSelect.value : '';
            const timeline = document.getElementById('reqTimeline').value.trim();
            const details = document.getElementById('reqDetails').value.trim();

            const subject = encodeURIComponent(`[aicodexa Request] ${appType} - ${name}`);
            const body = encodeURIComponent(
                `Hello Isuru Rathnayake (aicodexa),\n\n` +
                `A customer has sent a request:\n\n` +
                `Name: ${name}\n` +
                `Contact (Email/Phone): ${contact}\n` +
                `Selected Sample Base: ${selectedSample}\n` +
                `Request Type: ${appType}\n` +
                `Timeline / Budget: ${timeline || "Not specified"}\n\n` +
                `Requested Changes / App Requirements:\n${details}\n`
            );
            window.location.href = `mailto:${developerEmail}?subject=${subject}&body=${body}`;
        });
    }

    populateSampleDropdown();
    renderLatestBanner();
    renderApps();
});
