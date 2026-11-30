"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
Object.defineProperty(exports, "__esModule", { value: true });
const readline = __importStar(require("readline"));
// Membuat interface untuk input dan output terminal
const r1 = readline.createInterface({
    input: process.stdin,
    output: process.stdout,
});
// Denda karcis hilang menggunakan const karena nilainya tetap
const Denda = 25000;
// Array untuk menyimpan seluruh data parkir
let dataParkir = [];
// Variabel untuk membuat ID secara otomatis
let idBerikutnya = 1;
// Fungsi untuk menerima input dari terminal
function tanya(pertanyaan) {
    return new Promise((resolve) => {
        r1.question(pertanyaan, (jawaban) => {
            resolve(jawaban.trim());
        });
    });
}
// Fungsi untuk menerima input angka dan melakukan validasi
async function InputAngka(pertanyaan, minimal, maksimal) {
    let angka;
    do {
        const jawaban = await tanya(pertanyaan);
        angka = Number(jawaban);
        // Memeriksa input kosong, bukan angka, atau di luar batas
        if (jawaban === "" ||
            isNaN(angka) ||
            angka < minimal ||
            angka > maksimal) {
            console.log(`Input harus berupa angka ${minimal} sampai ${maksimal}!`);
        }
    } while (jawabanTidakValid(angka, minimal, maksimal));
    return angka;
}
// Fungsi untuk memeriksa apakah angka tidak valid
function jawabanTidakValid(angka, minimal, maksimal) {
    return isNaN(angka) || angka < minimal || angka > maksimal;
}
// Fungsi untuk memastikan pilihan sesuai dengan menu yang tersedia
async function InputPilihan(pertanyaan, pilihanValid) {
    let pilihan = "";
    do {
        pilihan = await tanya(pertanyaan);
        // Memeriksa pilihan pengguna
        if (!pilihanValid.includes(pilihan)) {
            console.log("Pilihan tidak valid! Silakan coba lagi.");
        }
    } while (!pilihanValid.includes(pilihan));
    return pilihan;
}
// Fungsi untuk menentukan tarif, diskon, denda, dan kategori
function Hitung(InputJenis, Jam, InputMember, KarcisHilang) {
    // IF: Memvalidasi lama parkir
    if (isNaN(Jam) || Jam < 0 || Jam > 24) {
        console.log("Lama parkir harus angka 0 sampai 24!");
        return null;
    }
    let Tarif = 0;
    let NamaKendaraan = "";
    // SWITCH 1: Menentukan tarif berdasarkan jenis kendaraan
    switch (InputJenis) {
        case "1":
            NamaKendaraan = "Motor";
            Tarif = 2000;
            break;
        case "2":
            NamaKendaraan = "Mobil";
            Tarif = 4000;
            // Nested IF 1: Diskon tarif mobil jika parkir lebih dari 6 jam
            if (Jam > 6) {
                Tarif -= 500;
            }
            break;
        case "3":
            NamaKendaraan = "Truk";
            Tarif = 8000;
            break;
        default:
            console.log("Jenis kendaraan salah!");
            return null;
    }
    // Menghitung biaya parkir awal
    let Total = Jam * Tarif;
    let Diskon = 0;
    let NamaMember = "";
    // SWITCH 2: Menentukan diskon berdasarkan jenis member
    switch (InputMember) {
        case "1":
            NamaMember = "Reguler";
            Diskon = 0;
            break;
        case "2":
            NamaMember = "Silver";
            Diskon = 10;
            break;
        case "3":
            NamaMember = "Gold";
            Diskon = 20;
            // Nested IF 2: Bonus diskon Gold
            if (Jam > 5 && Total > 20000) {
                Diskon += 5;
            }
            break;
        default:
            console.log("Jenis member salah!");
            return null;
    }
    // Menghitung biaya setelah diskon menggunakan compound operator
    Total *= (100 - Diskon);
    Total /= 100;
    // IF: Menambahkan denda jika karcis hilang
    if (KarcisHilang === true) {
        Total += Denda;
    }
    // Menentukan kategori biaya parkir
    let Kategori = "";
    if (Total === 0) {
        Kategori = "Gratis";
    }
    else if (Total < 20000) {
        Kategori = "Ringan";
    }
    else {
        Kategori = "Besar";
    }
    // Mengembalikan hasil perhitungan dalam bentuk objek
    return {
        id: 0,
        kendaraan: NamaKendaraan,
        jenis: InputJenis,
        jam: Jam,
        member: NamaMember,
        diskon: Diskon,
        karcisHilang: KarcisHilang,
        total: Total,
        kategori: Kategori,
    };
}
// Fungsi untuk menampilkan detail atau struk parkir
function tampilkanStruk(data) {
    console.log("\n====== DETAIL PARKIR ======");
    console.log("ID             : " + data.id);
    console.log("Kendaraan      : " + data.kendaraan);
    console.log("Lama parkir    : " + data.jam + " jam");
    console.log("Member         : " + data.member);
    console.log("Diskon         : " + data.diskon + "%");
    console.log("Karcis hilang  : " + (data.karcisHilang ? "Ya" : "Tidak"));
    console.log("Total biaya    : Rp " + data.total);
    console.log("Kategori       : " + data.kategori);
}
// Fungsi untuk menerima input data kendaraan
async function InputKendaraan() {
    console.log("\nJenis kendaraan:");
    console.log("1. Motor");
    console.log("2. Mobil");
    console.log("3. Truk");
    return await InputPilihan("Pilih kendaraan: ", ["1", "2", "3"]);
}
// Fungsi untuk menerima input member
async function InputMember() {
    console.log("\nJenis member:");
    console.log("1. Reguler");
    console.log("2. Silver");
    console.log("3. Gold");
    return await InputPilihan("Pilih member: ", ["1", "2", "3"]);
}
// Fungsi untuk menerima input status karcis
async function InputKarcis() {
    const jawaban = await InputPilihan("Karcis hilang? (y/n): ", ["y", "n", "Y", "N"]);
    return jawaban.toLowerCase() === "y";
}
// CREATE: Menambahkan data parkir baru
async function Create() {
    console.log("\n====== TAMBAH DATA PARKIR ======");
    // Memasukkan jenis kendaraan, lama parkir, member, dan karcis
    const jenis = await InputKendaraan();
    const jam = await InputAngka("Lama parkir (0-24 jam): ", 0, 24);
    const member = await InputMember();
    const karcisHilang = await InputKarcis();
    // Menghitung biaya parkir
    const hasil = Hitung(jenis, jam, member, karcisHilang);
    // Menyimpan data jika hasil perhitungan valid
    if (hasil !== null) {
        hasil.id = idBerikutnya;
        idBerikutnya++;
        dataParkir.push(hasil);
        console.log("\nData parkir berhasil ditambahkan!");
        tampilkanStruk(hasil);
    }
}
// READ: Menampilkan seluruh data parkir
function ReadSemua() {
    console.log("\n====== SELURUH DATA PARKIR ======");
    // Memeriksa apakah data parkir kosong
    if (dataParkir.length === 0) {
        console.log("Belum ada data parkir!");
        return;
    }
    // Menampilkan data parkir dalam bentuk tabel
    console.log("ID | Kendaraan | Jam | Member | Total | Kategori");
    console.log("-----------------------------------------------");
    for (const data of dataParkir) {
        console.log(data.id + " | " +
            data.kendaraan + " | " +
            data.jam + " | " +
            data.member + " | Rp " +
            data.total + " | " +
            data.kategori);
    }
}
// Fungsi untuk mencari index data parkir berdasarkan ID
function CariID(ID) {
    return dataParkir.findIndex((data) => data.id === ID);
}
// READ DETAIL: Menampilkan satu data parkir berdasarkan ID
async function ReadDetail() {
    console.log("\n====== DETAIL DATA PARKIR ======");
    // Memeriksa apakah data tersedia
    if (dataParkir.length === 0) {
        console.log("Belum ada data parkir!");
        return;
    }
    const ID = await InputAngka("Masukkan ID parkir: ", 1, Number.MAX_SAFE_INTEGER);
    const index = CariID(ID);
    // Menampilkan detail jika ID ditemukan
    if (index === -1) {
        console.log("Data parkir dengan ID tersebut tidak ditemukan!");
    }
    else {
        tampilkanStruk(dataParkir[index]);
    }
}
// READ: Menu untuk menampilkan seluruh data atau detail ID
async function Read() {
    console.log("\n====== MENU READ ======");
    console.log("1. Tampilkan seluruh data");
    console.log("2. Detail berdasarkan ID");
    console.log("3. Kembali");
    const pilihan = await InputPilihan("Pilih menu Read: ", ["1", "2", "3"]);
    // Menentukan jenis tampilan data
    switch (pilihan) {
        case "1":
            ReadSemua();
            break;
        case "2":
            await ReadDetail();
            break;
        case "3":
            console.log("Kembali ke menu utama.");
            break;
    }
}
// UPDATE: Mengubah data parkir berdasarkan ID
async function Update() {
    console.log("\n====== UPDATE DATA PARKIR ======");
    // Memeriksa apakah data tersedia
    if (dataParkir.length === 0) {
        console.log("Belum ada data parkir!");
        return;
    }
    const ID = await InputAngka("Masukkan ID yang ingin diubah: ", 1, Number.MAX_SAFE_INTEGER);
    const index = CariID(ID);
    // Memeriksa apakah ID ditemukan
    if (index === -1) {
        console.log("Data parkir tidak ditemukan!");
        return;
    }
    // Menampilkan data lama
    console.log("\nData lama:");
    tampilkanStruk(dataParkir[index]);
    console.log("\nMasukkan data baru:");
    // Memasukkan data baru
    const jenis = await InputKendaraan();
    const jam = await InputAngka("Lama parkir (0-24 jam): ", 0, 24);
    const member = await InputMember();
    const karcisHilang = await InputKarcis();
    // Menghitung ulang data yang diperbarui
    const hasil = Hitung(jenis, jam, member, karcisHilang);
    // Memperbarui data jika hasil valid
    if (hasil !== null) {
        hasil.id = ID;
        dataParkir[index] = hasil;
        console.log("\nData berhasil diperbarui!");
        tampilkanStruk(hasil);
    }
}
// DELETE: Menghapus data parkir berdasarkan ID
async function Delete() {
    console.log("\n====== DELETE DATA PARKIR ======");
    // Memeriksa apakah data tersedia
    if (dataParkir.length === 0) {
        console.log("Belum ada data parkir!");
        return;
    }
    const ID = await InputAngka("Masukkan ID yang ingin dihapus: ", 1, Number.MAX_SAFE_INTEGER);
    const index = CariID(ID);
    // Memeriksa apakah ID ditemukan
    if (index === -1) {
        console.log("Data parkir tidak ditemukan!");
        return;
    }
    // Menampilkan data yang akan dihapus
    const dataDihapus = dataParkir[index];
    tampilkanStruk(dataDihapus);
    // Meminta konfirmasi penghapusan
    const konfirmasi = await InputPilihan("Yakin ingin menghapus data? (Y/N): ", ["y", "n", "Y", "N"]);
    // Menghapus data jika pengguna menyetujui
    if (konfirmasi.toLowerCase() === "y") {
        dataParkir.splice(index, 1);
        console.log("Data berhasil dihapus!");
    }
    else {
        console.log("Penghapusan dibatalkan.");
    }
}
// SEARCH: Mencari data menggunakan kata kunci dan filter tambahan
async function Search() {
    console.log("\n====== SEARCH DATA PARKIR ======");
    // Memeriksa apakah data tersedia
    if (dataParkir.length === 0) {
        console.log("Belum ada data parkir!");
        return;
    }
    // Memasukkan kata kunci pencarian
    const kataKunci = (await tanya("Masukkan kata kunci: ")).toLowerCase();
    // Mencari ID, kendaraan, member, atau kategori
    const hasil = dataParkir.filter((data) => data.id.toString().includes(kataKunci) ||
        data.kendaraan.toLowerCase().includes(kataKunci) ||
        data.member.toLowerCase().includes(kataKunci) ||
        data.kategori.toLowerCase().includes(kataKunci));
    // Menampilkan pesan jika hasil pencarian kosong
    if (hasil.length === 0) {
        console.log("Data tidak ditemukan!");
        return;
    }
    // Menampilkan hasil pencarian awal
    console.log("\n====== HASIL PENCARIAN ======");
    for (const data of hasil) {
        console.log("ID: " + data.id +
            " | Kendaraan: " + data.kendaraan +
            " | Member: " + data.member +
            " | Total: Rp " + data.total +
            " | Kategori: " + data.kategori);
    }
    // Menampilkan pilihan filter tambahan
    console.log("\nFilter tambahan:");
    console.log("1. Kendaraan");
    console.log("2. Member");
    console.log("3. Kategori biaya");
    console.log("4. Tidak menggunakan filter");
    const pilihanFilter = await InputPilihan("Pilih filter: ", ["1", "2", "3", "4"]);
    let nilaiFilter = "";
    // Meminta nilai filter jika filter dipilih
    if (pilihanFilter !== "4") {
        nilaiFilter = (await tanya("Masukkan nilai filter: ")).toLowerCase();
    }
    // Melakukan penyaringan data
    const dataFilter = hasil.filter((data) => {
        switch (pilihanFilter) {
            case "1":
                return data.kendaraan.toLowerCase().includes(nilaiFilter);
            case "2":
                return data.member.toLowerCase().includes(nilaiFilter);
            case "3":
                return data.kategori.toLowerCase().includes(nilaiFilter);
            default:
                return true;
        }
    });
    // Menampilkan hasil setelah filter
    console.log("\n====== HASIL FILTER ======");
    if (dataFilter.length === 0) {
        console.log("Tidak ada data yang sesuai dengan filter!");
    }
    else {
        for (const data of dataFilter) {
            tampilkanStruk(data);
        }
    }
}
// MENU UTAMA: Mengatur seluruh pilihan fitur aplikasi
async function MenuUtama() {
    let pilihan = "";
    // Menu akan berulang sampai pengguna memilih keluar
    do {
        console.log("\n================================");
        console.log("   SISTEM DATA PARKIR");
        console.log("================================");
        console.log("1. Create (Tambah data)");
        console.log("2. Read (Tampilkan seluruh data)");
        console.log("3. Detail (Cari berdasarkan ID)");
        console.log("4. Update (Ubah data)");
        console.log("5. Delete (Hapus data)");
        console.log("6. Search (Cari data)");
        console.log("7. Keluar");
        console.log("================================");
        // Meminta input pilihan menu
        pilihan = await tanya("Pilih menu: ");
        // SWITCH untuk menjalankan fitur sesuai pilihan
        switch (pilihan) {
            case "1":
                await Create();
                break;
            case "2":
                await Read();
                break;
            case "3":
                await ReadDetail();
                break;
            case "4":
                await Update();
                break;
            case "5":
                await Delete();
                break;
            case "6":
                await Search();
                break;
            case "7":
                console.log("Terima kasih telah menggunakan program parkir!");
                break;
            default:
                console.log("Menu tidak valid! Silakan pilih menu 1-7.");
                break;
        }
    } while (pilihan !== "7");
    // Menutup interface setelah pengguna keluar
    r1.close();
}
// Menjalankan program dari menu utama
MenuUtama();
//# sourceMappingURL=tes2.js.map