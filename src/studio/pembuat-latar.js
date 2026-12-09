import {
  H as simpanProyek,
  P as daftarProyek,
  Q as escapeHtml,
  a as renderPanelPresetSaya,
  ct as muatKatalogVisual,
  ot as ambilData,
  x as toast,
} from './core.js';
import {
  ARAH_GRADIEN_DAFTAR,
  GERAK_LATAR_DAFTAR,
  PRESET_LATAR_DAFTAR,
  TIPE_ELEMEN_LATAR,
  buatAnimasiGerakLatar,
  normalisasiLatar,
} from '../engine/latar-engine.js';
import { renderKeWadah } from './renderer.js';

export function renderPembuatLatar(wadah) {
  let katalogVisual = ambilData('katalog-visual') || {};
  let daftarPola = Array.isArray(katalogVisual.polaLatar) ? katalogVisual.polaLatar : [];

  let state = normalisasiLatar({
    preset: 'sawah',
    warnaUtama: '#FBF6EC',
    warnaAksen: '#F6C85F',
    gerak: 'awan',
    kecepatanGerak: 1,
    gradien: {
      aktif: false,
      warna1: '#FBF6EC',
      warna2: '#F6C85F',
      arah: 'atas-bawah',
    },
    polaNusantara: {
      aktif: false,
      polaId: daftarPola[0]?.id || 'pol-batik-01',
      opasitas: 0.22,
    },
    elemen: [],
  });

  let proyekList = [];
  let targetProyekId = '';
  let targetSceneIdx = 'semua';
  let elemenTerpilihId = null;
  let animFrameId = null;
  let waktuAnim = 0.4;
  let lastTick = performance.now();

  const stopAnim = () => {
    if (animFrameId != null) {
      cancelAnimationFrame(animFrameId);
      animFrameId = null;
    }
  };

  const muatProyek = async () => {
    if (!daftarPola.length) {
      katalogVisual = (await muatKatalogVisual()) || {};
      daftarPola = Array.isArray(katalogVisual.polaLatar) ? katalogVisual.polaLatar : [];
    }
    proyekList = await daftarProyek();
    if (!targetProyekId && proyekList[0]) {
      targetProyekId = proyekList[0].id;
    }
  };

  const gambarPreview = (t = waktuAnim) => {
    const previewEl = wadah.querySelector('#pl-preview');
    if (!previewEl) return;
    renderKeWadah(
      { durasi: 5, latar: state, penempatan: [] },
      { pengaturan: { rasio: '9:16' }, tokoh: [] },
      previewEl,
      { waktu: t, idSuffix: 'pl' }
    );
  };

  const mulaiLoop = () => {
    stopAnim();
    if (!state.gerak || state.gerak === 'diam') return;
    lastTick = performance.now();
    const tick = (now) => {
      const previewEl = wadah.querySelector('#pl-preview');
      if (!previewEl || !document.body.contains(previewEl)) return;
      const dt = Math.min(0.12, (now - lastTick) / 1000);
      if (dt >= 0.08) {
        lastTick = now;
        waktuAnim = (waktuAnim + dt) % 8;
        const gerakEl = previewEl.querySelector('[data-gerak-layer="1"]');
        if (gerakEl) {
          gerakEl.innerHTML = buatAnimasiGerakLatar(
            state.gerak,
            state.kecepatanGerak,
            360,
            640,
            waktuAnim,
            {}
          );
        } else {
          gambarPreview(waktuAnim);
        }
      }
      animFrameId = requestAnimationFrame(tick);
    };
    animFrameId = requestAnimationFrame(tick);
  };

  const renderDaftarElemen = () => {
    const listEl = wadah.querySelector('#pl-daftar-elemen');
    if (!listEl) return;
    if (state.elemen.length === 0) {
      listEl.innerHTML = `<p class="teks-sekunder" style="font-size:0.78rem;">Belum ada elemen tambahan. Klik tombol di atas lalu geser langsung di pratinjau kanan.</p>`;
      return;
    }
    listEl.innerHTML = state.elemen
      .map((el, idx) => {
        const meta = TIPE_ELEMEN_LATAR.find((t) => t.id === el.tipe) || { ikon: '✨', nama: el.tipe };
        return `
          <div class="kartu" style="padding:0.55rem 0.65rem; display:flex; flex-direction:column; gap:0.4rem; background:var(--warna-permukaan-2);">
            <div style="display:flex; justify-content:space-between; align-items:center; gap:0.4rem;">
              <strong style="font-size:0.82rem;">${meta.ikon} ${escapeHtml(meta.nama)} #${idx + 1}</strong>
              <span class="mono" style="font-size:0.72rem;">X:${Math.round(el.x)}% · Y:${Math.round(el.y)}%</span>
              <button type="button" class="btn btn-kecil btn-bahaya" data-hapus-el="${el.id}" aria-label="Hapus elemen ${escapeHtml(meta.nama)}">✕</button>
            </div>
            <div style="display:grid; grid-template-columns:1fr 1fr 1fr; gap:0.4rem; align-items:center;">
              <label style="font-size:0.72rem; font-weight:700;">X
                <input type="range" min="0" max="100" value="${Math.round(el.x)}" data-el-x="${el.id}" />
              </label>
              <label style="font-size:0.72rem; font-weight:700;">Y
                <input type="range" min="0" max="100" value="${Math.round(el.y)}" data-el-y="${el.id}" />
              </label>
              <label style="font-size:0.72rem; font-weight:700;">Ukuran (${Number(el.skala).toFixed(1)}x)
                <input type="range" min="0.4" max="2.5" step="0.1" value="${el.skala}" data-el-skala="${el.id}" />
              </label>
            </div>
          </div>
        `;
      })
      .join('');

    listEl.querySelectorAll('[data-hapus-el]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.elemen = state.elemen.filter((item) => item.id !== btn.dataset.hapusEl);
        renderDaftarElemen();
        gambarPreview(waktuAnim);
      });
    });
    listEl.querySelectorAll('[data-el-x]').forEach((inp) => {
      inp.addEventListener('input', () => {
        const el = state.elemen.find((item) => item.id === inp.dataset.elX);
        if (el) {
          el.x = Number(inp.value);
          gambarPreview(waktuAnim);
        }
      });
    });
    listEl.querySelectorAll('[data-el-y]').forEach((inp) => {
      inp.addEventListener('input', () => {
        const el = state.elemen.find((item) => item.id === inp.dataset.elY);
        if (el) {
          el.y = Number(inp.value);
          gambarPreview(waktuAnim);
        }
      });
    });
    listEl.querySelectorAll('[data-el-skala]').forEach((inp) => {
      inp.addEventListener('input', () => {
        const el = state.elemen.find((item) => item.id === inp.dataset.elSkala);
        if (el) {
          el.skala = Number(inp.value);
          gambarPreview(waktuAnim);
        }
      });
    });
  };

  const renderUI = async () => {
    await muatProyek();
    const proyekAktif = proyekList.find((p) => p.id === targetProyekId) || proyekList[0] || null;

    wadah.innerHTML = `
      <div class="grid-2" style="align-items:start;">
        <div class="kartu" style="display:flex; flex-direction:column; gap:0.85rem;">
          <h3>Pembuat Latar Berlapis & Animasi</h3>

          <div class="bidang">
            <label class="label-bidang" for="pl-preset">Preset Latar (${PRESET_LATAR_DAFTAR.length} Pilihan)</label>
            <select id="pl-preset" class="select">
              ${PRESET_LATAR_DAFTAR.map(
                (p) =>
                  `<option value="${p.id}" ${p.id === state.preset ? 'selected' : ''}>${p.baru ? '★ ' : ''}${escapeHtml(p.nama)}</option>`
              ).join('')}
            </select>
          </div>

          <div style="display:flex; gap:1rem; flex-wrap:wrap;">
            <label style="font-size:0.85rem; font-weight:700;">Warna Langit <input type="color" id="pl-w1" value="${state.warnaUtama}" /></label>
            <label style="font-size:0.85rem; font-weight:700;">Warna Aksen <input type="color" id="pl-w2" value="${state.warnaAksen}" /></label>
          </div>

          <div style="padding:0.7rem; border:1.5px solid var(--warna-garis); border-radius:10px; background:var(--warna-permukaan-2); display:flex; flex-direction:column; gap:0.55rem;">
            <label style="display:inline-flex; align-items:center; gap:0.45rem; font-weight:700; font-size:0.86rem;">
              <input type="checkbox" id="pl-grad-aktif" ${state.gradien.aktif ? 'checked' : ''} /> Aktifkan Gradien 2 Warna
            </label>
            <div style="display:flex; gap:0.75rem; flex-wrap:wrap; align-items:center;">
              <label style="font-size:0.8rem; font-weight:700;">Warna 1 <input type="color" id="pl-grad-w1" value="${state.gradien.warna1}" /></label>
              <label style="font-size:0.8rem; font-weight:700;">Warna 2 <input type="color" id="pl-grad-w2" value="${state.gradien.warna2}" /></label>
              <select id="pl-grad-arah" class="select" style="max-width:180px;">
                ${ARAH_GRADIEN_DAFTAR.map((a) => `<option value="${a.id}" ${state.gradien.arah === a.id ? 'selected' : ''}>${escapeHtml(a.nama)}</option>`).join('')}
              </select>
            </div>
          </div>

          <div style="padding:0.7rem; border:1.5px solid var(--warna-garis); border-radius:10px; background:var(--warna-permukaan-2); display:flex; flex-direction:column; gap:0.55rem;">
            <label style="display:inline-flex; align-items:center; gap:0.45rem; font-weight:700; font-size:0.86rem;">
              <input type="checkbox" id="pl-pola-aktif" ${state.polaNusantara.aktif ? 'checked' : ''} /> Aktifkan Pola Nusantara (${daftarPola.length} motif)
            </label>
            <div style="display:flex; gap:0.65rem; flex-wrap:wrap; align-items:center;">
              <select id="pl-pola-id" class="select" style="flex:1; min-width:180px;">
                ${daftarPola.map((p) => `<option value="${p.id}" ${state.polaNusantara.polaId === p.id ? 'selected' : ''}>${escapeHtml(p.nama)}</option>`).join('')}
              </select>
              <label style="font-size:0.78rem; font-weight:700;">Opasitas
                <input type="range" id="pl-pola-opasitas" min="0.05" max="0.7" step="0.05" value="${state.polaNusantara.opasitas}" />
              </label>
            </div>
          </div>

          <div style="padding:0.7rem; border:1.5px solid var(--warna-garis); border-radius:10px; background:var(--warna-permukaan-2); display:flex; flex-direction:column; gap:0.55rem;">
            <strong style="font-size:0.86rem;">Tambah Elemen Latar (bisa dipindah & diubah ukuran)</strong>
            <div style="display:flex; gap:0.35rem; flex-wrap:wrap;">
              ${TIPE_ELEMEN_LATAR.map(
                (t) =>
                  `<button type="button" class="btn btn-kecil" data-tambah-el="${t.id}">+ ${t.ikon} ${t.nama}</button>`
              ).join('')}
            </div>
            <div id="pl-daftar-elemen" style="display:flex; flex-direction:column; gap:0.45rem;"></div>
          </div>

          <div class="grid-2" style="gap:0.65rem;">
            <div class="bidang">
              <label class="label-bidang" for="pl-gerak">Gerak Latar</label>
              <select id="pl-gerak" class="select">
                ${GERAK_LATAR_DAFTAR.map((g) => `<option value="${g.id}" ${state.gerak === g.id ? 'selected' : ''}>${escapeHtml(g.nama)}</option>`).join('')}
              </select>
            </div>
            <div class="bidang">
              <label class="label-bidang" for="pl-kecepatan">Kecepatan (${Number(state.kecepatanGerak).toFixed(1)}x)</label>
              <input type="range" id="pl-kecepatan" min="0.3" max="2.5" step="0.1" value="${state.kecepatanGerak}" />
            </div>
          </div>

          <div style="border-top:1px solid var(--warna-garis-halus); padding-top:0.65rem; display:flex; flex-direction:column; gap:0.5rem;">
            <div class="grid-2" style="gap:0.5rem;">
              <select id="pl-proyek-target" class="select" aria-label="Pilih proyek target">
                ${
                  proyekList.length
                    ? proyekList
                        .map(
                          (p) =>
                            `<option value="${p.id}" ${p.id === targetProyekId ? 'selected' : ''}>${escapeHtml(p.judul)}</option>`
                        )
                        .join('')
                    : `<option value="">Belum ada proyek</option>`
                }
              </select>
              <select id="pl-scene-target" class="select" aria-label="Pilih adegan target">
                <option value="semua" ${targetSceneIdx === 'semua' ? 'selected' : ''}>Semua Adegan</option>
                ${(proyekAktif?.scenes || [])
                  .map(
                    (sc, idx) =>
                      `<option value="${idx}" ${String(targetSceneIdx) === String(idx) ? 'selected' : ''}>Adegan ${idx + 1}: ${escapeHtml((sc.judul || '').slice(0, 20))}</option>`
                  )
                  .join('')}
              </select>
            </div>
            <button type="button" class="btn btn-utama" id="pl-terapkan">Terapkan Latar ke Proyek</button>
          </div>

          <div id="pl-preset-pengguna"></div>
        </div>

        <div style="display:flex; flex-direction:column; gap:0.65rem; align-items:center;">
          <div class="kartu" id="pl-preview" style="width:100%; max-width:300px; aspect-ratio:9/16; padding:0; overflow:hidden; cursor:crosshair; user-select:none;"></div>
          <p class="teks-sekunder" style="font-size:0.78rem; text-align:center;">Klik & seret elemen di kanvas pratinjau untuk memindah posisinya.</p>
        </div>
      </div>
    `;

    wadah.querySelector('#pl-preset').addEventListener('change', (e) => {
      state.preset = e.target.value;
      const pObj = PRESET_LATAR_DAFTAR.find((p) => p.id === e.target.value);
      if (pObj) {
        state.warnaUtama = pObj.warnaLangitDefault || '#FBF6EC';
        state.warnaAksen = pObj.warnaBukit || '#F6C85F';
        state.warnaKustom = false;
        const w1 = wadah.querySelector('#pl-w1');
        const w2 = wadah.querySelector('#pl-w2');
        if (w1) w1.value = state.warnaUtama;
        if (w2) w2.value = state.warnaAksen;
      }
      gambarPreview(waktuAnim);
    });
    wadah.querySelector('#pl-w1').addEventListener('input', (e) => {
      state.warnaUtama = e.target.value;
      state.warnaKustom = true;
      gambarPreview(waktuAnim);
    });
    wadah.querySelector('#pl-w2').addEventListener('input', (e) => {
      state.warnaAksen = e.target.value;
      state.warnaKustom = true;
      gambarPreview(waktuAnim);
    });

    wadah.querySelector('#pl-grad-aktif').addEventListener('change', (e) => {
      state.gradien.aktif = e.target.checked;
      gambarPreview(waktuAnim);
    });
    wadah.querySelector('#pl-grad-w1').addEventListener('input', (e) => {
      state.gradien.warna1 = e.target.value;
      state.gradien.aktif = true;
      wadah.querySelector('#pl-grad-aktif').checked = true;
      gambarPreview(waktuAnim);
    });
    wadah.querySelector('#pl-grad-w2').addEventListener('input', (e) => {
      state.gradien.warna2 = e.target.value;
      state.gradien.aktif = true;
      wadah.querySelector('#pl-grad-aktif').checked = true;
      gambarPreview(waktuAnim);
    });
    wadah.querySelector('#pl-grad-arah').addEventListener('change', (e) => {
      state.gradien.arah = e.target.value;
      gambarPreview(waktuAnim);
    });

    wadah.querySelector('#pl-pola-aktif').addEventListener('change', (e) => {
      state.polaNusantara.aktif = e.target.checked;
      gambarPreview(waktuAnim);
    });
    wadah.querySelector('#pl-pola-id').addEventListener('change', (e) => {
      state.polaNusantara.polaId = e.target.value;
      state.polaNusantara.aktif = true;
      wadah.querySelector('#pl-pola-aktif').checked = true;
      gambarPreview(waktuAnim);
    });
    wadah.querySelector('#pl-pola-opasitas').addEventListener('input', (e) => {
      state.polaNusantara.opasitas = Number(e.target.value);
      gambarPreview(waktuAnim);
    });

    wadah.querySelectorAll('[data-tambah-el]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const id = `el_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 5)}`;
        const count = state.elemen.length;
        state.elemen.push({
          id,
          tipe: btn.dataset.tambahEl,
          x: 24 + ((count * 19) % 56),
          y: 16 + ((count * 13) % 45),
          skala: 1,
        });
        elemenTerpilihId = id;
        renderDaftarElemen();
        gambarPreview(waktuAnim);
      });
    });

    wadah.querySelector('#pl-gerak').addEventListener('change', (e) => {
      state.gerak = e.target.value;
      gambarPreview(waktuAnim);
      mulaiLoop();
    });
    wadah.querySelector('#pl-kecepatan').addEventListener('input', (e) => {
      state.kecepatanGerak = Number(e.target.value);
      const lbl = wadah.querySelector('label[for="pl-kecepatan"]');
      if (lbl) lbl.textContent = `Kecepatan (${state.kecepatanGerak.toFixed(1)}x)`;
      gambarPreview(waktuAnim);
    });

    wadah.querySelector('#pl-proyek-target').addEventListener('change', (e) => {
      targetProyekId = e.target.value;
      targetSceneIdx = 'semua';
      renderUI();
    });
    wadah.querySelector('#pl-scene-target').addEventListener('change', (e) => {
      targetSceneIdx = e.target.value;
    });

    wadah.querySelector('#pl-terapkan').addEventListener('click', async () => {
      await muatProyek();
      const target = proyekList.find((p) => p.id === targetProyekId) || proyekList[0];
      if (!target) {
        toast('Belum ada proyek tersimpan. Buat proyek terlebih dahulu.');
        return;
      }
      if (targetSceneIdx === 'semua') {
        for (const sc of target.scenes) {
          sc.latar = structuredClone(state);
        }
      } else {
        const idx = Number(targetSceneIdx);
        if (target.scenes[idx]) {
          target.scenes[idx].latar = structuredClone(state);
        }
      }
      await simpanProyek(target);
      toast(`Latar kustom diterapkan ke "${target.judul}"!`, 'sukses');
    });

    // Drag-to-move elemen langsung di kanvas pratinjau
    const previewEl = wadah.querySelector('#pl-preview');
    previewEl.addEventListener('mousedown', (ev) => {
      if (!state.elemen.length) return;
      const hit = ev.target.closest('[data-elemen-id]');
      if (hit) {
        elemenTerpilihId = hit.getAttribute('data-elemen-id');
      }
      const aktif =
        state.elemen.find((item) => item.id === elemenTerpilihId) ||
        state.elemen[state.elemen.length - 1];
      if (!aktif) return;
      const rect = previewEl.getBoundingClientRect();
      const onMove = (e) => {
        aktif.x = Math.round(Math.max(0, Math.min(100, ((e.clientX - rect.left) / rect.width) * 100)));
        aktif.y = Math.round(Math.max(0, Math.min(100, ((e.clientY - rect.top) / rect.height) * 100)));
        gambarPreview(waktuAnim);
      };
      const onUp = () => {
        window.removeEventListener('mousemove', onMove);
        window.removeEventListener('mouseup', onUp);
        renderDaftarElemen();
      };
      window.addEventListener('mousemove', onMove);
      window.addEventListener('mouseup', onUp);
    });

    renderPanelPresetSaya(wadah.querySelector('#pl-preset-pengguna'), {
      jenis: 'latar',
      ambilKonfig: () => structuredClone(state),
      terapkanKonfig: (konfig) => {
        state = normalisasiLatar(konfig);
        renderUI();
      },
    });

    renderDaftarElemen();
    gambarPreview(waktuAnim);
    mulaiLoop();
  };

  renderUI();
  return () => stopAnim();
}
