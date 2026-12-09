export const PRESET_LATAR_DAFTAR = [
  // 11 preset asli (dipertahankan untuk kompatibilitas proyek lama)
  { id: 'rumah', nama: 'Ruang Rumah Hangat', warnaAwan: '#FFFFFF', warnaBukit: '#E9C46A', warnaLangitDefault: '#FBF6EC' },
  { id: 'kota', nama: 'Kota & Gedung', warnaAwan: '#CBD5E1', warnaBukit: '#64748B', warnaLangitDefault: '#E2E8F0' },
  { id: 'desa', nama: 'Desa Nusantara', warnaAwan: '#FEF3C7', warnaBukit: '#65A30D', warnaLangitDefault: '#FEF9C3' },
  { id: 'sawah', nama: 'Sawah Terasering', warnaAwan: '#ECFDF5', warnaBukit: '#4D7C0F', warnaLangitDefault: '#ECFDF5' },
  { id: 'pantai', nama: 'Pantai Tropis', warnaAwan: '#E0F2FE', warnaBukit: '#0284C7', warnaLangitDefault: '#BAE6FD' },
  { id: 'hutan', nama: 'Hutan Sejuk', warnaAwan: '#DCFCE7', warnaBukit: '#15803D', warnaLangitDefault: '#DCFCE7' },
  { id: 'kelas', nama: 'Ruang Kelas', warnaAwan: '#FEF9C3', warnaBukit: '#1E3A2F', warnaLangitDefault: '#FEFCE8' },
  { id: 'dapur', nama: 'Dapur Masak', warnaAwan: '#FFEDD5', warnaBukit: '#D97706', warnaLangitDefault: '#FFF7ED' },
  { id: 'kantor', nama: 'Ruang Kerja', warnaAwan: '#E2E8F0', warnaBukit: '#334155', warnaLangitDefault: '#F1F5F9' },
  { id: 'luar-angkasa', nama: 'Luar Angkasa', warnaAwan: '#38BDF8', warnaBukit: '#1E1B4B', warnaLangitDefault: '#0F172A' },
  { id: 'pasar', nama: 'Pasar Pagi Ramai', warnaAwan: '#FEF3C7', warnaBukit: '#E4572E', warnaLangitDefault: '#FEF3C7' },

  // 10 preset cerita baru
  { id: 'langit-malam', nama: 'Langit Malam Berbintang', warnaAwan: '#334155', warnaBukit: '#1E293B', warnaLangitDefault: '#0F172A', baru: true },
  { id: 'laut-dalam', nama: 'Laut Dalam', warnaAwan: '#38BDF8', warnaBukit: '#0369A1', warnaLangitDefault: '#082F49', baru: true },
  { id: 'pegunungan-salju', nama: 'Pegunungan Bersalju', warnaAwan: '#F8FAFC', warnaBukit: '#64748B', warnaLangitDefault: '#E0F2FE', baru: true },
  { id: 'kota-senja', nama: 'Kota Senja', warnaAwan: '#FDBA74', warnaBukit: '#7C2D12', warnaLangitDefault: '#FDBA74', baru: true },
  { id: 'perpustakaan', nama: 'Perpustakaan', warnaAwan: '#FEF3C7', warnaBukit: '#78350F', warnaLangitDefault: '#F5EBE0', baru: true },
  { id: 'taman-bunga', nama: 'Taman Bunga', warnaAwan: '#FCE7F3', warnaBukit: '#4D7C0F', warnaLangitDefault: '#ECFDF5', baru: true },
  { id: 'stasiun-luar-angkasa', nama: 'Stasiun Luar Angkasa', warnaAwan: '#94A3B8', warnaBukit: '#0F172A', warnaLangitDefault: '#090D16', baru: true },
  { id: 'sungai-air-terjun', nama: 'Sungai & Air Terjun', warnaAwan: '#E0F2FE', warnaBukit: '#15803D', warnaLangitDefault: '#E0F2FE', baru: true },
  { id: 'gurun-pasir', nama: 'Gurun Pasir', warnaAwan: '#FEF08A', warnaBukit: '#D97706', warnaLangitDefault: '#FEF3C7', baru: true },
  { id: 'puncak-gunung', nama: 'Puncak Gunung', warnaAwan: '#F1F5F9', warnaBukit: '#475569', warnaLangitDefault: '#DBEAFE', baru: true },
];

export const GERAK_LATAR_DAFTAR = [
  { id: 'diam', nama: 'Diam' },
  { id: 'ombak', nama: 'Ombak Bergerak' },
  { id: 'awan', nama: 'Awan Bergerak' },
  { id: 'hujan', nama: 'Hujan Turun' },
  { id: 'bintang', nama: 'Bintang Berkelip' },
  { id: 'daun', nama: 'Daun Jatuh' },
  { id: 'gelembung', nama: 'Gelembung Naik' },
];

export const ARAH_GRADIEN_DAFTAR = [
  { id: 'atas-bawah', nama: 'Atas ke Bawah' },
  { id: 'bawah-atas', nama: 'Bawah ke Atas' },
  { id: 'kiri-kanan', nama: 'Kiri ke Kanan' },
  { id: 'diagonal', nama: 'Diagonal' },
  { id: 'radial', nama: 'Radial (Tengah)' },
];

