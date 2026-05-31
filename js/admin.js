// LaporKi' - Admin Panel Controller

// 1. Auth Guard
checkAuth("admin");

// 2. Global State
let currentTab = "overview";
const currentUser = getCurrentUser();
let activeReportId = "";

// DOM Elements
const adminName = document.getElementById("admin-name");
const adminAvatar = document.getElementById("admin-avatar");
const currentDateSpan = document.getElementById("current-date");

const mobileMenuBtn = document.getElementById("mobile-menu-btn");
const sidebar = document.getElementById("sidebar");
const overlay = document.getElementById("sidebar-overlay");

// 3. Inisialisasi Tampilan Awal
function initAdmin() {
  if (currentUser) {
    adminName.textContent = currentUser.name;
    adminAvatar.src = currentUser.avatar;
  }
  
  // Set Hari Ini
  const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
  currentDateSpan.textContent = new Date().toLocaleDateString('id-ID', options);
  
  // Default Tab
  switchTab("overview");
}

// 4. Mobile Menu Toggler
if (mobileMenuBtn) {
  mobileMenuBtn.addEventListener("click", () => {
    sidebar.classList.toggle("-translate-x-full");
    overlay.classList.toggle("hidden");
  });
}

if (overlay) {
  overlay.addEventListener("click", () => {
    sidebar.classList.add("-translate-x-full");
    overlay.classList.add("hidden");
  });
}

// 5. Tab Navigation Logic
function switchTab(tabName) {
  currentTab = tabName;
  
  // Close mobile sidebar if open
  sidebar.classList.add("-translate-x-full");
  overlay.classList.add("hidden");

  // Hide all tab views
  document.querySelectorAll(".tab-view").forEach(view => {
    view.classList.add("hidden");
  });
  
  // Show target tab view
  const targetView = document.getElementById(`tab-view-${tabName}`);
  if (targetView) {
    targetView.classList.remove("hidden");
  }

  // Update navigation button active state
  const tabs = ["overview", "manage", "detail"];
  tabs.forEach(t => {
    const btn = document.getElementById(`tab-btn-${t}`);
    if (btn) {
      if (t === tabName || (t === "manage" && tabName === "detail")) {
        btn.className = "w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-bold bg-primary text-white shadow-md shadow-blue-500/10";
      } else {
        btn.className = "w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold transition-all text-slate-400 hover:text-white hover:bg-slate-800";
      }
    }
  });

  // Load Tab Specific Data
  if (tabName === "overview") {
    loadOverviewData();
  } else if (tabName === "manage") {
    loadTableData();
  }
}

// 6. Tab: STATISTICS OVERVIEW (ADMIN EXCLUSIVE & OPEN STATS)
function loadOverviewData() {
  const reports = getReports();
  const total = reports.length;
  const pending = reports.filter(r => r.status === "Menunggu Verifikasi").length;
  const processing = reports.filter(r => r.status === "Diproses" || r.status === "Diverifikasi").length;
  const resolved = reports.filter(r => r.status === "Selesai").length;

  document.getElementById("admin-stat-total").textContent = total;
  document.getElementById("admin-stat-pending").textContent = pending;
  document.getElementById("admin-stat-processing").textContent = processing;
  document.getElementById("admin-stat-resolved").textContent = resolved;

  // Render Sebaran Wilayah Terbanyak
  renderAdminRegionStats();

  // Render Sebaran Kategori Laporan
  renderAdminCategoryStats();

  // Render Antrean Verifikasi Baru
  renderAdminRecentQueue();
}

