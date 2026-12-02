import * as readline from "readline-sync";

// Fungsi untuk menerima input dari pengguna
function tanya(Pertanyaan: string): string {
    return readline.question(Pertanyaan).trim();
}

// Denda karcis hilang, nilainya tetap
const Denda: number = 25000;

// Fungsi untuk menerima angka dan melakukan validasi
function InputAngka(Pertanyaan: string): number {
    let Angka: number;

    do {
        Angka = Number(tanya(Pertanyaan));

        if (isNaN(Angka)) {
            console.log("Input harus berupa angka!");
        }
    } while (isNaN(Angka));

    return Angka;
}

// Fungsi menghitung tarif, diskon, denda, dan kategori parkir
function Hitung(
    Plat: string,
    Jenis: string,
    Jam: number,
    Member: string,
    KarcisHilang: boolean
): void {

    // Validasi lama parkir
    if (isNaN(Jam) || Jam < 0 || Jam > 24) {
        console.log("Lama parkir harus angka 0 sampai 24!");
        return;
    }

    let Tarif: number = 0;
    let NamaKendaraan: string = "";
    let Benar: boolean = true;

    // Menentukan tarif berdasarkan kendaraan
    switch (Jenis) {
        case "1":
            NamaKendaraan = "Motor";
            Tarif = 2000;

            if (Jam > 6) {
                Tarif -= 500;
            }
            break;

        case "2":
            NamaKendaraan = "Mobil";
            Tarif = 4000;

            if (Jam > 6) {
                Tarif -= 1000;
            }
            break;

        case "3":
            NamaKendaraan = "Truk";
            Tarif = 8000;

            if (Jam > 6) {
                Tarif -= 1500;
            }
            break;

        default:
            Benar = false;
            break;
    }

    // Validasi jenis kendaraan
    if (!Benar) {
        console.log("Jenis kendaraan salah!");
        return;
    }

    // Menghitung total biaya sebelum diskon
    let Total: number = Jam * Tarif;
    let Diskon: number = 0;
    let NamaMember: string = "";

    // Menentukan diskon berdasarkan member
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

            // Bonus diskon Gold jika parkir lebih dari 5 jam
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

    // Menambahkan denda jika karcis hilang
    if (KarcisHilang) {
        Total += Denda;
    }

    // Menentukan kategori biaya parkir
    let Kategori: string = "";

    if (Total === 0) {
        Kategori = "Gratis";
    } else if (Total < 20000) {
        Kategori = "Ringan";
    } else {
        Kategori = "Besar";
    }

    // Menampilkan hasil perhitungan
    console.log("\n====== STRUK PARKIR ======");
    console.log("Nomor Plat     : " + Plat);
    console.log("Kendaraan      : " + NamaKendaraan);
    console.log("Lama parkir    : " + Jam + " jam");
    console.log("Tarif per jam  : Rp " + Tarif);
    console.log("Member         : " + NamaMember);
    console.log("Diskon         : " + Diskon + "%");
    console.log("Karcis hilang  : " + (KarcisHilang ? "Ya" : "Tidak"));
    console.log("Denda          : Rp " + (KarcisHilang ? Denda : 0));
    console.log("Total biaya    : Rp " + Total);
    console.log("Kategori       : " + Kategori);
}

// Fungsi untuk menerima data parkir baru (Create)
function Create(): void {
    console.log("\n====== TAMBAH DATA PARKIR ======");

    // Input nomor plat kendaraan
    let Plat: string = tanya("\nNomor plat kendaraan: ");

    // Input jenis kendaraan
    console.log("\nJenis kendaraan:");
    console.log("1. Motor");
    console.log("2. Mobil");
    console.log("3. Truk");

    let Jenis: string = tanya("\nPilih kendaraan: ");

    // Input lama parkir
    let Jam: number = InputAngka("\nLama parkir (0-24 jam): ");

    // Input jenis member
    console.log("\nJenis member:");
    console.log("1. Reguler");
    console.log("2. Silver");
    console.log("3. Gold");

    let Member: string = tanya("\nPilih member: ");

    // Input status karcis
    console.log("\nKarcis hilang?");
    console.log("1. Ya");
    console.log("2. Tidak");

    let JawabanKarcis: string = tanya("\nPilih: ");

    // Memastikan input karcis hanya 1 atau 2
    while (
        JawabanKarcis !== "1" && 
        JawabanKarcis !== "2"
    ) {
        console.log("Input harus 1 atau 2!");
        JawabanKarcis = tanya("Karcis hilang? (1/2): ");
    }

    let KarcisHilang: boolean = JawabanKarcis === "1";

    // Menghitung biaya parkir
    Hitung(Plat, Jenis, Jam, Member, KarcisHilang);
}

// Menu utama
function MenuUtama(): void {
    let Pilihan: string;

    do {
        console.log("\n================================");
        console.log("   SISTEM DATA PARKIR");
        console.log("================================");
        console.log("1. Tambah data parkir");
        console.log("2. Keluar dari sistem");
        console.log("================================");

        Pilihan = tanya("Pilih menu: ");

        switch (Pilihan) {
            case "1":
                Create();
                break;

            case "2":
                console.log("Terima kasih telah menggunakan program parkir!");
                break;

            default:
                console.log("Menu tidak valid! Silakan pilih menu 1-2.");
                break;
        }

    } while (Pilihan !== "2");
}

// Menjalankan program fitur read safira
MenuUtama();