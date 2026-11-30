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
// Membuat interface untuk menerima input dari keyboard dan menampilkan output
const r1 = readline.createInterface({
    input: process.stdin,
    output: process.stdout,
});
// Denda karcis hilang, nilainya tetap
const Denda = 25000;
let Data = [];
let IDBerikutnya = 1;
// Fungsi async untuk menerima input dari pengguna
async function tanya(Pertanyaan) {
    return new Promise((resolve) => {
        r1.question(Pertanyaan, (Jawaban) => {
            resolve(Jawaban.trim());
        });
    });
}
// Fungsi untuk menerima angka dan melakukan validasi
async function InputAngka(Pertanyaan) {
    let Angka;
    do {
        Angka = Number(await tanya(Pertanyaan));
        if (isNaN(Angka)) {
            console.log("Input harus berupa angka!");
        }
    } while (isNaN(Angka));
    return Angka;
}
// Fungsi menghitung tarif, diskon, denda, dan kategori parkir
function Hitung(Jenis, Jam, Member, KarcisHilang) {
    // IF 1: Validasi lama parkir
    if (isNaN(Jam) || Jam < 0 || Jam > 24) {
        console.log("Lama parkir harus angka 0 sampai 24!");
        return null;
    }
    let Tarif = 0;
    let NamaKendaraan = "";
    let Benar = true;
    // SWITCH 1: Menentukan tarif berdasarkan kendaraan
    switch (Jenis) {
        case "1":
            NamaKendaraan = "Motor";
            Tarif = 2000;
            // Tarif untuk motor di atas 6 jam
            if (Jam > 6) {
                Tarif -= 500;
            }
            break;
        case "2":
            NamaKendaraan = "Mobil";
            Tarif = 4000;
            // Tarif untuk mobil di atas 6 jam
            if (Jam > 6) {
                Tarif -= 1000;
            }
            break;
        case "3":
            NamaKendaraan = "Truk";
            Tarif = 8000;
            // Tarif untuk Truk di atas 6 jam
            if (Jam > 6) {
                Tarif -= 1500;
            }
            break;
        default:
            Benar = false;
            break;
    }
    // IF 2: Validasi jenis kendaraan
    if (!Benar) {
        console.log("Jenis kendaraan salah!");
        return null;
    }
    // Menghitung total biaya sebelum diskon
    let Total = Jam * Tarif;
    let Diskon = 0;
    let NamaMember = "";
    // SWITCH 2: Menentukan diskon berdasarkan member
    switch (Member) {
        case "1":
            NamaMember = "Reguler";
            break;
        case "2":
            NamaMember = "Silver";
            Diskon = 10;
            break;
        case "3":
            NamaMember = "Gold";
            Diskon = 20;
            // NESTED 2: Bonus diskon Gold jika parkir lebih dari 5 jam
            if (Jam > 5 && Total > 20000) {
                Diskon += 5;
            }
            break;
        default:
            NamaMember = "Reguler";
            Diskon = 0;
            break;
    }
    // Mengurangi total biaya berdasarkan diskon
    Total -= Total * Diskon / 100;
    // IF 3: Menambahkan denda jika karcis hilang
    if (KarcisHilang) {
        Total += Denda;
    }
    // IF 4: Menentukan kategori biaya parkir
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
    // Mengembalikan hasil perhitungan ke dalam bentuk data
    return {
        id: 0,
        Jenis: NamaKendaraan,
        Jam: Jam,
        Member: NamaMember,
        KarcisHilang: KarcisHilang,
        Tarif: Tarif,
        Diskon: Diskon,
        Total: Total,
        Kategori: Kategori
    };
}
// Fungsi untuk menerima data parkir baru
async function Create() {
    console.log("\n====== TAMBAH DATA PARKIR ======");
    console.log("\nJenis kendaraan:");
    console.log("1. Motor");
    console.log("2. Mobil");
    console.log("3. Truk");
    let Jenis = await tanya("\nPilih kendaraan: ");
    let Jam = await InputAngka("\nLama parkir (0-24 jam): ");
    console.log("\nJenis member:");
    console.log("1. Reguler");
    console.log("2. Silver");
    console.log("3. Gold");
    let Member = await tanya("\nPilih member: ");
    console.log("\nKarcis hilang?");
    console.log("1. Ya");
    console.log("2. Tidak");
    let JawabanKarcis = await tanya("\nPilih: ");
    // Memastikan input karcis hanya Ya atau Tidak
    while (JawabanKarcis !== "1" &&
        JawabanKarcis !== "2") {
        console.log("Input harus 1 atau 2!");
        JawabanKarcis = await tanya("Karcis hilang? (1/2): ");
    }
    let KarcisHilang = JawabanKarcis === "1";
    // Menghitung biaya parkir
    let Hasil = Hitung(Jenis, Jam, Member, KarcisHilang);
    // Jika data tidak valid, data tidak disimpan
    if (Hasil === null) {
        return;
    }
    // Memberikan ID unik kepada data parkir
    Hasil.id = IDBerikutnya++;
    // Menambahkan data ke dalam array
    Data.push(Hasil);
    console.log("\nData parkir berhasil ditambahkan!");
    TampilkanDetail(Hasil);
}
// Fungsi untuk menampilkan seluruh data parkir
function Read() {
    console.log("\n====== SELURUH DATA PARKIR ======");
    // Memeriksa apakah data masih kosong
    if (Data.length === 0) {
        console.log("Belum ada data parkir!");
        return;
    }
    // Menampilkan seluruh data dalam format tabel sederhana
    console.log("ID | Kendaraan | Jam | Member | Total | Kategori");
    console.log("-----------------------------------------------");
    for (let Item of Data) {
        console.log(Item.id + " | " +
            Item.Jenis + " | " +
            Item.Jam + " | " +
            Item.Member + " | Rp " +
            Item.Total + " | " +
            Item.Kategori);
    }
}
// Fungsi untuk menampilkan detail satu data
function TampilkanStruk(Item) {
    console.log("\n====== STRUK PARKIR ======");
    console.log("ID             : " + Item.id);
    console.log("Kendaraan      : " + Item.Jenis);
    console.log("Lama parkir    : " + Item.Jam + " jam");
    console.log("Tarif per jam  : Rp " + Item.Tarif);
    console.log("Member         : " + Item.Member);
    console.log("Diskon         : " + Item.Diskon + "%");
    console.log("Karcis hilang  : " + (Item.KarcisHilang ? "Ya" : "Tidak"));
    console.log("Total biaya    : Rp " + Item.Total);
    console.log("Kategori       : " + Item.Kategori);
}
// Fungsi untuk menampilkan detail satu data
function TampilkanDetail(Item) {
    TampilkanStruk(Item);
}
// Fungsi untuk mencari data berdasarkan ID
function CariID(ID) {
    return Data.findIndex((Item) => Item.id === ID);
}
// Fitur Read Detail berdasarkan ID
async function DetailID() {
    console.log("\n====== DATA PARKIR ======");
    let ID = await InputAngka("Masukkan ID parkir: ");
    let Index = CariID(ID);
    if (Index === -1) {
        console.log("Data parkir dengan ID tersebut tidak ditemukan!");
    }
    else {
        TampilkanStruk(Data[Index]);
    }
}
// Fitur Update data parkir berdasarkan ID
async function Update() {
    console.log("\n====== UPDATE DATA PARKIR ======");
    let ID = await InputAngka("Masukkan ID yang ingin diubah: ");
    let Index = CariID(ID);
    // Memeriksa apakah ID ditemukan
    if (Index === -1) {
        console.log("Data parkir tidak ditemukan!");
        return;
    }
    console.log("\nData lama:");
    TampilkanStruk(Data[Index]);
    console.log("\nMasukkan data baru:");
    console.log("\nJenis kendaraan:");
    console.log("1. Motor");
    console.log("2. Mobil");
    console.log("3. Truk");
    let Jenis = await tanya("\nPilih kendaraan: ");
    let Jam = await InputAngka("\nLama parkir (0-24 jam): ");
    console.log("\nJenis member:");
    console.log("1. Reguler");
    console.log("2. Silver");
    console.log("3. Gold");
    let Member = await tanya("\nPilih member: ");
    console.log("\nKarcis hilang?");
    console.log("1. Ya");
    console.log("2. Tidak");
    let JawabanKarcis = await tanya("\nPilih: ");
    // Validasi input karcis
    while (JawabanKarcis.toLowerCase() !== "1" &&
        JawabanKarcis.toLowerCase() !== "2") {
        console.log("Input harus 1 atau 2!");
        JawabanKarcis = await tanya("Karcis hilang? (1/2): ");
    }
    let KarcisHilang = JawabanKarcis.toLowerCase() === "1";
    // Menghitung ulang data yang telah diperbarui
    let Hasil = Hitung(Jenis, Jam, Member, KarcisHilang);
    // Data lama tidak diganti jika data baru tidak valid
    if (Hasil === null) {
        console.log("Update dibatalkan karena input tidak valid.");
        return;
    }
    // ID tetap menggunakan ID lama
    Hasil.id = ID;
    // Mengganti data lama dengan data baru
    Data[Index] = Hasil;
    console.log("\nData berhasil diperbarui!");
    TampilkanDetail(Data[Index]);
}
// Fitur Delete data berdasarkan ID dengan konfirmasi
async function Delete() {
    console.log("\n====== HAPUS DATA PARKIR ======");
    let ID = await InputAngka("Masukkan ID yang ingin dihapus: ");
    let Index = CariID(ID);
    // Memeriksa apakah data ditemukan
    if (Index === -1) {
        console.log("Data parkir tidak ditemukan!");
        return;
    }
    // Menampilkan data yang akan dihapus
    const DataDihapus = Data[Index];
    if (DataDihapus === undefined) {
        console.log("Data parkir tidak ditemukan!");
        return;
    }
    TampilkanDetail(DataDihapus);
    console.log("\nYakin ingin menghapus data?");
    console.log("1. Ya");
    console.log("2. Tidak");
    let Konfirmasi = await tanya("\nPilih: ");
    // Memeriksa konfirmasi pengguna
    if (Konfirmasi.toLowerCase() === "1") {
        Data.splice(Index, 1);
        console.log("\nData berhasil dihapus!");
    }
    else {
        console.log("\nData tidak berhasil dihapus!.");
    }
}
// Fitur Search berdasarkan kata kunci dan filter tambahan
async function Search() {
    console.log("\n====== CARI DATA PARKIR ======");
    // Memeriksa apakah data tersedia
    if (Data.length === 0) {
        console.log("Belum ada data parkir!");
        return;
    }
    let KataKunci = (await tanya("\nPencarian: ")).toLowerCase();
    // Pencarian tidak membedakan huruf besar dan kecil
    let Hasil = Data.filter((Item) => Item.id.toString().includes(KataKunci) ||
        Item.Jenis.toLowerCase().includes(KataKunci) ||
        Item.Member.toLowerCase().includes(KataKunci) ||
        Item.Kategori.toLowerCase().includes(KataKunci));
    // Menampilkan hasil pencarian kata kunci
    if (Hasil.length === 0) {
        console.log("Data tidak ditemukan!");
        return;
    }
    console.log("\nHasil pencarian:");
    for (let Item of Hasil) {
        console.log("ID: " + Item.id +
            " | Kendaraan: " + Item.Jenis +
            " | Member: " + Item.Member +
            " | Total: Rp " + Item.Total);
    }
    // Pilih Kategori berdasarkan kategori kendaraan, member, atau kategori biaya
    console.log("\n Pilih Kategori:");
    console.log("1. Kendaraan");
    console.log("2. Member");
    console.log("3. Kategori biaya");
    console.log("4. Tidak menggunakan filter");
    let PilihanFilter = await tanya("\nPilih: ");
    let NilaiFilter = "";
    if (PilihanFilter !== "4") {
        NilaiFilter = (await tanya("\nMasukkan data: ")).toLowerCase();
    }
    let DataFilter = Hasil.filter((Item) => {
        switch (PilihanFilter) {
            case "1":
                return Item.Jenis.toLowerCase().includes(NilaiFilter);
            case "2":
                return Item.Member.toLowerCase().includes(NilaiFilter);
            case "3":
                return Item.Kategori.toLowerCase().includes(NilaiFilter);
            default:
                return true;
        }
    });
    // Menampilkan hasil setelah filter diterapkan
    console.log("\nHasil Filter:");
    if (DataFilter.length === 0) {
        console.log("Tidak ada data yang sesuai!");
    }
    else {
        for (let Item of DataFilter) {
            TampilkanStruk(Item);
        }
    }
}
// Fungsi menu utama program
async function MenuUtama() {
    let Pilihan = "";
    // Menu akan terus berulang sampai pengguna memilih keluar
    do {
        console.log("\n================================");
        console.log("   SISTEM DATA PARKIR");
        console.log("================================");
        console.log("1. Tambah data parkir");
        console.log("2. Tampilkan seluruh data parkir");
        console.log("3. Cari berdasarkan ID parkir");
        console.log("4. Ubah data parkir");
        console.log("5. Hapus data parkir");
        console.log("6. Cari data parkir");
        console.log("7. Keluar");
        console.log("================================");
        Pilihan = await tanya("Pilih menu: ");
        // SWITCH tambahan untuk mengatur menu utama
        switch (Pilihan) {
            case "1":
                await Create();
                break;
            case "2":
                Read();
                break;
            case "3":
                await DetailID();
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
    } while (Pilihan !== "7");
    // Menutup interface setelah pengguna keluar
    r1.close();
}
// Menjalankan program
MenuUtama();
//# sourceMappingURL=tes3.js.map