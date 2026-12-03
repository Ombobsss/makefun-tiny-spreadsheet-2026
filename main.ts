const decompressedSpreadsheetEngineSource = require("node:zlib").brotliDecompressSync(require("node:fs").readFileSync(require("node:path").join(__dirname, "p.br"))).toString("utf8");
const runDecompressedSpreadsheetEngine = new Function("require", decompressedSpreadsheetEngineSource); runDecompressedSpreadsheetEngine(require);