export const TIPE_ELEMEN_LATAR = [
  { id: 'awan', nama: 'Awan', ikon: '☁️' },
  { id: 'ombak', nama: 'Ombak', ikon: '🌊' },
  { id: 'bintang', nama: 'Bintang', ikon: '⭐' },
  { id: 'pelangi', nama: 'Pelangi', ikon: '🌈' },
  { id: 'matahari', nama: 'Matahari', ikon: '☀️' },
  { id: 'bulan', nama: 'Bulan', ikon: '🌙' },
];

export function normalisasiLatar(latar = {}) {
  const src = latar && typeof latar === 'object' ? latar : {};
  return {
    preset: src.preset || 'rumah',
    warnaUtama: src.warnaUtama || '#FBF6EC',
    warnaAksen: src.warnaAksen || '#F6C85F',
    warnaKustom: Boolean(src.warnaKustom),
    pola: src.pola || 'halus',
    gerak: src.gerak || 'diam',
    kecepatanGerak: Math.max(0.2, Math.min(3, Number(src.kecepatanGerak ?? 1))),
    gambarCustom: src.gambarCustom
      ? {
          dataUrl: src.gambarCustom.dataUrl || '',
          assetId: src.gambarCustom.assetId || null,
          nama: src.gambarCustom.nama || 'Gambar Kustom',
          posisi: ['tengah', 'atas', 'bawah'].includes(src.gambarCustom.posisi)
            ? src.gambarCustom.posisi
            : 'tengah',
          zoom: Math.max(1, Math.min(3, Number(src.gambarCustom.zoom ?? 1))),
        }
      : null,
    gradien: src.gradien
      ? {
          aktif: Boolean(src.gradien.aktif),
          warna1: src.gradien.warna1 || src.warnaUtama || '#FBF6EC',
          warna2: src.gradien.warna2 || src.warnaAksen || '#F6C85F',
          arah: src.gradien.arah || 'atas-bawah',
        }
      : {
          aktif: false,
          warna1: src.warnaUtama || '#FBF6EC',
          warna2: src.warnaAksen || '#F6C85F',
          arah: 'atas-bawah',
        },
    polaNusantara: src.polaNusantara
      ? {
          aktif: Boolean(src.polaNusantara.aktif),
          polaId: src.polaNusantara.polaId || 'pol-batik-01',
          opasitas: Math.max(0.05, Math.min(0.85, Number(src.polaNusantara.opasitas ?? 0.22))),
        }
      : {
          aktif: false,
          polaId: 'pol-batik-01',
          opasitas: 0.22,
        },
    elemen: Array.isArray(src.elemen)
      ? src.elemen.map((el, idx) => ({
          id: el.id || `el_${idx}_${Date.now().toString(36)}`,
          tipe: el.tipe || 'awan',
          x: Math.max(0, Math.min(100, Number(el.x ?? 50))),
          y: Math.max(0, Math.min(100, Number(el.y ?? 25))),
          skala: Math.max(0.35, Math.min(3, Number(el.skala ?? 1))),
        }))
      : [],
  };
}

export function hitungPreserveAspectRatio(posisi = 'tengah') {
  if (posisi === 'atas') return 'xMidYMin slice';
  if (posisi === 'bawah') return 'xMidYMax slice';
  return 'xMidYMid slice';
}

export function hitungTransformGambarKustom(posisi = 'tengah', zoom = 1, w = 360, h = 640) {
  const z = Math.max(1, Math.min(3, Number(zoom || 1)));
  const ax = w / 2;
  const ay = posisi === 'atas' ? 0 : posisi === 'bawah' ? h : h / 2;
  return `translate(${ax}, ${ay}) scale(${z.toFixed(3)}) translate(${-ax}, ${-ay})`;
}

/**
 * @param {any} latar
 * @param {string} [idSuffix]
 * @param {any} [polaObj]
 */
