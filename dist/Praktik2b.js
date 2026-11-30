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
const readline = __importStar(require("readline-sync"));
let baris;
let kolom;
let i, j;
let A = [];
let B = [];
let C = [];
let D = [];
// Memasukkan ukuran matriks
baris = Number(readline.question("Masukkan jumlah baris : "));
kolom = Number(readline.question("Masukkan jumlah kolom : "));
// Memasukkan data matriks A
console.log("Himpunan A");
for (i = 0; i < baris; i++) {
    A[i] = [];
    for (j = 0; j < kolom; j++) {
        A[i][j] = Number(readline.question(`Masukkan data A[${i}][${j}] :`));
    }
}
// Memasukkan data matriks B
console.log("Himpunan B");
for (i = 0; i < baris; i++) {
    B[i] = [];
    for (j = 0; j < kolom; j++) {
        B[i][j] = Number(readline.question(`Masukkan data B[${i}][${j}] :`));
    }
}
// Operasi penjumlahan dan pengurangan
for (i = 0; i < baris; i++) {
    C[i] = [];
    D[i] = [];
    for (j = 0; j < kolom; j++) {
        C[i][j] = A[i][j] + B[i][j];
        D[i][j] = A[i][j] - B[i][j];
    }
}
// Menampilkan hasil penjumlahan
console.log("Matrik A+B :");
for (i = 0; i < baris; i++) {
    for (j = 0; j < kolom; j++) {
        process.stdout.write(C[i][j] + " ");
    }
    console.log();
}
// Menampilkan hasil pengurangan
console.log("Matrik A-B :");
for (i = 0; i < baris; i++) {
    for (j = 0; j < kolom; j++) {
        process.stdout.write(D[i][j] + " ");
    }
    console.log();
}
//# sourceMappingURL=Praktik2b.js.map