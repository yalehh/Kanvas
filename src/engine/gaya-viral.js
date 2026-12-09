export const KELOMPOK_GAYA_VIRAL = 'Gaya Animasi Viral';

export const DAFTAR_GAYA_VIRAL = [
  // 2D / Gambar (1-10)
  {
    id: 'pixel-art-8bit',
    nama: 'Pixel Art / 8-Bit',
    kelompok: KELOMPOK_GAYA_VIRAL,
    subkategori: '2D / Gambar',
    deskripsi: 'Piksel kotak besar, warna terbatas, nuansa game retro.',
    palet: {
      latar: '#1D2B53',
      permukaan: '#29366F',
      utama: '#FF004D',
      sekunder: '#00E436',
      sorot: '#FFEC27',
      garis: '#FFF1E8',
    },
    font: 'VT323',
    tipeGaris: 'piksel',
    tebalGaris: 4,
    getaranGaris: 0,
    teksturGrain: 0,
    latarJenis: 'piksel',
    gerak: 'cepat',
    transisiDefault: 'potong',
    musikRekomendasi: 'retro-arcade-01',
    modeViral: 'pixel-art-8bit',
  },
  {
    id: 'kapur-tulis',
    nama: 'Kapur Tulis',
    kelompok: KELOMPOK_GAYA_VIRAL,
    subkategori: '2D / Gambar',
    deskripsi: 'Garis kapur putih di papan tulis gelap, coretan tangan.',
    palet: {
      latar: '#1C2E26',
      permukaan: '#253B31',
      utama: '#F8FAFC',
      sekunder: '#93C5FD',
      sorot: '#FDE047',
      garis: '#F8FAFC',
    },
    font: 'Caveat',
    tipeGaris: 'kapur',
    tebalGaris: 2.6,
    getaranGaris: 0.65,
    teksturGrain: 0.14,
    latarJenis: 'kapur',
    gerak: 'halus',
    transisiDefault: 'pudar',
    musikRekomendasi: 'akustik-hangat-01',
    modeViral: 'kapur-tulis',
  },
  {
    id: 'komik-pop-comic',
    nama: 'Komik (Pop Comic)',
    kelompok: KELOMPOK_GAYA_VIRAL,
    subkategori: '2D / Gambar',
    deskripsi: 'Warna blok tebal, garis hitam kuat, efek halftone.',
    palet: {
      latar: '#FFF59D',
      permukaan: '#FFFFFF',
      utama: '#EF4444',
      sekunder: '#2563EB',
      sorot: '#FACC15',
      garis: '#111827',
    },
    font: 'Bricolage Grotesque',
    tipeGaris: 'tegas',
    tebalGaris: 4.5,
    getaranGaris: 0,
    teksturGrain: 0.08,
    latarJenis: 'halftone',
    gerak: 'cepat',
    transisiDefault: 'geser',
    musikRekomendasi: 'ceria-pagi-01',
    modeViral: 'komik-pop-comic',
  },
  {
    id: 'flat-vector-poster',
    nama: 'Flat Vector / Poster',
    kelompok: KELOMPOK_GAYA_VIRAL,
    subkategori: '2D / Gambar',
    deskripsi: 'Bentuk datar, warna solid, gaya poster modern.',
    palet: {
      latar: '#F4EDE2',
      permukaan: '#FFFFFF',
      utama: '#E4572E',
      sekunder: '#1F7A8C',
      sorot: '#F4B942',
      garis: '#1E293B',
    },
    font: 'Outfit',
    tipeGaris: 'tanpa-garis',
    tebalGaris: 0,
    getaranGaris: 0,
    teksturGrain: 0,
    latarJenis: 'poster',
    gerak: 'halus',
    transisiDefault: 'geser',
    musikRekomendasi: 'ceria-pagi-01',
    modeViral: 'flat-vector-poster',
  },
  {
    id: 'garis-minimal',
    nama: 'Garis Minimal',
    kelompok: KELOMPOK_GAYA_VIRAL,
    subkategori: '2D / Gambar',
    deskripsi: 'Garis tipis hitam di latar polos, gaya sketsa blueprint.',
    palet: {
      latar: '#FAFAF8',
      permukaan: '#FFFFFF',
      utama: '#18181B',
      sekunder: '#71717A',
      sorot: '#E4E4E7',
      garis: '#18181B',
    },
    font: 'Manrope',
    tipeGaris: 'tipis',
    tebalGaris: 1.5,
    getaranGaris: 0,
    teksturGrain: 0,
    latarJenis: 'minimal',
    gerak: 'halus',
    transisiDefault: 'pudar',
    musikRekomendasi: 'lo-fi-belajar-01',
    modeViral: 'garis-minimal',
  },
  {
    id: 'cat-air',
    nama: 'Cat Air',
    kelompok: KELOMPOK_GAYA_VIRAL,
    subkategori: '2D / Gambar',
    deskripsi: 'Sapuan cat air lembut, warna mengalir, tepi tidak tegas.',
    palet: {
      latar: '#FDF8F2',
      permukaan: '#F5ECE2',
      utama: '#E07A5F',
      sekunder: '#457B9D',
      sorot: '#F2CC8F',
      garis: '#4A3F35',
    },
    font: 'Lora',
    tipeGaris: 'halus',
    tebalGaris: 1.6,
    getaranGaris: 0.3,
    teksturGrain: 0.1,
    latarJenis: 'catair',
    gerak: 'halus',
    transisiDefault: 'pudar',
    musikRekomendasi: 'akustik-hangat-01',
    modeViral: 'cat-air',
  },
  {
    id: 'blueprint',
    nama: 'Blueprint',
    kelompok: KELOMPOK_GAYA_VIRAL,
    subkategori: '2D / Gambar',
    deskripsi: 'Garis putih di latar biru blueprint, ukuran dan anotasi teknik.',
    palet: {
      latar: '#0B3B75',
      permukaan: '#114B92',
      utama: '#E0F2FE',
      sekunder: '#7DD3FC',
      sorot: '#BAE6FD',
      garis: '#F8FAFC',
    },
    font: 'JetBrains Mono',
    tipeGaris: 'teknik',
    tebalGaris: 1.8,
    getaranGaris: 0,
    teksturGrain: 0,
    latarJenis: 'blueprint',
    gerak: 'halus',
    transisiDefault: 'geser',
    musikRekomendasi: 'lo-fi-belajar-01',
    modeViral: 'blueprint',
  },
  {
    id: 'risograph',
    nama: 'Risograph',
    kelompok: KELOMPOK_GAYA_VIRAL,
    subkategori: '2D / Gambar',
    deskripsi: 'Cetakan riso, warna terbatas, tekstur grain.',
    palet: {
      latar: '#F7F2E7',
      permukaan: '#EFE7D6',
      utama: '#FF4F69',
      sekunder: '#0078BF',
      sorot: '#FFB511',
      garis: '#1A2340',
    },
    font: 'Space Mono',
    tipeGaris: 'riso',
    tebalGaris: 2.5,
    getaranGaris: 0.25,
    teksturGrain: 0.24,
    latarJenis: 'riso',
    gerak: 'halus',
    transisiDefault: 'pudar',
    musikRekomendasi: 'ceria-pagi-01',
    modeViral: 'risograph',
  },
  {
    id: 'retro-anime',
    nama: 'Retro Anime',
    kelompok: KELOMPOK_GAYA_VIRAL,
    subkategori: '2D / Gambar',
    deskripsi: 'Anime jadul 80–90an, warna hangat, garis tebal.',
    palet: {
      latar: '#FAD6A5',
      permukaan: '#FDE8C8',
      utama: '#D9534F',
      sekunder: '#3B5998',
      sorot: '#F7B267',
      garis: '#2D1E1E',
    },
    font: 'Righteous',
    tipeGaris: 'tegas',
    tebalGaris: 3.4,
    getaranGaris: 0,
    teksturGrain: 0.14,
    latarJenis: 'retro-anime',
    gerak: 'halus',
    transisiDefault: 'pudar',
    musikRekomendasi: 'lo-fi-belajar-01',
    modeViral: 'retro-anime',
  },
  {
    id: 'paper-cutout',
    nama: 'Paper Cutout',
    kelompok: KELOMPOK_GAYA_VIRAL,
    subkategori: '2D / Gambar',
    deskripsi: 'Semua objek tampak dari potongan kertas berlapis.',
    palet: {
      latar: '#F6EFE4',
      permukaan: '#FFFDF8',
      utama: '#E05A47',
      sekunder: '#2B7A78',
      sorot: '#F2B134',
      garis: '#2A211B',
    },
    font: 'Fraunces',
    tipeGaris: 'kertas',
    tebalGaris: 1.6,
    getaranGaris: 0,
    teksturGrain: 0.1,
    latarJenis: 'kertas-lapis',
    gerak: 'halus',
    transisiDefault: 'geser',
    musikRekomendasi: 'ceria-pagi-01',
    modeViral: 'paper-cutout',
  },

  // 3D (11-17)
  {
    id: 'ps2-3d-retro',
    nama: 'PS2 3D / Retro Console',
    kelompok: KELOMPOK_GAYA_VIRAL,
    subkategori: '3D',
    deskripsi: 'Grafis 3D era PS2, poligon kasar, tekstur retro.',
    palet: {
      latar: '#1E293B',
      permukaan: '#334155',
      utama: '#38BDF8',
      sekunder: '#818CF8',
      sorot: '#FBBF24',
      garis: '#0F172A',
    },
    font: 'Rubik',
    tipeGaris: 'ps2',
    tebalGaris: 2,
    getaranGaris: 0,
    teksturGrain: 0.12,
    latarJenis: 'ps2',
    gerak: 'cepat',
    transisiDefault: 'potong',
    musikRekomendasi: 'retro-arcade-01',
    modeViral: 'ps2-3d-retro',
  },
  {
    id: 'cinematic-3d',
    nama: 'Cinematic 3D',
    kelompok: KELOMPOK_GAYA_VIRAL,
    subkategori: '3D',
    deskripsi: '3D realistis sinematik, pencahayaan dramatis.',
    palet: {
      latar: '#0D1321',
      permukaan: '#1D2D44',
      utama: '#F97316',
      sekunder: '#0EA5E9',
      sorot: '#FDE047',
      garis: '#090D16',
    },
    font: 'Oswald',
    tipeGaris: 'sinematik',
    tebalGaris: 1.5,
    getaranGaris: 0,
    teksturGrain: 0.06,
    latarJenis: 'sinematik',
    gerak: 'halus',
    transisiDefault: 'pudar',
    musikRekomendasi: 'dramatis-01',
    modeViral: 'cinematic-3d',
  },
  {
    id: 'soft-3d',
    nama: 'Soft 3D',
    kelompok: KELOMPOK_GAYA_VIRAL,
    subkategori: '3D',
    deskripsi: '3D lembut seperti mainan vinyl, warna pastel, bayangan halus.',
    palet: {
      latar: '#F5EFFF',
      permukaan: '#FFFFFF',
      utama: '#FF7EB6',
      sekunder: '#7AD7F0',
      sorot: '#FFE082',
      garis: '#4A3F55',
    },
    font: 'Fredoka',
    tipeGaris: 'vinyl',
    tebalGaris: 1.2,
    getaranGaris: 0,
    teksturGrain: 0,
    latarJenis: 'soft3d',
    gerak: 'halus',
    transisiDefault: 'pudar',
    musikRekomendasi: 'ceria-pagi-01',
    modeViral: 'soft-3d',
  },
  {
    id: 'low-poly-3d',
    nama: 'Low Poly 3D',
    kelompok: KELOMPOK_GAYA_VIRAL,
    subkategori: '3D',
    deskripsi: 'Bentuk 3D dari poligon besar, sudut tegas.',
    palet: {
      latar: '#E0F2FE',
      permukaan: '#F0F9FF',
      utama: '#F97316',
      sekunder: '#0284C7',
      sorot: '#FACC15',
      garis: '#0F172A',
    },
    font: 'Syne',
    tipeGaris: 'poligon',
    tebalGaris: 1.5,
    getaranGaris: 0,
    teksturGrain: 0,
    latarJenis: 'lowpoly',
    gerak: 'cepat',
    transisiDefault: 'geser',
    musikRekomendasi: 'ceria-pagi-01',
    modeViral: 'low-poly-3d',
  },
  {
    id: 'balok-mainan-lego',
    nama: 'Balok Mainan (Lego)',
    kelompok: KELOMPOK_GAYA_VIRAL,
    subkategori: '3D',
    deskripsi: 'Semua objek tampak tersusun dari balok mainan.',
    palet: {
      latar: '#E6F4FE',
      permukaan: '#FFFFFF',
      utama: '#DC2626',
      sekunder: '#2563EB',
      sorot: '#FACC15',
      garis: '#1E293B',
    },
    font: 'Baloo 2',
    tipeGaris: 'balok',
    tebalGaris: 2.4,
    getaranGaris: 0,
    teksturGrain: 0,
    latarJenis: 'lego',
    gerak: 'cepat',
    transisiDefault: 'potong',
    musikRekomendasi: 'ceria-pagi-01',
    modeViral: 'balok-mainan-lego',
  },
  {
    id: 'claymation',
    nama: 'Claymation',
    kelompok: KELOMPOK_GAYA_VIRAL,
    subkategori: '3D',
    deskripsi: 'Semua objek tampak dari tanah liat/plastisin, tekstur jari.',
    palet: {
      latar: '#EFE5D8',
      permukaan: '#FAF4EC',
      utama: '#D95D39',
      sekunder: '#4E8098',
      sorot: '#F0A202',
      garis: '#3D2C24',
    },
    font: 'Patrick Hand',
    tipeGaris: 'liat',
    tebalGaris: 2.2,
    getaranGaris: 0.35,
    teksturGrain: 0.14,
    latarJenis: 'clay',
    gerak: 'halus',
    transisiDefault: 'pudar',
    musikRekomendasi: 'akustik-hangat-01',
    modeViral: 'claymation',
  },
  {
    id: 'diorama-miniatur',
    nama: 'Diorama Miniatur',
    kelompok: KELOMPOK_GAYA_VIRAL,
    subkategori: '3D',
    deskripsi: 'Adegan tampak seperti diorama miniatur, efek tilt-shift.',
    palet: {
      latar: '#EAE6DF',
      permukaan: '#FFFDF9',
      utama: '#C84B31',
      sekunder: '#346751',
      sorot: '#ECDBBA',
      garis: '#2D2424',
    },
    font: 'Playfair Display',
    tipeGaris: 'miniatur',
    tebalGaris: 1.8,
    getaranGaris: 0,
    teksturGrain: 0.06,
    latarJenis: 'diorama',
    gerak: 'halus',
    transisiDefault: 'pudar',
    musikRekomendasi: 'nusantara-pagi-01',
    modeViral: 'diorama-miniatur',
  },

  // Cahaya (18)
  {
    id: 'neon',
    nama: 'Neon',
    kelompok: KELOMPOK_GAYA_VIRAL,
    subkategori: 'Cahaya',
    deskripsi: 'Garis cahaya neon terang di latar gelap, efek glow.',
    palet: {
      latar: '#070812',
      permukaan: '#111428',
      utama: '#FF2E93',
      sekunder: '#00F5D4',
      sorot: '#FFE600',
      garis: '#00F5D4',
    },
    font: 'Righteous',
    tipeGaris: 'neon',
    tebalGaris: 3,
    getaranGaris: 0,
    teksturGrain: 0,
    latarJenis: 'neon',
    gerak: 'cepat',
    transisiDefault: 'pudar',
    musikRekomendasi: 'retro-arcade-01',
    modeViral: 'neon',
  },
];

