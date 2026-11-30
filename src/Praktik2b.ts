import * as readline from "readline-sync";

let baris: number;
let kolom: number;
let i: number, j: number;

let A: number[][] = [];
let B: number[][] = [];
let C: number[][] = [];
let D: number[][] = [];

// Memasukkan ukuran matriks
baris = Number(readline.question("Masukkan jumlah baris : "));
kolom = Number(readline.question("Masukkan jumlah kolom : "));

// Memasukkan data matriks A
console.log("Himpunan A");
for (i = 0; i < baris; i++) {
    A[i] = [];
    for (j = 0; j < kolom; j++) {
        A[i]![j] = Number(
            readline.question(`Masukkan data A[${i}][${j}] :`)
        );
    }
}

// Memasukkan data matriks B
console.log("Himpunan B");
for (i = 0; i < baris; i++) {
    B[i] = [];
    for (j = 0; j < kolom; j++) {
        B[i]![j] = Number(
            readline.question(`Masukkan data B[${i}][${j}] :`)
        );
    }
}

// Operasi penjumlahan dan pengurangan
for (i = 0; i < baris; i++) {
    C[i] = [];
    D[i] = [];

    for (j = 0; j < kolom; j++) {
        C[i]![j] = A[i]![j]! + B[i]![j]!;
        D[i]![j] = A[i]![j]! - B[i]![j]!;
    }
}

// Menampilkan hasil penjumlahan
console.log("Matrik A+B :");
for (i = 0; i < baris; i++) {
    for (j = 0; j < kolom; j++) {
        process.stdout.write(C[i]![j] + " ");
    }
    console.log();
}

// Menampilkan hasil pengurangan
console.log("Matrik A-B :");
for (i = 0; i < baris; i++) {
    for (j = 0; j < kolom; j++) {
        process.stdout.write(D[i]![j] + " ");
    }
    console.log();
}