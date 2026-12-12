# EWS Pengadaan V2 — Dinas PUTR Kabupaten Cianjur

Dashboard Early Warning System (EWS) khusus pengawasan pengadaan Dinas PUTR Kabupaten Cianjur.

## Fitur Utama
- **Proteksi Akses Pimpinan:** Login terenkripsi HMAC-SHA256 (`weneverknow`), *no-index* (`robots.txt` + `X-Robots-Tag`), dan header keamanan penuh.
- **Tampilan Eksekutif:** Ringkasan otomatis untuk Kepala Dinas, 5 kartu KPI, grafik distribusi risiko & pagu per bidang, serta tombol **Cetak Laporan Kadis** (PDF/Print).
- **Siap Otomatisasi:** Dilengkapi konfigurasi Vercel (`sin1` Singapore) dan GitHub Actions (`.github/workflows/sync-lpse.yml`) untuk sinkronisasi harian jam 07:00 WIB.

## Cara Upload ke GitHub
1. Ekstrak file ZIP ini.
2. Unggah **seluruh isi di dalam folder** (`api`, `public`, `.github`, `vercel.json`, `package.json`, `README.md`) langsung ke halaman utama (*root*) repository GitHub Anda.
3. Hubungkan repository ke Vercel (Settings → Git) dan biarkan **Root Directory** di `./`.