const VIRAL_BY_ID = new Map(DAFTAR_GAYA_VIRAL.map((g) => [g.id, g]));

export function cariGayaViral(id) {
  return VIRAL_BY_ID.get(id) || null;
}

export function apakahGayaViral(gaya) {
  return Boolean(gaya && (gaya.modeViral || VIRAL_BY_ID.has(gaya.id)));
}

/**
 * Menghasilkan <defs> SVG (pola, gradien, filter bayangan/glow/cat air/tilt-shift)
 * untuk gaya viral tertentu. Aman dipakai pada pratinjau langsung DAN ekspor video WebM.
 */
export function buatDefsGayaViral(gaya, idSuffix = 'utama', w = 360, h = 640) {
  const mode = gaya?.modeViral || (VIRAL_BY_ID.has(gaya?.id) ? gaya.id : null);
  if (!mode) return '';
  const palet = gaya?.palet || {};
  const suf = `${mode}-${idSuffix}`;

  switch (mode) {
    case 'komik-pop-comic':
      return `
        <pattern id="halftone-${suf}" width="10" height="10" patternUnits="userSpaceOnUse">
          <circle cx="3" cy="3" r="1.9" fill="${palet.utama || '#EF4444'}" opacity="0.22"/>
          <circle cx="8" cy="8" r="1.3" fill="${palet.sekunder || '#2563EB'}" opacity="0.18"/>
        </pattern>
        <filter id="komik-bayangan-${suf}" x="-10%" y="-10%" width="125%" height="125%">
          <feDropShadow dx="4" dy="4" stdDeviation="0" flood-color="#111827" flood-opacity="0.9"/>
        </filter>
      `;
    case 'blueprint':
      return `
        <pattern id="bp-grid-${suf}" width="24" height="24" patternUnits="userSpaceOnUse">
          <path d="M 24 0 L 0 0 0 24" fill="none" stroke="rgba(224,242,254,0.22)" stroke-width="0.8"/>
          <path d="M 120 0 L 0 0 0 120" fill="none" stroke="rgba(224,242,254,0.45)" stroke-width="1.2"/>
        </pattern>
      `;
    case 'pixel-art-8bit':
      return `
        <pattern id="px-grid-${suf}" width="12" height="12" patternUnits="userSpaceOnUse">
          <path d="M 12 0 L 0 0 0 12" fill="none" stroke="rgba(0,0,0,0.18)" stroke-width="1"/>
        </pattern>
      `;
    case 'cat-air':
      return `
        <filter id="catair-tepi-${suf}" x="-8%" y="-8%" width="116%" height="116%">
          <feTurbulence type="fractalNoise" baseFrequency="0.025" numOctaves="3" result="noise"/>
          <feDisplacementMap in="SourceGraphic" in2="noise" scale="5" xChannelSelector="R" yChannelSelector="G" result="disp"/>
          <feGaussianBlur in="disp" stdDeviation="0.9"/>
        </filter>
      `;
    case 'paper-cutout':
      return `
        <filter id="kertas-lapis-${suf}" x="-12%" y="-12%" width="130%" height="130%">
          <feDropShadow dx="4" dy="6" stdDeviation="3" flood-color="#1E140E" flood-opacity="0.32"/>
        </filter>
      `;
    case 'ps2-3d-retro':
      return `
        <pattern id="ps2-scan-${suf}" width="4" height="4" patternUnits="userSpaceOnUse">
          <rect width="4" height="2" fill="rgba(0,0,0,0.2)"/>
        </pattern>
        <linearGradient id="ps2-shine-${suf}" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.28"/>
          <stop offset="55%" stop-color="#000000" stop-opacity="0"/>
          <stop offset="100%" stop-color="#000000" stop-opacity="0.38"/>
        </linearGradient>
      `;
    case 'cinematic-3d':
      return `
        <radialGradient id="cin-spot-${suf}" cx="50%" cy="32%" r="65%">
          <stop offset="0%" stop-color="${palet.sorot || '#FDE047'}" stop-opacity="0.32"/>
          <stop offset="55%" stop-color="${palet.utama || '#F97316'}" stop-opacity="0.08"/>
          <stop offset="100%" stop-color="#04060D" stop-opacity="0.72"/>
        </radialGradient>
        <linearGradient id="cin-rim-${suf}" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.35"/>
          <stop offset="50%" stop-color="#000000" stop-opacity="0"/>
          <stop offset="100%" stop-color="#000000" stop-opacity="0.45"/>
        </linearGradient>
      `;
    case 'soft-3d':
      return `
        <radialGradient id="soft3d-sphere-${suf}" cx="35%" cy="30%" r="70%">
          <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.55"/>
          <stop offset="60%" stop-color="#FFFFFF" stop-opacity="0"/>
          <stop offset="100%" stop-color="#4A3F55" stop-opacity="0.22"/>
        </radialGradient>
        <filter id="soft3d-shadow-${suf}" x="-15%" y="-15%" width="130%" height="130%">
          <feDropShadow dx="0" dy="6" stdDeviation="5" flood-color="#4A3F55" flood-opacity="0.22"/>
        </filter>
      `;
    case 'balok-mainan-lego':
      return `
        <pattern id="lego-studs-${suf}" width="18" height="18" patternUnits="userSpaceOnUse">
          <rect width="18" height="18" fill="none" stroke="rgba(15,23,42,0.12)" stroke-width="1"/>
          <circle cx="9" cy="9" r="4.5" fill="rgba(255,255,255,0.28)" stroke="rgba(15,23,42,0.22)" stroke-width="1"/>
        </pattern>
      `;
    case 'claymation':
      return `
        <pattern id="clay-tex-${suf}" width="20" height="20" patternUnits="userSpaceOnUse">
          <path d="M2,10 Q10,4 18,10 M4,16 Q12,11 18,16" fill="none" stroke="rgba(61,44,36,0.1)" stroke-width="1.2"/>
        </pattern>
        <filter id="clay-soft-${suf}" x="-10%" y="-10%" width="120%" height="120%">
          <feDropShadow dx="2" dy="4" stdDeviation="2.5" flood-color="#3D2C24" flood-opacity="0.24"/>
        </filter>
      `;
    case 'diorama-miniatur':
      return `
        <filter id="tilt-blur-${suf}" x="-5%" y="-5%" width="110%" height="110%">
          <feGaussianBlur stdDeviation="3.2"/>
        </filter>
        <linearGradient id="diorama-vignette-${suf}" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#1C1917" stop-opacity="0.32"/>
          <stop offset="22%" stop-color="#1C1917" stop-opacity="0"/>
          <stop offset="78%" stop-color="#1C1917" stop-opacity="0"/>
          <stop offset="100%" stop-color="#1C1917" stop-opacity="0.38"/>
        </linearGradient>
      `;
    case 'neon':
      return `
        <filter id="neon-glow-${suf}" x="-25%" y="-25%" width="150%" height="150%">
          <feGaussianBlur stdDeviation="4" result="blur"/>
          <feMerge>
            <feMergeNode in="blur"/>
            <feMergeNode in="blur"/>
            <feMergeNode in="SourceGraphic"/>
          </feMerge>
        </filter>
      `;
    case 'retro-anime':
      return `
        <pattern id="anime-scan-${suf}" width="4" height="4" patternUnits="userSpaceOnUse">
          <line x1="0" y1="0" x2="4" y2="0" stroke="rgba(45,30,30,0.08)" stroke-width="1"/>
        </pattern>
      `;
    case 'risograph':
      return `
        <pattern id="riso-dots-${suf}" width="6" height="6" patternUnits="userSpaceOnUse">
          <circle cx="2" cy="2" r="0.9" fill="${palet.sekunder || '#0078BF'}" opacity="0.22"/>
          <circle cx="5" cy="4.5" r="0.8" fill="${palet.utama || '#FF4F69'}" opacity="0.2"/>
        </pattern>
      `;
    default:
      return '';
  }
}