function renderAdminRegionStats() {
  const container = document.getElementById("admin-region-stats");
  if (!container) return;
  
  const regionStats = generateRegionStatistics();
  container.innerHTML = "";
  
  if (regionStats.length === 0) {
    container.innerHTML = `<div class="text-xs text-slate-400 py-6 text-center">Belum ada data wilayah.</div>`;
    return;
  }

  const maxCount = regionStats[0]?.count || 1;

  regionStats.slice(0, 5).forEach((item, index) => {
    const percentage = (item.count / maxCount) * 100;
    let badgeColor = "bg-primary";
    
    if (index === 0) badgeColor = "bg-rose-500";
    else if (index === 1) badgeColor = "bg-amber-500";
    else if (index === 2) badgeColor = "bg-blue-500";

    const div = document.createElement("div");
    div.className = "space-y-1.5";
    div.innerHTML = `
      <div class="flex justify-between items-center text-xs font-semibold text-slate-700">
        <span class="flex items-center gap-1.5">
          <span class="w-2.5 h-2.5 rounded-full ${badgeColor}"></span>
          ${item.name}
        </span>
        <span class="text-slate-500 font-bold">${item.count} Laporan</span>
      </div>
      <div class="w-full bg-slate-100 rounded-full h-2 overflow-hidden">
        <div class="${badgeColor} h-full rounded-full transition-all duration-700" style="width: ${percentage}%"></div>
      </div>
    `;
    container.appendChild(div);
  });
}

function renderAdminCategoryStats() {
  const container = document.getElementById("admin-category-stats");
  if (!container) return;

  const reports = getReports();
  const categoryCounts = {};
  
  reports.forEach(r => {
    categoryCounts[r.category] = (categoryCounts[r.category] || 0) + 1;
  });

  const categories = ["Infrastruktur", "Lingkungan", "Keamanan", "Pendidikan", "Kesehatan", "Pelayanan Publik"];
  
  container.innerHTML = "";

  categories.forEach(cat => {
    const count = categoryCounts[cat] || 0;
    const totalReports = reports.length || 1;
    const percentage = (count / totalReports) * 100;

    const div = document.createElement("div");
    div.className = "space-y-1.5";
    div.innerHTML = `
      <div class="flex justify-between items-center text-xs font-semibold text-slate-700">
        <span>${cat}</span>
        <span class="text-slate-400 font-bold text-[10px]">${count} Aduan (${Math.round(percentage)}%)</span>
      </div>
      <div class="w-full bg-slate-100 rounded-full h-1.5 overflow-hidden">
        <div class="bg-indigo-600 h-full rounded-full transition-all" style="width: ${percentage}%"></div>
      </div>
    `;
    container.appendChild(div);
  });
}

function renderAdminRecentQueue() {
  const container = document.getElementById("admin-recent-queue");
  if (!container) return;

  const reports = getReports();
  const pendingReports = reports
    .filter(r => r.status === "Menunggu Verifikasi")
    .sort((a, b) => new Date(b.date) - new Date(a.date));

  container.innerHTML = "";

  if (pendingReports.length === 0) {
    container.innerHTML = `
      <div class="text-center py-8 text-xs text-slate-400 border border-dashed border-slate-200 rounded-2xl">
        🎉 Seluruh antrean laporan telah diverifikasi!
      </div>
    `;
    return;
  }

  pendingReports.slice(0, 3).forEach(rep => {
    const div = document.createElement("div");
    div.className = "p-3 bg-slate-50 border border-slate-150 rounded-xl hover:border-slate-350 transition-all flex items-center justify-between cursor-pointer";
    div.onclick = () => viewReportDetail(rep.id);
    div.innerHTML = `
      <div class="overflow-hidden flex-grow space-y-0.5">
        <div class="flex items-center gap-2">
          <span class="text-[9px] font-extrabold text-slate-400">${rep.id}</span>
          <span class="text-[9px] font-bold bg-amber-50 text-amber-700 px-1.5 py-0.5 rounded">${rep.category}</span>
        </div>
        <h4 class="text-xs font-bold text-slate-800 truncate">${rep.title}</h4>
        <div class="text-[10px] text-slate-400 font-medium">Oleh: ${rep.authorName}</div>
      </div>
      <button class="ml-4 py-1.5 px-3 bg-primary text-white text-[10px] font-bold rounded-lg hover:bg-blue-700 transition-colors">
        Tinjau
      </button>
    `;
    container.appendChild(div);
  });
}

