import * as readline from "readline-sync";

// Fungsi untuk menerima input dari pengguna
function tanya(Pertanyaan: string): string {
    return readline.question(Pertanyaan).trim();
}

// Denda karcis hilang, nilainya tetap
const Denda: number = 25000;

// Menyimpan seluruh data parkir selama program berjalan
interface DataParkir {
    id: number;
    Plat: string;
    Jenis: string;
    Jam: number;
    Member: string;
    KarcisHilang: boolean;
    Tarif: number;
    Diskon: number;
    Total: number;
    Kategori: string;
}

let Data: DataParkir[] = [];
let IDBerikutnya: number = 1;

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
): DataParkir | null {

    // Validasi lama parkir
    if (isNaN(Jam) || Jam < 0 || Jam > 24) {
        console.log("Lama parkir harus angka 0 sampai 24!");
        return null;
    }

    let Tarif: number = 0;
    let NamaKendaraan: string = "";
    let Benar: boolean = true;

    // Menentukan tarif berdasarkan kendaraan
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

    // Validasi jenis kendaraan
    if (!Benar) {
        console.log("Jenis kendaraan salah!");
        return null;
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

    // Mengembalikan hasil perhitungan ke dalam bentuk data
    return {
        id: 0,
        Plat: Plat,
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

// Fungsi fitur CREATE untuk menerima data parkir baru //
function Create(): void {
    console.log("\n====== TAMBAH DATA PARKIR ======");

    let Plat: string = tanya("\nPlat kendaraan: ");

    console.log("\nJenis kendaraan:");
    console.log("1. Motor");
    console.log("2. Mobil");
    console.log("3. Truk");

    let Jenis: string = tanya("\nPilih kendaraan: ");

    let Jam: number = InputAngka("\nLama parkir (0-24 jam): ");

    console.log("\nJenis member:");
    console.log("1. Reguler");
    console.log("2. Silver");
    console.log("3. Gold");

    let Member: string = tanya("\nPilih member: ");

    console.log("\nKarcis hilang?");
    console.log("1. Ya");
    console.log("2. Tidak");

    let JawabanKarcis: string = tanya("\nPilih: ");

    // Memastikan input karcis hanya Ya atau Tidak
    while (
        JawabanKarcis !== "1" &&
        JawabanKarcis !== "2"
    ) {
        console.log("Input harus 1 atau 2!");
        JawabanKarcis = tanya("Karcis hilang? (1/2): ");
    }

    let KarcisHilang: boolean = JawabanKarcis === "1";

    // Menghitung biaya parkir
    let Hasil = Hitung(Plat, Jenis, Jam, Member, KarcisHilang);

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

// Fungsi fitur READ untuk menampilkan seluruh data atau mencari berdasarkan ID
function Read(): void {
    console.log("\n====== DATA PARKIR ======");
    console.log("1. Tampilkan seluruh data parkir");
    console.log("2. Cari berdasarkan ID parkir");

    let PilihanRead: string = tanya("\nPilih menu: ");

    // SWITCH untuk memilih tampilan data
    switch (PilihanRead) {
        case "1":
            console.log("\n====== SELURUH DATA PARKIR ======");

            // Memeriksa apakah data masih kosong
            if (Data.length === 0) {
                console.log("Belum ada data parkir!");
                return;
            }

            // Menampilkan seluruh data dalam format tabel sederhana
            console.log("ID | Plat | Kendaraan | Jam | Member | Total | Kategori");
            console.log("--------------------------------------------------------");

            for (let Item of Data) {
                console.log(
                    Item.id + " | " +
                    Item.Plat + " | " +
                    Item.Jenis + " | " +
                    Item.Jam + " | " +
                    Item.Member + " | Rp " +
                    Item.Total + " | " +
                    Item.Kategori
                );
            }
            break;

        case "2":
            console.log("\n====== CARI DATA PARKIR BERDASARKAN ID ======");

            let ID: number = InputAngka("Masukkan ID parkir: ");
            let Index: number = CariID(ID);

            // Memeriksa apakah ID ditemukan
            if (Index === -1) {
                console.log("Data parkir tidak ditemukan!");
                return;
            }

            // Menampilkan detail data berdasarkan ID
            TampilkanDetail(Data[Index]!);
            break;

        default:
            console.log("Pilihan tidak valid! Silakan pilih menu 1-2.");
            break;
    }
}

// Fungsi untuk menampilkan struk parkir
function TampilkanStruk(Item: DataParkir): void {
    console.log("\n====== STRUK PARKIR ======");
    console.log("ID             : " + Item.id);
    console.log("Nomor Plat     : " + Item.Plat);
    console.log("Kendaraan      : " + Item.Jenis);
    console.log("Lama parkir    : " + Item.Jam + " jam");
    console.log("Tarif per jam  : Rp " + Item.Tarif);
    console.log("Member         : " + Item.Member);
    console.log("Diskon         : " + Item.Diskon + "%");
    console.log("Karcis hilang  : " + (Item.KarcisHilang ? "Ya" : "Tidak"));
    console.log("Total biaya    : Rp " + Item.Total);
    console.log("Kategori       : " + Item.Kategori);
}

// Fungsi untuk menampilkan detail data
function TampilkanDetail(Item: DataParkir): void {
    TampilkanStruk(Item);
}

// Fungsi untuk mencari data berdasarkan ID
function CariID(ID: number): number {
    return Data.findIndex((Item) => Item.id === ID);
}

// Fitur Update data parkir berdasarkan ID
function Update(): void {
    console.log("\n====== UPDATE DATA PARKIR ======");

    let ID: number = InputAngka("Masukkan ID yang ingin diubah: ");
    let Index: number = CariID(ID);

    // Memeriksa apakah ID ditemukan
    if (Index === -1) {
        console.log("Data parkir tidak ditemukan!");
        return;
    }

    console.log("\nData lama:");
    TampilkanStruk(Data[Index]!);

    console.log("\nMasukkan data baru:");

    let Plat: string = tanya("\nPlat kendaraan: ");

    console.log("\nJenis kendaraan:");
    console.log("1. Motor");
    console.log("2. Mobil");
    console.log("3. Truk");

    let Jenis: string = tanya("\nPilih kendaraan: ");

    let Jam: number = InputAngka("\nLama parkir (0-24 jam): ");

    console.log("\nJenis member:");
    console.log("1. Reguler");
    console.log("2. Silver");
    console.log("3. Gold");

    let Member: string = tanya("\nPilih member: ");

    console.log("\nKarcis hilang?");
    console.log("1. Ya");
    console.log("2. Tidak");

    let JawabanKarcis: string = tanya("\nPilih: ");

    // Validasi input karcis
    while (
        JawabanKarcis !== "1" &&
        JawabanKarcis !== "2"
    ) {
        console.log("Input harus 1 atau 2!");
        JawabanKarcis = tanya("Karcis hilang? (1/2): ");
    }

    let KarcisHilang: boolean = JawabanKarcis === "1";

    // Menghitung ulang data yang telah diperbarui
    let Hasil = Hitung(Plat, Jenis, Jam, Member, KarcisHilang);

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
    TampilkanDetail(Data[Index]!);
}

// Fitur Delete data berdasarkan ID parkir
function Delete(): void {
    console.log("\n====== HAPUS DATA PARKIR ======");

    let ID: number = InputAngka("Masukkan ID yang ingin dihapus: ");
    let Index: number = CariID(ID);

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

    let Konfirmasi: string = tanya("\nPilih: ");

    // Memeriksa konfirmasi pengguna
    if (Konfirmasi === "1") {
        Data.splice(Index, 1);
        console.log("\nData berhasil dihapus!");
    } else if (Konfirmasi === "2") {
        console.log("\nPenghapusan data dibatalkan!");
    } else {
        console.log("\nPilihan tidak valid! Data tidak dihapus.");
    }
}

// Fitur Search berdasarkan kata kunci dan filter kendaraan
function Search(): void {
    console.log("\n========== CARI DATA PARKIR ==========");

    const keyword: string = tanya(
        "Masukkan Plat kendaraan atau ID: "
    ).toLowerCase();

    console.log("\nFilter Jenis Kendaraan:");
    console.log("1. Motor");
    console.log("2. Mobil");
    console.log("3. Truk");

    const pilihanFilter: number = InputAngka("Pilih filter: ");

    let filterJenisKendaraan: string = "";

    if (pilihanFilter === 1) {
        filterJenisKendaraan = "Motor";
    } else if (pilihanFilter === 2) {
        filterJenisKendaraan = "Mobil";
    } else if (pilihanFilter === 3) {
        filterJenisKendaraan = "Truk";
    } else {
        console.log("Pilihan filter tidak valid!");
        return;
    }

    let jumlahHasil: number = 0;

    // Pengulangan untuk memeriksa seluruh data parkir
    for (let i = 0; i < Data.length; i++) {
        const data = Data[i];

        // IF tingkat 1: memastikan data tersedia
        if (data !== undefined) {
            const jenisKecil: string = data.Jenis.toLowerCase();
            const platKecil: string = data.Plat.toLowerCase();
            const idTeks: string = String(data.id);

            // Memeriksa kecocokan kata kunci
            const cocokKata: boolean =
                platKecil.includes(keyword) ||
                jenisKecil.includes(keyword) ||
                idTeks.includes(keyword);

            // IF tingkat 2: memeriksa kata kunci
            if (cocokKata) {

                // IF tingkat 3: memeriksa filter kendaraan
                if (data.Jenis === filterJenisKendaraan) {
                    TampilkanDetail(data);
                    jumlahHasil++;
                }
            }
        }
    }

// Menampilkan jumlah hasil pencarian
console.log("\nJumlah data ditemukan: " + jumlahHasil);

// Memeriksa apakah data ditemukan
if (jumlahHasil === 0) {
    console.log("Data tidak ditemukan!");
}
}

// Menu utama
function MenuUtama(): void {
    let Pilihan: string;

    do {
        console.log("\n================================");
        console.log("   SISTEM DATA PARKIR");
        console.log("================================");
        console.log("1. Tambah data parkir");
        console.log("2. Tampilkan data parkir");
        console.log("3. Ubah data parkir");
        console.log("4. Hapus data parkir");
        console.log("5. Cari data parkir");
        console.log("6. Keluar dari sistem");
        console.log("================================");

        Pilihan = tanya("Pilih menu: ");

        // SWITCH untuk mengatur menu utama
        switch (Pilihan) {
            case "1":
                Create();
                break;

            case "2":
                Read();
                break;

            case "3":
                Update();
                break;

            case "4":
                Delete();
                break;

            case "5":
                Search();
                break;

            case "6":
                console.log("\nTerima kasih telah menggunakan program parkir!");
                break;

            default:
                console.log("Menu tidak valid! \nSilakan pilih menu 1-6.");
                break;
        }

    } while (Pilihan !== "6");
}

// Menjalankan program
MenuUtama();