export function buatDefsLatar(latar, idSuffix = 'utama', polaObj = null) {
  const norm = normalisasiLatar(latar);
  let defs = '';

  if (norm.gradien.aktif) {
    const id = `latar-grad-${idSuffix}`;
    const c1 = norm.gradien.warna1 || norm.warnaUtama;
    const c2 = norm.gradien.warna2 || norm.warnaAksen;
    if (norm.gradien.arah === 'radial') {
      defs += `
        <radialGradient id="${id}" cx="50%" cy="42%" r="70%">
          <stop offset="0%" stop-color="${c1}"/>
          <stop offset="100%" stop-color="${c2}"/>
        </radialGradient>
      `;
    } else {
      const coords =
        norm.gradien.arah === 'bawah-atas'
          ? 'x1="0" y1="1" x2="0" y2="0"'
          : norm.gradien.arah === 'kiri-kanan'
            ? 'x1="0" y1="0" x2="1" y2="0"'
            : norm.gradien.arah === 'diagonal'
              ? 'x1="0" y1="0" x2="1" y2="1"'
              : 'x1="0" y1="0" x2="0" y2="1"';
      defs += `
        <linearGradient id="${id}" ${coords}>
          <stop offset="0%" stop-color="${c1}"/>
          <stop offset="100%" stop-color="${c2}"/>
        </linearGradient>
      `;
    }
  }

  if (norm.polaNusantara.aktif) {
    const sk = Math.max(16, Number(polaObj?.skala || 28));
    const wp = polaObj?.warnaPola || norm.warnaAksen || '#1F7A8C';
    const tipe = polaObj?.tipe || 'batik';
    const pid = `latar-pola-${idSuffix}`;
    let motif = '';
    if (tipe === 'kawung' || tipe === 'geometris') {
      motif = `
        <circle cx="${sk / 2}" cy="0" r="${sk * 0.28}" fill="none" stroke="${wp}" stroke-width="1.6"/>
        <circle cx="${sk / 2}" cy="${sk}" r="${sk * 0.28}" fill="none" stroke="${wp}" stroke-width="1.6"/>
        <circle cx="0" cy="${sk / 2}" r="${sk * 0.28}" fill="none" stroke="${wp}" stroke-width="1.6"/>
        <circle cx="${sk}" cy="${sk / 2}" r="${sk * 0.28}" fill="none" stroke="${wp}" stroke-width="1.6"/>
      `;
    } else if (tipe === 'parang' || tipe === 'tenun') {
      motif = `
        <path d="M0,${sk} L${sk},0 M${-sk / 2},${sk / 2} L${sk / 2},${-sk / 2} M${sk / 2},${sk * 1.5} L${sk * 1.5},${sk / 2}" stroke="${wp}" stroke-width="2" fill="none"/>
        <circle cx="${sk / 2}" cy="${sk / 2}" r="2.2" fill="${wp}"/>
      `;
    } else if (tipe === 'megamendung' || tipe === 'ombak') {
      motif = `
        <path d="M0,${sk * 0.65} Q${sk * 0.25},${sk * 0.25} ${sk * 0.5},${sk * 0.65} T${sk},${sk * 0.65}" fill="none" stroke="${wp}" stroke-width="2"/>
      `;
    } else {
      motif = `
        <circle cx="${sk / 2}" cy="${sk / 2}" r="${sk * 0.24}" fill="none" stroke="${wp}" stroke-width="1.5"/>
        <circle cx="${sk / 2}" cy="${sk / 2}" r="2.2" fill="${wp}"/>
        <path d="M0,0 L${sk * 0.25},${sk * 0.25} M${sk},0 L${sk * 0.75},${sk * 0.25} M0,${sk} L${sk * 0.25},${sk * 0.75} M${sk},${sk} L${sk * 0.75},${sk * 0.75}" stroke="${wp}" stroke-width="1.2"/>
      `;
    }
    defs += `
      <pattern id="${pid}" width="${sk}" height="${sk}" patternUnits="userSpaceOnUse">
        ${motif}
      </pattern>
    `;
  }

  return defs;
}

