# LaporKi' - Product Requirement Document (PRD)

## Project Overview

### Product Name

LaporKi'

### Tagline

"LaporKi', Suara Ta' untuk Perubahan."

### Product Vision

LaporKi' adalah platform digital yang memudahkan masyarakat untuk menyampaikan laporan, keluhan, aspirasi, dan pengaduan terkait berbagai permasalahan di lingkungan sekitar secara cepat, transparan, dan mudah dipantau.

Platform ini dirancang untuk menjadi jembatan komunikasi antara masyarakat dan pihak yang berwenang melalui pengalaman pengguna yang sederhana, modern, dan mudah diakses melalui perangkat mobile maupun desktop.

### Project Objective

Proyek ini dibuat sebagai demonstrasi ide dan prototype antarmuka (Front-End) yang menunjukkan bagaimana proses pelaporan masyarakat dapat dilakukan secara digital dengan pengalaman pengguna yang lebih baik dibandingkan metode konvensional.

Tujuan utama:

* Menampilkan konsep sistem pelaporan masyarakat modern.
* Menunjukkan alur pelaporan yang mudah dipahami.
* Memvisualisasikan proses tracking laporan secara transparan.
* Menjadi dasar pengembangan produk nyata di masa mendatang.

---

# Problem Statement

Saat ini masyarakat sering mengalami beberapa kendala ketika ingin melaporkan suatu masalah:

* Tidak mengetahui instansi yang tepat untuk menerima laporan.
* Proses pelaporan yang rumit dan memakan waktu.
* Sulit memantau perkembangan laporan yang telah dikirim.
* Kurangnya transparansi terhadap tindak lanjut laporan.
* Tidak adanya platform terpusat yang mudah digunakan.

---

# Proposed Solution

LaporKi' menyediakan platform terintegrasi yang memungkinkan pengguna:

* Membuat laporan secara online.
* Menambahkan foto sebagai bukti.
* Menentukan kategori laporan.
* Menentukan lokasi kejadian.
* Memantau status laporan secara real-time.
* Melihat riwayat laporan yang pernah dibuat.
* Mendapatkan informasi perkembangan laporan secara transparan.

---

# Target Users

## Primary Users

### Mahasiswa

Mahasiswa yang ingin melaporkan fasilitas umum, infrastruktur, atau layanan publik yang bermasalah.

### Pelajar

Pelajar yang ingin berpartisipasi dalam pembangunan lingkungan melalui pelaporan digital.

### Masyarakat Umum

Warga yang ingin menyampaikan keluhan atau aspirasi kepada pihak terkait.

---

## Secondary Users

### Admin

Petugas yang bertugas memverifikasi dan mengelola laporan.

### Instansi Terkait

Pihak yang bertanggung jawab menindaklanjuti laporan masyarakat.

---

# Unique Selling Point (USP)

Beberapa nilai unik yang membedakan LaporKi':

* Antarmuka modern dan mobile-first.
* Proses pelaporan yang sederhana.
* Tracking laporan yang transparan.
* Timeline perkembangan laporan.
* Statistik pelaporan yang mudah dipahami.
* Fitur peta laporan untuk visualisasi lokasi kejadian.
* Dukungan laporan anonim (opsional pada versi berikutnya).

---

# Product Scope

Karena proyek ini berfokus pada demonstrasi Front-End, seluruh data menggunakan dummy data dan simulasi tanpa implementasi backend.

---

# Features

## Landing Page

### Hero Section

Menampilkan:

* Judul utama aplikasi.
* Deskripsi singkat platform.
* Tombol "Buat Laporan".
* Tombol "Pelajari Lebih Lanjut".
* Ilustrasi pelaporan digital.

### Statistics Section

Menampilkan data simulasi:

* Total laporan.
* Laporan diproses.
* Laporan selesai.
* Pengguna aktif.

### Categories Section

Kategori laporan seperti:

* Infrastruktur
* Lingkungan
* Keamanan
* Pendidikan
* Kesehatan
* Pelayanan Publik

### How It Works

Langkah penggunaan:

1. Buat laporan.
2. Tunggu verifikasi.
3. Laporan diproses.
4. Masalah terselesaikan.

### Featured Reports

Menampilkan beberapa laporan terbaru sebagai contoh.

### FAQ

Pertanyaan yang sering diajukan.

### Footer

* Tentang Kami
* Kebijakan Privasi
* Kontak
* Media Sosial

---

# Authentication

## Login Page

Field:

* Email
* Password

Action:

* Login
* Lupa Password
* Daftar Akun

---

## Register Page

Field:

* Nama Lengkap
* Email
* Nomor Telepon
* Password
* Konfirmasi Password

