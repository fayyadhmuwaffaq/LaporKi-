// LaporKi' - Global Application Engine & LocalStorage Simulation

// 1. Initial Data Configuration (Makassar Inspired)
const INITIAL_USERS = [
  {
    id: "u-1",
    name: "Fayyadh Muwaffaq",
    email: "mahasiswa@gmail.com",
    phone: "081234567890",
    password: "user123",
    role: "user",
    avatar: "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&q=80&w=120"
  },
  {
    id: "u-admin",
    name: "Petugas Admin LaporKi'",
    email: "admin@laporki.go.id",
    phone: "081122334455",
    password: "admin123",
    role: "admin",
    avatar: "https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?auto=format&fit=crop&q=80&w=120"
  }
];

const INITIAL_REPORTS = [
  {
    id: "REP-2026-001",
    userId: "u-1",
    authorName: "Fayyadh Muwaffaq",
    title: "Jalan Berlubang Parah di Depan Pintu Satu Kampus",
    category: "Infrastruktur",
    location: "Kecamatan Tamalate, Jalan Pintu Satu Unhas",
    date: "2026-05-25",
    description: "Lubang jalan sangat besar dan membahayakan pengendara motor, terutama saat hujan genangan air menutupi lubang tersebut. Sudah beberapa kali terjadi kecelakaan ringan.",
    photo: "https://images.unsplash.com/photo-1515162305285-0293e4767cc2?auto=format&fit=crop&q=80&w=600",
    status: "Diproses",
    timeline: [
      { status: "Menunggu Verifikasi", date: "2026-05-25 09:00", note: "Laporan berhasil dikirim oleh warga." },
      { status: "Diverifikasi", date: "2026-05-25 14:30", note: "Laporan diverifikasi oleh admin LaporKi'." },
      { status: "Diproses", date: "2026-05-26 10:00", note: "Petugas Dinas PU dikerahkan ke lokasi untuk peninjauan teknis." }
    ]
  },
  {
    id: "REP-2026-002",
    userId: "u-2",
    authorName: "Andi Saputra",
    title: "Penumpukan Sampah Liar Menumpuk di Bahu Jalan",
    category: "Lingkungan",
    location: "Kecamatan Panakkukang, Jalan Pengayoman",
    date: "2026-05-26",
    description: "Tumpukan sampah plastik dan limbah rumah tangga mengeluarkan bau busuk yang menyengat karena tidak diangkut selama satu minggu. Mengganggu pejalan kaki dan merusak pemandangan toko.",
    photo: "https://images.unsplash.com/photo-1611284446314-60a58ac0deb9?auto=format&fit=crop&q=80&w=600",
    status: "Selesai",
    timeline: [
      { status: "Menunggu Verifikasi", date: "2026-05-26 08:15", note: "Laporan dibuat." },
      { status: "Diverifikasi", date: "2026-05-26 11:00", note: "Laporan valid dan diteruskan ke Dinas Kebersihan." },
      { status: "Diproses", date: "2026-05-27 09:00", note: "Truk kebersihan dikerahkan untuk membersihkan tumpukan sampah." },
      { status: "Selesai", date: "2026-05-27 15:30", note: "Sampah telah diangkut bersih dan dipasang papan larangan membuang sampah." }
    ]
  },
  {
    id: "REP-2026-003",
    userId: "u-3",
    authorName: "Rani Wijaya",
    title: "Pohon Pelindung Jalan Rawan Tumbang",
    category: "Infrastruktur",
    location: "Kecamatan Rappocini, Jalan Hertasning",
    date: "2026-05-28",
    description: "Pohon besar di samping halte bus sudah miring sekitar 45 derajat akibat diterpa angin kencang minggu lalu. Akar pohon mulai terangkat dan rawan tumbang menimpa halte atau kabel listrik.",
    photo: "https://images.unsplash.com/photo-1542273917363-3b1817f69a2d?auto=format&fit=crop&q=80&w=600",
    status: "Menunggu Verifikasi",
    timeline: [
      { status: "Menunggu Verifikasi", date: "2026-05-28 16:45", note: "Laporan terkirim. Menunggu verifikasi berkas oleh administrator." }
    ]
  },
  {
    id: "REP-2026-004",
    userId: "u-4",
    authorName: "Budi Santoso",
    title: "Aktivitas Balap Liar Tengah Malam Meresahkan Warga",
    category: "Keamanan",
    location: "Kecamatan Rappocini, Jalan AP Pettarani",
    date: "2026-05-29",
    description: "Setiap malam akhir pekan sekitar jam 01:00-03:00 subuh, sekelompok remaja melakukan balap liar tanpa helm dan menggunakan knalpot brong yang sangat bising mengganggu istirahat warga.",
    photo: "https://images.unsplash.com/photo-1568605117036-5fe5e7bab0b7?auto=format&fit=crop&q=80&w=600",
    status: "Diproses",
    timeline: [
      { status: "Menunggu Verifikasi", date: "2026-05-29 02:00", note: "Laporan darurat malam hari dikirim." },
      { status: "Diverifikasi", date: "2026-05-29 08:30", note: "Laporan diteruskan ke Polrestabes setempat." },
      { status: "Diproses", date: "2026-05-30 22:00", note: "Patroli kepolisian ditingkatkan di area Pettarani pada jam rawan." }
    ]
  },
  {
    id: "REP-2026-005",
    userId: "u-5",
    authorName: "Siti Rahma",
    title: "Lampu Penerangan Jalan Umum (PJU) Padam",
    category: "Infrastruktur",
    location: "Kecamatan Tamalate, Jalan Alauddin",
    date: "2026-05-29",
    description: "Terdapat 3 tiang lampu jalan berturut-turut yang mati total di dekat pertigaan. Kondisi jalan menjadi sangat gelap gulita di malam hari, rawan begal dan kecelakaan.",
    photo: "https://images.unsplash.com/photo-1517457373958-b7bdd4587205?auto=format&fit=crop&q=80&w=600",
    status: "Menunggu Verifikasi",
    timeline: [
      { status: "Menunggu Verifikasi", date: "2026-05-29 20:10", note: "Laporan diajukan oleh warga." }
    ]
  },
  {
    id: "REP-2026-006",
    userId: "u-6",
    authorName: "Rian Hidayat",
    title: "Genangan Air Parah di Depan Sekolah",
    category: "Lingkungan",
    location: "Kecamatan Manggala, Jalan Antang Raya",
    date: "2026-05-30",
    description: "Setiap hujan turun walau hanya 30 menit, jalan di depan SD Antang selalu tergenang air setinggi lutut orang dewasa akibat saluran air tersumbat sedimen pasir dan sampah.",
    photo: "https://images.unsplash.com/photo-1534274988757-a28bf1a57c17?auto=format&fit=crop&q=80&w=600",
    status: "Menunggu Verifikasi",
    timeline: [
      { status: "Menunggu Verifikasi", date: "2026-05-30 11:30", note: "Laporan terdaftar di sistem LaporKi'." }
    ]
  }
];