/**
 * Lapisan dekorasi latar spesifik gaya viral (overlay & under-layer di atas/bawah preset latar)
 */
export function buatLapisanLatarGayaViral(gaya, w, h, waktu = 0, idSuffix = 'utama') {
  const mode = gaya?.modeViral || (VIRAL_BY_ID.has(gaya?.id) ? gaya.id : null);
  if (!mode) return { bawah: '', atas: '', wrapperAttr: '' };
  const p = gaya?.palet || {};
  const suf = `${mode}-${idSuffix}`;
  const t = Number(waktu || 0);

  switch (mode) {
    case 'pixel-art-8bit': {
      // Piksel blok tangga, awan kotak & grid retro
      const shift = Math.round(Math.sin(t * 1.2) * 8);
      return {
        bawah: '',
        atas: `
          <g shape-rendering="crispEdges" pointer-events="none">
            <rect x="${Math.round(w * 0.72)}" y="${Math.round(h * 0.1)}" width="36" height="36" fill="${p.sorot || '#FFEC27'}"/>
            <rect x="${Math.round(w * 0.72) - 6}" y="${Math.round(h * 0.1) + 6}" width="48" height="24" fill="${p.sorot || '#FFEC27'}" opacity="0.55"/>
            <g transform="translate(${shift}, 0)">
              <rect x="${Math.round(w * 0.14)}" y="${Math.round(h * 0.14)}" width="48" height="16" fill="#FFFFFF" opacity="0.75"/>
              <rect x="${Math.round(w * 0.14) + 12}" y="${Math.round(h * 0.14) - 10}" width="24" height="10" fill="#FFFFFF" opacity="0.75"/>
            </g>
            <rect x="0" y="0" width="${w}" height="${h}" fill="url(#px-grid-${suf})"/>
          </g>
        `,
        wrapperAttr: 'shape-rendering="crispEdges"',
      };
    }
    case 'kapur-tulis':
      return {
        bawah: '',
        atas: `
          <g pointer-events="none">
            <rect x="8" y="8" width="${w - 16}" height="${h - 16}" rx="6" fill="none" stroke="rgba(248,250,252,0.45)" stroke-width="3" stroke-dasharray="10 6"/>
            <path d="M ${w * 0.08} ${h * 0.18} Q ${w * 0.16} ${h * 0.15} ${w * 0.24} ${h * 0.19}" fill="none" stroke="rgba(248,250,252,0.55)" stroke-width="2" stroke-dasharray="5 3"/>
            <circle cx="${w * 0.84}" cy="${h * 0.16}" r="18" fill="none" stroke="rgba(253,224,71,0.65)" stroke-width="2.2" stroke-dasharray="6 3"/>
          </g>
        `,
        wrapperAttr: '',
      };
    case 'komik-pop-comic':
      return {
        bawah: `<rect x="0" y="0" width="${w}" height="${h}" fill="url(#halftone-${suf})"/>`,
        atas: `
          <g pointer-events="none">
            <rect x="4" y="4" width="${w - 8}" height="${h - 8}" fill="none" stroke="#111827" stroke-width="6"/>
            <line x1="0" y1="0" x2="${w * 0.15}" y2="${h * 0.12}" stroke="#111827" stroke-width="2" opacity="0.25"/>
            <line x1="${w}" y1="0" x2="${w * 0.85}" y2="${h * 0.12}" stroke="#111827" stroke-width="2" opacity="0.25"/>
            <line x1="0" y1="${h}" x2="${w * 0.14}" y2="${h * 0.88}" stroke="#111827" stroke-width="2" opacity="0.25"/>
            <line x1="${w}" y1="${h}" x2="${w * 0.86}" y2="${h * 0.88}" stroke="#111827" stroke-width="2" opacity="0.25"/>
          </g>
        `,
        wrapperAttr: '',
      };
    case 'flat-vector-poster':
      return {
        bawah: `
          <polygon points="0,0 ${w * 0.55},0 ${w * 0.18},${h} 0,${h}" fill="#FFFFFF" opacity="0.14"/>
        `,
        atas: `
          <rect x="10" y="10" width="${w - 20}" height="${h - 20}" fill="none" stroke="${p.garis || '#1E293B'}" stroke-width="2" opacity="0.35" pointer-events="none"/>
        `,
        wrapperAttr: '',
      };
    case 'garis-minimal':
      return {
        bawah: '',
        atas: `
          <g pointer-events="none" opacity="0.5">
            <line x1="18" y1="18" x2="${w - 18}" y2="18" stroke="${p.garis || '#18181B'}" stroke-width="1"/>
            <line x1="18" y1="${h - 18}" x2="${w - 18}" y2="${h - 18}" stroke="${p.garis || '#18181B'}" stroke-width="1"/>
          </g>
        `,
        wrapperAttr: '',
      };
    case 'cat-air':
      return {
        bawah: `
          <g opacity="0.35" pointer-events="none">
            <ellipse cx="${w * 0.25}" cy="${h * 0.22}" rx="${w * 0.38}" ry="${h * 0.18}" fill="${p.sekunder || '#457B9D'}" filter="url(#catair-tepi-${suf})"/>
            <ellipse cx="${w * 0.78}" cy="${h * 0.34}" rx="${w * 0.32}" ry="${h * 0.2}" fill="${p.utama || '#E07A5F'}" filter="url(#catair-tepi-${suf})"/>
            <ellipse cx="${w * 0.45}" cy="${h * 0.78}" rx="${w * 0.46}" ry="${h * 0.18}" fill="${p.sorot || '#F2CC8F'}" filter="url(#catair-tepi-${suf})"/>
          </g>
        `,
        atas: '',
        wrapperAttr: `filter="url(#catair-tepi-${suf})"`,
      };
    case 'blueprint':
      return {
        bawah: `<rect x="0" y="0" width="${w}" height="${h}" fill="url(#bp-grid-${suf})"/>`,
        atas: `
          <g pointer-events="none" stroke="#E0F2FE" fill="none" opacity="0.75">
            <rect x="14" y="14" width="${w - 28}" height="${h - 28}" stroke-width="1.5"/>
            <line x1="14" y1="36" x2="${w - 14}" y2="36" stroke-width="0.9" stroke-dasharray="4 4"/>
            <path d="M 28 ${h - 32} L ${w - 28} ${h - 32}" stroke-width="1.2"/>
            <line x1="28" y1="${h - 38}" x2="28" y2="${h - 26}" stroke-width="1.2"/>
            <line x1="${w - 28}" y1="${h - 38}" x2="${w - 28}" y2="${h - 26}" stroke-width="1.2"/>
            <text x="${w / 2}" y="${h - 37}" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="9" fill="#E0F2FE" stroke="none">1080 x 1920 PX · SKALA 1:1</text>
          </g>
        `,
        wrapperAttr: '',
      };
    case 'risograph':
      return {
        bawah: `<rect x="0" y="0" width="${w}" height="${h}" fill="url(#riso-dots-${suf})"/>`,
        atas: `<rect x="0" y="0" width="${w}" height="${h}" fill="url(#riso-dots-${suf})" opacity="0.55" pointer-events="none"/>`,
        wrapperAttr: '',
      };
    case 'retro-anime': {
      const glint = 0.6 + 0.4 * Math.sin(t * 4);
      return {
        bawah: `
          <polygon points="${w * 0.55},0 ${w},0 ${w},${h * 0.45} ${w * 0.2},${h * 0.22}" fill="#FFFBEB" opacity="0.2"/>
        `,
        atas: `
          <g pointer-events="none">
            <rect x="0" y="0" width="${w}" height="${h}" fill="url(#anime-scan-${suf})"/>
            <g transform="translate(${w * 0.82}, ${h * 0.14})" opacity="${glint.toFixed(2)}">
              <path d="M0,-12 L3,-3 L12,0 L3,3 L0,12 L-3,3 L-12,0 L-3,-3 Z" fill="#FFFBEB"/>
            </g>
          </g>
        `,
        wrapperAttr: '',
      };
    }
    case 'paper-cutout':
      return {
        bawah: `
          <g filter="url(#kertas-lapis-${suf})" opacity="0.88">
            <path d="M0,${h * 0.14} Q${w * 0.4},${h * 0.08} ${w},${h * 0.16} L${w},0 L0,0 Z" fill="${p.permukaan || '#FFFDF8'}"/>
          </g>
        `,
        atas: '',
        wrapperAttr: `filter="url(#kertas-lapis-${suf})"`,
      };
    case 'ps2-3d-retro':
      return {
        bawah: `<rect x="0" y="0" width="${w}" height="${h}" fill="url(#ps2-shine-${suf})"/>`,
        atas: `<rect x="0" y="0" width="${w}" height="${h}" fill="url(#ps2-scan-${suf})" pointer-events="none"/>`,
        wrapperAttr: '',
      };
    case 'cinematic-3d':
      return {
        bawah: `<polygon points="${w * 0.5},0 ${w * 0.1},${h} ${w * 0.9},${h}" fill="url(#cin-spot-${suf})" opacity="0.55"/>`,
        atas: `<rect x="0" y="0" width="${w}" height="${h}" fill="url(#cin-spot-${suf})" pointer-events="none"/>`,
        wrapperAttr: '',
      };
    case 'soft-3d':
      return {
        bawah: '',
        atas: `<rect x="0" y="0" width="${w}" height="${h}" fill="url(#soft3d-sphere-${suf})" opacity="0.22" pointer-events="none"/>`,
        wrapperAttr: `filter="url(#soft3d-shadow-${suf})"`,
      };
    case 'low-poly-3d':
      return {
        bawah: `
          <g opacity="0.26" pointer-events="none">
            <polygon points="0,0 ${w * 0.5},0 ${w * 0.3},${h * 0.28}" fill="${p.sekunder || '#0284C7'}"/>
            <polygon points="${w * 0.5},0 ${w},0 ${w * 0.65},${h * 0.25}" fill="${p.sorot || '#FACC15'}"/>
            <polygon points="0,${h * 0.25} ${w * 0.3},${h * 0.28} 0,${h * 0.55}" fill="${p.utama || '#F97316'}"/>
          </g>
        `,
        atas: '',
        wrapperAttr: '',
      };
    case 'balok-mainan-lego':
      return {
        bawah: '',
        atas: `
          <g pointer-events="none">
            <rect x="0" y="0" width="${w}" height="${h}" fill="url(#lego-studs-${suf})" opacity="0.72"/>
          </g>
        `,
        wrapperAttr: 'shape-rendering="crispEdges"',
      };
    case 'claymation':
      return {
        bawah: '',
        atas: `<rect x="0" y="0" width="${w}" height="${h}" fill="url(#clay-tex-${suf})" opacity="0.85" pointer-events="none"/>`,
        wrapperAttr: `filter="url(#clay-soft-${suf})"`,
      };
    case 'diorama-miniatur':
      return {
        bawah: '',
        atas: `
          <g pointer-events="none">
            <rect x="0" y="0" width="${w}" height="${Math.round(h * 0.14)}" fill="${p.latar || '#EAE6DF'}" opacity="0.45" filter="url(#tilt-blur-${suf})"/>
            <rect x="0" y="${Math.round(h * 0.84)}" width="${w}" height="${Math.round(h * 0.16)}" fill="#2D2424" opacity="0.22"/>
            <rect x="0" y="0" width="${w}" height="${h}" fill="url(#diorama-vignette-${suf})"/>
            <rect x="12" y="${h - 24}" width="${w - 24}" height="14" rx="4" fill="#8C5A3C" stroke="#2D2424" stroke-width="2"/>
          </g>
        `,
        wrapperAttr: '',
      };
    case 'neon':
      return {
        bawah: `
          <g stroke="${p.sekunder || '#00F5D4'}" stroke-width="1" opacity="0.32" pointer-events="none">
            ${[0.82, 0.86, 0.91, 0.96].map((yFrac) => `<line x1="0" y1="${Math.round(h * yFrac)}" x2="${w}" y2="${Math.round(h * yFrac)}"/>`).join('')}
            ${[-0.4, -0.1, 0.2, 0.5, 0.8, 1.1, 1.4].map((xFrac) => `<line x1="${Math.round(w * 0.5)}" y1="${Math.round(h * 0.78)}" x2="${Math.round(w * xFrac)}" y2="${h}"/>`).join('')}
          </g>
        `,
        atas: '',
        wrapperAttr: `filter="url(#neon-glow-${suf})"`,
      };
    default:
      return { bawah: '', atas: '', wrapperAttr: '' };
  }
}

