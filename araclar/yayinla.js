'use strict';
// node yayinla.js <deponun kopyası> [--prova]
// surum.txt'te yazan sürümün dosyalarını "hazir-<sürüm>" dalından alır, imzayı ve bütün özetleri denetler, yayını taslak olarak
// yükler, hepsi yüklenince görünür yapar. Shelter'ın kabul etmeyeceği (imzasız ya da özeti tutmayan) hiçbir şey yayımlanmaz.
//   hazir dalı: surum.json, surum.json.imza, yama zip'leri ve tam zip (parca-00, parca-01, … ya da tam.fark)
//   tam.fark: önceki yayının tam zip'ine göre fark; tam zip onunla baytı baytına yeniden kurulur
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');
const zlib = require('zlib');
const { execFileSync } = require('child_process');

const ACIK_ANAHTAR = `-----BEGIN PUBLIC KEY-----
MCowBQYDK2VwAyEA6WRK7BGmYd5ZoCEdENEAz731Jn4vz7V/wakRdznJ9CY=
-----END PUBLIC KEY-----`;
const depo = path.resolve(process.argv[2] || '.');
const prova = process.argv.includes('--prova');
const REPO = String(process.env.GH_REPO || '');
const is = path.join(path.dirname(depo), 'is');
const sha = (b) => crypto.createHash('sha256').update(b).digest('hex');
const kos = (k, a, o = {}) => execFileSync(k, a, { encoding: 'utf8', maxBuffer: 64 << 20, stdio: ['ignore', 'pipe', 'inherit'], ...o });
const uyu = (ms) => new Promise((r) => setTimeout(r, ms));
const ozetle = (s) => {
  console.log(s);
  if (process.env.GITHUB_STEP_SUMMARY) fs.appendFileSync(process.env.GITHUB_STEP_SUMMARY, s + '\n\n');
};

/** Tam zip'i önceki tam zip ile farktan kurar @param {Buffer} a @param {Buffer} f */
function farktan(a, f) {
  const n = f.readUInt32LE(0);
  const m = JSON.parse(f.subarray(4, 4 + n).toString('utf8'));
  if (sha(a) !== m.eski) throw new Error('Önceki yayının zip dosyası beklenen değil.');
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
  return out;
}