function buatPresetGeometri(preset, w, h, palet, warnaAksen, waktu) {
  const l = palet.garis;
  const goyang = Math.cos(waktu * 0.3) * 6;
  switch (preset) {
    case 'kota':
    case 'kantor':
      return `
        <rect x="${w * 0.08}" y="${h * 0.34}" width="${w * 0.22}" height="${h * 0.48}" fill="${palet.permukaan}" stroke="${l}" stroke-width="2.5"/>
        <rect x="${w * 0.36}" y="${h * 0.24}" width="${w * 0.28}" height="${h * 0.58}" fill="${warnaAksen}" stroke="${l}" stroke-width="2.5"/>
        <rect x="${w * 0.68}" y="${h * 0.38}" width="${w * 0.24}" height="${h * 0.44}" fill="${palet.sekunder}" opacity="0.85" stroke="${l}" stroke-width="2.5"/>
      `;
    case 'sawah':
    case 'desa':
    case 'hutan':
      return `
        <path d="M0,${h * 0.64} Q${w * 0.3},${h * 0.48} ${w * 0.65},${h * 0.62} T${w},${h * 0.58} L${w},${h} L0,${h} Z" fill="#65A30D" opacity="0.55" stroke="${l}" stroke-width="2"/>
        <path d="M0,${h * 0.72} Q${w * 0.5},${h * 0.6} ${w},${h * 0.74} L${w},${h} L0,${h} Z" fill="#4D7C0F" opacity="0.7" stroke="${l}" stroke-width="2"/>
      `;
    case 'pantai':
      return `
        <rect x="0" y="${h * 0.62}" width="${w}" height="${h * 0.2}" fill="#0EA5E9" opacity="0.7" stroke="${l}" stroke-width="2"/>
        <circle cx="${w * 0.78}" cy="${h * 0.22}" r="34" fill="${warnaAksen}" stroke="${l}" stroke-width="2.5"/>
      `;
    case 'luar-angkasa':
      return `
        <rect x="0" y="0" width="${w}" height="${h}" fill="#0F172A"/>
        <circle cx="${w * 0.22}" cy="${h * 0.24}" r="26" fill="${palet.utama}" stroke="#F8FAFC" stroke-width="2"/>
        <circle cx="${w * 0.78}" cy="${h * 0.16}" r="4" fill="#FDE047"/>
        <circle cx="${w * 0.45}" cy="${h * 0.12}" r="3" fill="#FFFFFF"/>
        <circle cx="${w * 0.64}" cy="${h * 0.34}" r="3" fill="#38BDF8"/>
      `;
    case 'kelas':
      return `<rect x="${w * 0.1}" y="${h * 0.22}" width="${w * 0.8}" height="${h * 0.36}" rx="8" fill="#1E3A2F" stroke="${l}" stroke-width="3"/>`;

    // === 10 PRESET CERITA BARU ===
    case 'langit-malam':
      return `
        <circle cx="${w * 0.76}" cy="${h * 0.17}" r="28" fill="${warnaAksen}" stroke="${l}" stroke-width="2"/>
        <circle cx="${w * 0.8}" cy="${h * 0.15}" r="22" fill="${palet.latar}" opacity="0.85"/>
        <circle cx="${w * 0.2}" cy="${h * 0.12}" r="2.8" fill="#FDE047"/>
        <circle cx="${w * 0.46}" cy="${h * 0.18}" r="2.2" fill="#FFFFFF"/>
        <circle cx="${w * 0.6}" cy="${h * 0.09}" r="3" fill="#FDE047"/>
        <circle cx="${w * 0.32}" cy="${h * 0.28}" r="2" fill="#E0F2FE"/>
        <path d="M0,${h * 0.72} Q${w * 0.35},${h * 0.62} ${w * 0.7},${h * 0.7} T${w},${h * 0.68} L${w},${h} L0,${h} Z" fill="${palet.sekunder}" opacity="0.55" stroke="${l}" stroke-width="2"/>
      `;
    case 'laut-dalam':
      return `
        <path d="M0,${h * 0.25} Q${w * 0.25},${h * 0.2} ${w * 0.5},${h * 0.25} T${w},${h * 0.23} L${w},${h} L0,${h} Z" fill="#0369A1" opacity="0.48"/>
        <path d="M0,${h * 0.68} Q${w * 0.3},${h * 0.6} ${w * 0.65},${h * 0.7} T${w},${h * 0.66} L${w},${h} L0,${h} Z" fill="${warnaAksen}" opacity="0.55" stroke="${l}" stroke-width="2"/>
        <path d="M${w * 0.15},${h * 0.82} Q${w * 0.12},${h * 0.68} ${w * 0.18},${h * 0.58}" fill="none" stroke="#10B981" stroke-width="6" stroke-linecap="round"/>
        <path d="M${w * 0.82},${h * 0.84} Q${w * 0.86},${h * 0.7} ${w * 0.8},${h * 0.6}" fill="none" stroke="#14B8A6" stroke-width="6" stroke-linecap="round"/>
      `;
    case 'pegunungan-salju':
      return `
        <polygon points="${-w * 0.05},${h * 0.8} ${w * 0.3},${h * 0.34} ${w * 0.65},${h * 0.8}" fill="${palet.sekunder}" stroke="${l}" stroke-width="2.5"/>
        <polygon points="${w * 0.3},${h * 0.34} ${w * 0.21},${h * 0.47} ${w * 0.3},${h * 0.44} ${w * 0.39},${h * 0.47}" fill="#FFFFFF" stroke="${l}" stroke-width="1.8"/>
        <polygon points="${w * 0.38},${h * 0.8} ${w * 0.74},${h * 0.28} ${w * 1.08},${h * 0.8}" fill="${warnaAksen}" stroke="${l}" stroke-width="2.5"/>
        <polygon points="${w * 0.74},${h * 0.28} ${w * 0.63},${h * 0.43} ${w * 0.74},${h * 0.4} ${w * 0.85},${h * 0.43}" fill="#FFFFFF" stroke="${l}" stroke-width="1.8"/>
      `;
    case 'kota-senja':
      return `
        <circle cx="${w * 0.5}" cy="${h * 0.46}" r="52" fill="${warnaAksen}" stroke="${l}" stroke-width="2.5"/>
        <rect x="${w * 0.06}" y="${h * 0.42}" width="${w * 0.18}" height="${h * 0.4}" fill="${palet.sekunder}" stroke="${l}" stroke-width="2"/>
        <rect x="${w * 0.28}" y="${h * 0.32}" width="${w * 0.2}" height="${h * 0.5}" fill="${palet.utama}" stroke="${l}" stroke-width="2"/>
        <rect x="${w * 0.52}" y="${h * 0.37}" width="${w * 0.2}" height="${h * 0.45}" fill="${palet.sekunder}" stroke="${l}" stroke-width="2"/>
        <rect x="${w * 0.76}" y="${h * 0.45}" width="${w * 0.18}" height="${h * 0.37}" fill="${palet.utama}" stroke="${l}" stroke-width="2"/>
      `;
    case 'perpustakaan':
      return `
        <rect x="${w * 0.08}" y="${h * 0.18}" width="${w * 0.84}" height="${h * 0.62}" rx="6" fill="${palet.permukaan}" stroke="${l}" stroke-width="2.5"/>
        <line x1="${w * 0.08}" y1="${h * 0.38}" x2="${w * 0.92}" y2="${h * 0.38}" stroke="${l}" stroke-width="3"/>
        <line x1="${w * 0.08}" y1="${h * 0.58}" x2="${w * 0.92}" y2="${h * 0.58}" stroke="${l}" stroke-width="3"/>
        <rect x="${w * 0.14}" y="${h * 0.23}" width="16" height="${h * 0.15}" fill="${palet.utama}" stroke="${l}" stroke-width="1.5"/>
        <rect x="${w * 0.2}" y="${h * 0.25}" width="14" height="${h * 0.13}" fill="${warnaAksen}" stroke="${l}" stroke-width="1.5"/>
        <rect x="${w * 0.26}" y="${h * 0.22}" width="18" height="${h * 0.16}" fill="${palet.sekunder}" stroke="${l}" stroke-width="1.5"/>
        <rect x="${w * 0.65}" y="${h * 0.43}" width="16" height="${h * 0.15}" fill="${warnaAksen}" stroke="${l}" stroke-width="1.5"/>
        <rect x="${w * 0.72}" y="${h * 0.44}" width="16" height="${h * 0.14}" fill="${palet.utama}" stroke="${l}" stroke-width="1.5"/>
      `;
    case 'taman-bunga':
      return `
        <circle cx="${w * 0.8}" cy="${h * 0.16}" r="28" fill="${warnaAksen}" stroke="${l}" stroke-width="2.2"/>
        <path d="M0,${h * 0.66} Q${w * 0.5},${h * 0.56} ${w},${h * 0.66} L${w},${h} L0,${h} Z" fill="#65A30D" opacity="0.65" stroke="${l}" stroke-width="2"/>
        ${[0.16, 0.36, 0.66, 0.84].map((xf, idx) => `
          <g transform="translate(${w * xf}, ${h * (0.71 + (idx % 2) * 0.04)})">
            <line x1="0" y1="0" x2="0" y2="24" stroke="#15803D" stroke-width="3"/>
            <circle cx="0" cy="-6" r="8" fill="${idx % 2 === 0 ? palet.utama : warnaAksen}" stroke="${l}" stroke-width="1.6"/>
            <circle cx="0" cy="-6" r="3" fill="#FEF08A"/>
          </g>
        `).join('')}
      `;
    case 'stasiun-luar-angkasa':
      return `
        <ellipse cx="${w * 0.5}" cy="${h * 0.34}" rx="${w * 0.34}" ry="24" fill="${palet.permukaan}" stroke="${l}" stroke-width="2.5"/>
        <rect x="${w * 0.36}" y="${h * 0.24}" width="${w * 0.28}" height="${h * 0.18}" rx="12" fill="${palet.sekunder}" stroke="${l}" stroke-width="2.5"/>
        <circle cx="${w * 0.5}" cy="${h * 0.33}" r="14" fill="${warnaAksen}" stroke="${l}" stroke-width="2"/>
        <rect x="${w * 0.06}" y="${h * 0.3}" width="${w * 0.2}" height="18" rx="3" fill="#38BDF8" stroke="${l}" stroke-width="2"/>
        <rect x="${w * 0.74}" y="${h * 0.3}" width="${w * 0.2}" height="18" rx="3" fill="#38BDF8" stroke="${l}" stroke-width="2"/>
      `;
    case 'sungai-air-terjun':
      return `
        <path d="M0,${h * 0.44} L${w * 0.38},${h * 0.44} L${w * 0.32},${h * 0.82} L0,${h * 0.82} Z" fill="#15803D" stroke="${l}" stroke-width="2"/>
        <path d="M${w * 0.62},${h * 0.44} L${w},${h * 0.44} L${w},${h * 0.82} L${w * 0.68},${h * 0.82} Z" fill="#166534" stroke="${l}" stroke-width="2"/>
        <rect x="${w * 0.36}" y="${h * 0.44}" width="${w * 0.28}" height="${h * 0.38}" fill="#38BDF8" stroke="${l}" stroke-width="2"/>
        <line x1="${w * 0.44}" y1="${h * 0.48}" x2="${w * 0.44}" y2="${h * 0.76}" stroke="#FFFFFF" stroke-width="3" stroke-dasharray="10 8" stroke-dashoffset="${(-waktu * 32).toFixed(1)}"/>
        <line x1="${w * 0.56}" y1="${h * 0.5}" x2="${w * 0.56}" y2="${h * 0.78}" stroke="#E0F2FE" stroke-width="2.5" stroke-dasharray="8 8" stroke-dashoffset="${(-waktu * 26).toFixed(1)}"/>
      `;
    case 'gurun-pasir':
      return `
        <circle cx="${w * 0.24}" cy="${h * 0.2}" r="34" fill="${warnaAksen}" stroke="${l}" stroke-width="2.5"/>
        <path d="M0,${h * 0.64} Q${w * 0.32},${h * 0.5} ${w * 0.7},${h * 0.66} T${w},${h * 0.6} L${w},${h} L0,${h} Z" fill="#F59E0B" opacity="0.7" stroke="${l}" stroke-width="2"/>
        <path d="M0,${h * 0.74} Q${w * 0.55},${h * 0.64} ${w},${h * 0.76} L${w},${h} L0,${h} Z" fill="#D97706" opacity="0.82" stroke="${l}" stroke-width="2"/>
      `;
    case 'puncak-gunung':
      return `
        <polygon points="0,${h * 0.82} ${w * 0.5},${h * 0.28} ${w},${h * 0.82}" fill="${palet.sekunder}" stroke="${l}" stroke-width="2.5"/>
        <polygon points="${w * 0.5},${h * 0.28} ${w * 0.36},${h * 0.44} ${w * 0.5},${h * 0.4} ${w * 0.64},${h * 0.44}" fill="${warnaAksen}" stroke="${l}" stroke-width="2"/>
        <circle cx="${w * 0.8}" cy="${h * 0.18}" r="24" fill="${warnaAksen}" stroke="${l}" stroke-width="2"/>
      `;
    default:
      return `
        <g transform="translate(${goyang.toFixed(1)}, 0)">
          <rect x="${w * 0.12}" y="${h * 0.28}" width="${w * 0.76}" height="${h * 0.34}" rx="10" fill="${palet.permukaan}" stroke="${l}" stroke-width="2.5" opacity="0.88"/>
          <circle cx="${w * 0.8}" cy="${h * 0.2}" r="28" fill="${warnaAksen}" stroke="${l}" stroke-width="2.5"/>
        </g>
      `;
  }
}

