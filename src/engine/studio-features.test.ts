import test from 'node:test';
import assert from 'node:assert/strict';
import {
  DAFTAR_GAYA_VIRAL,
  KELOMPOK_GAYA_VIRAL,
  buatDefsGayaViral,
  buatLapisanLatarGayaViral,
  cariGayaViral,
  hiasTokohUntukGayaViral,
} from './gaya-viral.js';
import {
  GERAK_LATAR_DAFTAR,
  PRESET_LATAR_DAFTAR,
  buatAnimasiGerakLatar,
  buatDefsLatar,
  hitungPreserveAspectRatio,
  hitungTransformGambarKustom,
  normalisasiLatar,
  renderLatarLengkap,
} from './latar-engine.js';

test('Gaya Animasi Viral memiliki tepat 18 gaya lengkap dengan defs, latar, dan transformasi tokoh', () => {
  assert.equal(KELOMPOK_GAYA_VIRAL, 'Gaya Animasi Viral');
  assert.equal(DAFTAR_GAYA_VIRAL.length, 18);

  const expectedIds = [
    'pixel-art-8bit',
    'kapur-tulis',
    'komik-pop-comic',
    'flat-vector-poster',
    'garis-minimal',
    'cat-air',
    'blueprint',
    'risograph',
    'retro-anime',
    'paper-cutout',
    'ps2-3d-retro',
    'cinematic-3d',
    'soft-3d',
    'low-poly-3d',
    'balok-mainan-lego',
    'claymation',
    'diorama-miniatur',
    'neon',
  ];

  for (const id of expectedIds) {
    const gaya = cariGayaViral(id);
    assert.ok(gaya, `Gaya ${id} harus ada`);
    assert.equal(gaya.kelompok, 'Gaya Animasi Viral');
    assert.ok(gaya.palet.latar && gaya.palet.garis);

    const defs = buatDefsGayaViral(gaya, 'uji', 360, 640);
    assert.equal(typeof defs, 'string');

    const layers = buatLapisanLatarGayaViral(gaya, 360, 640, 1.0, 'uji');
    assert.ok(layers.bawah || layers.atas || layers.wrapperAttr, `Lapisan latar gaya ${id} harus aktif`);

    const sampleChar = '<g><rect x="-10" y="0" width="20" height="30" fill="#E4572E" stroke="#2B2622" stroke-width="2"/></g>';
    const styledChar = hiasTokohUntukGayaViral(sampleChar, gaya, 'uji');
    assert.notEqual(styledChar, sampleChar, `Tokoh harus berubah tampilannya untuk gaya ${id}`);
  }
});

test('Preset latar mencakup 11 preset lama + 10 preset cerita baru (total 21)', () => {
  assert.equal(PRESET_LATAR_DAFTAR.length, 21);
  const newIds = [
    'langit-malam',
    'laut-dalam',
    'pegunungan-salju',
    'kota-senja',
    'perpustakaan',
    'taman-bunga',
    'stasiun-luar-angkasa',
    'sungai-air-terjun',
    'gurun-pasir',
    'puncak-gunung',
  ];
  for (const id of newIds) {
    const found = PRESET_LATAR_DAFTAR.find((p) => p.id === id);
    assert.ok(found, `Preset baru ${id} harus tersedia`);
    const svg = renderLatarLengkap({
      latar: { preset: id, warnaUtama: '#112233', warnaAksen: '#FFAA00' },
      w: 360,
      h: 640,
      waktu: 0.5,
      idSuffix: 'uji',
    });
    assert.ok(svg.includes('#112233') || svg.includes('#FFAA00'));
  }
});

test('Kompatibilitas 3 proyek lama: normalisasiLatar menjaga field lama tetap aman', () => {
  const proyekLama1 = normalisasiLatar({ preset: 'rumah', warnaUtama: '#FBF6EC', warnaAksen: '#F6C85F', pola: 'halus' });
  const proyekLama2 = normalisasiLatar({ preset: 'desa', warnaUtama: '#FFFBEB', warnaAksen: '#65A30D' });
  const proyekLama3 = normalisasiLatar(undefined);

  assert.equal(proyekLama1.preset, 'rumah');
  assert.equal(proyekLama1.gerak, 'diam');
  assert.equal(proyekLama1.gradien.aktif, false);
  assert.equal(proyekLama1.polaNusantara.aktif, false);
  assert.deepEqual(proyekLama1.elemen, []);

  assert.equal(proyekLama2.preset, 'desa');
  assert.equal(proyekLama3.preset, 'rumah');
});

