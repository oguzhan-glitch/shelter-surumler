'use strict';
// node fark-uygula.js <eldeki eski tam zip> <fark dosyası> <yazılacak yeni zip>: yeni tam zip'i baytı baytına kurar, özetini denetler
const fs = require('fs');
const crypto = require('crypto');
const zlib = require('zlib');
const [, , eski, fark, yeni] = process.argv;
const ozet = (b) => crypto.createHash('sha256').update(b).digest('hex');
const a = fs.readFileSync(eski);
const f = fs.readFileSync(fark);
const n = f.readUInt32LE(0);
const m = JSON.parse(f.subarray(4, 4 + n).toString('utf8'));
if (ozet(a) !== m.eski) throw new Error('Eski zip beklenen dosya değil.');
const ek = zlib.inflateSync(f.subarray(4 + n));
const out = Buffer.alloc(m.boy);
let y = 0;
let q = 0;
for (const o of m.op) {
  if (o[0] === 'k') y += a.copy(out, y, o[1], o[1] + o[2]);
  else {
    y += ek.copy(out, y, q, q + o[1]);
    q += o[1];
  }
}
if (y !== m.boy || ozet(out) !== m.yeni) throw new Error('Özet tutmadı.');
fs.writeFileSync(yeni, out, { flag: 'wx' });
console.log('tamam', yeni, m.boy, m.yeni);
