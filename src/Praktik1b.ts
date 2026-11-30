import * as readline from "readline-sync";

let jumlah: number;
let i: number;
let angkaCari: number;
let a: number[] = [];
let ditemukan: boolean = false;

// Memasukkan jumlah data
jumlah = Number(readline.question("Masukkan jumlah data : "));

// Memasukkan data ke dalam array
for (i = 0; i < jumlah; i++) {
    a[i] = Number(readline.question(`Masukkan data ke-${i + 1}: `));
}

// Memasukkan angka yang ingin dicari
angkaCari = Number(readline.question("Masukkan angka yang ingin dicari : "));

// Proses pencarian menggunakan perulangan
for (i = 0; i < jumlah; i++) {
    if (a[i] === angkaCari) {
        ditemukan = true;
        break;
    }
}

// Menampilkan hasil pencarian
if (ditemukan) {
    console.log("data ditemukan");
} else {
    console.log("data tidak ditemukan");
}