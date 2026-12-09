import{$ as e,B as t,P as n,Q as r,X as i,c as a,d as o,i as s,it as c,j as l,nt as u,tt as d,v as f,x as p}from"./core.js";import{r as m}from"./gambar.js";import{H as h}from"./mesin.js";import{s as g}from"./ekspor-tool.js";function _(e,t){let n=0;for(let r of t){let t=JSON.stringify(r);(t.includes(e.id)||e.nama&&e.tokoh&&t.includes(e.tokoh.id))&&n++}return n}async function v(v){let y=``,b=`semua`,x=`Semua`,S=async()=>{await s();let[C,w,T,E]=await Promise.all([i(`aset`),i(`kutipan`),n(),d()]),D=C.map(t).filter(Boolean),O=[`Semua`,...new Set(D.map(e=>e.koleksi||`Umum`))],k=D.filter(e=>{let t=!y||e.nama.toLowerCase().includes(y)||(e.tag||[]).join(` `).toLowerCase().includes(y),n=b===`semua`||e.jenis===b||b===`favorit`&&e.favorit,r=x===`Semua`||(e.koleksi||`Umum`)===x;return t&&n&&r}),A=(E.dipakai/1048576).toFixed(1),j=E.kuota?Math.round(E.kuota/1048576):`∞`;v.innerHTML=`
      <div style="display:flex; flex-direction:column; gap:1rem;">
        <div class="kepala-bagian">
          <div>
            <h1>Gudang Aset Lokal</h1>
            <p class="teks-sekunder">Kelola gambar, potongan objek, logo, audio, font kustom, tokoh, thumbnail, dan kutipan di IndexedDB browser.</p>
          </div>
          <div style="display:flex; gap:0.45rem; flex-wrap:wrap;">
            <label class="btn btn-utama btn-kecil" style="cursor:pointer;">📁 Unggah Gambar/Font/Audio<input id="ga-unggah" type="file" multiple accept="image/*,audio/*,.woff,.woff2,.ttf,.otf" hidden /></label>
            <button type="button" class="btn btn-kecil" id="ga-ekspor-zip">📦 Ekspor Koleksi ZIP</button>
            <button type="button" class="btn btn-kecil btn-bahaya" id="ga-bersih-sampah">🧹 Bersihkan Aset Tak Terpakai</button>
          </div>
        </div>

        <div class="kartu" style="padding:0.75rem; display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:0.75rem;">
          <div style="flex:1; min-width:220px;">
            <div style="display:flex; justify-content:space-between; font-size:0.8rem; margin-bottom:0.25rem;">
              <strong>Kapasitas Penyimpanan Lokal Browser</strong>
              <span>${E.tersedia?`${A} MB dari ${j} MB (${E.persen}%)`:`${D.length} aset tersimpan`}</span>
            </div>
            <div style="height:10px; border:1.5px solid var(--warna-garis); border-radius:999px; overflow:hidden; background:var(--warna-permukaan-2);">
              <div style="height:100%; width:${Math.min(100,Math.max(4,E.persen||6))}%; background:var(--warna-sekunder);"></div>
            </div>
          </div>
          <div style="display:flex; gap:0.45rem; flex-wrap:wrap;">
            <input id="ga-cari" class="input" placeholder="Cari nama atau tag aset..." value="${r(y)}" style="width:200px;" />
            <select id="ga-jenis" class="select" style="width:auto;">
              <option value="semua">Semua Jenis (${D.length})</option>
              <option value="favorit" ${b===`favorit`?`selected`:``}>⭐ Favorit</option>
              ${[`gambar`,`potongan`,`logo`,`tokoh`,`thumbnail`,`audio`,`font`].map(e=>`<option value="${e}" ${b===e?`selected`:``}>${e.toUpperCase()}</option>`).join(``)}
            </select>
            <select id="ga-koleksi" class="select" style="width:auto;">
              ${O.map(e=>`<option value="${r(e)}" ${x===e?`selected`:``}>Folder: ${r(e)}</option>`).join(``)}
            </select>
          </div>
        </div>

        <div id="ga-grid" class="grid-3"></div>
      </div>
    `;let M=v.querySelector(`#ga-grid`);if(k.length===0&&w.length===0)M.innerHTML=`
        <div class="keadaan-kosong" style="grid-column:1 / -1;">
          <div style="font-size:2.2rem;" aria-hidden="true">🗄️</div>
          <h3>Tidak ada aset yang cocok</h3>
          <p class="teks-sekunder">Unggah gambar/font/audio di atas, atau buat karya baru dari studio & tool visual.</p>
        </div>
      `;else{for(let t of k){let n=_(t,T),i=``;t.jenis===`tokoh`&&t.tokoh?i=`<div style="display:flex; justify-content:center; background:var(--warna-permukaan-2); border-radius:10px; padding:0.5rem;">${o(t.tokoh,{lebar:100,tinggi:120})}</div>`:t.dataUrl&&[`gambar`,`potongan`,`logo`,`thumbnail`].includes(t.jenis)?i=`<div style="height:130px; display:flex; align-items:center; justify-content:center; background-image:conic-gradient(#eee 90deg,#ddd 90deg 180deg,#eee 180deg 270deg,#ddd 270deg); background-size:16px 16px; border-radius:10px; overflow:hidden;"><img src="${t.dataUrl}" alt="${r(t.nama)}" style="max-width:100%; max-height:100%; object-fit:contain;" /></div>`:t.svg?i=`<div style="height:130px; overflow:hidden; border-radius:10px; border:1px solid var(--warna-garis);">${u(t.svg)}</div>`:t.jenis===`font`?i=`<div style="padding:0.75rem; border-radius:10px; background:var(--warna-permukaan-2); font-family:'${r(t.nama)}', sans-serif; font-size:1.15rem; font-weight:700;">Aa Bb Cc 123 — Contoh Font</div>`:t.jenis===`audio`&&(i=`<div class="teks-sekunder" style="font-size:0.84rem;">🎙️ Audio lokal (${Math.round((t.ukuran||0)/1024)} KB)</div>`);let a=document.createElement(`article`);a.className=`kartu`,a.style.display=`flex`,a.style.flexDirection=`column`,a.style.gap=`0.5rem`,a.innerHTML=`
          <div style="display:flex; justify-content:space-between; align-items:center; font-size:0.76rem;">
            <span class="tag-kategori">${t.jenis.toUpperCase()} · ${r(t.koleksi)}</span>
            <button type="button" class="btn btn-kecil" data-ga-fav="${t.id}" style="padding:0.15rem 0.45rem;">${t.favorit?`⭐`:`☆`}</button>
          </div>
          <input class="input" data-ga-nama="${t.id}" value="${r(t.nama)}" style="font-weight:700; font-size:0.9rem; padding:0.3rem 0.5rem;" aria-label="Nama aset" />
          ${i}
          <div class="teks-sekunder" style="font-size:0.74rem;">Dipakai di <strong>${n}</strong> proyek · Tag: ${(t.tag||[]).join(`, `)||`-`}</div>
          <div style="display:flex; gap:0.35rem; flex-wrap:wrap;">
            <button type="button" class="btn btn-kecil btn-bahaya" data-ga-hapus="${t.id}">Hapus</button>
          </div>
        `,a.querySelector(`[data-ga-fav]`).addEventListener(`click`,async()=>{t.favorit=!t.favorit,await c(`aset`,t),S()}),a.querySelector(`[data-ga-nama]`).addEventListener(`change`,async e=>{t.nama=e.target.value.trim()||t.nama,await c(`aset`,t),p(`Nama aset diperbarui.`)}),a.querySelector(`[data-ga-hapus]`).addEventListener(`click`,async()=>{let r=n>0?` Peringatan: aset ini masih dipakai di ${n} proyek!`:``;await f({judul:`Hapus Aset`,pesan:`Hapus "${t.nama}" dari Gudang Aset?${r}`,labelYa:`Hapus`,bahaya:!0})&&(await e(`aset`,t.id),p(`Aset dihapus.`),S())}),M.appendChild(a)}if(b===`semua`)for(let e of w){let t=document.createElement(`article`);t.className=`kartu`,t.innerHTML=`
            <div class="meta-teks"><span>KUTIPAN</span> · <span>${r((e.tag||[]).join(`, `)||`umum`)}</span></div>
            <p style="margin-top:0.5rem; font-weight:600;">"${r(e.teks)}"</p>
            <p class="teks-sekunder" style="font-size:0.8rem; margin-top:0.3rem;">Sumber: ${r(e.sumber||`-`)}</p>
          `,M.appendChild(t)}}v.querySelector(`#ga-cari`).addEventListener(`input`,e=>{y=e.target.value.trim().toLowerCase(),S()}),v.querySelector(`#ga-jenis`).addEventListener(`change`,e=>{b=e.target.value,S()}),v.querySelector(`#ga-koleksi`).addEventListener(`change`,e=>{x=e.target.value,S()}),v.querySelector(`#ga-unggah`).addEventListener(`change`,async e=>{let n=Array.from(e.target.files||[]),r=0;for(let e of n)try{if(/\.(woff2?|ttf|otf)$/i.test(e.name))await a(e),r++;else if(e.type.startsWith(`image/`)){let n=await m(e);await c(`aset`,t({id:l(`ast`),jenis:`gambar`,nama:n.nama,koleksi:`Unggahan`,dataUrl:n.dataUrl,svg:n.svgBersih||null,ukuran:n.ukuran})),r++}else if(e.type.startsWith(`audio/`)){let n=await new Promise((t,n)=>{let r=new FileReader;r.onload=()=>t(r.result),r.onerror=n,r.readAsDataURL(e)});await c(`aset`,t({id:l(`ast`),jenis:`audio`,nama:e.name,koleksi:`Audio Saya`,dataUrl:n,ukuran:e.size})),r++}}catch(e){p(e.message,`galat`)}r&&(p(`${r} aset berhasil diunggah!`,`sukses`),S())}),v.querySelector(`#ga-ekspor-zip`).addEventListener(`click`,()=>{let e=k.map((e,t)=>({nama:`aset-${t+1}-${e.jenis}.json`,data:JSON.stringify(e,null,2)}));if(!e.length)return;let t=h(e);g(new Blob([t],{type:`application/zip`}),`gudang-aset-${Date.now()}.zip`),p(`Koleksi aset diekspor ke .zip!`,`sukses`)}),v.querySelector(`#ga-bersih-sampah`).addEventListener(`click`,async()=>{let t=D.filter(e=>_(e,T)===0);if(!t.length)p(`Semua aset saat ini sedang digunakan.`,`info`);else if(await f({judul:`Bersihkan Aset Tak Terpakai?`,pesan:`Ditemukan ${t.length} aset yang belum ditautkan ke proyek mana pun. Hapus semua aset tersebut?`,labelYa:`Hapus ${t.length} Aset`,bahaya:!0})){for(let n of t)await e(`aset`,n.id);p(`${t.length} aset tak terpakai dibersihkan.`,`sukses`),S()}})};await S()}export{v as renderGudangAset};