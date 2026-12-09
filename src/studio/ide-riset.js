import{$ as e,H as t,M as n,P as r,X as i,Z as a,at as o,g as s,it as c,ot as l,x as u,y as d}from"./core.js";import{n as f,t as p}from"./ai.js";async function m({topik:e,hook:i,catatan:a}){let o=await r(),c=document.createElement(`div`);c.style.display=`flex`,c.style.flexDirection=`column`,c.style.gap=`0.6rem`,c.innerHTML=`
    <button type="button" class="btn btn-utama" id="btn-buat-proyek-dari-tool">+ Buat Proyek Baru dari Hasil Ini</button>
    ${o.length?`<strong style="margin-top:0.5rem; font-size:0.9rem;">Atau perbarui proyek yang ada:</strong>
           ${o.slice(0,6).map(e=>`<button type="button" class="btn" data-pid="${e.id}" style="justify-content:space-between;"><span>${e.judul}</span><span>Pakai →</span></button>`).join(``)}`:``}
  `;let l=d({judul:`Pakai di Proyek`,isiNode:c,lebarMaks:480});c.querySelector(`#btn-buat-proyek-dari-tool`).addEventListener(`click`,async()=>{let t=await n({judul:(e||i||`Proyek Ide Baru`).slice(0,48),ide:{topik:e||``,hookTerpilih:i||``,catatan:a||``}});l(),u(`Proyek baru dibuat!`,`sukses`),s(`#/proyek/${t.id}/langkah/1`)}),c.querySelectorAll(`[data-pid]`).forEach(n=>{n.addEventListener(`click`,async()=>{let r=o.find(e=>e.id===n.dataset.pid);r&&(e&&(r.ide.topik=e),i&&(r.ide.hookTerpilih=i),a&&(r.ide.catatan=[r.ide.catatan,a].filter(Boolean).join(`
`)),await t(r),l(),u(`Disisipkan ke "${r.judul}"!`,`sukses`),s(`#/proyek/${r.id}/langkah/1`))})})}function h(t,n){if(n===`ruang-ide`){let e=l(`bank-ide`)||{},n=Object.keys(e),r=[];t.innerHTML=`
      <div class="grid-2" style="align-items:start;">
        <section class="kartu" style="display:flex; flex-direction:column; gap:0.85rem;">
          <div style="display:flex; justify-content:space-between; align-items:center;">
            <h3>Buat 10 Ide Baru</h3>
            ${p()?`<span class="penanda-demo">Mode Demo</span>`:``}
          </div>
          <div class="bidang">
            <label class="label-bidang" for="ri-kata">Kata Kunci</label>
            <input id="ri-kata" class="input" placeholder="Misal: kopi susu, anak kos, batik..." />
          </div>
          <div class="bidang">
            <label class="label-bidang" for="ri-niche">Niche</label>
            <select id="ri-niche" class="select">
              ${n.map(e=>`<option value="${e}">${e}</option>`).join(``)}
            </select>
          </div>
          <div style="display:flex; gap:0.5rem; flex-wrap:wrap;">
            <button type="button" class="btn btn-utama" id="ri-buat">💡 Hasilkan 10 Ide</button>
            <button type="button" class="btn" id="ri-kocok">🎲 Kocok Acak dari Bank</button>
          </div>
        </section>

        <section class="kartu">
          <h3>Hasil & Ide Favorit</h3>
          <div id="ri-hasil" style="margin-top:0.75rem; display:flex; flex-direction:column; gap:0.5rem;" aria-live="polite">
            <p class="teks-sekunder">Klik "Hasilkan 10 Ide" atau "Kocok Acak" untuk mulai.</p>
          </div>
        </section>
      </div>
    `;let i=e=>{let n=t.querySelector(`#ri-hasil`),r=new Set(a(`ide-favorit`,[]));n.innerHTML=``,e.forEach(t=>{let s=document.createElement(`div`);s.style.padding=`0.6rem`,s.style.border=`2px solid var(--warna-garis)`,s.style.borderRadius=`10px`,s.style.background=`var(--warna-permukaan-2)`;let c=r.has(t.judul);s.innerHTML=`
          <strong>${t.judul}</strong>
          <p class="teks-sekunder" style="font-size:0.82rem; margin:0.2rem 0 0.45rem;">${t.sudutPandang}</p>
          <div style="display:flex; gap:0.4rem;">
            <button type="button" class="btn btn-kecil btn-utama" data-pakai>Pakai di proyek</button>
            <button type="button" class="btn btn-kecil" data-fav>${c?`★ Tersimpan`:`☆ Favorit`}</button>
          </div>
        `,s.querySelector(`[data-pakai]`).addEventListener(`click`,()=>m({topik:t.judul,catatan:t.sudutPandang})),s.querySelector(`[data-fav]`).addEventListener(`click`,()=>{let n=new Set(a(`ide-favorit`,[]));n.has(t.judul)?n.delete(t.judul):n.add(t.judul),o(`ide-favorit`,Array.from(n)),i(e)}),n.appendChild(s)})};t.querySelector(`#ri-buat`).addEventListener(`click`,async()=>{let e=t.querySelector(`#ri-kata`).value.trim()||t.querySelector(`#ri-niche`).value;r=(await f({sistem:`Buat 10 ide video pendek dalam JSON { "ide": [{"judul","sudutPandang"}] }`,pengguna:`Kata kunci: ${e}`,format:`ide`,konteks:{kataKunci:e}})).data?.ide||[],i(r)}),t.querySelector(`#ri-kocok`).addEventListener(`click`,()=>{let n=t.querySelector(`#ri-niche`).value;r=[...e[n]||[]].sort(()=>Math.random()-.5).slice(0,5).map(e=>({judul:e,sudutPandang:`Cocok untuk niche ${n}.`})),i(r)});return}if(n===`pemburu-tren`){t.innerHTML=`
      <div class="kartu" style="display:flex; flex-direction:column; gap:1rem;">
        <div style="display:flex; justify-content:space-between; align-items:center;">
          <h3>Tempel Daftar Topik atau Berita</h3>
          ${p()?`<span class="penanda-demo">Mode Demo</span>`:``}
        </div>
        <textarea id="pt-input" class="textarea" placeholder="Satu topik per baris, misal:&#10;Harga beras naik jelang lebaran&#10;Tren minum kopi tanpa gula&#10;Tips hemat listrik saat cuaca panas"></textarea>
        <button type="button" class="btn btn-utama" id="pt-analisis" style="align-self:flex-start;">🔥 Kelompokkan & Cari Sudut Pandang</button>
        <div id="pt-hasil" class="grid-3" aria-live="polite"></div>
      </div>
    `,t.querySelector(`#pt-analisis`).addEventListener(`click`,async()=>{let e=t.querySelector(`#pt-input`).value.trim();if(!e){u(`Tempel minimal satu topik terlebih dahulu.`,`galat`);return}let n=await f({sistem:`Kelompokkan topik menjadi tema dan 3 sudut pandang dalam JSON { "klaster": [{"tema","viral":boolean,"alasan","sudutPandang":[]}] }`,pengguna:e,format:`tren`,konteks:{daftarTopik:e}}),r=t.querySelector(`#pt-hasil`);r.innerHTML=``;for(let e of n.data?.klaster||[]){let t=document.createElement(`div`);t.className=`kartu`,t.style.background=`var(--warna-permukaan-2)`,t.innerHTML=`
          <div class="meta-teks"><span>${e.viral?`🔥 Berpotensi Viral`:`Topik Stabil`}</span></div>
          <h4 style="margin-top:0.25rem;">${e.tema}</h4>
          <p class="teks-sekunder" style="font-size:0.82rem; margin:0.35rem 0;">${e.alasan}</p>
          <ul style="margin:0 0 0.75rem 1.1rem; font-size:0.82rem;">
            ${(e.sudutPandang||[]).map(e=>`<li>${e}</li>`).join(``)}
          </ul>
          <button type="button" class="btn btn-kecil btn-utama">Pakai di proyek</button>
        `,t.querySelector(`button`).addEventListener(`click`,()=>m({topik:e.tema,catatan:(e.sudutPandang||[]).join(`
`)})),r.appendChild(t)}});return}if(n===`penguji-hook`){t.innerHTML=`
      <div class="grid-2" style="align-items:start;">
        <section class="kartu" style="display:flex; flex-direction:column; gap:0.85rem;">
          <h3>Buat & Skor 10 Hook</h3>
          <input id="ph-topik" class="input" placeholder="Topik video (misal: menabung gaji UMR)" />
          <button type="button" class="btn btn-utama" id="ph-buat">🎣 Buat 10 Hook + Skor</button>
          <div id="ph-daftar" style="display:flex; flex-direction:column; gap:0.5rem;"></div>
        </section>

        <section class="kartu" style="display:flex; flex-direction:column; gap:0.85rem;">
          <h3>Mode A/B: Bandingkan 2 Hook Sendiri</h3>
          <input id="ph-a" class="input" placeholder="Hook A..." />
          <input id="ph-b" class="input" placeholder="Hook B..." />
          <button type="button" class="btn btn-sekunder" id="ph-banding">⚖️ Bandingkan A vs B</button>
          <div id="ph-ab-hasil" aria-live="polite"></div>
        </section>
      </div>
    `,t.querySelector(`#ph-buat`).addEventListener(`click`,async()=>{let e=t.querySelector(`#ph-topik`).value.trim()||`tips harian`,n=await f({sistem:`Buat 10 hook dengan skor 0-100 dalam JSON { "hooks": [{"teks","skor":{"penasaran","kejelasan","emosi","kesingkatan"},"alasan"}] }`,pengguna:`Topik: ${e}`,format:`uji-hook`,konteks:{topik:e}}),r=t.querySelector(`#ph-daftar`);r.innerHTML=``;for(let t of n.data?.hooks||[]){let n=Math.round((t.skor.penasaran+t.skor.kejelasan+t.skor.emosi+t.skor.kesingkatan)/4),i=document.createElement(`div`);i.style.padding=`0.6rem`,i.style.border=`2px solid var(--warna-garis)`,i.style.borderRadius=`8px`,i.innerHTML=`
          <div style="display:flex; justify-content:space-between; gap:0.5rem;">
            <strong>"${t.teks}"</strong>
            <span class="mono" style="font-weight:800;">${n}/100</span>
          </div>
          <div class="meta-teks" style="margin:0.3rem 0;">
            <span>Penasaran ${t.skor.penasaran}</span> · <span>Jelas ${t.skor.kejelasan}</span> · <span>Emosi ${t.skor.emosi}</span> · <span>Singkat ${t.skor.kesingkatan}</span>
          </div>
          <button type="button" class="btn btn-kecil btn-utama">Pakai Hook Ini</button>
        `,i.querySelector(`button`).addEventListener(`click`,()=>m({topik:e,hook:t.teks})),r.appendChild(i)}}),t.querySelector(`#ph-banding`).addEventListener(`click`,()=>{let e=t.querySelector(`#ph-a`).value.trim(),n=t.querySelector(`#ph-b`).value.trim();if(!e||!n){u(`Isi Hook A dan Hook B terlebih dahulu.`,`galat`);return}let r=e=>{let t=65;return(e.includes(`?`)||e.includes(`!`))&&(t+=10),/\d/.test(e)&&(t+=8),e.split(/\s+/).length<=12&&(t+=10),/rahasia|jangan|ternyata|kenapa|fakta/i.test(e)&&(t+=7),Math.min(99,t)},i=r(e),a=r(n),o=i>=a?`Hook A`:`Hook B`;t.querySelector(`#ph-ab-hasil`).innerHTML=`
        <div class="kartu" style="background:var(--warna-sorot); color:var(--warna-sorot-teks);">
          <strong>Pemenang: ${o}</strong>
          <p class="tabular" style="margin-top:0.35rem;">Skor Hook A: ${i}/100 · Skor Hook B: ${a}/100</p>
        </div>
      `});return}if(n===`peringkas-artikel`){t.innerHTML=`
      <div class="kartu" style="display:flex; flex-direction:column; gap:0.85rem;">
        <div style="display:flex; justify-content:space-between; align-items:center;">
          <h3>Tempel Artikel Panjang (Maks 8.000 karakter)</h3>
          <span id="pa-hitung" class="mono">0 / 8000</span>
        </div>
        <textarea id="pa-teks" class="textarea" maxlength="8000" style="min-height:150px;" placeholder="Tempel isi artikel, esai, atau catatan riset di sini..."></textarea>
        <button type="button" class="btn btn-utama" id="pa-proses" style="align-self:flex-start;">📰 Ringkas Jadi Bahan Video</button>
        <div id="pa-hasil" aria-live="polite"></div>
      </div>
    `;let e=t.querySelector(`#pa-teks`),n=t.querySelector(`#pa-hitung`);e.addEventListener(`input`,()=>{n.textContent=`${e.value.length} / 8000`}),t.querySelector(`#pa-proses`).addEventListener(`click`,async()=>{if(!e.value.trim()){u(`Tempel artikel terlebih dahulu.`,`galat`);return}let n=(await f({sistem:`Ringkas artikel menjadi JSON { "poinKunci":[], "versi30Detik":"", "faktaMengejutkan":[] }`,pengguna:e.value.slice(0,8e3),format:`ringkasan`})).data,r=t.querySelector(`#pa-hasil`);r.innerHTML=`
        <div class="grid-2" style="gap:1rem;">
          <div class="kartu" style="background:var(--warna-permukaan-2);">
            <h4>5 Poin Kunci</h4>
            <ul style="margin:0.4rem 0 0 1.1rem; font-size:0.86rem;">
              ${(n.poinKunci||[]).map(e=>`<li>${e}</li>`).join(``)}
            </ul>
          </div>
          <div class="kartu" style="background:var(--warna-permukaan-2);">
            <h4>Versi 30 Detik</h4>
            <p style="font-size:0.88rem; margin-top:0.4rem;">${n.versi30Detik}</p>
            <h4 style="margin-top:0.8rem;">3 Fakta Mengejutkan</h4>
            <ul style="margin:0.4rem 0 0 1.1rem; font-size:0.84rem;">
              ${(n.faktaMengejutkan||[]).map(e=>`<li>${e}</li>`).join(``)}
            </ul>
          </div>
        </div>
        <button type="button" class="btn btn-utama" id="pa-pakai" style="margin-top:1rem;">Pakai Ringkasan Ini di Proyek</button>
      `,r.querySelector(`#pa-pakai`).addEventListener(`click`,()=>m({topik:(n.poinKunci?.[0]||`Ringkasan Artikel`).slice(0,75),hook:n.faktaMengejutkan?.[0]||``,catatan:n.versi30Detik}))});return}t.innerHTML=`
    <div class="grid-2" style="align-items:start;">
      <form id="bk-form" class="kartu" style="display:flex; flex-direction:column; gap:0.75rem;">
        <h3>Simpan Kutipan atau Fakta Baru</h3>
        <textarea id="bk-teks" class="textarea" placeholder="Tulis kutipan, statistik, atau fakta menarik..." required></textarea>
        <input id="bk-sumber" class="input" placeholder="Sumber (misal: BPS 2025 / Pepatah Jawa)" />
        <input id="bk-tag" class="input" placeholder="Tag pisah koma (misal: hemat, anak kos, sejarah)" />
        <button type="submit" class="btn btn-utama">💾 Simpan ke Bank Lokal</button>
      </form>

      <section class="kartu" style="display:flex; flex-direction:column; gap:0.75rem;">
        <input id="bk-cari" class="input" type="search" placeholder="Cari kutipan atau tag..." />
        <div id="bk-daftar" style="display:flex; flex-direction:column; gap:0.5rem;"></div>
      </section>
    </div>
  `;let r=async()=>{let n=t.querySelector(`#bk-cari`).value.trim().toLowerCase(),a=(await i(`kutipan`)).filter(e=>!n||e.teks.toLowerCase().includes(n)||(e.tag||[]).join(` `).toLowerCase().includes(n)),o=t.querySelector(`#bk-daftar`);if(o.innerHTML=``,a.length===0)o.innerHTML=`<p class="teks-sekunder">Belum ada kutipan tersimpan.</p>`;else for(let t of a){let n=document.createElement(`div`);n.style.padding=`0.65rem`,n.style.border=`2px solid var(--warna-garis)`,n.style.borderRadius=`8px`,n.style.background=`var(--warna-permukaan-2)`,n.innerHTML=`
        <p style="font-weight:600;">"${t.teks}"</p>
        <div class="meta-teks" style="margin:0.25rem 0 0.5rem;"><span>${t.sumber||`-`}</span> · <span>${(t.tag||[]).join(`, `)}</span></div>
        <div style="display:flex; gap:0.4rem;">
          <button type="button" class="btn btn-kecil btn-utama" data-sisip>Sisipkan ke ide proyek</button>
          <button type="button" class="btn btn-kecil btn-bahaya" data-hapus>Hapus</button>
        </div>
      `,n.querySelector(`[data-sisip]`).addEventListener(`click`,()=>m({catatan:`"${t.teks}" (${t.sumber||`-`})`})),n.querySelector(`[data-hapus]`).addEventListener(`click`,async()=>{await e(`kutipan`,t.id),r()}),o.appendChild(n)}};t.querySelector(`#bk-form`).addEventListener(`submit`,async e=>{e.preventDefault();let n=t.querySelector(`#bk-teks`).value.trim(),i=t.querySelector(`#bk-sumber`).value.trim(),a=t.querySelector(`#bk-tag`).value.split(`,`).map(e=>e.trim()).filter(Boolean);await c(`kutipan`,{id:`kut_${Date.now().toString(36)}`,teks:n,sumber:i,tag:a,dibuat:Date.now()}),e.target.reset(),u(`Kutipan tersimpan di IndexedDB!`,`sukses`),r()}),t.querySelector(`#bk-cari`).addEventListener(`input`,r),r()}export{h as renderToolIdeRiset};