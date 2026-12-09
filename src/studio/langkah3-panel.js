import {
  B as normalisasiAset,
  C as KELOMPOK_GAYA,
  Q as escapeHtml,
  S as DAFTAR_GAYA,
  X as ambilSemuaStore,
  it as simpanStore,
  j as buatId,
  ot as ambilData,
  w as cariGaya,
  x as toast,
  y as bukaModal,
} from './core.js';
import {
  GERAK_LATAR_DAFTAR,
  PRESET_LATAR_DAFTAR,
  buatAnimasiGerakLatar,
  normalisasiLatar,
} from '../engine/latar-engine.js';
import { dimensiUntukRasio, gayaEfektifScene, renderKeWadah } from './renderer.js';

export function buatOpsiGayaGrouped(selectedId) {
  return KELOMPOK_GAYA.filter((k) => k !== 'Semua')
    .map((kelompok) => {
      const items = DAFTAR_GAYA.filter((g) => g.kelompok === kelompok);
      if (!items.length) return '';
      return `
        <optgroup label="${escapeHtml(kelompok)} (${items.length})">
          ${items
            .map(
              (g) =>
                `<option value="${g.id}" ${selectedId === g.id ? 'selected' : ''}>${escapeHtml(g.nama)}</option>`
            )
            .join('')}
        </optgroup>
      `;
    })
    .join('');
}

async function prosesUploadGambarLatar(file) {
  const validMime = ['image/jpeg', 'image/png', 'image/webp'];
  const namaLower = (file.name || '').toLowerCase();
  const extOk = /\.(jpe?g|png|webp)$/i.test(namaLower);
  if (!validMime.includes(file.type) && !extOk) {
    throw new Error('Gunakan gambar JPG, PNG, atau WebP.');
  }
  const rawDataUrl = await new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result || ''));
    reader.onerror = () => reject(new Error('Gagal membaca file gambar.'));
    reader.readAsDataURL(file);
  });

  // Kompresi ringan maks 1920px sisi terpanjang agar tersimpan cepat di IndexedDB tanpa distorsi
  const img = new Image();
  await new Promise((resolve, reject) => {
    img.onload = resolve;
    img.onerror = () => reject(new Error('Gambar tidak valid atau rusak.'));
    img.src = rawDataUrl;
  });
  const maxDim = 1920;
  let w = img.naturalWidth || 1080;
  let h = img.naturalHeight || 1920;
  if (w > maxDim || h > maxDim) {
    const scale = maxDim / Math.max(w, h);
    w = Math.round(w * scale);
    h = Math.round(h * scale);
  }
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d');
  ctx.drawImage(img, 0, 0, w, h);
  const outMime = file.type === 'image/png' ? 'image/png' : 'image/jpeg';
  const dataUrl = canvas.toDataURL(outMime, 0.88);

  const asetBaru = normalisasiAset({
    id: buatId('ast'),
    jenis: 'gambar',
    nama: file.name || 'Latar Kustom',
    koleksi: 'Latar Kustom',
    tag: ['latar-kustom'],
    dataUrl,
    ukuran: dataUrl.length,
    meta: { lebar: w, tinggi: h },
  });
  await simpanStore('aset', asetBaru);
  return asetBaru;
}

async function bukaModalPilihGudangAset(onPilih) {
  const semuaAset = await ambilSemuaStore('aset');
  const gambarList = semuaAset
    .map(normalisasiAset)
    .filter((a) => a && a.dataUrl && ['gambar', 'potongan', 'logo', 'thumbnail'].includes(a.jenis));

  const body = document.createElement('div');
  if (gambarList.length === 0) {
    body.innerHTML = `
      <p class="teks-sekunder">Belum ada gambar di Gudang Aset. Unggah gambar dari perangkat Anda atau tambahkan lewat halaman Gudang Aset.</p>
    `;
    bukaModal({ judul: 'Pilih Gambar dari Gudang Aset', isiNode: body, lebarMaks: 460 });
    return;
  }

  body.innerHTML = `
    <div style="display:grid; grid-template-columns:repeat(auto-fill, minmax(120px, 1fr)); gap:0.65rem; max-height:380px; overflow-y:auto;">
      ${gambarList
        .map(
          (a) => `
        <button type="button" class="kartu" data-aset-id="${a.id}" style="padding:0.45rem; text-align:left; cursor:pointer; display:flex; flex-direction:column; gap:0.35rem;">
          <img src="${a.dataUrl}" alt="${escapeHtml(a.nama)}" style="width:100%; height:92px; object-fit:cover; border-radius:6px; border:1px solid var(--warna-garis);" />
          <span style="font-size:0.75rem; font-weight:700; overflow:hidden; text-overflow:ellipsis; white-space:nowrap;">${escapeHtml(a.nama)}</span>
        </button>
      `
        )
        .join('')}
    </div>
  `;

  const tutup = bukaModal({ judul: 'Pilih Gambar dari Gudang Aset', isiNode: body, lebarMaks: 580 });
  body.querySelectorAll('[data-aset-id]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const aset = gambarList.find((item) => item.id === btn.dataset.asetId);
      if (aset) {
        onPilih(aset);
        tutup();
      }
    });
  });
}

