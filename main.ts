// Peluncur sidecar: program spreadsheet aslinya disimpan terkompresi (Brotli) di berkas pendamping p.br dalam folder yang sama, lalu dibaca, dibuka kompresinya, dan dijalankan di sini supaya berkas utama ini tetap mungil.
const perkakasKompresiBrotli = require("node:zlib"), perkakasBerkasSistem = require("node:fs"), perkakasJalurFolder = require("node:path");
const gumpalanTerkompresiDariPendamping = perkakasBerkasSistem.readFileSync(perkakasJalurFolder.join(__dirname, "p.br"));
const teksKodeSumberHasilDekompresi = perkakasKompresiBrotli.brotliDecompressSync(gumpalanTerkompresiDariPendamping).toString("utf8");
eval(teksKodeSumberHasilDekompresi + ""); // menjalankan program spreadsheet yang barusan dibuka kompresinya, persis seperti berkas itu ditulis langsung di sini.