Action:

* Daftar
* Login

---

# User Dashboard

## Dashboard Overview

Menampilkan:

* Total laporan.
* Laporan diproses.
* Laporan selesai.
* Laporan ditolak.

Komponen:

* Statistik Cards
* Grafik laporan
* Aktivitas terbaru

---

# Create Report Page

## Form Laporan

Field:

* Judul Laporan
* Kategori
* Lokasi Kejadian
* Tanggal Kejadian
* Deskripsi Laporan
* Upload Foto

Action:

* Simpan Draft
* Kirim Laporan

---

# Report Detail Page

Menampilkan:

* Informasi laporan.
* Foto laporan.
* Lokasi laporan.
* Status laporan.
* Timeline perkembangan.

Status:

* Menunggu Verifikasi
* Diverifikasi
* Diproses
* Selesai
* Ditolak

---

# Report History Page

Menampilkan:

* Daftar laporan pengguna.
* Filter berdasarkan status.
* Pencarian laporan.
* Pagination.

---

# User Profile

Menampilkan:

* Foto profil.
* Nama pengguna.
* Email.
* Nomor telepon.
* Riwayat aktivitas.

---

# Admin Dashboard

## Dashboard

Menampilkan:

* Total laporan masuk.
* Total laporan aktif.
* Total laporan selesai.
* Grafik laporan.

---

## Report Management

Menampilkan:

* Daftar laporan.
* Detail laporan.
* Status laporan.
* Tombol update status.

---

# User Flow

## User Flow Pelaporan

Landing Page

→ Login / Register

→ Dashboard

→ Buat Laporan

→ Upload Bukti

→ Submit Laporan

→ Menunggu Verifikasi

→ Diproses

→ Selesai

---

## Admin Flow

Login

→ Dashboard Admin

→ Daftar Laporan

→ Detail Laporan

→ Verifikasi

→ Update Status

→ Selesai

---

# Sitemap

/

├── Home

├── Tentang

├── FAQ

├── Login

├── Register

│

├── Dashboard

│ ├── Overview

│ ├── Buat Laporan

│ ├── Riwayat Laporan

│ ├── Detail Laporan

│ └── Profile

│

└── Admin

├── Dashboard

├── Kelola Laporan

└── Detail Laporan

---

# Design Direction

## Design Style

* Modern
* Clean
* Mobile First
* Government Service Inspired
* Accessible

---

## Color Palette

Primary Color:
#2563EB

Success:
#22C55E

Warning:
#F59E0B

Danger:
#EF4444

Background:
#F8FAFC

Text:
#0F172A

---

## Typography

Primary Font:
Poppins

Secondary Font:
Inter

---

## Border Radius

* Small: 8px
* Medium: 12px
* Large: 20px

---

# Responsive Design

Breakpoints:

* Mobile: 320px - 768px
* Tablet: 768px - 1024px
* Desktop: 1024px+

Pendekatan desain menggunakan Mobile First.

---

# Demonstration Scenario

Skenario presentasi:

Seorang mahasiswa menemukan lampu jalan yang rusak di sekitar kampus.

1. Membuka website LaporKi'.
2. Login ke akun.
3. Membuat laporan baru.
4. Mengunggah foto lampu jalan rusak.
5. Mengirim laporan.
6. Melihat status "Menunggu Verifikasi".
7. Admin memverifikasi laporan.
8. Status berubah menjadi "Diproses".
9. Laporan selesai ditangani.
10. Status berubah menjadi "Selesai".

Skenario ini digunakan untuk menunjukkan keseluruhan alur aplikasi saat presentasi.

---

# Front-End Development Plan

## Phase 1 - Planning

* Menyusun PRD.
* Menyusun sitemap.
* Menyusun user flow.
* Menentukan design system.

Deliverables:

* PRD Final
* Sitemap
* User Flow

---

## Phase 2 - UI Design

* Landing Page
* Login
* Register
* Dashboard

Deliverables:

* High Fidelity UI

---

## Phase 3 - Front-End Development

* Setup project.
* Implementasi layout.
* Implementasi komponen.
* Integrasi dummy data.

Deliverables:

* Prototype Interaktif

---

## Phase 4 - Refinement

* Responsive testing.
* UI polishing.
* Performance optimization.

Deliverables:

* Demo Ready Prototype

---

# Future Roadmap

Version 1.0

* Backend Integration
* Database
* Authentication

Version 2.0

* Notifikasi Real-Time
* Peta Interaktif
* Integrasi Instansi

Version 3.0

* Mobile Application
* AI Klasifikasi Laporan
* Smart Recommendation System
