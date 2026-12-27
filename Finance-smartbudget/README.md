# Mahasiswa Finance — Student Edition 1.1.0

Aplikasi pencatatan keuangan mahasiswa berbasis HTML, CSS, dan JavaScript. Data disimpan secara lokal di browser menggunakan `localStorage`; tidak memerlukan database atau proses login.

## Fitur
- Dashboard ringkasan saldo, pemasukan, dan pengeluaran.
- Grafik arus kas enam bulan terakhir.
- Pencatatan transaksi pemasukan dan pengeluaran, termasuk edit, hapus, pencarian, dan filter tanggal.
- Pengelolaan beberapa dompet serta pemindahan dana antar-dompet.
- Anggaran bulanan per kategori.
- Target tabungan dengan progres setoran.
- Laporan kategori pengeluaran dan ringkasan kesehatan keuangan.
- Backup data ke file JSON dan restore dari file backup.
- Dark mode / light mode dan layout responsif.

## Menjalankan
1. Ekstrak folder project.
2. Buka `index.html` langsung di browser, atau jalankan dengan ekstensi Live Server di VS Code.
3. Mulai catat transaksi melalui tombol **Tambah Transaksi**.

## Catatan data
- Data tersimpan pada browser dan perangkat yang digunakan. Data tidak otomatis tersinkron ke perangkat lain.
- Gunakan menu **Backup Data** secara berkala untuk mengunduh salinan JSON.
- Menu **Restore Data** akan mengganti data aplikasi yang tersimpan di browser dengan isi file backup yang dipilih.
- Hapus data browser / site data dapat menghapus catatan yang belum di-backup.

## Struktur
```text
mahasiswa-finance/
├── index.html
├── README.md
└── assets/
    ├── css/style.css
    └── js/app.js
```


## Perbaikan v1.1.1
- Ringkasan keuangan dan komponen dashboard hanya tampil di halaman Dashboard.
- Setelah anggaran disimpan, ringkasan anggaran Dashboard langsung diperbarui.
- Sidebar pada layar Android/mobile dapat di-scroll secara vertikal agar semua menu dapat dijangkau.


## Smart Budget Planner

- Buka menu Anggaran, pilih bulan pada pemilih periode. Pilih Bulanan atau Mingguan di Smart Budget Planner.
- Untuk mingguan, pilih tanggal mana pun dalam minggu yang diinginkan. Minggu dimulai Senin.
- Isi total dana dalam rupiah, lalu tekan Buat Anggaran Otomatis.
- Edit persentase atau nominal; kolom pasangannya diperbarui otomatis. Kategori lama lain tersedia dengan alokasi awal nol.
- Simpan setelah total alokasi tidak melebihi 100% dan nominal tidak melebihi dana. Sisa dana ditampilkan.
- Muat Anggaran Tersimpan untuk mengedit periode yang sudah disimpan. Reset hanya mengosongkan draf, bukan menghapus data tersimpan.
- Anggaran bulanan disimpan melalui form anggaran lama di finance-budgets; ringkasan Dashboard mengikuti bulan berjalan. Anggaran mingguan disimpan di finance-weekly-budgets dan tidak masuk ringkasan bulanan.
- Tabungan adalah pos alokasi anggaran, bukan setoran otomatis ke fitur Target Tabungan. Ringkasan anggaran menghitung total pos termasuk Tabungan; transaksi tidak dibuat otomatis.
- Total dana awal disimpan sebagai metadata agar sisa dana dapat dimuat kembali. Backup/restore mencakup kedua penyimpanan baru; backup lama tetap dapat dipulihkan.
- Pembulatan nominal rekomendasi ke bawah dalam rupiah; selisih ditampilkan sebagai sisa dana.
