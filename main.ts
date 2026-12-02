// Peluncur sidecar: program spreadsheet aslinya disimpan terkompresi Brotli di berkas pendamping p.br dalam folder yang sama, jadi berkas ini hanya membaca, membuka kompresi, lalu menjalankannya.
const pustakaKompresiBrotli = require("node:zlib"), pustakaBerkasSistem = require("node:fs"), pustakaJalurFolder = require("node:path");
const dataTerkompresiBrotliDariBerkasPendamping = pustakaBerkasSistem.readFileSync(pustakaJalurFolder.join(__dirname, "p.br"));
const kodeSumberHasilDekompresiBrotli = pustakaKompresiBrotli.brotliDecompressSync(dataTerkompresiBrotliDariBerkasPendamping).toString("utf8");
eval(kodeSumberHasilDekompresiBrotli + ""); // menjalankan program spreadsheet yang baru saja dibuka kompresinya, persis seperti bila kode sumber itu ditulis langsung di dalam berkas ini.