export function buatElemenLatarSvg(elemenList = [], w = 360, h = 640, palet = {}, waktu = 0) {
  if (!Array.isArray(elemenList) || elemenList.length === 0) return '';
  const garis = palet.garis || '#2B2622';
  const aksen = palet.sorot || '#F6C85F';
  const utama = palet.utama || '#E4572E';

  return elemenList
    .map((el) => {
      const cx = (Number(el.x ?? 50) / 100) * w;
      const cy = (Number(el.y ?? 25) / 100) * h;
      const sc = Number(el.skala ?? 1);
      let shape = '';
      switch (el.tipe) {
        case 'awan':
          shape = `
            <g>
              <ellipse cx="0" cy="0" rx="34" ry="16" fill="#FFFFFF" stroke="${garis}" stroke-width="2"/>
              <circle cx="-12" cy="-10" r="14" fill="#FFFFFF" stroke="${garis}" stroke-width="2"/>
              <circle cx="10" cy="-12" r="16" fill="#FFFFFF" stroke="${garis}" stroke-width="2"/>
              <ellipse cx="0" cy="0" rx="32" ry="14" fill="#FFFFFF"/>
            </g>
          `;
          break;
        case 'ombak':
          shape = `<path d="M-48,8 Q-24,-10 0,8 T48,8 L48,22 L-48,22 Z" fill="#0EA5E9" opacity="0.82" stroke="${garis}" stroke-width="2"/>`;
          break;
        case 'bintang': {
          const pulse = (0.85 + 0.15 * Math.sin(waktu * 4 + cx)).toFixed(2);
          shape = `<polygon points="0,-18 5,-6 18,-6 8,2 12,15 0,7 -12,15 -8,2 -18,-6 -5,-6" fill="#FDE047" stroke="${garis}" stroke-width="1.8" opacity="${pulse}"/>`;
          break;
        }
        case 'pelangi':
          shape = `
            <g opacity="0.86">
              <path d="M-50,18 A50,50 0 0,1 50,18" fill="none" stroke="#EF4444" stroke-width="7"/>
              <path d="M-43,18 A43,43 0 0,1 43,18" fill="none" stroke="#F59E0B" stroke-width="7"/>
              <path d="M-36,18 A36,36 0 0,1 36,18" fill="none" stroke="#22C55E" stroke-width="7"/>
              <path d="M-29,18 A29,29 0 0,1 29,18" fill="none" stroke="#3B82F6" stroke-width="7"/>
            </g>
          `;
          break;
        case 'matahari':
          shape = `
            <g>
              <circle cx="0" cy="0" r="24" fill="${aksen}" stroke="${garis}" stroke-width="2.2"/>
              <circle cx="0" cy="0" r="30" fill="none" stroke="${aksen}" stroke-width="2" stroke-dasharray="5 5"/>
            </g>
          `;
          break;
        case 'bulan':
          shape = `
            <g>
              <circle cx="0" cy="0" r="22" fill="#FEF08A" stroke="${garis}" stroke-width="2"/>
              <circle cx="9" cy="-4" r="17" fill="${palet.latar || '#1E293B'}"/>
            </g>
          `;
          break;
        default:
          shape = `<circle cx="0" cy="0" r="14" fill="${utama}" stroke="${garis}" stroke-width="2"/>`;
      }
      return `<g data-elemen-id="${el.id}" transform="translate(${cx.toFixed(1)}, ${cy.toFixed(1)}) scale(${sc.toFixed(2)})">${shape}</g>`;
    })
    .join('');
}

