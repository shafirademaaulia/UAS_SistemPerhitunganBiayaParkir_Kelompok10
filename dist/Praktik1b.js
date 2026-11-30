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
let jumlah;
let i;
let angkaCari;
let a = [];
let ditemukan = false;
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
}
else {
    console.log("data tidak ditemukan");
}
//# sourceMappingURL=Praktik1b.js.map