/**
 * Menghasilkan bungkus dan dekorasi khusus tokoh sesuai Gaya Animasi Viral
 * agar setiap gaya benar-benar mengubah tampilan TOKOH, bukan hanya palet warna.
 */
export function hiasTokohUntukGayaViral(svgTokoh, gaya, idSuffix = 'utama') {
  const mode = gaya?.modeViral || (VIRAL_BY_ID.has(gaya?.id) ? gaya.id : null);
  if (!mode) return svgTokoh;
  const p = gaya?.palet || {};
  const suf = `${mode}-${idSuffix}`;

  switch (mode) {
    case 'pixel-art-8bit':
      return `
        <g shape-rendering="crispEdges">
          ${svgTokoh}
          <rect x="-24" y="-84" width="6" height="6" fill="${p.sorot || '#FFEC27'}" opacity="0.8"/>
          <rect x="18" y="-84" width="6" height="6" fill="${p.sorot || '#FFEC27'}" opacity="0.8"/>
        </g>
      `;
    case 'kapur-tulis':
      return `
        <g stroke-dasharray="6 2.5" opacity="0.95">
          ${svgTokoh}
        </g>
      `;
    case 'komik-pop-comic':
      return `
        <g filter="url(#komik-bayangan-${suf})">
          ${svgTokoh}
        </g>
      `;
    case 'flat-vector-poster':
      return `
        <g>
          ${svgTokoh
            .replace(/<(rect|circle|ellipse|polygon)([^>]*?)stroke-width="[^"]*"/g, '<$1$2stroke-width="0"')
            .replace(/<path([^>]*?fill="(?!none)[^"]*"[^>]*?)stroke-width="[^"]*"/g, '<path$1stroke-width="0"')}
        </g>
      `;
    case 'garis-minimal':
      return `
        <g>
          ${svgTokoh
            .replace(/fill="#(?!FFFFFF|F8FAFC)[0-9A-Fa-f]{6}"/g, 'fill="#FFFFFF"')
            .replace(/stroke-width="[^"]*"/g, 'stroke-width="1.5"')}
        </g>
      `;
    case 'cat-air':
      return `
        <g filter="url(#catair-tepi-${suf})" opacity="0.94">
          ${svgTokoh}
        </g>
      `;
    case 'blueprint':
      return `
        <g>
          ${svgTokoh
            .replace(/fill="#(?!0B3B75)[0-9A-Fa-f]{6}"/g, 'fill="rgba(17,75,146,0.55)"')
            .replace(/stroke="#[^"]*"/g, 'stroke="#F8FAFC"')}
          <line x1="-38" y1="-94" x2="-38" y2="28" stroke="#7DD3FC" stroke-width="1" stroke-dasharray="3 2"/>
          <line x1="-42" y1="-94" x2="-34" y2="-94" stroke="#7DD3FC" stroke-width="1"/>
          <line x1="-42" y1="28" x2="-34" y2="28" stroke="#7DD3FC" stroke-width="1"/>
        </g>
      `;
    case 'risograph':
      return `
        <g>
          <g transform="translate(3.5, 2.5)" opacity="0.48">${svgTokoh}</g>
          <g transform="translate(-2.5, -1.5)" opacity="0.35">${svgTokoh}</g>
          ${svgTokoh}
        </g>
      `;
    case 'retro-anime':
      return `
        <g>
          ${svgTokoh}
          <ellipse cx="-8" cy="-76" rx="10" ry="4" fill="#FFFBEB" opacity="0.4" transform="rotate(-18 -8 -76)"/>
        </g>
      `;
    case 'paper-cutout':
      return `
        <g filter="url(#kertas-lapis-${suf})">
          ${svgTokoh}
        </g>
      `;
    case 'ps2-3d-retro':
      return `
        <g shape-rendering="optimizeSpeed">
          ${svgTokoh}
          <polygon points="-14,-82 0,-86 14,-80 0,-60" fill="url(#ps2-shine-${suf})" opacity="0.45"/>
        </g>
      `;
    case 'cinematic-3d':
      return `
        <g>
          <ellipse cx="0" cy="30" rx="34" ry="8" fill="#000000" opacity="0.5"/>
          ${svgTokoh}
          <ellipse cx="-6" cy="-72" rx="14" ry="16" fill="url(#cin-rim-${suf})" opacity="0.65"/>
        </g>
      `;
    case 'soft-3d':
      return `
        <g filter="url(#soft3d-shadow-${suf})">
          ${svgTokoh}
          <ellipse cx="-8" cy="-75" rx="7" ry="4" fill="#FFFFFF" opacity="0.65" transform="rotate(-20 -8 -75)"/>
          <ellipse cx="-6" cy="-30" rx="8" ry="4" fill="#FFFFFF" opacity="0.4" transform="rotate(-12 -6 -30)"/>
        </g>
      `;
    case 'low-poly-3d':
      return `
        <g>
          ${svgTokoh}
          <polygon points="-18,-62 0,-88 18,-62 0,-45" fill="#FFFFFF" opacity="0.16" stroke="${p.garis || '#0F172A'}" stroke-width="0.9"/>
          <polygon points="-18,-38 18,-38 0,4" fill="#000000" opacity="0.12" stroke="${p.garis || '#0F172A'}" stroke-width="0.9"/>
        </g>
      `;
    case 'balok-mainan-lego':
      return `
        <g shape-rendering="crispEdges">
          ${svgTokoh}
          <rect x="-10" y="-92" width="20" height="7" rx="1" fill="${p.sorot || '#FACC15'}" stroke="${p.garis || '#1E293B'}" stroke-width="2"/>
          <rect x="-24" y="-42" width="48" height="40" fill="none" stroke="${p.garis || '#1E293B'}" stroke-width="2.2"/>
          <circle cx="-10" cy="-26" r="4" fill="rgba(255,255,255,0.45)" stroke="${p.garis || '#1E293B'}" stroke-width="1.2"/>
          <circle cx="10" cy="-26" r="4" fill="rgba(255,255,255,0.45)" stroke="${p.garis || '#1E293B'}" stroke-width="1.2"/>
        </g>
      `;
    case 'claymation':
      return `
        <g filter="url(#clay-soft-${suf})" stroke-linecap="round" stroke-linejoin="round">
          ${svgTokoh}
          <ellipse cx="-7" cy="-74" rx="5" ry="3" fill="#FFFFFF" opacity="0.35"/>
        </g>
      `;
    case 'diorama-miniatur':
      return `
        <g>
          <ellipse cx="0" cy="30" rx="28" ry="7" fill="#2D2424" opacity="0.32"/>
          <ellipse cx="0" cy="29" rx="22" ry="5" fill="#D6C7B2" stroke="#2D2424" stroke-width="1.5"/>
          ${svgTokoh}
        </g>
      `;
    case 'neon':
      return `
        <g filter="url(#neon-glow-${suf})">
          ${svgTokoh
            .replace(/fill="#(?!070812|111428)[0-9A-Fa-f]{6}"/g, 'fill="#111428"')
            .replace(/stroke="#[^"]*"/g, `stroke="${p.sekunder || '#00F5D4'}"`)}
        </g>
      `;
    default:
      return svgTokoh;
  }
}
