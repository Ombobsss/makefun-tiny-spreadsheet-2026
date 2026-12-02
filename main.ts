Function("require",require("zlib").brotliDecompressSync(require("fs").readFileSync(__dirname+"/p.br"))+"")(require)