// 7. Tab: KELOLA LAPORAN (TABLE LOGIC)
const adminSearchInput = document.getElementById("admin-search-input");
const adminStatusFilter = document.getElementById("admin-status-filter");

if (adminSearchInput) adminSearchInput.addEventListener("keyup", loadTableData);
if (adminStatusFilter) adminStatusFilter.addEventListener("change", loadTableData);

function loadTableData() {
  const reports = getReports();
  const query = adminSearchInput ? adminSearchInput.value.toLowerCase() : "";
  const statusVal = adminStatusFilter ? adminStatusFilter.value : "Semua";

  // Filter
  const filtered = reports.filter(r => {
    const matchesSearch = r.id.toLowerCase().includes(query) || r.title.toLowerCase().includes(query) || r.authorName.toLowerCase().includes(query);
    const matchesStatus = statusVal === "Semua" || r.status === statusVal;
    return matchesSearch && matchesStatus;
  });

  // Sort by date (descending)
  filtered.sort((a, b) => new Date(b.date) - new Date(a.date));

  renderReportsTable(filtered);
}

function renderReportsTable(reports) {
  const tableBody = document.getElementById("admin-reports-table-body");
  const emptyState = document.getElementById("admin-table-empty");

  tableBody.innerHTML = "";
  
  if (reports.length === 0) {
    emptyState.classList.remove("hidden");
    return;
  }
  emptyState.classList.add("hidden");

  reports.forEach(r => {
    const badgeClass = getStatusBadgeClass(r.status);
    const tr = document.createElement("tr");
    tr.className = "hover:bg-slate-50/50 transition-colors";
    tr.innerHTML = `
      <td class="px-6 py-4">
        <div class="font-bold text-slate-800 text-xs">${r.id}</div>
        <div class="text-[10px] text-slate-400 mt-0.5">Oleh: ${r.authorName}</div>
      </td>
      <td class="px-6 py-4 max-w-xs">
        <div class="font-bold text-slate-850 truncate text-xs">${r.title}</div>
        <div class="text-[10px] text-slate-400 truncate mt-0.5">${r.description}</div>
      </td>
      <td class="px-6 py-4">
        <div class="text-slate-800 text-[10px] font-bold">${r.category}</div>
        <div class="text-[10px] text-slate-400 mt-0.5">${extractRegion(r.location)}</div>
      </td>
      <td class="px-6 py-4 text-slate-500 font-semibold">${formatDate(r.date)}</td>
      <td class="px-6 py-4">
        <span class="px-2 py-0.5 rounded-lg text-[9px] font-bold border ${badgeClass}">
          ${r.status}
        </span>
      </td>
      <td class="px-6 py-4 text-center">
        <button onclick="viewReportDetail('${r.id}')" class="py-1.5 px-3 bg-slate-100 border border-slate-200 text-slate-700 hover:bg-slate-200 rounded-lg text-[10px] font-bold transition-all">
          Kelola
        </button>
      </td>
    `;
    tableBody.appendChild(tr);
  });
}

// 8. Tab: DETAIL & UPDATE STATUS PANEL
const updateForm = document.getElementById("update-status-form");
const updateAlert = document.getElementById("update-alert");
const updateStatusSelect = document.getElementById("update-status-select");
const updateNoteTextArea = document.getElementById("update-note");

