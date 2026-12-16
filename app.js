// ==========================================
// ඔයාගේ අලුත් Apps මෙතනට එකතු කරන්න (FULL ACCESS)
// ==========================================
const myApps = [
    {
        name: "AI Video Grabber",
        version: "v1.2.0",
        size: "24.5 MB",
        platform: "Windows 10/11",
        description: "Fast multi-quality video downloader with a clean dark interface and instant link detection.",
        downloadLink: "apps/ai_vidgrab.zip", // ඔයා apps ෆෝල්ඩර් එකට දාන ෆයිල් එකේ නම
        badge: "Popular"
    },
    {
        name: "Smart POS System",
        version: "v2.0.1",
        size: "42.0 MB",
        platform: "Windows (64-bit)",
        description: "Complete retail shop inventory and Point of Sale management tool with receipt printing.",
        downloadLink: "apps/smart_pos.zip",
        badge: "New"
    },
    {
        name: "LED Controller Pro",
        version: "v1.0.5",
        size: "18.2 MB",
        platform: "Windows / Arduino",
        description: "Design and sync custom addressable LED strip animations directly from your desktop.",
        downloadLink: "apps/led_controller.zip",
        badge: "Tool"
    }
];

// ==========================================
// පහත කෝඩ් වෙනස් කිරීමට අවශ්‍ය නැත
// ==========================================
const appsContainer = document.getElementById('appsContainer');
const searchInput = document.getElementById('searchInput');
document.getElementById('year').textContent = new Date().getFullYear();

function renderApps(appsList) {
    appsContainer.innerHTML = '';

    if (appsList.length === 0) {
        appsContainer.innerHTML = `<p class="text-slate-400 col-span-full text-center py-10">No applications found matching your search.</p>`;
        return;
    }

    appsList.forEach(app => {
        const card = document.createElement('div');
        card.className = 'app-card border border-slate-800 rounded-2xl p-6 flex flex-col justify-between';
        
        card.innerHTML = `
            <div>
                <div class="flex items-center justify-between mb-4">
                    <span class="px-2.5 py-1 text-xs font-semibold rounded-md bg-cyan-500/10 text-cyan-400 border border-cyan-500/20">
                        ${app.badge}
                    </span>
                    <span class="text-xs text-slate-400 font-mono">${app.version} • ${app.size}</span>
                </div>
                <h3 class="text-xl font-bold text-white mb-2">${app.name}</h3>
                <p class="text-slate-400 text-sm leading-relaxed mb-6">${app.description}</p>
            </div>
            
            <div>
                <div class="text-xs text-slate-500 mb-3 flex items-center gap-1.5">
                    <svg class="w-4 h-4 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"></path></svg>
                    <span>${app.platform}</span>
                </div>
                <a href="${app.downloadLink}" download 
                   class="w-full py-2.5 px-4 rounded-xl bg-slate-800 hover:bg-cyan-500 text-white hover:text-slate-950 font-semibold text-sm flex items-center justify-center gap-2 transition duration-200">
                    <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"></path></svg>
                    Download Now
                </a>
            </div>
        `;
        appsContainer.appendChild(card);
    });
}

// Search Filter
searchInput.addEventListener('input', (e) => {
    const keyword = e.target.value.toLowerCase();
    const filtered = myApps.filter(app => 
        app.name.toLowerCase().includes(keyword) || 
        app.description.toLowerCase().includes(keyword)
    );
    renderApps(filtered);
});

// Initial Render
renderApps(myApps);