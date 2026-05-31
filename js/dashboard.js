// LaporKi' - Warga Dashboard Controller

// 1. Auth Guard
checkAuth("user");

// 2. Global State
let currentTab = "overview";
const currentUser = getCurrentUser();
let uploadedPhotoBase64 = "";

// Pagination State
let currentPage = 1;
const itemsPerPage = 6;
let filteredReports = [];

// DOM Elements
const welcomeTitle = document.getElementById("welcome-title");
const currentDateSpan = document.getElementById("current-date");
const userAvatar = document.getElementById("user-avatar");
const userName = document.getElementById("user-name");
const userRole = document.getElementById("user-role");

const mobileMenuBtn = document.getElementById("mobile-menu-btn");
const sidebar = document.getElementById("sidebar");
const overlay = document.getElementById("sidebar-overlay");

// 3. Inisialisasi Tampilan Awal
function initDashboard() {
  if (currentUser) {
    welcomeTitle.textContent = `Halo, ${currentUser.name}!`;
    userName.textContent = currentUser.name;
    userAvatar.src = currentUser.avatar;
    userRole.textContent = "Warga Pelapor";
  }
  
  // Set Hari Ini
  const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
  currentDateSpan.textContent = new Date().toLocaleDateString('id-ID', options);
  
  // Default Tab
  switchTab("overview");
  
  // Setup default date for form
  const dateInput = document.getElementById("report-date");
  if (dateInput) {
    const today = new Date().toISOString().split('T')[0];
    dateInput.value = today;
    dateInput.max = today; // Can't report future issues
  }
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
  const tabs = ["overview", "create", "history", "profile", "detail"];
  tabs.forEach(t => {
    const btn = document.getElementById(`tab-btn-${t}`);
    if (btn) {
      if (t === tabName || (t === "history" && tabName === "detail")) {
        btn.className = "w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-bold bg-primary text-white shadow-md shadow-blue-500/10";
      } else {
        btn.className = "w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold transition-all text-slate-500 hover:text-primary hover:bg-slate-50";
      }
    }
  });

  // Load Tab Specific Data
  if (tabName === "overview") {
    loadOverviewData();
  } else if (tabName === "history") {
    currentPage = 1;
    loadHistoryData();
  } else if (tabName === "profile") {
    loadProfileForm();
  }
}

// 6. Tab: OVERVIEW DATA & REGION STATS
function loadOverviewData() {
  const reports = getReports();
  // Filter only current user's reports
  const userReports = reports.filter(r => r.userId === currentUser.id);

  const total = userReports.length;
  const pending = userReports.filter(r => r.status === "Menunggu Verifikasi").length;
  const processing = userReports.filter(r => r.status === "Diproses" || r.status === "Diverifikasi").length;
  const resolved = userReports.filter(r => r.status === "Selesai").length;

  document.getElementById("user-stat-total").textContent = total;
  document.getElementById("user-stat-pending").textContent = pending;
  document.getElementById("user-stat-processing").textContent = processing;
  document.getElementById("user-stat-resolved").textContent = resolved;

  // Open Statistics: Sebaran daerah paling banyak dilaporkan (Sifatnya Publik/Seluruh Kota)
  renderRegionOverviewStats();

  // Render recent activities (last 3 timeline updates across user's reports)
  renderRecentUserActivities(userReports);
}

