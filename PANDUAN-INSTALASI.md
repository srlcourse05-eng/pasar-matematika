# Panduan Pasar Matematika

## A. Backend (boleh dilewati; game tetap jalan dengan bank bawaan)
1. Buka script.google.com → Proyek baru. Tempel isi `Code.gs`.
2. Pilih `setupDatabase` → Jalankan → izinkan akses. Tautan spreadsheet muncul di Log; ID-nya otomatis tersimpan di Script Properties.
3. Deploy → Deployment baru → Aplikasi web. Jalankan sebagai **Saya**, akses **Siapa saja**. Salin URL `/exec`.
4. Ekstrak ZIP, buka `js/api.js`, tempel URL di `GAS_URL`.

Guru mengubah misi di sheet `Misi`: yang dipakai game adalah **DataJSON** `[materi, level, arena, data…]` dan kolom Aktif. Kolom lain hanya keterangan. Harga dan berat diubah di sheet `Barang`; setelah mengubah harga, sesuaikan angka pada misi `nota`, dan pastikan berat pesanan `timbang` tetap kelipatan berat satu buah.

Setiap topik otomatis berisi 10 misi. Misi aktif di sheet didahulukan bila nama materinya sama dengan topik, sisanya dibuat oleh game. "Semua materi" selalu dibuat oleh game.

## B. GitHub Pages
1. Pasang Git (git-scm.com) dan buat repository **Public** kosong (tanpa README) bernama `pasar-matematika`.
2. Buka terminal **di folder yang langsung berisi `index.html`**. Pastikan `dir` / `ls` menampilkannya.
```
git init
git add .
git commit -m "Upload pertama"
git branch -M main
git remote add origin https://github.com/USERNAME/pasar-matematika.git
git push -u origin main
```
Saat diminta password, pakai Personal Access Token (scope `repo`).
3. Di GitHub: Settings → Pages → Deploy from a branch → `main`, `/ (root)`.
4. Buka `https://USERNAME.github.io/pasar-matematika/`.

## C. Cara menguji
- Kelas 1–6 menampilkan materi berbeda; setiap topik dan "Semua materi" berisi 10 misi.
- Uji di HP, PC, dan IFP (mode landscape, sentuh).
- Coba seret dan ketuk, hapus, Undo, Ulangi, Petunjuk, suara, layar penuh, di HP dan laptop.
- Jawab benar langsung (100), salah lalu benar (80), pakai petunjuk (60).
- Buka URL `/exec?action=misi&kelas=1`: harus tampil data JSON.
