import {
  C as KELOMPOK_GAYA,
  D as toggleFavoritGaya,
  H as simpanProyek,
  P as daftarProyek,
  Q as escapeHtml,
  S as DAFTAR_GAYA,
  T as ambilFavoritGaya,
  ot as ambilData,
  x as toast,
  y as bukaModal,
} from './core.js';
import { t as buatChipFilter } from './chip-filter.js';
import { n as buatSvgScene } from './renderer.js';

export function renderGaleriGaya(container) {
  let kelompokAktif = 'Semua';
  let kataCari = '';
  let hanyaFavorit = false;
  const katalogTokoh = ambilData('katalog-tokoh') || [];
  const tokohContoh = katalogTokoh[3] || katalogTokoh[0];

  container.innerHTML = `
    <div class="kepala-bagian">
      <div>
        <h1>Galeri Gaya Visual</h1>
        <p class="teks-sekunder">${DAFTAR_GAYA.length} gaya SVG murni tanpa gambar eksternal (termasuk 18 Gaya Animasi Viral). Arahkan kursor atau fokus untuk melihat gerak.</p>
      </div>
    </div>
    <div class="kartu" style="margin-bottom:1.5rem; display:flex; flex-direction:column; gap:1rem;">
      <div style="display:flex; flex-wrap:wrap; gap:0.75rem; align-items:center;">
        <input id="cari-gaya-input" class="input" type="search" placeholder="Cari gaya (mis. Pixel, Neon, Claymation)..." style="max-width:380px;" aria-label="Cari gaya visual" />
        <label style="display:inline-flex; align-items:center; gap:0.4rem; font-weight:700; font-size:0.875rem;">
          <input type="checkbox" id="cek-fav-gaya" /> Hanya favorit
        </label>
      </div>
      <div id="chip-kelompok-gaya"></div>
    </div>
    <div id="grid-galeri-gaya" class="grid-kartu"></div>
  `;

  const grid = container.querySelector('#grid-galeri-gaya');

  const renderGrid = () => {
    const favSet = new Set(ambilFavoritGaya());
    const q = kataCari.trim().toLowerCase();
    const hasil = DAFTAR_GAYA.filter((g) => {
      if (kelompokAktif !== 'Semua' && g.kelompok !== kelompokAktif) return false;
      if (hanyaFavorit && !favSet.has(g.id)) return false;
      if (
        q &&
        !g.nama.toLowerCase().includes(q) &&
        !g.kelompok.toLowerCase().includes(q) &&
        !(g.deskripsi || '').toLowerCase().includes(q) &&
        !(g.subkategori || '').toLowerCase().includes(q)
      ) {
        return false;
      }
      return true;
    });

    grid.innerHTML = '';
    if (hasil.length === 0) {
      grid.innerHTML = `<div class="keadaan-kosong" style="grid-column:1 / -1;"><p>Tidak ada gaya yang cocok.</p></div>`;
      return;
    }

    for (const gaya of hasil) {
      const card = document.createElement('article');
      card.className = 'kartu';
      card.style.padding = '0.85rem';
      card.style.display = 'flex';
      card.style.flexDirection = 'column';
      card.style.gap = '0.65rem';

      const previewBox = document.createElement('div');
      previewBox.style.height = '172px';
      previewBox.style.borderRadius = '10px';
      previewBox.style.overflow = 'hidden';
      previewBox.style.border = '2px solid var(--warna-garis)';

      const proyekDemo = {
        pengaturan: { rasio: '1:1' },
        gaya,
        tokoh: tokohContoh ? [{ ...tokohContoh, id: 'contoh' }] : [],
      };
      const sceneDemo = {
        durasi: 4,
        gayaId: gaya.id,
        latar: {
          preset: gaya.kelompok === 'Tradisional' ? 'desa' : gaya.id === 'neon' ? 'kota' : 'rumah',
          warnaUtama: gaya.palet.latar,
          warnaAksen: gaya.palet.sorot,
        },
        penempatan: tokohContoh
          ? [
              {
                tokohId: 'contoh',
                x: 50,
                y: 62,
                skala: 1.5,
                pose: 'melambai',
                aksi: 'melambai',
                ekspresi: 'senang',
              },
            ]
          : [],
      };

      const idSuffix = `gal_${gaya.id}`;
      previewBox.innerHTML = buatSvgScene(sceneDemo, proyekDemo, 0.25, {
        modeRingan: true,
        idSuffix,
      });

      let timer = null;
      const mulaiAnim = () => {
        let t = 0.25;
        clearInterval(timer);
        timer = setInterval(() => {
          t += 0.14;
          previewBox.innerHTML = buatSvgScene(sceneDemo, proyekDemo, t, {
            modeRingan: true,
            idSuffix,
          });
        }, 80);
      };
      const hentiAnim = () => {
        clearInterval(timer);
        timer = null;
      };
      card.addEventListener('mouseenter', mulaiAnim);
      card.addEventListener('mouseleave', hentiAnim);
      card.addEventListener('focusin', mulaiAnim);
      card.addEventListener('focusout', hentiAnim);

      const isFav = favSet.has(gaya.id);
      const info = document.createElement('div');
      const subLabel = gaya.subkategori ? ` · ${gaya.subkategori}` : '';
      info.innerHTML = `
        <div class="meta-teks"><span>${escapeHtml(gaya.kelompok)}${escapeHtml(subLabel)}</span> · <span>${escapeHtml(gaya.font)}</span></div>
        <h3 style="font-size:1rem; margin-top:0.2rem;">${escapeHtml(gaya.nama)}</h3>
        ${gaya.deskripsi ? `<p class="teks-sekunder" style="font-size:0.78rem; margin-top:0.2rem; line-height:1.35;">${escapeHtml(gaya.deskripsi)}</p>` : ''}
        <div style="display:flex; gap:4px; margin-top:0.4rem;">
          ${[gaya.palet.latar, gaya.palet.utama, gaya.palet.sekunder, gaya.palet.sorot, gaya.palet.garis]
            .map(
              (hex) =>
                `<span style="width:16px; height:16px; border-radius:4px; border:1px solid var(--warna-garis); background:${hex};"></span>`
            )
            .join('')}
        </div>
      `;

      const aksi = document.createElement('div');
      aksi.style.display = 'flex';
      aksi.style.gap = '0.4rem';
      aksi.style.flexWrap = 'wrap';
      aksi.style.marginTop = 'auto';
      aksi.innerHTML = `
        <button type="button" class="btn btn-kecil btn-utama" data-aksi="pakai">Pakai di proyek</button>
        <button type="button" class="btn btn-kecil" data-aksi="fav" aria-pressed="${isFav}">${isFav ? '★ Favorit' : '☆ Favorit'}</button>
      `;

      aksi.querySelector('[data-aksi="fav"]').addEventListener('click', () => {
        toggleFavoritGaya(gaya.id);
        renderGrid();
      });
      aksi.querySelector('[data-aksi="pakai"]').addEventListener('click', () => {
        bukaModalPakaiGaya(gaya);
      });

      card.append(previewBox, info, aksi);
      grid.appendChild(card);
    }
  };

  container.querySelector('#chip-kelompok-gaya').appendChild(
    buatChipFilter({
      daftar: KELOMPOK_GAYA,
      aktifId: 'Semua',
      labelAria: 'Kelompok gaya visual',
      onPilih: (kelompok) => {
        kelompokAktif = kelompok;
        renderGrid();
      },
    })
  );
  container.querySelector('#cari-gaya-input').addEventListener('input', (e) => {
    kataCari = e.target.value;
    renderGrid();
  });
  container.querySelector('#cek-fav-gaya').addEventListener('change', (e) => {
    hanyaFavorit = e.target.checked;
    renderGrid();
  });

  renderGrid();
}