// Initialize LocalStorage Data
function initDatabase() {
  if (!localStorage.getItem("laporki_users")) {
    localStorage.setItem("laporki_users", JSON.stringify(INITIAL_USERS));
  }
  if (!localStorage.getItem("laporki_reports")) {
    localStorage.setItem("laporki_reports", JSON.stringify(INITIAL_REPORTS));
  }
}

initDatabase();

// 2. Data Access Helpers
function getUsers() {
  return JSON.parse(localStorage.getItem("laporki_users")) || [];
}

function saveUsers(users) {
  localStorage.setItem("laporki_users", JSON.stringify(users));
}

function getReports() {
  return JSON.parse(localStorage.getItem("laporki_reports")) || [];
}

function saveReports(reports) {
  localStorage.setItem("laporki_reports", JSON.stringify(reports));
}

// 3. User Session Management
function getCurrentUser() {
  const userJson = localStorage.getItem("laporki_current_user");
  return userJson ? JSON.parse(userJson) : null;
}

function setCurrentUser(user) {
  if (user) {
    localStorage.setItem("laporki_current_user", JSON.stringify(user));
  } else {
    localStorage.removeItem("laporki_current_user");
  }
}

function logout() {
  setCurrentUser(null);
  window.location.href = "login.html";
}

// 4. Utility Formatting & Shared Functions
function formatDate(dateString, includeTime = false) {
  if (!dateString) return "-";
  const date = new Date(dateString);
  if (isNaN(date.getTime())) return dateString; // Return as-is if parsing fails (e.g. custom date formats)
  
  const months = ["Januari", "Februari", "Maret", "April", "Mei", "Juni", "Juli", "Agustus", "September", "Oktober", "November", "Desember"];
  const day = String(date.getDate()).padStart(2, '0');
  const month = months[date.getMonth()];
  const year = date.getFullYear();
  
  let formatted = `${day} ${month} ${year}`;
  
  if (includeTime) {
    const hours = String(date.getHours()).padStart(2, '0');
    const minutes = String(date.getMinutes()).padStart(2, '0');
    formatted += ` pukul ${hours}:${minutes}`;
  }
  
  return formatted;
}

function getStatusBadgeClass(status) {
  switch (status) {
    case "Menunggu Verifikasi":
      return "bg-amber-100 text-amber-800 border-amber-200";
    case "Diverifikasi":
      return "bg-blue-100 text-blue-800 border-blue-200";
    case "Diproses":
      return "bg-indigo-100 text-indigo-800 border-indigo-200";
    case "Selesai":
      return "bg-emerald-100 text-emerald-800 border-emerald-200";
    case "Ditolak":
      return "bg-rose-100 text-rose-800 border-rose-200";
    default:
      return "bg-slate-100 text-slate-800 border-slate-200";
  }
}

// Extract Kecamatan/Region from location string
function extractRegion(locationString) {
  if (!locationString) return "Umum";
  const parts = locationString.split(",");
  for (let part of parts) {
    if (part.toLowerCase().includes("kecamatan")) {
      return part.trim();
    }
  }
  return "Kecamatan Tamalate"; // Default fallback
}

// 5. Statistics Generator
function generateRegionStatistics() {
  const reports = getReports();
  const stats = {};
  
  reports.forEach(report => {
    const region = extractRegion(report.location);
    stats[region] = (stats[region] || 0) + 1;
  });
  
  // Convert to sorted array
  return Object.keys(stats)
    .map(name => ({ name, count: stats[name] }))
    .sort((a, b) => b.count - a.count);
}
