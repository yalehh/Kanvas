import{H as e,M as t,N as n,P as r,Q as i,V as a,X as o,at as s,et as c,it as l,j as u,rt as d,v as f,x as p,z as m}from"./core.js";import{n as h}from"./ai.js";import{n as g,t as _}from"./gambar.js";import{a as v}from"./prompt-thumbnail.js";import{H as y,V as b}from"./mesin.js";import{s as x}from"./ekspor-tool.js";async function S(S,C){let w=await r();if(C===`mode-seri`){let r=async()=>(await o(`seri`)).sort((e,t)=>new Date(t.diubah||t.dibuat)-new Date(e.diubah||e.dibuat)),a=async()=>{let o=(await r())[0]||null;S.innerHTML=`
        <div style="display:flex; flex-direction:column; gap:1rem;">
          <div class="kartu" style="display:flex; flex-direction:column; gap:0.75rem;">
            <h3>Rencana Serial Konten Bersambung (10–30 Episode)</h3>
            <form id="ms-form" class="grid-3" style="align-items:end;">
              <div class="bidang">
                <label class="label-bidang" for="ms-nama">Judul Seri</label>
                <input id="ms-nama" class="input" required placeholder="Contoh: Belajar Bisnis Kopi dari Nol" />
              </div>
              <div class="bidang">
                <label class="label-bidang" for="ms-jml">Jumlah Episode (5–30)</label>
                <input id="ms-jml" type="number" class="input" min="5" max="30" value="10" />
              </div>
              <button type="submit" class="btn btn-utama btn-kecil">✨ Buat Rencana Seri (AI/Demo)</button>
            </form>
          </div>

          ${o?`<div class="kartu" style="display:flex; flex-direction:column; gap:0.8rem;">
                  <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:0.5rem;">
                    <div>
                      <h3>${i(o.nama)} (${o.episode.length} episode)</h3>
                      <p class="teks-sekunder" style="font-size:0.82rem;">Semua episode menjaga tokoh, warna, dan benang merah cerita yang sama.</p>
                    </div>
                    <div style="display:flex; gap:0.4rem; flex-wrap:wrap;">
                      <button type="button" class="btn btn-utama btn-kecil" id="ms-batch-buat">⚙️ Buat Semua Jadi Proyek Antrean</button>
                      <button type="button" class="btn btn-kecil btn-sorot" id="ms-ep-berikutnya">+ Buat Episode Berikutnya</button>
                      <button type="button" class="btn btn-kecil" id="ms-ekspor-json">⬇ Ekspor JSON Seri</button>
                    </div>
                  </div>
                  <div id="ms-progres" style="display:none; font-size:0.84rem; font-weight:700;"></div>
                  <div style="display:flex; flex-direction:column; gap:0.45rem;">
                    ${o.episode.map((e,t)=>`
                      <div style="border:1.5px solid var(--warna-garis); border-radius:10px; padding:0.6rem; display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:0.5rem;">
                        <div>
                          <strong>Ep ${e.nomor}: ${i(e.judul)}</strong>
                          <div class="teks-sekunder" style="font-size:0.78rem;">Hook: ${i(e.hook)}</div>
                        </div>
                        <div style="display:flex; gap:0.35rem; align-items:center;">
                          ${e.proyekId?`<a href="#/proyek/${e.proyekId}/langkah/2" class="btn btn-kecil btn-sekunder">Buka Proyek →</a>`:`<button type="button" class="btn btn-kecil" data-ms-satu="${t}">+ Buat Proyek Ep ${e.nomor}</button>`}
                        </div>
                      </div>
                    `).join(``)}
                  </div>
                </div>`:`<div class="keadaan-kosong"><p class="teks-sekunder">Buat rencana serial pertamamu di formulir atas.</p></div>`}
        </div>
      `,S.querySelector(`#ms-form`).addEventListener(`submit`,async e=>{e.preventDefault();let t=S.querySelector(`#ms-nama`).value.trim(),n=Math.max(5,Math.min(30,Number(S.querySelector(`#ms-jml`).value||10))),r=await h({sistem:`Buat daftar ${n} episode berurutan dalam JSON {"episode":[{"nomor","judul","hook","ringkasan"}]}.`,pengguna:t,format:`seri-episode`,konteks:{topik:t,jumlah:n}});await l(`seri`,{id:u(`sri`),nama:t,dibuat:new Date().toISOString(),diubah:new Date().toISOString(),episode:r.data?.episode||[]}),p(`Seri "${t}" (${n} episode) siap!`,`sukses`),a()});let s=async r=>{let i=w[0]||null,a=await t({judul:`${o.nama} · Ep ${r.nomor}: ${r.judul}`,ide:{topik:r.judul,hookTerpilih:r.hook}});return a.seriId=o.id,a.episodeKe=r.nomor,i&&(a.tokoh=structuredClone(i.tokoh||[]),a.gaya=structuredClone(i.gaya),a.brandId=i.brandId||null),a.scenes[0]=n(1,r.hook),a.scenes[1]=n(2,r.ringkasan||`Lanjutan cerita episode ${r.nomor}.`),await e(a),r.proyekId=a.id,a};S.querySelectorAll(`[data-ms-satu]`).forEach(e=>{e.addEventListener(`click`,async()=>{let t=o.episode[Number(e.dataset.msSatu)];await s(t),await l(`seri`,o),p(`Proyek Episode ${t.nomor} dibuat!`,`sukses`),a()})}),S.querySelector(`#ms-batch-buat`)?.addEventListener(`click`,async()=>{let e=S.querySelector(`#ms-progres`);e.style.display=`block`;let t=o.episode.filter(e=>!e.proyekId).slice(0,10),n=0;for(let r of t)try{await s(r),n++,e.textContent=`Membuat antrean proyek: ${n}/${t.length}...`}catch{}await l(`seri`,o),p(`${n} proyek episode dibuat dalam antrean!`,`sukses`),a()}),S.querySelector(`#ms-ep-berikutnya`)?.addEventListener(`click`,async()=>{let e=o.episode.length+1,t={nomor:e,judul:`${o.nama} — Bagian ${e}`,hook:`Lanjutan Episode ${e}: Hal baru yang wajib tahu!`,ringkasan:`Melanjutkan cerita dari episode ${e-1} dengan tokoh yang sama.`};o.episode.push(t),await s(t),await l(`seri`,o),p(`Episode ${e} ditambahkan & proyeknya dibuat!`,`sukses`),a()}),S.querySelector(`#ms-ekspor-json`)?.addEventListener(`click`,()=>{x(new Blob([JSON.stringify(o,null,2)],{type:`application/json`}),`seri-${o.id}.json`)})};await a();return}if(C===`brand-kit`){let t=async()=>await o(`brand`),n=await t(),r=n[0]||{id:u(`brd`),nama:`Kanal Kreatifku`,tagline:`Edukasi & Cerita Harian`,teksWatermark:`@kanalkreatif`,tampilkanWatermark:!0,warnaUtama:`#E4572E`,warnaSekunder:`#1F7A8C`,warnaSorot:`#F6C85F`,warnaLatar:`#FBF6EC`,fontJudul:`Bricolage Grotesque`,fontIsi:`Plus Jakarta Sans`,nadaBahasa:`Indonesia santai & ramah`,logoDataUrl:``,aktifBawaan:!0},a=()=>{let o=v(r.warnaLatar,`#2B2622`);S.innerHTML=`
        <div class="grid-2" style="align-items:start;">
          <div class="kartu" style="display:flex; flex-direction:column; gap:0.75rem;">
            <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:0.4rem;">
              <h3>Editor Profil Brand Kit (${n.length} profil)</h3>
              <button type="button" class="btn btn-kecil btn-sorot" id="bk-profil-baru">+ Profil Baru</button>
            </div>

            ${n.length>1?`<div class="bidang">
                    <label class="label-bidang" for="bk-pilih">Pilih Profil Tersimpan</label>
                    <select id="bk-pilih" class="select">
                      ${n.map(e=>`<option value="${e.id}" ${e.id===r.id?`selected`:``}>${i(e.nama)} ${e.aktifBawaan?`(Aktif)`:``}</option>`).join(``)}
                    </select>
                  </div>`:``}

            <div class="grid-2">
              <div class="bidang">
                <label class="label-bidang" for="bk-nama">Nama Merek / Kanal</label>
                <input id="bk-nama" class="input" value="${i(r.nama)}" />
              </div>
              <div class="bidang">
                <label class="label-bidang" for="bk-wm">Teks Watermark</label>
                <input id="bk-wm" class="input" value="${i(r.teksWatermark)}" />
              </div>
            </div>

            <div class="grid-4" style="display:grid; grid-template-columns:repeat(auto-fit, minmax(100px, 1fr)); gap:0.5rem;">
              <div class="bidang"><label class="label-bidang">Utama</label><input id="bk-c1" type="color" class="input" value="${r.warnaUtama}" style="height:38px; padding:2px;" /></div>
              <div class="bidang"><label class="label-bidang">Sekunder</label><input id="bk-c2" type="color" class="input" value="${r.warnaSekunder}" style="height:38px; padding:2px;" /></div>
              <div class="bidang"><label class="label-bidang">Sorot</label><input id="bk-c3" type="color" class="input" value="${r.warnaSorot}" style="height:38px; padding:2px;" /></div>
              <div class="bidang"><label class="label-bidang">Latar</label><input id="bk-c4" type="color" class="input" value="${r.warnaLatar}" style="height:38px; padding:2px;" /></div>
            </div>

            <div style="padding:0.45rem 0.65rem; border:1.5px solid var(--warna-garis); border-radius:8px; font-size:0.8rem;">
              Kontras Latar vs Teks Gelap: <strong>${o.rasio}:1</strong> ${o.lolosAA?`✅ Lolos WCAG AA`:`⚠️ Pertimbangkan warna latar lebih cerah`}
            </div>

            <div id="bk-logo-pemilih"></div>

            <label style="display:flex; align-items:center; gap:0.4rem; font-size:0.85rem;">
              <input type="checkbox" id="bk-auto-wm" ${r.tampilkanWatermark?`checked`:``} /> Tampilkan watermark otomatis saat merender scene proyek
            </label>

            <div style="display:flex; gap:0.45rem; flex-wrap:wrap;">
              <button type="button" class="btn btn-utama btn-kecil" id="bk-simpan">💾 Simpan Brand Kit</button>
              <select id="bk-proyek" class="select" style="flex:1;">
                <option value="">-- Pilih Proyek untuk Diterapkan --</option>
                ${w.map(e=>`<option value="${e.id}">${i(e.judul)}</option>`).join(``)}
              </select>
              <button type="button" class="btn btn-sekunder btn-kecil" id="bk-terapkan">✓ Terapkan ke Proyek</button>
            </div>
          </div>

          <div class="kartu" style="display:flex; flex-direction:column; gap:0.75rem;">
            <h3>Pratinjau Kartu Identitas Merek</h3>
            <div style="border:2px solid #2B2622; border-radius:14px; padding:1.25rem; background:${r.warnaLatar}; color:#2B2622;">
              <div style="display:flex; align-items:center; gap:0.85rem;">
                ${r.logoDataUrl?`<img src="${r.logoDataUrl}" alt="Logo" style="width:60px; height:60px; object-fit:contain; border-radius:10px; border:2px solid #2B2622; background:#fff;" />`:`<div style="width:60px; height:60px; border-radius:12px; background:${r.warnaUtama}; color:#fff; font-weight:900; font-size:1.4rem; display:flex; align-items:center; justify-content:center; border:2px solid #2B2622;">${i(r.nama.slice(0,2).toUpperCase())}</div>`}
                <div>
                  <h4 style="margin:0;">${i(r.nama)}</h4>
                  <p style="margin:0; font-size:0.82rem;">Watermark: ${i(r.teksWatermark)}</p>
                </div>
              </div>
              <div style="display:flex; gap:0.4rem; margin-top:0.9rem;">
                <span style="padding:0.35rem 0.7rem; border-radius:8px; background:${r.warnaUtama}; color:#fff; font-weight:700; font-size:0.8rem;">Utama</span>
                <span style="padding:0.35rem 0.7rem; border-radius:8px; background:${r.warnaSekunder}; color:#fff; font-weight:700; font-size:0.8rem;">Sekunder</span>
                <span style="padding:0.35rem 0.7rem; border-radius:8px; background:${r.warnaSorot}; color:#2B2622; font-weight:700; font-size:0.8rem;">Sorot</span>
              </div>
            </div>
          </div>
        </div>
      `,g(S.querySelector(`#bk-logo-pemilih`),{multi:!1,bolehContoh:!1,label:`Unggah Logo Merek (otomatis ekstrak palet warna dominan)`,onPilih:async e=>{r.logoDataUrl=e.dataUrl;let t=await _(e.dataUrl,4);t[0]&&(r.warnaUtama=t[0]),t[1]&&(r.warnaSekunder=t[1]),p(`Logo dimuat & warna dominan diekstrak!`,`sukses`),a()}}),S.querySelector(`#bk-pilih`)?.addEventListener(`change`,e=>{r=n.find(t=>t.id===e.target.value)||r,a()}),S.querySelector(`#bk-profil-baru`).addEventListener(`click`,()=>{r={...r,id:u(`brd`),nama:`Merek Baru ${n.length+1}`,logoDataUrl:``,aktifBawaan:!1},a()}),S.querySelector(`#bk-nama`).addEventListener(`input`,e=>{r.nama=e.target.value}),S.querySelector(`#bk-wm`).addEventListener(`input`,e=>{r.teksWatermark=e.target.value}),S.querySelector(`#bk-c1`).addEventListener(`input`,e=>{r.warnaUtama=e.target.value,a()}),S.querySelector(`#bk-c2`).addEventListener(`input`,e=>{r.warnaSekunder=e.target.value,a()}),S.querySelector(`#bk-c3`).addEventListener(`input`,e=>{r.warnaSorot=e.target.value,a()}),S.querySelector(`#bk-c4`).addEventListener(`input`,e=>{r.warnaLatar=e.target.value,a()}),S.querySelector(`#bk-auto-wm`).addEventListener(`change`,e=>{r.tampilkanWatermark=e.target.checked}),S.querySelector(`#bk-simpan`).addEventListener(`click`,async()=>{await l(`brand`,r),n=await t(),p(`Brand Kit disimpan lokal!`,`sukses`),a()}),S.querySelector(`#bk-terapkan`).addEventListener(`click`,async()=>{let t=S.querySelector(`#bk-proyek`).value||w[0]?.id,n=w.find(e=>e.id===t);n?(n.brandId=r.id,n.brand=structuredClone(r),n.gaya={...n.gaya,palet:{...n.gaya.palet,utama:r.warnaUtama,sekunder:r.warnaSekunder,sorot:r.warnaSorot,latar:r.warnaLatar}},await e(n),p(`Brand Kit "${r.nama}" diterapkan ke "${n.judul}"!`,`sukses`)):p(`Pilih atau buat proyek terlebih dahulu.`,`peringatan`)})};a();return}if(C===`pemecah-video-panjang`){let r=[];S.innerHTML=`
      <div style="display:flex; flex-direction:column; gap:1rem;">
        <div class="kartu" style="display:flex; flex-direction:column; gap:0.75rem;">
          <h3>Pemecah Transkrip & Video Panjang Jadi Klip Pendek</h3>
          <p class="teks-sekunder" style="font-size:0.84rem;">ℹ️ Rekomendasi potongan dibuat dari analisis teks lokal sebagai perkiraan awal; tinjau ulang sebelum mempublikasikan.</p>
          <div style="display:flex; gap:0.5rem; flex-wrap:wrap;">
            <label class="btn btn-kecil" style="cursor:pointer;">📄 Muat .TXT / .SRT<input id="pv-file-teks" type="file" accept=".txt,.srt" hidden /></label>
            <label class="btn btn-kecil" style="cursor:pointer;">🎞️ Muat Video Lokal (Opsional)<input id="pv-file-video" type="file" accept="video/*" hidden /></label>
          </div>
          <video id="pv-video" controls style="display:none; max-width:420px; border:2px solid var(--warna-garis); border-radius:10px;"></video>
          <div class="bidang">
            <label class="label-bidang" for="pv-transkrip">Tempel Transkrip Podcast / Rekaman Panjang</label>
            <textarea id="pv-transkrip" class="textarea" rows="5" placeholder="Tempel isi wawancara atau materi panjang di sini...">Banyak kreator pemula kelelahan karena mencoba membuat video sempurna di percobaan pertama. Padahal kuncinya ada di tiga detik pembuka yang langsung menyentuh masalah penonton. Selain itu, gunakan struktur tiga babak: masalah, satu solusi nyata, dan contoh langsung.</textarea>
          </div>
          <div style="display:flex; gap:0.45rem; flex-wrap:wrap;">
            <button type="button" class="btn btn-utama btn-kecil" id="pv-cari">✨ Cari 3–5 Momen Klip Pendek</button>
            <button type="button" class="btn btn-kecil" id="pv-csv">⬇ Ekspor Penanda Waktu .CSV</button>
          </div>
        </div>
        <div id="pv-hasil" style="display:flex; flex-direction:column; gap:0.65rem;"></div>
      </div>
    `,S.querySelector(`#pv-file-teks`).addEventListener(`change`,async e=>{let t=e.target.files?.[0];t&&(S.querySelector(`#pv-transkrip`).value=await t.text())}),S.querySelector(`#pv-file-video`).addEventListener(`change`,e=>{let t=e.target.files?.[0];if(!t)return;let n=S.querySelector(`#pv-video`);n.src=URL.createObjectURL(t),n.style.display=`block`});let a=()=>{let a=S.querySelector(`#pv-hasil`);r.length?(a.innerHTML=r.map((e,t)=>`
        <div class="kartu" style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:0.6rem;">
          <div style="max-width:58ch;">
            <strong>${i(e.judul)}</strong> <span class="tag-kategori">${e.estimasiMulai} – ${e.estimasiSelesai}</span>
            <p style="font-size:0.84rem; margin:0.25rem 0;">Hook: "${i(e.hook)}"</p>
            <p class="teks-sekunder" style="font-size:0.8rem;">${i(e.kutipan)}</p>
          </div>
          <button type="button" class="btn btn-utama btn-kecil" data-pv-buat="${t}">+ Buat Proyek Klip Ini</button>
        </div>
      `).join(``),a.querySelectorAll(`[data-pv-buat]`).forEach(i=>{i.addEventListener(`click`,async()=>{let a=r[Number(i.dataset.pvBuat)],o=await t({judul:a.judul,ide:{topik:a.kutipan,hookTerpilih:a.hook}});o.scenes[0]=n(1,a.hook),o.scenes[1]=n(2,a.kutipan),await e(o),p(`Proyek "${o.judul}" dibuat!`,`sukses`)})})):a.innerHTML=``};S.querySelector(`#pv-cari`).addEventListener(`click`,async()=>{let e=S.querySelector(`#pv-transkrip`).value.trim();r=(await h({sistem:`Ekstrak 3-5 momen klip pendek terbaik dalam JSON {"klip":[{"judul","hook","kutipan","estimasiMulai","estimasiSelesai"}]}.`,pengguna:e,format:`pecah-video`,konteks:{transkrip:e,topik:`video pendek`}})).data?.klip||[],a(),p(`${r.length} kandidat klip ditemukan!`,`sukses`)}),S.querySelector(`#pv-csv`).addEventListener(`click`,()=>{if(!r.length)return;let e=[`Judul,Mulai,Selesai,Hook,Kutipan`,...r.map(e=>`"${e.judul}","${e.estimasiMulai}","${e.estimasiSelesai}","${e.hook}","${e.kutipan.replace(/"/g,`""`)}"`)].join(`
`);x(new Blob([e],{type:`text/csv`}),`potongan-video.csv`)});return}let T=async()=>(await o(`cadangan`)).sort((e,t)=>new Date(t.dibuat)-new Date(e.dibuat)),E=async()=>{let t=await T();w=await r(),S.innerHTML=`
      <div style="display:flex; flex-direction:column; gap:1rem;">
        <div class="kartu" style="display:flex; flex-direction:column; gap:0.75rem;">
          <h3>Ekspor & Impor Ruang Kerja (.zip Aman)</h3>
          <p class="teks-sekunder" style="font-size:0.84rem;">🔒 Untuk keamanan, file cadangan <strong>tidak pernah menyertakan API key</strong> atau kunci privat apa pun.</p>
          <div style="display:flex; gap:0.5rem; flex-wrap:wrap;">
            <button type="button" class="btn btn-utama btn-kecil" id="ie-ekspor-semua">📦 Unduh Cadangan Lengkap (.zip)</button>
            <button type="button" class="btn btn-sekunder btn-kecil" id="ie-auto-cadang">💾 Buat Snapshot Cadangan Sekarang</button>
            <select id="ie-mode-impor" class="select" style="width:auto;">
              <option value="salinan">Saat Impor: Tambah sebagai Salinan Aman</option>
              <option value="timpa">Saat Impor: Timpa jika ID Sama</option>
            </select>
            <label class="btn btn-kecil btn-sorot" style="cursor:pointer;">📥 Impor Berkas .zip / .json<input id="ie-impor-file" type="file" accept=".zip,.json" hidden /></label>
          </div>
        </div>

        <div class="kartu" style="display:flex; flex-direction:column; gap:0.6rem;">
          <h4>5 Auto-Cadangan Terakhir di Browser</h4>
          ${t.length?t.map(e=>`
                  <div style="display:flex; justify-content:space-between; align-items:center; border-bottom:1px solid var(--warna-garis); padding:0.4rem 0; flex-wrap:wrap; gap:0.4rem;">
                    <span><strong>${i(e.label)}</strong> · ${new Date(e.dibuat).toLocaleString(`id-ID`)} (${i(e.ringkasan)})</span>
                    <button type="button" class="btn btn-kecil" data-ie-pulih="${e.id}">Pulihkan Snapshot</button>
                  </div>
                `).join(``):`<p class="teks-sekunder" style="font-size:0.82rem;">Belum ada snapshot cadangan tersimpan.</p>`}
        </div>

        <div class="kartu" style="border-color:var(--warna-aksen);">
          <h4 style="color:var(--warna-aksen);">Zona Hati-Hati: Kosongkan Seluruh Data Lokal</h4>
          <p class="teks-sekunder" style="font-size:0.82rem; margin:0.35rem 0 0.6rem;">Ketik kata <strong>HAPUS</strong> di kotak di bawah lalu klik tombol untuk menghapus seluruh proyek, aset, dan pengaturan.</p>
          <div style="display:flex; gap:0.5rem; flex-wrap:wrap;">
            <input id="ie-konfirmasi-hapus" class="input" style="max-width:180px;" placeholder="Ketik HAPUS" />
            <button type="button" class="btn btn-bahaya btn-kecil" id="ie-hapus-semua">Hapus Semua Data</button>
          </div>
        </div>
      </div>
    `,S.querySelector(`#ie-ekspor-semua`).addEventListener(`click`,async()=>{let[e,t,n,r,i,c,l]=await Promise.all([o(`aset`),o(`brand`),o(`seri`),o(`kalender`),o(`performa`),o(`tautanBio`),o(`kutipan`)]),u={aplikasi:`Kanvas Cerita`,versi:1,diekspor:new Date().toISOString(),jumlahProyek:w.length},d={manifes:u,proyek:w.map(a),aset:e,brand:t,seri:n,kalender:r,performa:i,tautanBio:c,kutipan:l},f=y([{nama:`manifest.json`,data:JSON.stringify(u,null,2)},{nama:`workspace.json`,data:JSON.stringify(d,null,2)}]);x(new Blob([f],{type:`application/zip`}),`kanvas-cerita-cadangan-${new Date().toISOString().slice(0,10)}.zip`),s(`terakhir-cadang`,new Date().toISOString()),p(`Cadangan ruang kerja (.zip) diunduh!`,`sukses`)}),S.querySelector(`#ie-auto-cadang`).addEventListener(`click`,async()=>{await d(`Manual`),p(`Snapshot cadangan disimpan!`,`sukses`),E()}),S.querySelector(`#ie-impor-file`).addEventListener(`change`,async t=>{let n=t.target.files?.[0];if(!n)return;let r=S.querySelector(`#ie-mode-impor`).value;try{let t=null;if(n.name.endsWith(`.zip`)){let e=b(await n.arrayBuffer()),r=e.get(`workspace.json`)||e.get(`proyek.json`);if(!r)throw Error(`Berkas ZIP tidak berisi workspace.json atau proyek.json.`);t=JSON.parse(new TextDecoder().decode(r))}else t=JSON.parse(await n.text());let i=Array.isArray(t.proyek)?t.proyek:t.judul?[t]:[],a=0;for(let t of i){let n=m(t);n&&(r===`salinan`&&(n.id=u(`pry`),n.judul=`${n.judul} (Impor)`),await e(n),a++)}for(let e of[`aset`,`brand`,`seri`,`kalender`,`performa`,`tautanBio`,`kutipan`])if(Array.isArray(t[e]))for(let n of t[e])n?.id&&await l(e,n);p(`${a} proyek & aset berhasil diimpor!`,`sukses`),E()}catch(e){p(e.message,`galat`)}}),S.querySelectorAll(`[data-ie-pulih]`).forEach(n=>{n.addEventListener(`click`,async()=>{let r=t.find(e=>e.id===n.dataset.iePulih);if(r?.data){for(let t of r.data.proyek||[])await e(t);p(`Snapshot dipulihkan!`,`sukses`),E()}})}),S.querySelector(`#ie-hapus-semua`).addEventListener(`click`,async()=>{S.querySelector(`#ie-konfirmasi-hapus`).value.trim()===`HAPUS`?await f({judul:`Hapus Seluruh Data Lokal?`,pesan:`Tindakan ini mengosongkan seluruh proyek, aset, dan pengaturan lokal secara permanen.`,labelYa:`Ya, Hapus Semua`,bahaya:!0})&&(await c(),p(`Seluruh data lokal dihapus.`,`info`),E()):p(`Ketik kata HAPUS dengan huruf besar terlebih dahulu.`,`peringatan`)})};await E()}export{S as renderToolSkala8};