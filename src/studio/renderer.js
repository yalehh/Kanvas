import {
  E as buatFilterGayaSvg,
  Q as escapeXml,
  Z as bacaLokal,
  f as renderTokohGroup,
  l as ambilRendererMedia,
  ot as ambilData,
  w as cariGaya,
} from './core.js';
import { buatLapisanLatarGayaViral } from '../engine/gaya-viral.js';
import {
  PRESET_LATAR_DAFTAR,
  buatDefsLatar,
  normalisasiLatar,
  renderLatarLengkap,
} from '../engine/latar-engine.js';

export function dimensiUntukRasio(rasio = '9:16') {
  if (rasio === '1:1') return { w: 540, h: 540 };
  if (rasio === '16:9') return { w: 640, h: 360 };
  return { w: 360, h: 640 };
}

export function gayaEfektifScene(scene, proyek) {
  if (scene?.gaya && typeof scene.gaya === 'object' && scene.gaya.id) {
    return scene.gaya;
  }
  if (scene?.gayaId) {
    return cariGaya(scene.gayaId);
  }
  if (proyek?.gaya && typeof proyek.gaya === 'object') {
    return proyek.gaya;
  }
  return cariGaya('kertas-hangat-tinta');
}

function transformKamera(efek, progres, w, h) {
  let skala = 1;
  let dx = 0;
  let dy = 0;
  if (efek === 'zoomMasuk') {
    skala = 1 + progres * 0.12;
  } else if (efek === 'zoomKeluar') {
    skala = 1.12 - progres * 0.12;
  } else if (efek === 'geserKiri') {
    dx = (0.5 - progres) * 28;
  } else if (efek === 'geserKanan') {
    dx = (progres - 0.5) * 28;
  } else if (efek === 'goyang') {
    dy = Math.sin(progres * Math.PI * 6) * 4;
  }
  const cx = w / 2;
  const cy = h / 2;
  return `translate(${cx + dx}, ${cy + dy}) scale(${skala.toFixed(3)}) translate(${-cx}, ${-cy})`;
}