test('Gerak latar menghasilkan animasi deterministik berbeda antar frame untuk ekspor WebM', () => {
  const ids = GERAK_LATAR_DAFTAR.map((g) => g.id);
  assert.deepEqual(ids, ['diam', 'ombak', 'awan', 'hujan', 'bintang', 'daun', 'gelembung']);

  assert.equal(buatAnimasiGerakLatar('diam', 1, 360, 640, 1.0), '');

  for (const gerak of ['ombak', 'awan', 'hujan', 'bintang', 'daun', 'gelembung']) {
    const frameA = buatAnimasiGerakLatar(gerak, 1.0, 360, 640, 0.5);
    const frameB = buatAnimasiGerakLatar(gerak, 1.0, 360, 640, 2.0);
    const frameCepat = buatAnimasiGerakLatar(gerak, 2.2, 360, 640, 0.5);
    assert.ok(frameA.length > 20, `Gerak ${gerak} harus menghasilkan SVG`);
    assert.notEqual(frameA, frameB, `Gerak ${gerak} harus berubah antar frame`);
    assert.notEqual(frameA, frameCepat, `Kecepatan gerak ${gerak} harus memengaruhi posisi`);
  }
});

test('Latar gambar kustom (crop tanpa distorsi) dan fitur Pembuat Latar (gradien, pola Nusantara, elemen)', () => {
  assert.equal(hitungPreserveAspectRatio('tengah'), 'xMidYMid slice');
  assert.equal(hitungPreserveAspectRatio('atas'), 'xMidYMin slice');
  assert.equal(hitungPreserveAspectRatio('bawah'), 'xMidYMax slice');
  assert.ok(hitungTransformGambarKustom('tengah', 1.5, 360, 640).includes('scale(1.500)'));

  const customLatar = normalisasiLatar({
    preset: 'gambar-kustom',
    gambarCustom: {
      dataUrl: 'data:image/png;base64,AAAA',
      posisi: 'atas',
      zoom: 1.4,
    },
    gradien: { aktif: true, warna1: '#E4572E', warna2: '#1F7A8C', arah: 'diagonal' },
    polaNusantara: { aktif: true, polaId: 'pol-batik-01', opasitas: 0.3 },
    elemen: [
      { id: 'el1', tipe: 'awan', x: 30, y: 20, skala: 1.2 },
      { id: 'el2', tipe: 'pelangi', x: 50, y: 35, skala: 1.5 },
    ],
  });

  const defs = buatDefsLatar(customLatar, 'pl', { id: 'pol-batik-01', tipe: 'batik', skala: 28, warnaPola: '#1F7A8C' });
  assert.ok(defs.includes('latar-grad-pl'));
  assert.ok(defs.includes('latar-pola-pl'));

  const svg = renderLatarLengkap({
    latar: customLatar,
    w: 360,
    h: 640,
    waktu: 0.5,
    idSuffix: 'pl',
  });
  assert.ok(svg.includes('data:image/png;base64,AAAA'));
  assert.ok(svg.includes('preserveAspectRatio="xMidYMin slice"'));
  assert.ok(svg.includes('data-elemen-id="el1"'));
  assert.ok(svg.includes('data-elemen-id="el2"'));
});

test('Warna langit otomatis menyesuaikan gaya viral gelap/kuat & preset cerita baru tanpa merusak warna kustom', () => {
  const neonGaya = cariGayaViral('neon');
  assert.ok(neonGaya);
  const svgNeon = renderLatarLengkap({
    latar: { preset: 'rumah', warnaUtama: '#FBF6EC', warnaAksen: '#F6C85F' },
    gaya: neonGaya,
    w: 360,
    h: 640,
    waktu: 0,
    idSuffix: 'neon-test',
  });
  assert.ok(svgNeon.includes(`fill="${neonGaya.palet.latar}"`), 'Gaya Neon harus memakai warna langit gelap gaya neon');

  const svgLangitMalam = renderLatarLengkap({
    latar: { preset: 'langit-malam', warnaUtama: '#FBF6EC', warnaAksen: '#F6C85F' },
    w: 360,
    h: 640,
    waktu: 0,
    idSuffix: 'malam-test',
  });
  assert.ok(svgLangitMalam.includes('fill="#0F172A"'), 'Preset Langit Malam Berbintang harus memakai warna langit malam (#0F172A)');

  const svgKustom = renderLatarLengkap({
    latar: { preset: 'langit-malam', warnaUtama: '#123456', warnaAksen: '#F6C85F', warnaKustom: true },
    gaya: neonGaya,
    w: 360,
    h: 640,
    waktu: 0,
    idSuffix: 'kustom-test',
  });
  assert.ok(svgKustom.includes('fill="#123456"'), 'Warna kustom manual harus dipertahankan');
});

