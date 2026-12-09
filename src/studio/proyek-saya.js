import{F as e,L as t,P as n,R as r,U as i,b as a,g as o,v as s,x as c,y as l}from"./core.js";import{l as u}from"./mesin.js";import{t as d}from"./chip-filter.js";function f(e=``){let t=[`#E4572E`,`#1F7A8C`,`#F6C85F`,`#264653`,`#8C4A27`,`#3D5A80`,`#588157`],n=0;for(let t=0;t<e.length;t++)n=n*31+e.charCodeAt(t)|0;return t[Math.abs(n)%t.length]}async function p(p){let m=`semua`,h=``;p.innerHTML=`
    <div class="kepala-bagian">
      <div>
        <h1>Proyek Saya</h1>
        <p class="teks-sekunder">Kelola seluruh draf dan video yang tersimpan lokal di browser ini.</p>
      </div>
      <div style="display:flex; gap:0.5rem; flex-wrap:wrap;">
        <label class="btn" style="cursor:pointer;">
          📥 Impor JSON / ZIP
          <input type="file" id="input-impor-proyek" accept=".json,.zip" class="sr-only" />
        </label>
        <button type="button" class="btn btn-utama" id="btn-proyek-baru-halaman">+ Proyek Baru</button>
      </div>
    </div>

    <div class="kartu" style="margin-bottom:1.5rem; display:flex; flex-wrap:wrap; gap:1rem; align-items:center; justify-content:space-between;">
      <input id="cari-proyek-input" class="input" type="search" placeholder="Cari judul atau topik proyek..." style="max-width:340px;" aria-label="Cari proyek" />
      <div id="filter-status-proyek"></div>
    </div>

    <div id="grid-proyek-saya" class="grid-3">
      <div class="skeleton"></div>
      <div class="skeleton"></div>
      <div class="skeleton"></div>
    </div>
  `,p.querySelector(`#btn-proyek-baru-halaman`).addEventListener(`click`,()=>a());let g=async()=>{let r=await n(),a=h.trim().toLowerCase(),u=r.filter(e=>{let t=m===`semua`||e.status===m,n=!a||e.judul.toLowerCase().includes(a)||(e.ide?.topik||``).toLowerCase().includes(a);return t&&n}),d=p.querySelector(`#grid-proyek-saya`);if(d.innerHTML=``,u.length===0)d.innerHTML=`
        <div class="keadaan-kosong" style="grid-column:1 / -1;">
          <div style="font-size:2rem;" aria-hidden="true">📂</div>
          <h3>${r.length===0?`Belum ada proyek`:`Tidak ada proyek yang cocok`}</h3>
          <p class="teks-sekunder">Buat proyek baru atau impor berkas JSON / ZIP cadanganmu.</p>
        </div>
      `;else for(let n of u){let r=f(n.judul),a=document.createElement(`article`);a.className=`kartu`,a.style.display=`flex`,a.style.flexDirection=`column`,a.style.gap=`0.85rem`,a.innerHTML=`
        <div style="height:86px; border-radius:10px; border:2px solid var(--warna-garis); background:${r}; color:#FFFFFF; padding:0.75rem; display:flex; align-items:flex-end; justify-content:space-between;">
          <strong style="font-family:var(--font-judul); font-size:1.1rem; text-shadow:1px 1px 0 #1B1815;">${n.judul.slice(0,32)}</strong>
          <span class="mono" style="font-size:0.75rem; background:rgba(0,0,0,0.45); padding:2px 6px; border-radius:6px;">${n.pengaturan?.rasio||`9:16`}</span>
        </div>
        <div class="meta-teks">
          <span>${n.status.toUpperCase()}</span>
          <span aria-hidden="true">·</span>
          <span class="tabular">Langkah ${n.langkahTerakhir}/5</span>
          <span aria-hidden="true">·</span>
          <span class="tabular">${new Date(n.diubah).toLocaleString(`id-ID`,{dateStyle:`medium`,timeStyle:`short`})}</span>
        </div>
        <div style="display:flex; flex-wrap:wrap; gap:0.4rem;">
          <button type="button" class="btn btn-kecil btn-utama" data-aksi="buka">Buka</button>
          <button type="button" class="btn btn-kecil" data-aksi="rename">Ganti nama</button>
          <button type="button" class="btn btn-kecil" data-aksi="duplikat">Duplikat</button>
          <button type="button" class="btn btn-kecil btn-bahaya" data-aksi="hapus">Hapus</button>
        </div>
      `,a.querySelector(`[data-aksi="buka"]`).addEventListener(`click`,()=>{o(`#/proyek/${n.id}/langkah/${n.langkahTerakhir}`)}),a.querySelector(`[data-aksi="duplikat"]`).addEventListener(`click`,async()=>{await e(n.id),c(`Proyek "${n.judul}" diduplikat.`,`sukses`),g()}),a.querySelector(`[data-aksi="hapus"]`).addEventListener(`click`,async()=>{await s({judul:`Hapus Proyek`,pesan:`Yakin ingin menghapus proyek "${n.judul}"? Tindakan ini tidak bisa dibatalkan.`,labelYa:`Hapus Permanen`,bahaya:!0})&&(await t(n.id),c(`Proyek dihapus.`),g())}),a.querySelector(`[data-aksi="rename"]`).addEventListener(`click`,()=>{let e=document.createElement(`form`);e.innerHTML=`
          <div class="bidang">
            <label class="label-bidang" for="input-rename-proyek">Nama Baru</label>
            <input id="input-rename-proyek" class="input" value="${n.judul.replace(/"/g,``)}" required />
          </div>
          <div style="display:flex; justify-content:flex-end; gap:0.5rem; margin-top:1rem;">
            <button type="submit" class="btn btn-utama">Simpan</button>
          </div>
        `;let t=l({judul:`Ganti Nama Proyek`,isiNode:e,lebarMaks:420});e.addEventListener(`submit`,async r=>{r.preventDefault();let a=e.querySelector(`#input-rename-proyek`).value.trim();a&&(await i(n.id,a),t(),c(`Nama proyek diperbarui.`,`sukses`),g())})}),d.appendChild(a)}};p.querySelector(`#filter-status-proyek`).appendChild(d({daftar:[{id:`semua`,nama:`Semua`},{id:`draf`,nama:`Draf`},{id:`produksi`,nama:`Produksi`},{id:`selesai`,nama:`Selesai`}],aktifId:`semua`,labelAria:`Filter status proyek`,onPilih:e=>{m=e,g()}})),p.querySelector(`#cari-proyek-input`).addEventListener(`input`,e=>{h=e.target.value,g()}),p.querySelector(`#input-impor-proyek`).addEventListener(`change`,async e=>{let t=e.target.files?.[0];if(t){try{let e;e=t.name.toLowerCase().endsWith(`.zip`)?await u(await t.arrayBuffer()):await r(await t.text()),c(`Proyek "${e.judul}" berhasil diimpor!`,`sukses`),g()}catch(e){c(e.message||`Gagal mengimpor berkas.`,`galat`)}e.target.value=``}}),await g()}export{p as renderProyekSaya};