# SISTEM PERHITUNGAN BIAYA PARKIR

Aplikasi berbasis console (CLI) menggunakan TypeScript untuk mengelola data parkir kendaraan. Program ini digunakan untuk mencatat transaksi parkir, menghitung biaya berdasarkan jenis kendaraan dan lama parkir, memberikan diskon member, serta menambahkan denda apabila karcis parkir hilang.

Sistem ini menerapkan operasi CRUD (Create, Read, Update, Delete) dan fitur Search & Filter untuk mempermudah pengelolaan serta pencarian data parkir.

---

## Cara Instalasi dan Menjalankan Program

Pastikan **Node.js** dan **npm** sudah terinstal di komputer Anda, lalu jalankan perintah berikut di terminal:

1. **Clone repository ini:**
   ```bash
   git clone [https://github.com/shafirademaaulia/UAS_SistemPerhitunganBiayaParkir_Kelompok10]
   cd UAS_SistemPerhitunganBiayaParkir_Kelompok10
   ```

2. **Instal seluruh dependensi (`typescript`, `ts-node`, `readline-sync`):**
   ```bash
   npm install
   ```

3. **Jalankan program secara langsung menggunakan `ts-node`:**
   ```bash
   npx ts-node src/index.ts
   ```
   *(Atau compile terlebih dahulu menggunakan `npx tsc` lalu jalankan `node dist/index.js`)*

---

## Daftar Fitur Utama

Tambah Data Parkir (Create): Memasukkan data parkir baru berupa nomor plat kendaraan, jenis kendaraan, lama parkir, jenis member, dan status kehilangan karcis. Sistem membuat ID parkir secara otomatis dan menyimpan data menggunakan push().

Tampilkan Data Parkir (Read): Menampilkan seluruh data parkir yang tersimpan dalam array serta mencari dan menampilkan detail data parkir berdasarkan ID menggunakan fungsi CariID().

Ubah Data Parkir (Update): Memperbarui data parkir berdasarkan ID. Sistem melakukan perhitungan ulang biaya parkir setelah data diperbarui.

Hapus Data Parkir (Delete): Menghapus data parkir berdasarkan ID menggunakan findIndex() dan splice(), disertai konfirmasi penghapusan.

Cari Data Parkir (Search): Mencari data berdasarkan kata kunci plat kendaraan, jenis kendaraan, atau ID parkir dengan pencarian case-insensitive. Dilengkapi filter jenis kendaraan (Motor, Mobil, dan Truk) serta menampilkan jumlah data yang ditemukan.

Perhitungan Biaya Parkir: Menghitung biaya parkir berdasarkan jenis kendaraan dan lama parkir, termasuk penyesuaian tarif untuk durasi parkir lebih dari 6 jam.

Diskon Member: Memberikan diskon berdasarkan jenis keanggotaan, yaitu Reguler, Silver, dan Gold. Member Gold mendapatkan bonus diskon apabila memenuhi ketentuan lama dan biaya parkir.

Denda Karcis Hilang: Menambahkan denda sebesar Rp25.000 apabila pengguna kehilangan karcis parkir.

Validasi Input: Memeriksa input angka, pilihan jenis kendaraan, pilihan karcis, dan lama parkir agar sesuai dengan ketentuan sistem.

---

## Anggota Kelompok & Pembagian Tugas (Kelas T1-E — Kelompok 5)


| Nama & NIM | Akun GitHub | Fitur / Bagian Kode yang Dikerjakan | Tautan Pull Request Utama |
|---|---|---|---|
| **Shafira Dema Aulia**<br>NIM: 263140701111066 | @shafirademaulia | **Dokumen laporan**<br>Bab 1<br>1.1 Deskripsi masalah.<br><br>Bab 2<br>2.1 Flowchart alur menu utama.<br>2.2 Keterangan alur flowchart.<br><br>Bab 3<br>3.2 Tabel kontribusi anggota tim.<br><br>**Kontribusi per fitur:**<br>1. Menu utama.<br>2. Create.<br>3. Update.<br>4. Delete.<br><br>**3.3 Screenshot hasil pengujian program:**<br>1. Menu utama.<br>2. Create.<br>3. Update.<br>4. Delete. | [Pull Request #3](https://github.com/shafirademaulia/UAS_SistemPerhitunganBiayaParkir_Kelompok10/pull/3)<br><br>[Pull Request #5](https://github.com/shafirademaulia/UAS_SistemPerhitunganBiayaParkir_Kelompok10/pull/5)<br><br>[Pull Request #9](https://github.com/shafirademaulia/UAS_SistemPerhitunganBiayaParkir_Kelompok10/pull/9) |
| **Shofa Azzahrah**<br>NIM: 263140701111017 | @shofaaazzahrah | **Dokumen laporan**<br>Bab 1<br>1.2 Decomposition.<br>1.3 Pattern recognition.<br>1.4 Abstraction.<br>1.5 Algorithmic thinking.<br><br>Bab 3<br>3.1 Pemetaan pemenuhan ketentuan proyek.<br>3.2 Tabel kontribusi anggota tim.<br><br>**Kontribusi per fitur:**<br>1. Read.<br>2. Search.<br><br>**3.3 Screenshot hasil pengujian program:**<br>1. Read.<br>2. Search.<br>3. Bukti kontribusi GitHub. | [Pull Request #4](https://github.com/shafirademaulia/UAS_SistemPerhitunganBiayaParkir_Kelompok10/pull/4)<br><br>[Pull Request #8](https://github.com/shafirademaulia/UAS_SistemPerhitunganBiayaParkir_Kelompok10/pull/8)<br><br>[Pull Request #11](https://github.com/shafirademaulia/UAS_SistemPerhitunganBiayaParkir_Kelompok10/pull/11) |
