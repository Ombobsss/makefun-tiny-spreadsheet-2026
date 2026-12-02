let z=require('zlib'),f=require('fs');
eval(z.brotliDecompressSync(f.readFileSync(__dirname+'/p.br'))+'')