/**
 * Merender Langkah 3: Gaya Visual (proyek & per adegan), Tokoh, Latar (21 preset + Gambar Kustom + Gerak Latar),
 * serta pratinjau kanvas dengan animasi gerak latar langsung.
 */
export function renderLangkah3Studio(
  wadah,
  proyek,
  simpan,
  perbaruiTopbar,
  {
    ambilTokohKatalog,
    bukaPemilihTokoh,
    renderTokohMini,
    POSE_DAFTAR,
    AKSI_DAFTAR,
    katalogTokoh,
  }
) {
  let indeksScene = 0;
  let indeksPenempatan = 0;
  let animFrameId = null;
  let animAktif = true;

  const stopAnim = () => {
    if (animFrameId != null) {
      cancelAnimationFrame(animFrameId);
      animFrameId = null;
    }
  };

  const render = () => {
    stopAnim();
    if (indeksScene >= proyek.scenes.length) indeksScene = 0;
    const scene = proyek.scenes[indeksScene];
    if (!scene) return;
    scene.latar = normalisasiLatar(scene.latar);
    const dataKatalogTokoh = ambilData('tokoh-bagian') || {};

    wadah.innerHTML = `
      <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:0.75rem; margin-bottom:1.25rem;">
        <div>
          <h2>Langkah 3: Gaya Visual & Tokoh Proyek</h2>
          <p class="teks-sekunder" style="font-size:0.9rem;">Pilih gaya proyek atau per adegan, unggah/atur latar bergerak, lalu tata tokoh.</p>
        </div>
        <div style="display:flex; gap:0.5rem; flex-wrap:wrap;">
          <button type="button" class="btn btn-sekunder" id="btn-tata-otomatis">🪄 Tata Otomatis Semua Scene</button>
          <a href="#/tool/pembuat-latar" class="btn btn-kecil">🏞️ Pembuat Latar</a>
          <a href="#/tool/bengkel-tokoh" class="btn btn-kecil">🧑 Bengkel Tokoh</a>
        </div>
      </div>

      <div class="kartu" style="margin-bottom:1.25rem;">
        <div style="display:flex; flex-wrap:wrap; gap:1rem; align-items:flex-end; justify-content:space-between;">
          <div class="bidang" style="min-width:260px; flex:1;">
            <label class="label-bidang" for="pilih-gaya-proyek">Gaya Visual Aktif (${DAFTAR_GAYA.length} Pilihan)</label>
            <select id="pilih-gaya-proyek" class="select">
              ${buatOpsiGayaGrouped(proyek.gaya?.id)}
            </select>
          </div>
          <div style="display:flex; gap:0.5rem; align-items:center; flex-wrap:wrap;">
            <button type="button" class="btn btn-kecil" id="btn-terapkan-gaya-latar">Terapkan Gaya & Latar ke Semua Scene</button>
          </div>
        </div>
        <div style="margin-top:1rem; padding-top:0.85rem; border-top:1px solid var(--warna-garis-halus);">
          <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:0.5rem;">
            <strong>Tokoh Tetap Proyek (${proyek.tokoh.length})</strong>
            <button type="button" class="btn btn-kecil btn-utama" id="btn-tambah-tokoh-proyek">+ Tambah Tokoh dari Katalog 500</button>
          </div>
          <div id="baris-tokoh-tetap" style="display:flex; gap:0.65rem; flex-wrap:wrap;"></div>
        </div>
      </div>

      <div class="studio-3-kolom">
        <aside class="kartu" style="padding:0.85rem;">
          <strong style="display:block; margin-bottom:0.6rem;">Daftar Adegan</strong>
          <div id="daftar-scene-kiri" style="display:flex; flex-direction:column; gap:0.45rem;"></div>
        </aside>

        <section class="kanvas-bungkus">
          <div style="width:100%; display:flex; justify-content:space-between; align-items:center; gap:0.5rem;">
            <strong>Adegan ${indeksScene + 1}: ${escapeHtml(scene.judul)}</strong>
            <div style="display:flex; align-items:center; gap:0.4rem;">
              <button type="button" class="btn btn-kecil" id="btn-toggle-anim-l3">${animAktif ? '⏸ Jeda Latar' : '▶ Putar Latar'}</button>
              <span class="teks-sekunder" style="font-size:0.75rem;">Geser tokoh di kanvas</span>
            </div>
          </div>
          <div class="panggung-svg-bingkai" data-rasio="${proyek.pengaturan.rasio}" style="aspect-ratio:${proyek.pengaturan.rasio.replace(':', '/')};">
            <div id="kanvas-preview-l3" style="width:100%; height:100%; cursor:grab;"></div>
          </div>
          <div style="display:flex; gap:0.5rem; flex-wrap:wrap;">
            <button type="button" class="btn btn-kecil" id="btn-salin-sebelumnya" ${indeksScene === 0 ? 'disabled' : ''}>Salin Penataan Scene Sebelumnya</button>
          </div>
        </section>

        <aside class="kartu" style="padding:0.9rem; display:flex; flex-direction:column; gap:0.75rem;" id="panel-properti-scene"></aside>
      </div>
    `;

    wadah.querySelector('#pilih-gaya-proyek').addEventListener('change', (e) => {
      proyek.gaya = structuredClone(cariGaya(e.target.value));
      simpan();
      perbaruiTopbar();
      render();
    });

    wadah.querySelector('#btn-terapkan-gaya-latar').addEventListener('click', () => {
      const latarAcuan = structuredClone(scene.latar);
      const gayaAcuan = scene.gayaId || null;
      for (const sc of proyek.scenes) {
        sc.latar = structuredClone(latarAcuan);
        if (gayaAcuan) sc.gayaId = gayaAcuan;
        if (!sc.latar.gradien?.aktif && sc.latar.preset !== 'gambar-kustom') {
          sc.latar.warnaUtama = proyek.gaya.palet.latar;
          sc.latar.warnaAksen = proyek.gaya.palet.sorot;
        }
      }
      simpan();
      render();
      toast('Gaya dan latar diterapkan ke semua adegan!', 'sukses');
    });

    const barisTokoh = wadah.querySelector('#baris-tokoh-tetap');
    if (proyek.tokoh.length === 0) {
      barisTokoh.innerHTML = `<p class="teks-sekunder" style="font-size:0.85rem;">Belum ada tokoh. Tambahkan minimal 1 tokoh untuk mulai menata adegan.</p>`;
    } else {
      proyek.tokoh.forEach((tk, idx) => {
        const pill = document.createElement('div');
        pill.style.cssText =
          'display:inline-flex; align-items:center; gap:0.45rem; padding:0.35rem 0.6rem; border:2px solid var(--warna-garis); border-radius:10px; background:var(--warna-permukaan-2);';
        pill.innerHTML = `
          <span>${renderTokohMini(tk, { lebar: 32, tinggi: 38, gaya: proyek.gaya })}</span>
          <span style="font-size:0.82rem; font-weight:700;">${escapeHtml(tk.nama)}</span>
          <button type="button" class="btn-polos" data-hapus-tk="${idx}" aria-label="Hapus ${escapeHtml(tk.nama)}" style="padding:2px 4px; font-size:0.8rem;">✕</button>
        `;
        pill.querySelector('[data-hapus-tk]').addEventListener('click', () => {
          const removed = proyek.tokoh.splice(idx, 1)[0];
          for (const sc of proyek.scenes) {
            sc.penempatan = (sc.penempatan || []).filter((p) => p.tokohId !== removed.id);
          }
          simpan();
          perbaruiTopbar();
          render();
        });
        barisTokoh.appendChild(pill);
      });
    }

    wadah.querySelector('#btn-tambah-tokoh-proyek').addEventListener('click', bukaPemilihTokoh);

    const daftarKiri = wadah.querySelector('#daftar-scene-kiri');
    proyek.scenes.forEach((sc, idx) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `btn btn-kecil ${idx === indeksScene ? 'btn-sorot' : ''}`;
      btn.style.justifyContent = 'space-between';
      btn.innerHTML = `<span>${idx + 1}. ${escapeHtml((sc.judul || 'Adegan').slice(0, 18))}</span><span class="mono">${sc.durasi}s</span>`;
      btn.addEventListener('click', () => {
        indeksScene = idx;
        indeksPenempatan = 0;
        render();
      });
      daftarKiri.appendChild(btn);
    });

    const kanvasEl = wadah.querySelector('#kanvas-preview-l3');
    let waktuAnim = 0.4;
    let lastTick = performance.now();
    const gambarPreview = (t = waktuAnim) => {
      renderKeWadah(scene, proyek, kanvasEl, { waktu: t, idSuffix: 'l3' });
    };
    gambarPreview(waktuAnim);

    const tickAnim = (now) => {
      if (!animAktif || !document.body.contains(kanvasEl)) return;
      const dt = Math.min(0.12, (now - lastTick) / 1000);
      if (dt >= 0.08) {
        lastTick = now;
        waktuAnim = (waktuAnim + dt) % Math.max(4, Number(scene.durasi || 5));
        const gerakEl = kanvasEl.querySelector('[data-gerak-layer="1"]');
        if (gerakEl) {
          const { w, h } = dimensiUntukRasio(proyek?.pengaturan?.rasio || '9:16');
          const gayaEf = gayaEfektifScene(scene, proyek);
          gerakEl.innerHTML = buatAnimasiGerakLatar(
            scene.latar.gerak,
            scene.latar.kecepatanGerak,
            w,
            h,
            waktuAnim,
            gayaEf?.palet || {}
          );
        } else {
          gambarPreview(waktuAnim);
        }
      }
      animFrameId = requestAnimationFrame(tickAnim);
    };
    if (scene.latar.gerak && scene.latar.gerak !== 'diam' && animAktif) {
      animFrameId = requestAnimationFrame(tickAnim);
    }

    wadah.querySelector('#btn-toggle-anim-l3').addEventListener('click', () => {
      animAktif = !animAktif;
      wadah.querySelector('#btn-toggle-anim-l3').textContent = animAktif
        ? '⏸ Jeda Latar'
        : '▶ Putar Latar';
      stopAnim();
      if (animAktif) {
        lastTick = performance.now();
        animFrameId = requestAnimationFrame(tickAnim);
      }
    });

    kanvasEl.addEventListener('mousedown', () => {
      const targetPen = scene.penempatan?.[indeksPenempatan];
      if (!targetPen) return;
      const rect = kanvasEl.getBoundingClientRect();
      const onMove = (ev) => {
        targetPen.x = Math.round(Math.max(10, Math.min(90, ((ev.clientX - rect.left) / rect.width) * 100)));
        targetPen.y = Math.round(Math.max(20, Math.min(88, ((ev.clientY - rect.top) / rect.height) * 100)));
        gambarPreview(waktuAnim);
      };
      const onUp = () => {
        window.removeEventListener('mousemove', onMove);
        window.removeEventListener('mouseup', onUp);
        simpan();
        render();
      };
      window.addEventListener('mousemove', onMove);
      window.addEventListener('mouseup', onUp);
    });

    const panel = wadah.querySelector('#panel-properti-scene');
    const penAktif = scene.penempatan?.[indeksPenempatan];
    const isKustom = scene.latar.preset === 'gambar-kustom';
    const gk = scene.latar.gambarCustom || { dataUrl: '', nama: '', posisi: 'tengah', zoom: 1 };

    panel.innerHTML = `
      <strong>Properti Adegan ${indeksScene + 1}</strong>

      <div class="bidang">
        <label class="label-bidang" for="prop-gaya-scene">Gaya Visual Adegan</label>
        <select id="prop-gaya-scene" class="select">
          <option value="" ${!scene.gayaId ? 'selected' : ''}>Ikuti Gaya Proyek (${escapeHtml(proyek.gaya?.nama || 'Default')})</option>
          ${buatOpsiGayaGrouped(scene.gayaId)}
        </select>
      </div>

      <div class="bidang">
        <label class="label-bidang" for="prop-latar">Latar Belakang</label>
        <select id="prop-latar" class="select">
          <optgroup label="Preset Bawaan & Cerita (${PRESET_LATAR_DAFTAR.length})">
            ${PRESET_LATAR_DAFTAR.map((p) => `<option value="${p.id}" ${scene.latar.preset === p.id ? 'selected' : ''}>${p.baru ? '★ ' : ''}${escapeHtml(p.nama)}</option>`).join('')}
          </optgroup>
          <optgroup label="Gambar Sendiri">
            <option value="gambar-kustom" ${isKustom ? 'selected' : ''}>📷 Gambar Kustom / Unggah Gambar</option>
          </optgroup>
        </select>
      </div>

      ${
        isKustom
          ? `
        <div id="panel-gambar-kustom" style="padding:0.65rem; border:1.5px solid var(--warna-garis); border-radius:10px; background:var(--warna-permukaan-2); display:flex; flex-direction:column; gap:0.55rem;">
          <strong style="font-size:0.82rem;">Pengaturan Gambar Latar (1080×1920)</strong>
          <div style="display:flex; gap:0.4rem; flex-wrap:wrap;">
            <label class="btn btn-kecil btn-utama" style="cursor:pointer;">
              📤 Unggah JPG/PNG/WebP
              <input type="file" id="prop-upload-latar" accept="image/jpeg,image/png,image/webp,.jpg,.jpeg,.png,.webp" hidden />
            </label>
            <button type="button" class="btn btn-kecil" id="btn-pilih-gudang-latar">🗄️ Gudang Aset</button>
          </div>
          ${
            gk.dataUrl
              ? `<div style="display:flex; align-items:center; gap:0.5rem;">
                  <img src="${gk.dataUrl}" alt="${escapeHtml(gk.nama || 'Latar')}" style="width:42px; height:54px; object-fit:cover; border-radius:6px; border:1.5px solid var(--warna-garis);" />
                  <span class="teks-sekunder" style="font-size:0.75rem; word-break:break-word;">${escapeHtml(gk.nama || 'Gambar siap dipakai')}</span>
                </div>`
              : `<p class="teks-sekunder" style="font-size:0.76rem;">Belum ada gambar dipilih. Unggah atau pilih dari Gudang Aset.</p>`
          }
          <div class="bidang">
            <label class="label-bidang" for="prop-latar-posisi">Posisi Crop</label>
            <select id="prop-latar-posisi" class="select">
              <option value="tengah" ${gk.posisi === 'tengah' ? 'selected' : ''}>Tengah (Crop Center)</option>
              <option value="atas" ${gk.posisi === 'atas' ? 'selected' : ''}>Atas</option>
              <option value="bawah" ${gk.posisi === 'bawah' ? 'selected' : ''}>Bawah</option>
            </select>
          </div>
          <div class="bidang">
            <label class="label-bidang" for="prop-latar-zoom">Zoom Gambar (${Number(gk.zoom || 1).toFixed(2)}x)</label>
            <input id="prop-latar-zoom" type="range" min="1" max="2.5" step="0.05" value="${Number(gk.zoom || 1)}" />
          </div>
        </div>
      `
          : ''
      }

      <div class="grid-2" style="gap:0.5rem;">
        <div class="bidang">
          <label class="label-bidang" for="prop-gerak-latar">Gerak Latar</label>
          <select id="prop-gerak-latar" class="select">
            ${GERAK_LATAR_DAFTAR.map((g) => `<option value="${g.id}" ${scene.latar.gerak === g.id ? 'selected' : ''}>${escapeHtml(g.nama)}</option>`).join('')}
          </select>
        </div>
        <div class="bidang">
          <label class="label-bidang" for="prop-kamera">Efek Kamera</label>
          <select id="prop-kamera" class="select">
            ${['diam', 'zoomMasuk', 'zoomKeluar', 'geserKiri', 'geserKanan', 'goyang'].map((k) => `<option value="${k}" ${scene.efekKamera === k ? 'selected' : ''}>${k}</option>`).join('')}
          </select>
        </div>
      </div>

      <div class="bidang">
        <label class="label-bidang" for="prop-kecepatan-latar">Kecepatan Gerak Latar (<span id="label-kecepatan-latar">${Number(scene.latar.kecepatanGerak || 1).toFixed(1)}</span>x · pelan–cepat)</label>
        <input id="prop-kecepatan-latar" type="range" min="0.3" max="2.5" step="0.1" value="${Number(scene.latar.kecepatanGerak || 1)}" />
      </div>

      <hr style="border:none; border-top:1px solid var(--warna-garis-halus); width:100%; margin:0.25rem 0;" />

      ${
        proyek.tokoh.length === 0
          ? `<p class="teks-sekunder" style="font-size:0.82rem;">Tambahkan tokoh proyek terlebih dahulu untuk menata pose di sini.</p>`
          : `
            <div style="display:flex; justify-content:space-between; align-items:center;">
              <strong>Tokoh di Adegan</strong>
              <button type="button" class="btn btn-kecil" id="btn-pasang-tokoh">+ Pasang</button>
            </div>
            ${
              penAktif
                ? `
                <div class="bidang">
                  <label class="label-bidang">Pilih Tokoh</label>
                  <select id="prop-tokoh-id" class="select">
                    ${proyek.tokoh.map((t) => `<option value="${t.id}" ${penAktif.tokohId === t.id ? 'selected' : ''}>${escapeHtml(t.nama)}</option>`).join('')}
                  </select>
                </div>
                <div class="bidang">
                  <label class="label-bidang">Pose (${POSE_DAFTAR.length} pilihan)</label>
                  <select id="prop-pose" class="select">
                    ${POSE_DAFTAR.map((p) => `<option value="${p.id}" ${penAktif.pose === p.id ? 'selected' : ''}>${escapeHtml(p.nama)}</option>`).join('')}
                  </select>
                </div>
                <div class="bidang">
                  <label class="label-bidang">Ekspresi (${(dataKatalogTokoh.ekspresi || []).length} pilihan)</label>
                  <select id="prop-ekspresi" class="select">
                    ${(dataKatalogTokoh.ekspresi || []).map((ek) => `<option value="${ek.id}" ${penAktif.ekspresi === ek.id ? 'selected' : ''}>${escapeHtml(ek.nama)}</option>`).join('')}
                  </select>
                </div>
                <div class="bidang">
                  <label class="label-bidang">Siklus Aksi</label>
                  <select id="prop-aksi" class="select">
                    ${AKSI_DAFTAR.map((ak) => `<option value="${ak.id}" ${penAktif.aksi === ak.id ? 'selected' : ''}>${escapeHtml(ak.nama)}</option>`).join('')}
                  </select>
                </div>
                <div class="grid-2" style="gap:0.5rem;">
                  <div class="bidang">
                    <label class="label-bidang">Hadap</label>
                    <select id="prop-hadap" class="select">
                      <option value="kanan" ${penAktif.hadap === 'kiri' ? '' : 'selected'}>Kanan</option>
                      <option value="kiri" ${penAktif.hadap === 'kiri' ? 'selected' : ''}>Kiri</option>
                    </select>
                  </div>
                  <div class="bidang">
                    <label class="label-bidang">Animasi Masuk</label>
                    <select id="prop-masuk" class="select">
                      ${['pudar', 'geser', 'jatuh', 'loncat'].map((m) => `<option value="${m}" ${penAktif.masuk === m ? 'selected' : ''}>${m}</option>`).join('')}
                    </select>
                  </div>
                </div>
                <div class="bidang">
                  <label class="label-bidang">Skala (${(penAktif.skala || 1.4).toFixed(1)}x)</label>
                  <input id="prop-skala" type="range" min="0.7" max="2.4" step="0.1" value="${penAktif.skala || 1.4}" />
                </div>
              `
                : ''
            }
          `
      }
    `;

    panel.querySelector('#prop-gaya-scene').addEventListener('change', (e) => {
      scene.gayaId = e.target.value || null;
      if (scene.latar && !scene.latar.warnaKustom) {
        const gayaAktif = gayaEfektifScene(scene, proyek);
        const presetObj = PRESET_LATAR_DAFTAR.find((p) => p.id === scene.latar.preset);
        scene.latar.warnaUtama = presetObj?.warnaLangitDefault || gayaAktif?.palet?.latar || '#FBF6EC';
        scene.latar.warnaAksen = gayaAktif?.palet?.sorot || '#F6C85F';
      }
      simpan();
      gambarPreview(waktuAnim);
    });

    panel.querySelector('#prop-latar').addEventListener('change', (e) => {
      scene.latar.preset = e.target.value;
      scene.latar.warnaKustom = false;
      if (e.target.value === 'gambar-kustom' && !scene.latar.gambarCustom) {
        scene.latar.gambarCustom = { dataUrl: '', assetId: null, nama: '', posisi: 'tengah', zoom: 1 };
      } else {
        const presetObj = PRESET_LATAR_DAFTAR.find((p) => p.id === e.target.value);
        const gayaAktif = gayaEfektifScene(scene, proyek);
        scene.latar.warnaUtama = presetObj?.warnaLangitDefault || gayaAktif?.palet?.latar || '#FBF6EC';
        scene.latar.warnaAksen = presetObj?.warnaBukit || gayaAktif?.palet?.sorot || '#F6C85F';
      }
      simpan();
      render();
    });

    if (isKustom) {
      const uploadInput = panel.querySelector('#prop-upload-latar');
      uploadInput?.addEventListener('change', async (e) => {
        const file = e.target.files?.[0];
        if (!file) return;
        try {
          const aset = await prosesUploadGambarLatar(file);
          scene.latar.preset = 'gambar-kustom';
          scene.latar.gambarCustom = {
            dataUrl: aset.dataUrl,
            assetId: aset.id,
            nama: aset.nama,
            posisi: scene.latar.gambarCustom?.posisi || 'tengah',
            zoom: scene.latar.gambarCustom?.zoom || 1,
          };
          simpan();
          toast('Gambar latar diunggah & disimpan lokal di IndexedDB!', 'sukses');
          render();
        } catch (err) {
          toast(err.message || 'Gagal mengunggah gambar.', 'galat');
        }
      });

      panel.querySelector('#btn-pilih-gudang-latar')?.addEventListener('click', () => {
        bukaModalPilihGudangAset((aset) => {
          scene.latar.preset = 'gambar-kustom';
          scene.latar.gambarCustom = {
            dataUrl: aset.dataUrl,
            assetId: aset.id,
            nama: aset.nama,
            posisi: scene.latar.gambarCustom?.posisi || 'tengah',
            zoom: scene.latar.gambarCustom?.zoom || 1,
          };
          simpan();
          toast(`Gambar "${aset.nama}" dipasang sebagai latar adegan!`, 'sukses');
          render();
        });
      });

      panel.querySelector('#prop-latar-posisi')?.addEventListener('change', (e) => {
        scene.latar.gambarCustom = {
          ...(scene.latar.gambarCustom || {}),
          posisi: e.target.value,
        };
        simpan();
        gambarPreview(waktuAnim);
      });

      panel.querySelector('#prop-latar-zoom')?.addEventListener('input', (e) => {
        const val = Number(e.target.value);
        scene.latar.gambarCustom = {
          ...(scene.latar.gambarCustom || {}),
          zoom: val,
        };
        const lbl = panel.querySelector('label[for="prop-latar-zoom"]');
        if (lbl) lbl.textContent = `Zoom Gambar (${val.toFixed(2)}x)`;
        simpan();
        gambarPreview(waktuAnim);
      });
    }

    panel.querySelector('#prop-gerak-latar').addEventListener('change', (e) => {
      scene.latar.gerak = e.target.value;
      simpan();
      stopAnim();
      gambarPreview(waktuAnim);
      if (scene.latar.gerak !== 'diam' && animAktif) {
        lastTick = performance.now();
        animFrameId = requestAnimationFrame(tickAnim);
      }
    });

    panel.querySelector('#prop-kecepatan-latar').addEventListener('input', (e) => {
      const val = Number(e.target.value);
      scene.latar.kecepatanGerak = val;
      const lbl = panel.querySelector('#label-kecepatan-latar');
      if (lbl) lbl.textContent = val.toFixed(1);
      simpan();
      gambarPreview(waktuAnim);
    });

    panel.querySelector('#prop-kamera').addEventListener('change', (e) => {
      scene.efekKamera = e.target.value;
      simpan();
      gambarPreview(waktuAnim);
    });

    const btnPasang = panel.querySelector('#btn-pasang-tokoh');
    if (btnPasang) {
      btnPasang.addEventListener('click', () => {
        scene.penempatan.push({
          tokohId: proyek.tokoh[0].id,
          x: 65,
          y: 66,
          skala: 1.3,
          hadap: 'kiri',
          pose: 'berdiri',
          ekspresi: 'senang',
          aksi: 'idle',
          masuk: 'geser',
        });
        indeksPenempatan = scene.penempatan.length - 1;
        simpan();
        render();
      });
    }

    if (penAktif) {
      const bindProp = (sel, key, isNum = false) => {
        panel.querySelector(sel)?.addEventListener('input', (ev) => {
          penAktif[key] = isNum ? Number(ev.target.value) : ev.target.value;
          simpan();
          gambarPreview(waktuAnim);
        });
      };
      bindProp('#prop-tokoh-id', 'tokohId');
      bindProp('#prop-pose', 'pose');
      bindProp('#prop-ekspresi', 'ekspresi');
      bindProp('#prop-aksi', 'aksi');
      bindProp('#prop-hadap', 'hadap');
      bindProp('#prop-masuk', 'masuk');
      bindProp('#prop-skala', 'skala', true);
    }

    wadah.querySelector('#btn-salin-sebelumnya').addEventListener('click', () => {
      if (indeksScene === 0) return;
      const prev = proyek.scenes[indeksScene - 1];
      scene.latar = structuredClone(prev.latar);
      scene.gayaId = prev.gayaId || null;
      scene.penempatan = structuredClone(prev.penempatan);
      simpan();
      render();
      toast('Penataan disalin dari adegan sebelumnya.');
    });

    wadah.querySelector('#btn-tata-otomatis').addEventListener('click', () => {
      if (proyek.tokoh.length === 0) {
        const def = ambilTokohKatalog()[0] || katalogTokoh[0];
        if (def) proyek.tokoh.push({ ...structuredClone(def), id: buatId('tkh'), katalogId: def.id });
      }
      proyek.scenes.forEach((sc, idx) => {
        const teks = `${sc.narasi} ${sc.deskripsiVisual}`.toLowerCase();
        const presetId = teks.includes('pasar')
          ? 'pasar'
          : teks.includes('kelas') || teks.includes('belajar')
            ? 'kelas'
            : teks.includes('dapur') || teks.includes('masak')
              ? 'dapur'
              : teks.includes('sawah') || teks.includes('desa')
                ? 'desa'
                : teks.includes('kota') || teks.includes('kantor')
                  ? 'kota'
                  : PRESET_LATAR_DAFTAR[idx % 4].id;
        sc.latar = normalisasiLatar({
          ...sc.latar,
          preset: presetId,
          warnaUtama: proyek.gaya?.palet?.latar || '#FBF6EC',
          warnaAksen: proyek.gaya?.palet?.sorot || '#F6C85F',
        });
        sc.penempatan = [
          {
            tokohId: proyek.tokoh[idx % proyek.tokoh.length].id,
            x: 50,
            y: 64,
            skala: 1.4,
            hadap: idx % 2 === 0 ? 'kanan' : 'kiri',
            pose: idx === 0 ? 'kaget' : idx === proyek.scenes.length - 1 ? 'melambai' : 'bicara',
            ekspresi: idx === 0 ? 'kaget' : 'senang',
            aksi: 'bicara',
            masuk: 'loncat',
          },
        ];
      });
      simpan();
      perbaruiTopbar();
      render();
      toast('Semua scene ditata otomatis dengan tokoh & latar yang pas!', 'sukses');
    });
  };

  render();
  return () => stopAnim();
}