export function buatSvgScene(scene, proyek, waktu = 0, opsi = {}) {
  const { w, h } = dimensiUntukRasio(proyek?.pengaturan?.rasio || '9:16');
  const gaya = gayaEfektifScene(scene, proyek);
  const durasi = Math.max(1, Number(scene?.durasi || 5));
  const progres = Math.max(0, Math.min(1, waktu / durasi));
  const modeRingan = opsi.modeRingan ?? bacaLokal('mode-ringan', false) === true;
  const idSuffix = opsi.idSuffix || 'kanvas';

  const latarNorm = normalisasiLatar(scene?.latar);
  const katalogVisual = ambilData('katalog-visual') || {};
  const polaObj =
    latarNorm.polaNusantara.aktif && Array.isArray(katalogVisual.polaLatar)
      ? katalogVisual.polaLatar.find((p) => p.id === latarNorm.polaNusantara.polaId) || null
      : null;

  const defsGaya = buatFilterGayaSvg(gaya, modeRingan, idSuffix, w, h);
  const defsLatar = buatDefsLatar(latarNorm, idSuffix, polaObj);
  const camTransform = transformKamera(scene?.efekKamera || 'diam', progres, w, h);

  const durasiNarasi = Number(scene?.audio?.durasiNarasi || durasi * 0.85);
  const mulutBicara =
    scene?.audio?.sumber !== 'senyap' && waktu < durasiNarasi
      ? Math.max(0, Math.sin(waktu * 16) * 0.5 + 0.5)
      : 0;

  const daftarTokoh = proyek?.tokoh || [];
  const penempatanSvg = (Array.isArray(scene?.penempatan) ? scene.penempatan : [])
    .map((p, idx) => {
      const tokoh = daftarTokoh.find((t) => t.id === p.tokohId) || daftarTokoh[idx];
      if (!tokoh) return '';
      let px = ((p.x ?? 50) / 100) * w;
      let py = ((p.y ?? 64) / 100) * h;
      const skala = p.skala || 1.3;
      let op = 1;
      if (waktu < 0.45 && !opsi.tanpaMasuk) {
        const progMasuk = waktu / 0.45;
        if (p.masuk === 'geser') px -= (1 - progMasuk) * 90;
        else if (p.masuk === 'jatuh') py -= (1 - progMasuk) * 110;
        else if (p.masuk === 'pudar') op = progMasuk;
        else if (p.masuk === 'loncat') py -= Math.sin((1 - progMasuk) * Math.PI) * 55;
      }
      const tokohSvg = renderTokohGroup(tokoh, {
        waktu,
        pose: p.pose || 'berdiri',
        aksi: p.aksi || 'idle',
        ekspresi: p.ekspresi || tokoh.ekspresiDefault,
        bicara: idx === 0 ? mulutBicara : 0,
        hadap: p.hadap || 'kanan',
        gaya,
        idSuffix,
      });
      return `<g data-penempatan-idx="${idx}" opacity="${op.toFixed(2)}" transform="translate(${px.toFixed(1)}, ${py.toFixed(1)}) scale(${skala})">${tokohSvg}</g>`;
    })
    .join('');

  let mediaSvg = '';
  const sumberMedia = scene?.sumberMedia;
  if (sumberMedia?.jenis) {
    const rendererMedia = ambilRendererMedia(sumberMedia.jenis);
    if (rendererMedia) {
      let dataMedia = sumberMedia.data || null;
      if (!dataMedia && sumberMedia.ref && proyek?.media) {
        const keyMap = {
          slideshow: 'slideshow',
          komik: 'komik',
          logo: 'logoAnim',
          karusel: 'karusel',
          potongan: 'potongan',
        };
        const list = proyek.media[keyMap[sumberMedia.jenis] || sumberMedia.jenis] || [];
        dataMedia = list.find((item) => item.id === sumberMedia.ref) || null;
      }
      if (dataMedia) {
        mediaSvg = rendererMedia(dataMedia, {
          w,
          h,
          waktu,
          durasi,
          progres,
          gaya,
          proyek,
        });
      }
    }
  }

  const viralLayers = buatLapisanLatarGayaViral(gaya, w, h, waktu, idSuffix);
  const latarSvg = renderLatarLengkap({
    latar: latarNorm,
    gaya,
    w,
    h,
    waktu,
    idSuffix,
    polaObj,
  });

  const teksLayar = (scene?.teksLayar || '').trim();
  const teksLayarSvg = teksLayar
    ? `
      <g transform="translate(${w / 2}, ${Math.round(h * 0.13)})">
        <rect x="${-Math.min(w * 0.42, teksLayar.length * 7.5 + 24)}" y="-22" width="${Math.min(w * 0.84, teksLayar.length * 15 + 48)}" height="42" rx="10" fill="${gaya.palet.sorot}" stroke="${gaya.palet.garis}" stroke-width="2.5"/>
        <text x="0" y="5" text-anchor="middle" font-family="${gaya.font}, sans-serif" font-weight="800" font-size="18" fill="${gaya.palet.garis}">${teksLayar.replace(/[<>&]/g, '')}</text>
      </g>
    `
    : '';

  const wmSvg =
    proyek?.brand?.tampilkanWatermark && (proyek?.brand?.teksWatermark || proyek?.brand?.nama)
      ? `<g opacity="0.72" transform="translate(${w - 14}, ${h - 14})">
          <rect x="-118" y="-22" width="118" height="22" rx="6" fill="rgba(43,38,34,0.68)"/>
          <text x="-59" y="-7" text-anchor="middle" font-size="10" font-weight="700" fill="#FBF6EC">${escapeXml((proyek.brand.teksWatermark || proyek.brand.nama).slice(0, 18))}</text>
        </g>`
      : '';

  const getarAttr = !modeRingan && gaya.getaranGaris > 0 ? `filter="url(#gaya-getar-${idSuffix})"` : '';
  const grainOverlay =
    !modeRingan && gaya.teksturGrain > 0
      ? `<rect x="0" y="0" width="${w}" height="${h}" filter="url(#gaya-grain-${idSuffix})" opacity="0.35" pointer-events="none"/>`
      : '';

  return `
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="100%" height="100%" role="img" aria-label="Pratinjau visual ${escapeXml(scene?.judul || 'adegan')}">
      <defs>${defsGaya}${defsLatar}</defs>
      ${
        mediaSvg ||
        `<g transform="${camTransform}" ${getarAttr} ${viralLayers.wrapperAttr}>
          ${latarSvg}
          ${viralLayers.bawah}
          ${penempatanSvg}
          ${viralLayers.atas}
        </g>`
      }
      ${teksLayarSvg}
      ${wmSvg}
      ${grainOverlay}
    </svg>
  `;
}

export function renderKeWadah(scene, proyek, wadah, opsi = {}) {
  if (!wadah) return;
  wadah.innerHTML = buatSvgScene(scene, proyek, opsi.waktu || 0, opsi);
}

export async function renderFrameKeCanvas(scene, proyek, waktu, ctx, w, h) {
  const svgStr = buatSvgScene(scene, proyek, waktu, {
    modeRingan: true,
    idSuffix: 'ekspor',
  });
  const blob = new Blob([svgStr], { type: 'image/svg+xml;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  try {
    const img = new Image();
    await new Promise((resolve, reject) => {
      img.onload = resolve;
      img.onerror = reject;
      img.src = url;
    });
    ctx.clearRect(0, 0, w, h);
    ctx.drawImage(img, 0, 0, w, h);
  } finally {
    URL.revokeObjectURL(url);
  }
}

export {
  PRESET_LATAR_DAFTAR as t,
  buatSvgScene as n,
  renderKeWadah as i,
  renderFrameKeCanvas as r,
  PRESET_LATAR_DAFTAR,
};