function viewReportDetail(id) {
  activeReportId = id;
  const reports = getReports();
  const report = reports.find(r => r.id === id);
  if (!report) return;

  // Swap to details tab
  switchTab("detail");

  // Load details
  document.getElementById("detail-nav-id").textContent = `Validasi Laporan: ${report.id}`;
  document.getElementById("detail-photo").src = report.photo;
  
  const statusBadge = document.getElementById("detail-status");
  statusBadge.className = `px-2.5 py-1 rounded-lg border text-[10px] font-bold ${getStatusBadgeClass(report.status)}`;
  statusBadge.textContent = report.status;

  document.getElementById("detail-location").textContent = report.location;
  document.getElementById("detail-date").textContent = formatDate(report.date);
  document.getElementById("detail-title").textContent = report.title;
  document.getElementById("detail-author").textContent = report.authorName;
  document.getElementById("detail-description").textContent = report.description;

  // Set default values in update form
  updateStatusSelect.value = report.status;
  updateNoteTextArea.value = ""; // Clear notes
  updateAlert.classList.add("hidden");

  // Render miniature timeline log
  renderDetailTimeline(report);
}

function renderDetailTimeline(report) {
  const container = document.getElementById("detail-timeline-container");
  container.innerHTML = "";

  const reversedTimeline = [...report.timeline].reverse();

  reversedTimeline.forEach((step, idx) => {
    let indicatorColor = "bg-slate-300 ring-slate-100";
    let isCurrent = idx === 0;

    if (step.status === "Menunggu Verifikasi") {
      indicatorColor = isCurrent ? "bg-amber-500 ring-amber-100 pulse-dot" : "bg-amber-400 ring-amber-50";
    } else if (step.status === "Diverifikasi") {
      indicatorColor = isCurrent ? "bg-blue-500 ring-blue-100 pulse-dot" : "bg-blue-400 ring-blue-50";
    } else if (step.status === "Diproses") {
      indicatorColor = isCurrent ? "bg-indigo-500 ring-indigo-100 pulse-dot" : "bg-indigo-400 ring-indigo-50";
    } else if (step.status === "Selesai") {
      indicatorColor = isCurrent ? "bg-emerald-500 ring-emerald-100 pulse-dot" : "bg-emerald-400 ring-emerald-50";
    } else if (step.status === "Ditolak") {
      indicatorColor = isCurrent ? "bg-rose-500 ring-rose-100 pulse-dot" : "bg-rose-400 ring-rose-50";
    }

    const item = document.createElement("div");
    item.className = "relative pl-5";
    item.innerHTML = `
      <span class="absolute left-[-20px] top-1 flex h-3.5 w-3.5 items-center justify-center rounded-full ring-4 ${indicatorColor} z-10"></span>
      <div>
        <div class="flex justify-between items-center gap-2">
          <span class="font-bold text-slate-800">${step.status}</span>
          <span class="text-slate-400 font-semibold text-[8px]">${step.date.split(" pukul ")[0]}</span>
        </div>
        <p class="text-slate-500 mt-0.5 leading-relaxed text-[9px]">${step.note}</p>
      </div>
    `;
    container.appendChild(item);
  });
}

// Update status submit handling
if (updateForm) {
  updateForm.addEventListener("submit", (e) => {
    e.preventDefault();

    const newStatus = updateStatusSelect.value;
    const note = updateNoteTextArea.value;

    const reports = getReports();
    const reportIndex = reports.findIndex(r => r.id === activeReportId);

    if (reportIndex !== -1) {
      const now = new Date();
      const formattedDate = now.toISOString().split('T')[0];
      const formattedTime = String(now.getHours()).padStart(2, '0') + ":" + String(now.getMinutes()).padStart(2, '0');

      // Append timeline step
      reports[reportIndex].status = newStatus;
      reports[reportIndex].timeline.push({
        status: newStatus,
        date: `${formattedDate} pukul ${formattedTime}`,
        note: note
      });

      saveReports(reports);

      // Display alert
      updateAlert.className = "p-3 rounded-xl border text-[11px] font-medium bg-emerald-50 border-emerald-200 text-emerald-800 block";
      updateAlert.textContent = "Status laporan berhasil diperbarui!";

      // Reload detail layout
      viewReportDetail(activeReportId);

      // Return to manage tab after delay
      setTimeout(() => {
        updateAlert.classList.add("hidden");
        switchTab("manage");
      }, 1000);
    }
  });
}

// Start Admin
initAdmin();