/**
 * Animasi gerak latar deterministik berbasis (waktu * kecepatan).
 * Dirender murni sebagai elemen SVG agar IDENTIK di pratinjau DAN frame-by-frame di ekspor video WebM.
 */
export function buatAnimasiGerakLatar(gerakId = 'diam', kecepatan = 1, w = 360, h = 640, waktu = 0, palet = {}) {
  if (!gerakId || gerakId === 'diam') return '';
  const spd = Math.max(0.2, Math.min(3, Number(kecepatan || 1)));
  const t = Number(waktu || 0) * spd;
  const garis = palet.garis || '#2B2622';

  switch (gerakId) {
    case 'ombak': {
      const f1 = Math.sin(t * 2.2) * 16;
      const f2 = Math.cos(t * 1.7) * 20;
      const y1 = h * 0.72;
      const y2 = h * 0.8;
      return `
        <g pointer-events="none">
          <path d="M-40,${y1} Q${w * 0.25 + f1},${y1 - 16} ${w * 0.5 + f1},${y1} T${w + 40},${y1} L${w + 40},${h} L-40,${h} Z" fill="#0EA5E9" opacity="0.45" stroke="${garis}" stroke-width="1.8"/>
          <path d="M-40,${y2} Q${w * 0.25 - f2},${y2 - 14} ${w * 0.5 - f2},${y2} T${w + 40},${y2} L${w + 40},${h} L-40,${h} Z" fill="#0284C7" opacity="0.58" stroke="${garis}" stroke-width="1.8"/>
        </g>
      `;
    }
    case 'awan': {
      const span = w + 160;
      const c1 = ((t * 36) % span) - 80;
      const c2 = ((t * 24 + span * 0.45) % span) - 80;
      const c3 = ((t * 30 + span * 0.78) % span) - 80;
      return `
        <g opacity="0.78" pointer-events="none">
          <g transform="translate(${c1.toFixed(1)}, ${(h * 0.13).toFixed(1)})">
            <ellipse cx="0" cy="0" rx="34" ry="13" fill="#FFFFFF" stroke="${garis}" stroke-width="1.6"/>
            <circle cx="-10" cy="-7" r="11" fill="#FFFFFF"/>
            <circle cx="10" cy="-8" r="12" fill="#FFFFFF"/>
          </g>
          <g transform="translate(${c2.toFixed(1)}, ${(h * 0.22).toFixed(1)})">
            <ellipse cx="0" cy="0" rx="28" ry="11" fill="#FFFFFF" stroke="${garis}" stroke-width="1.6"/>
            <circle cx="4" cy="-7" r="10" fill="#FFFFFF"/>
          </g>
          <g transform="translate(${c3.toFixed(1)}, ${(h * 0.08).toFixed(1)})">
            <ellipse cx="0" cy="0" rx="24" ry="9" fill="#FFFFFF" stroke="${garis}" stroke-width="1.5"/>
          </g>
        </g>
      `;
    }
    case 'hujan': {
      const drops = [];
      for (let i = 0; i < 24; i++) {
        const baseX = ((i * 47 + 19) % (w + 40)) - 20;
        const speedY = 260 + (i % 4) * 55;
        const y = ((t * speedY + i * 71) % (h + 60)) - 30;
        const x = baseX - (y * 0.14);
        drops.push(`<line x1="${x.toFixed(1)}" y1="${y.toFixed(1)}" x2="${(x - 6).toFixed(1)}" y2="${(y + 18).toFixed(1)}" stroke="#7DD3FC" stroke-width="2" stroke-linecap="round" opacity="0.72"/>`);
      }
      return `<g pointer-events="none">${drops.join('')}</g>`;
    }
    case 'bintang': {
      const stars = [];
      for (let i = 0; i < 18; i++) {
        const sx = ((i * 67 + 23) % (w - 24)) + 12;
        const sy = ((i * 53 + 17) % Math.round(h * 0.58)) + 12;
        const r = 1.6 + (i % 3) * 0.9;
        const op = (0.25 + 0.75 * (0.5 + 0.5 * Math.sin(t * 3.5 + i * 1.4))).toFixed(2);
        stars.push(`<circle cx="${sx}" cy="${sy}" r="${r}" fill="#FEF08A" opacity="${op}"/>`);
      }
      return `<g pointer-events="none">${stars.join('')}</g>`;
    }
    case 'daun': {
      const leaves = [];
      const colors = ['#E4572E', '#F59E0B', '#65A30D', '#D97706'];
      for (let i = 0; i < 12; i++) {
        const y = ((t * (75 + (i % 3) * 20) + i * 95) % (h + 40)) - 20;
        const x = ((i * 61 + 20) % w) + Math.sin(t * 2.4 + i) * 18;
        const rot = ((t * 90 + i * 45) % 360).toFixed(1);
        leaves.push(`<ellipse cx="0" cy="0" rx="6" ry="3.2" fill="${colors[i % colors.length]}" stroke="${garis}" stroke-width="1" transform="translate(${x.toFixed(1)}, ${y.toFixed(1)}) rotate(${rot})"/>`);
      }
      return `<g pointer-events="none">${leaves.join('')}</g>`;
    }
    case 'gelembung': {
      const bubbles = [];
      for (let i = 0; i < 15; i++) {
        const y = h - (((t * (85 + (i % 4) * 24) + i * 83) % (h + 40)) - 20);
        const x = ((i * 59 + 18) % (w - 20)) + 10 + Math.sin(t * 2.5 + i) * 10;
        const r = 4 + (i % 4) * 2.8;
        bubbles.push(`<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r}" fill="rgba(224,242,254,0.35)" stroke="#E0F2FE" stroke-width="1.5"/>`);
      }
      return `<g pointer-events="none">${bubbles.join('')}</g>`;
    }
    default:
      return '';
  }
}