function renderRegionOverviewStats() {
  const container = document.getElementById("overview-region-stats");
  if (!container) return;
  
  const regionStats = generateRegionStatistics();
  container.innerHTML = "";
  
  if (regionStats.length === 0) {
    container.innerHTML = `<div class="text-xs text-slate-400 py-6 text-center">Belum ada data wilayah.</div>`;
    return;
  }

  const maxCount = regionStats[0]?.count || 1;

  // Render up to 5 regions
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

function renderRecentUserActivities(userReports) {
  const container = document.getElementById("recent-activities-list");
  if (!container) return;
  
  container.innerHTML = "";

  // Compile all activities/timeline steps from user's reports
  let activities = [];
  userReports.forEach(r => {
    r.timeline.forEach(step => {
      activities.push({
        reportId: r.id,
        reportTitle: r.title,
        status: step.status,
        date: step.date,
        note: step.note
      });
    });
  });

  // Sort activities newest first
  activities.sort((a, b) => new Date(b.date.replace(" pukul", "")) - new Date(a.date.replace(" pukul", "")));

  if (activities.length === 0) {
    container.innerHTML = `
      <div class="text-center py-6 text-xs text-slate-400">
        Belum ada riwayat aktivitas penanganan laporan.
      </div>
    `;
    return;
  }

  // Show top 3 recent activities
  activities.slice(0, 3).forEach(act => {
    let icon = "🔔";
    let iconBg = "bg-blue-50 text-blue-600";
    
    if (act.status === "Selesai") {
      icon = "✅";
      iconBg = "bg-emerald-50 text-emerald-600";
    } else if (act.status === "Diproses") {
      icon = "⚙️";
      iconBg = "bg-indigo-50 text-indigo-600";
    } else if (act.status === "Ditolak") {
      icon = "❌";
      iconBg = "bg-rose-50 text-rose-600";
    }

    const div = document.createElement("div");
    div.className = "flex gap-4 p-3.5 bg-slate-50 border border-slate-100 rounded-xl hover:border-slate-200 transition-all cursor-pointer";
    div.onclick = () => viewReportDetail(act.reportId);
    div.innerHTML = `
      <div class="w-10 h-10 rounded-xl ${iconBg} flex-shrink-0 flex items-center justify-center text-base">${icon}</div>
      <div class="overflow-hidden flex-grow space-y-1">
        <div class="flex justify-between items-center">
          <span class="text-[10px] font-extrabold text-slate-400">${act.reportId}</span>
          <span class="text-[9px] text-slate-400 font-medium">${act.date}</span>
        </div>
        <h4 class="text-xs font-bold text-slate-800 truncate">${act.reportTitle}</h4>
        <p class="text-[10px] text-slate-500 font-medium">${act.note}</p>
      </div>
    `;
    container.appendChild(div);
  });
}

// 7. Tab: CREATE REPORT & UPLOAD IMAGE BASE64
const fileInput = document.getElementById("report-photo");
const dropZone = document.getElementById("photo-drop-zone");
const uploadPrompt = document.getElementById("upload-prompt");
const uploadPreview = document.getElementById("upload-preview");
const imgPreview = document.getElementById("img-preview");
const btnRemovePhoto = document.getElementById("btn-remove-photo");

if (fileInput) {
  fileInput.addEventListener("change", (e) => {
    handlePhotoSelection(e.target.files[0]);
  });
}

if (btnRemovePhoto) {
  btnRemovePhoto.addEventListener("click", (e) => {
    e.stopPropagation();
    e.preventDefault();
    resetPhotoUpload();
  });
}

function handlePhotoSelection(file) {
  if (!file) return;
  
  if (file.size > 2 * 1024 * 1024) {
    alert("Ukuran gambar maksimal 2MB!");
    resetPhotoUpload();
    return;
  }

  const reader = new FileReader();
  reader.onload = (e) => {
    uploadedPhotoBase64 = e.target.result;
    imgPreview.src = uploadedPhotoBase64;
    uploadPrompt.classList.add("hidden");
    uploadPreview.classList.remove("hidden");
    fileInput.required = false; // Photo uploaded successfully
  };
  reader.readAsDataURL(file);
}

function resetPhotoUpload() {
  fileInput.value = "";
  uploadedPhotoBase64 = "";
  imgPreview.src = "";
  uploadPrompt.classList.remove("hidden");
  uploadPreview.classList.add("hidden");
  fileInput.required = true;
}

// Draft and submit handling
const btnSaveDraft = document.getElementById("btn-save-draft");
const createForm = document.getElementById("create-report-form");
const createAlert = document.getElementById("create-alert");

if (btnSaveDraft) {
  btnSaveDraft.addEventListener("click", () => {
    createAlert.className = "p-3.5 rounded-xl border text-sm font-medium bg-blue-50 border-blue-200 text-blue-800 block";
    createAlert.textContent = "Draf laporan berhasil disimpan secara lokal!";
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

if (createForm) {
  createForm.addEventListener("submit", (e) => {
    e.preventDefault();
    
    const title = document.getElementById("report-title").value;
    const category = document.getElementById("report-category").value;
    const date = document.getElementById("report-date").value;
    const region = document.getElementById("report-location-region").value;
    const detail = document.getElementById("report-location-detail").value;
    const description = document.getElementById("report-description").value;

    if (!uploadedPhotoBase64) {
      createAlert.className = "p-3.5 rounded-xl border text-sm font-medium bg-rose-50 border-rose-200 text-rose-800 block";
      createAlert.textContent = "Mohon unggah bukti foto terlebih dahulu!";
      return;
    }

    const reports = getReports();
    
    // Create new sequential ID
    const year = new Date(date).getFullYear();
    const countStr = String(reports.length + 1).padStart(3, '0');
    const reportId = `REP-${year}-${countStr}`;

    const now = new Date();
    const formattedNowDate = now.toISOString().split('T')[0];
    const formattedNowTime = String(now.getHours()).padStart(2, '0') + ":" + String(now.getMinutes()).padStart(2, '0');

    const newReport = {
      id: reportId,
      userId: currentUser.id,
      authorName: currentUser.name,
      title,
      category,
      location: `${region}, ${detail}`,
      date,
      description,
      photo: uploadedPhotoBase64,
      status: "Menunggu Verifikasi",
      timeline: [
        {
          status: "Menunggu Verifikasi",
          date: `${formattedNowDate} pukul ${formattedNowTime}`,
          note: "Laporan berhasil diajukan oleh warga melalui sistem LaporKi'."
        }
      ]
    };

    reports.push(newReport);
    saveReports(reports);
    
    // Reset form
    createForm.reset();
    resetPhotoUpload();
    
    createAlert.className = "p-3.5 rounded-xl border text-sm font-medium bg-emerald-50 border-emerald-200 text-emerald-800 block";
    createAlert.textContent = "Laporan Anda berhasil dikirim! Mengarahkan ke Riwayat Laporan...";
    
    window.scrollTo({ top: 0, behavior: 'smooth' });

    setTimeout(() => {
      createAlert.classList.add("hidden");
      switchTab("history");
    }, 1500);
  });
}

// 8. Tab: HISTORY REPORT SEARCH & FILTER
const searchInput = document.getElementById("search-input");
const statusFilter = document.getElementById("status-filter");
const prevPageBtn = document.getElementById("btn-prev-page");
const nextPageBtn = document.getElementById("btn-next-page");

if (searchInput) searchInput.addEventListener("keyup", loadHistoryData);
if (statusFilter) statusFilter.addEventListener("change", loadHistoryData);
if (prevPageBtn) prevPageBtn.addEventListener("click", () => { currentPage--; loadHistoryData(); });
if (nextPageBtn) nextPageBtn.addEventListener("click", () => { currentPage++; loadHistoryData(); });

function loadHistoryData() {
  const reports = getReports();
  // Filter for user
  const userReports = reports.filter(r => r.userId === currentUser.id);

  const query = searchInput ? searchInput.value.toLowerCase() : "";
  const filterVal = statusFilter ? statusFilter.value : "Semua";

  // Filter based on search & state status dropdown
  filteredReports = userReports.filter(r => {
    const matchesSearch = r.title.toLowerCase().includes(query) || r.description.toLowerCase().includes(query);
    const matchesStatus = filterVal === "Semua" || r.status === filterVal;
    return matchesSearch && matchesStatus;
  });

  // Sort by date descending
  filteredReports.sort((a, b) => new Date(b.date) - new Date(a.date));

  // Paginate items
  const totalItems = filteredReports.length;
  const totalPages = Math.ceil(totalItems / itemsPerPage) || 1;
  
  if (currentPage > totalPages) currentPage = totalPages;
  if (currentPage < 1) currentPage = 1;

  const startIdx = (currentPage - 1) * itemsPerPage;
  const endIdx = startIdx + itemsPerPage;
  const paginatedItems = filteredReports.slice(startIdx, endIdx);

  renderHistoryGrid(paginatedItems);
  updatePaginationControls(startIdx + 1, Math.min(endIdx, totalItems), totalItems);
}

function renderHistoryGrid(items) {
  const grid = document.getElementById("history-reports-grid");
  const emptyState = document.getElementById("history-empty-state");
  
  grid.innerHTML = "";
  
  if (items.length === 0) {
    grid.classList.add("hidden");
    emptyState.classList.remove("hidden");
    return;
  }
  
  grid.classList.remove("hidden");
  emptyState.classList.add("hidden");

  items.forEach(report => {
    const badgeClass = getStatusBadgeClass(report.status);
    const div = document.createElement("div");
    div.className = "bg-white border border-slate-150 rounded-2xl overflow-hidden hover:shadow-lg transition-all duration-200 cursor-pointer flex flex-col justify-between h-full";
    div.onclick = () => viewReportDetail(report.id);
    
    div.innerHTML = `
      <div class="relative h-40 bg-slate-100 overflow-hidden">
        <img src="${report.photo}" alt="${report.title}" class="w-full h-full object-cover">
        <span class="absolute top-3 left-3 px-2.5 py-1 rounded-lg text-[9px] font-bold border shadow-sm ${badgeClass}">
          ${report.status}
        </span>
      </div>
      <div class="p-5 flex-grow flex flex-col justify-between space-y-4">
        <div class="space-y-1.5">
          <div class="flex justify-between items-center text-[9px] font-semibold text-slate-400">
            <span>${report.category}</span>
            <span>${formatDate(report.date)}</span>
          </div>
          <h4 class="font-poppins font-bold text-sm text-slate-800 line-clamp-1 leading-snug">${report.title}</h4>
          <p class="text-slate-500 text-xs line-clamp-2 leading-relaxed">${report.description}</p>
        </div>
        <div class="border-t border-slate-100 pt-3 flex justify-between items-center text-[10px] font-semibold text-slate-500">
          <span>📍 ${extractRegion(report.location)}</span>
          <span class="text-primary font-bold">Rincian &rarr;</span>
        </div>
      </div>
    `;
    grid.appendChild(div);
  });
}

function updatePaginationControls(showingStart, showingEnd, total) {
  const showingSpan = document.getElementById("paginated-showing");
  const totalSpan = document.getElementById("paginated-total");
  const paginationDiv = document.getElementById("pagination-controls");

  if (total === 0) {
    paginationDiv.classList.add("hidden");
    return;
  }
  paginationDiv.classList.remove("hidden");

  showingSpan.textContent = total > 0 ? `${showingStart}-${showingEnd}` : "0";
  totalSpan.textContent = total;

  prevPageBtn.disabled = currentPage === 1;
  nextPageBtn.disabled = currentPage >= Math.ceil(total / itemsPerPage);
}

// 9. Subtab: VIEW REPORT DETAIL & TIMELINE
function viewReportDetail(id) {
  const reports = getReports();
  const report = reports.find(r => r.id === id);
  if (!report) return;

  // Switch to detail view
  switchTab("detail");

  // Load details to page
  document.getElementById("detail-nav-category").textContent = report.category;
  document.getElementById("detail-nav-title").textContent = `ID Laporan: ${report.id}`;
  document.getElementById("detail-photo").src = report.photo;
  
  const statusBadge = document.getElementById("detail-status");
  statusBadge.className = `px-2.5 py-1 rounded-lg border text-[10px] font-bold ${getStatusBadgeClass(report.status)}`;
  statusBadge.textContent = report.status;

  document.getElementById("detail-location").textContent = report.location;
  document.getElementById("detail-date").textContent = formatDate(report.date);
  document.getElementById("detail-title").textContent = report.title;
  document.getElementById("detail-description").textContent = report.description;

  // Render Timeline
  const timelineContainer = document.getElementById("detail-timeline-container");
  timelineContainer.innerHTML = "";

  // Order steps newest first to display at the top
  const orderedSteps = [...report.timeline].reverse();

  orderedSteps.forEach((step, idx) => {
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
    item.className = "relative pl-6";
    item.innerHTML = `
      <!-- Timeline Node Indicator -->
      <span class="absolute left-[-21px] top-1.5 flex h-4 w-4 items-center justify-center rounded-full ring-4 ${indicatorColor} z-10"></span>
      <div>
        <div class="flex flex-wrap items-center justify-between gap-1.5">
          <h4 class="text-xs font-bold ${isCurrent ? 'text-slate-800' : 'text-slate-500'}">${step.status}</h4>
          <span class="text-[9px] font-semibold text-slate-400">${step.date}</span>
        </div>
        <p class="text-[10px] text-slate-500 leading-relaxed mt-1">${step.note}</p>
      </div>
    `;
    timelineContainer.appendChild(item);
  });
}

// 10. Tab: EDIT PROFILE DATA
const profileForm = document.getElementById("profile-edit-form");
const profileAlert = document.getElementById("profile-alert");

function loadProfileForm() {
  if (!currentUser) return;
  document.getElementById("profile-name").value = currentUser.name;
  document.getElementById("profile-email").value = currentUser.email;
  document.getElementById("profile-phone").value = currentUser.phone;
}

if (profileForm) {
  profileForm.addEventListener("submit", (e) => {
    e.preventDefault();
    
    const name = document.getElementById("profile-name").value;
    const phone = document.getElementById("profile-phone").value;

    const users = getUsers();
    const userIndex = users.findIndex(u => u.id === currentUser.id);

    if (userIndex !== -1) {
      users[userIndex].name = name;
      users[userIndex].phone = phone;
      saveUsers(users);

      // Update Session
      currentUser.name = name;
      currentUser.phone = phone;
      setCurrentUser(currentUser);

      // Refresh sidebar and welcome header
      welcomeTitle.textContent = `Halo, ${currentUser.name}!`;
      userName.textContent = currentUser.name;

      profileAlert.className = "p-3.5 rounded-xl border text-sm font-medium bg-emerald-50 border-emerald-200 text-emerald-800 block";
      profileAlert.textContent = "Data profil Anda berhasil diperbarui secara lokal!";
      
      window.scrollTo({ top: 0, behavior: 'smooth' });

      setTimeout(() => {
        profileAlert.classList.add("hidden");
      }, 3000);
    }
  });
}

// Start Dashboard
initDashboard();