async function bukaModalPakaiGaya(gaya) {
  const daftar = await daftarProyek();
  const body = document.createElement('div');
  if (daftar.length === 0) {
    body.innerHTML = `<p>Belum ada proyek. Buat proyek baru terlebih dahulu untuk menerapkan gaya "${escapeHtml(gaya.nama)}".</p>`;
    bukaModal({ judul: 'Pakai Gaya di Proyek', isiNode: body, lebarMaks: 440 });
    return;
  }

  body.innerHTML = `
    <p style="margin-bottom:0.75rem;">Pilih proyek untuk menerapkan gaya <strong>${escapeHtml(gaya.nama)}</strong>:</p>
    <div style="display:flex; flex-direction:column; gap:0.5rem;">
      ${daftar
        .map(
          (p) =>
            `<button type="button" class="btn" data-pid="${p.id}" style="justify-content:space-between;"><span>${escapeHtml(p.judul)}</span><span>Terapkan →</span></button>`
        )
        .join('')}
    </div>
  `;

  const tutup = bukaModal({ judul: 'Pakai Gaya di Proyek', isiNode: body, lebarMaks: 480 });
  body.querySelectorAll('[data-pid]').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const proyek = daftar.find((p) => p.id === btn.dataset.pid);
      if (!proyek) return;
      proyek.gaya = structuredClone(gaya);
      await simpanProyek(proyek);
      tutup();
      toast(`Gaya "${gaya.nama}" diterapkan ke "${proyek.judul}"!`, 'sukses');
    });
  });
}