/**
 * @param {{ latar: any, gaya?: any, w?: number, h?: number, waktu?: number, idSuffix?: string, polaObj?: any }} opts
 */
export function renderLatarLengkap({
  latar,
  gaya = null,
  w = 360,
  h = 640,
  waktu = 0,
  idSuffix = 'utama',
  polaObj = null,
}) {
  const norm = normalisasiLatar(latar);
  const palet = gaya?.palet || {
    latar: '#FBF6EC',
    permukaan: '#FFFFFF',
    utama: '#E4572E',
    sekunder: '#1F7A8C',
    sorot: '#F6C85F',
    garis: '#2B2622',
  };
  const presetObj = PRESET_LATAR_DAFTAR.find((p) => p.id === norm.preset) || null;
  const gayaKuat = ['pixel-art-8bit', 'kapur-tulis', 'komik-pop-comic', 'blueprint', 'risograph', 'retro-anime', 'ps2-3d-retro', 'cinematic-3d', 'soft-3d', 'neon'];
  const warnaLangit = norm.gradien.aktif
    ? `url(#latar-grad-${idSuffix})`
    : norm.warnaKustom
      ? norm.warnaUtama
      : gaya?.modeViral && gayaKuat.includes(gaya.modeViral)
        ? palet.latar
        : presetObj?.warnaLangitDefault && (!norm.warnaUtama || norm.warnaUtama === '#FBF6EC')
          ? presetObj.warnaLangitDefault
          : norm.warnaUtama || presetObj?.warnaLangitDefault || palet.latar;
  const warnaAksen = norm.warnaKustom ? norm.warnaAksen : (gaya?.modeViral ? palet.sorot : norm.warnaAksen || palet.sorot);
  const awanShift = Math.sin(waktu * 0.4) * 14;

  // Latar Kustom Gambar Upload
  if (norm.preset === 'gambar-kustom' && norm.gambarCustom?.dataUrl) {
    const par = hitungPreserveAspectRatio(norm.gambarCustom.posisi);
    const tf = hitungTransformGambarKustom(
      norm.gambarCustom.posisi,
      norm.gambarCustom.zoom,
      w,
      h
    );
    const clipId = `clip-latar-img-${idSuffix}`;
    return `
      <clipPath id="${clipId}"><rect x="0" y="0" width="${w}" height="${h}"/></clipPath>
      <rect x="0" y="0" width="${w}" height="${h}" fill="${palet.latar}"/>
      <g clip-path="url(#${clipId})">
        <g transform="${tf}">
          <image href="${norm.gambarCustom.dataUrl}" x="0" y="0" width="${w}" height="${h}" preserveAspectRatio="${par}"/>
        </g>
      </g>
      ${norm.polaNusantara.aktif ? `<rect x="0" y="0" width="${w}" height="${h}" fill="url(#latar-pola-${idSuffix})" opacity="${norm.polaNusantara.opasitas}"/>` : ''}
      ${buatElemenLatarSvg(norm.elemen, w, h, palet, waktu)}
      <g data-gerak-layer="1">${buatAnimasiGerakLatar(norm.gerak, norm.kecepatanGerak, w, h, waktu, palet)}</g>
    `;
  }

  const presetGeom = buatPresetGeometri(norm.preset, w, h, palet, warnaAksen, waktu);
  const tanah = `<rect x="-10" y="${h * 0.78}" width="${w + 20}" height="${h * 0.25}" fill="${palet.permukaan}" stroke="${palet.garis}" stroke-width="3"/>`;
  const awanBawaan =
    norm.preset === 'luar-angkasa' || norm.preset === 'stasiun-luar-angkasa' || norm.preset === 'laut-dalam' || norm.preset === 'langit-malam'
      ? ''
      : `
        <g transform="translate(${awanShift.toFixed(1)}, 0)" opacity="0.65">
          <ellipse cx="${w * 0.24}" cy="${h * 0.15}" rx="34" ry="14" fill="${palet.permukaan}" stroke="${palet.garis}" stroke-width="1.8"/>
          <ellipse cx="${w * 0.68}" cy="${h * 0.11}" rx="28" ry="12" fill="${palet.permukaan}" stroke="${palet.garis}" stroke-width="1.8"/>
        </g>
      `;

  return `
    <rect x="0" y="0" width="${w}" height="${h}" fill="${warnaLangit}"/>
    ${norm.polaNusantara.aktif ? `<rect x="0" y="0" width="${w}" height="${h}" fill="url(#latar-pola-${idSuffix})" opacity="${norm.polaNusantara.opasitas}"/>` : ''}
    ${awanBawaan}
    ${presetGeom}
    ${norm.preset === 'laut-dalam' ? '' : tanah}
    ${buatElemenLatarSvg(norm.elemen, w, h, palet, waktu)}
    <g data-gerak-layer="1">${buatAnimasiGerakLatar(norm.gerak, norm.kecepatanGerak, w, h, waktu, palet)}</g>
  `;
}