async function main() {
  if (!/^[\w.-]+\/[\w.-]+$/.test(REPO)) throw new Error('Depo adı okunamadı.');
  const surum = fs.readFileSync(path.join(depo, 'surum.txt'), 'utf8').trim();
  if (!/^\d+\.\d+\.\d+$/.test(surum)) throw new Error('surum.txt okunamadı.');
  const tag = 'v' + surum;
  const link = `https://github.com/${REPO}/releases/latest/download/`;
  const yayinlar = JSON.parse(kos('gh', ['api', `repos/${REPO}/releases?per_page=100`]));
  if (yayinlar.some((r) => r.tag_name === tag && !r.draft)) return ozetle(`Shelter ${surum} zaten yayında: ${link}Shelter-windows-x64.zip`);

  kos('git', ['-C', depo, 'fetch', '-q', '--depth', '1', 'origin', `hazir-${surum}`]);
  kos('git', ['-C', depo, 'worktree', 'add', '-q', '--detach', is, 'FETCH_HEAD']);
  const oku = (ad) => fs.readFileSync(path.join(is, ad));
  const veri = oku('surum.json');
  const imza = oku('surum.json.imza');
  if (!crypto.verify(null, veri, crypto.createPublicKey(ACIK_ANAHTAR), Buffer.from(imza.toString('utf8').trim(), 'base64'))) throw new Error('Sürüm bilgisinin imzası tutmadı.');
  const m = JSON.parse(veri.toString('utf8'));
  if (m.surum !== surum) throw new Error(`Sürüm bilgisi ${m.surum} diyor, beklenen ${surum}.`);
  if (m.taban !== `https://github.com/${REPO}/releases/download/${tag}/`) throw new Error('İndirme adresi bu yayını göstermiyor.');

  const cikti = path.join(path.dirname(depo), 'yayin');
  fs.mkdirSync(cikti, { recursive: true });
  const parcalar = fs.readdirSync(is).filter((x) => /^parca-\d\d$/.test(x)).sort();
  let tam;
  if (parcalar.length) tam = Buffer.concat(parcalar.map(oku));
  else {
    kos('gh', ['release', 'download', '--repo', REPO, '--pattern', m.tam.ad, '--dir', path.join(cikti, 'onceki')]);
    tam = farktan(fs.readFileSync(path.join(cikti, 'onceki', m.tam.ad)), oku('tam.fark'));
  }
  const dosyalar = [];
  for (const [p, b] of [[m.tam, tam], ...m.yamalar.map((y) => [y, oku(y.ad)])]) {
    if (path.basename(p.ad) !== p.ad || b.length !== p.boyut || sha(b) !== p.sha256) throw new Error(`Dosyanın özeti tutmadı: ${p.ad}`);
    fs.writeFileSync(path.join(cikti, p.ad), b);
    dosyalar.push(path.join(cikti, p.ad));
    console.log('tamam:', p.ad, p.boyut);
  }
  fs.writeFileSync(path.join(cikti, 'surum.json'), veri);
  fs.writeFileSync(path.join(cikti, 'surum.json.imza'), imza);
  dosyalar.push(path.join(cikti, 'surum.json'), path.join(cikti, 'surum.json.imza'));
  if (prova) return ozetle(`Prova tamam: Shelter ${surum}, ${dosyalar.length} dosya hazır, hiçbir şey yayımlanmadı.`);

  // yarım kalmış önceki denemenin taslağı (hiç görünür olmadı)
  for (const r of yayinlar) if (r.tag_name === tag && r.draft) kos('gh', ['api', '-X', 'DELETE', `repos/${REPO}/releases/${r.id}`]);
  const not = path.join(cikti, 'not.txt');
  fs.writeFileSync(not, `${m.notlar || ''}\n\n**İndir:** [Shelter-windows-x64.zip](${link}${m.tam.ad})\n`);
  kos('gh', ['release', 'create', tag, ...dosyalar, '--repo', REPO, '--target', 'main', '--title', `Shelter ${surum}`, '--notes-file', not, '--draft']);
  const taslak = JSON.parse(kos('gh', ['api', `repos/${REPO}/releases?per_page=100`])).find((r) => r.tag_name === tag && r.draft);
  if (!taslak || taslak.assets.length !== dosyalar.length || taslak.assets.some((x) => x.state !== 'uploaded')) throw new Error('Dosyaların hepsi yüklenemedi; yayın görünür yapılmadı. Düğmeye yeniden basılabilir.');
  kos('gh', ['api', '-X', 'PATCH', `repos/${REPO}/releases/${taslak.id}`, '-F', 'draft=false', '-f', 'make_latest=true']);

  // Shelter'ların baktığı adresten geri okunur
  for (let i = 0; ; i++) {
    const r = await fetch(`${link}surum.json?t=${Date.now()}`, { cache: 'no-store' }).catch(() => null);
    if (r && r.ok && sha(Buffer.from(await r.arrayBuffer())) === sha(veri)) break;
    if (i >= 11) throw new Error('Yayın yapıldı ama sürüm bilgisi yayın adresinden okunamadı.');
    await uyu(5000);
  }
  ozetle(`Shelter ${surum} yayında. İndirme bağlantısı: ${link}${m.tam.ad}`);
}
main().catch((e) => {
  console.error(e.message);
  if (process.env.GITHUB_STEP_SUMMARY) fs.appendFileSync(process.env.GITHUB_STEP_SUMMARY, `Yayımlanamadı: ${e.message}\n`);
  process.exit(1);
});
