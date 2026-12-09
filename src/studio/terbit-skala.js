import{a as e,i as t,n,o as r,r as i,t as a}from"./prompt-thumbnail.js";import{M as o,n as s}from"./mesin.js";import{H as c,M as l,P as u,it as d,x as f}from"./core.js";function p(e,t){let n=URL.createObjectURL(e),r=document.createElement(`a`);r.href=n,r.download=t,r.click(),setTimeout(()=>URL.revokeObjectURL(n),1e3)}async function m(e,t=`image/png`,n=`9:16`){let r=n===`16:9`?1280:1080,i=n===`16:9`?720:n===`1:1`?1080:1920,a=document.createElement(`canvas`);a.width=r,a.height=i;let o=a.getContext(`2d`),s=URL.createObjectURL(new Blob([e],{type:`image/svg+xml;charset=utf-8`}));try{let e=new Image;return await new Promise((t,n)=>{e.onload=t,e.onerror=n,e.src=s}),o.drawImage(e,0,0,r,i),new Promise(e=>a.toBlob(e,t,.92))}finally{URL.revokeObjectURL(s)}}async function h(h,g){let _=await u();if(g===`pembuat-thumbnail`){let n=_[0]||null,r={templateId:n?.thumbnail?.templateId||a[0].id,teks:n?.thumbnail?.teks||n?.judul||`Rahasia Hemat Waktu`,subteks:n?.thumbnail?.subteks||`Trik simpel 3 menit`,lencana:n?.thumbnail?.lencana||`BARU`,latar:n?.thumbnail?.latar||a[0].latar,warnaTeks:n?.thumbnail?.warnaTeks||a[0].teks,font:n?.thumbnail?.font||`Bricolage Grotesque`,pose:`tunjuk`,ekspresi:`kaget`};h.innerHTML=`
      <div class="grid-2" style="align-items:start;">
        <div class="kartu" style="display:flex; flex-direction:column; gap:0.85rem;">
          <h3>Editor Thumbnail (30 Template)</h3>

          <div class="bidang">
            <label class="label-bidang" for="ethm-proyek">Hubungkan ke Proyek (Opsional)</label>
            <select id="ethm-proyek" class="select">
              <option value="">-- Mode Mandiri --</option>
              ${_.map(e=>`<option value="${e.id}" ${n?.id===e.id?`selected`:``}>${e.judul}</option>`).join(``)}
            </select>
          </div>

          <div class="grid-2">
            <div class="bidang">
              <label class="label-bidang" for="ethm-teks">Judul Utama</label>
              <input id="ethm-teks" class="input" value="${r.teks.replace(/"/g,``)}" />
            </div>
            <div class="bidang">
              <label class="label-bidang" for="ethm-sub">Subteks</label>
              <input id="ethm-sub" class="input" value="${r.subteks.replace(/"/g,``)}" />
            </div>
          </div>

          <div class="grid-3">
            <div class="bidang">
              <label class="label-bidang" for="ethm-lencana">Lencana Pojok</label>
              <input id="ethm-lencana" class="input" value="${r.lencana.replace(/"/g,``)}" />
            </div>
            <div class="bidang">
              <label class="label-bidang" for="ethm-latar">Warna Latar</label>
              <input id="ethm-latar" type="color" class="input" value="${r.latar}" style="height:40px; padding:2px;" />
            </div>
            <div class="bidang">
              <label class="label-bidang" for="ethm-warna-teks">Warna Teks</label>
              <input id="ethm-warna-teks" type="color" class="input" value="${r.warnaTeks}" style="height:40px; padding:2px;" />
            </div>
          </div>

          <div class="bidang">
            <label class="label-bidang" for="ethm-font">Font Judul</label>
            <select id="ethm-font" class="select">
              ${o.slice(0,10).map(e=>`<option value="${e}" ${r.font===e?`selected`:``}>${e}</option>`).join(``)}
            </select>
          </div>

          <div id="ethm-kontras-info" style="padding:0.55rem 0.75rem; border:2px solid var(--warna-garis); border-radius:8px; font-size:0.84rem; display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:0.5rem;"></div>

          <div>
            <strong style="font-size:0.86rem;">Saran Judul Cepat:</strong>
            <div id="ethm-saran-judul" style="display:flex; gap:0.35rem; flex-wrap:wrap; margin-top:0.4rem;"></div>
          </div>

          <div>
            <strong style="font-size:0.86rem;">Pilih dari 30 Template:</strong>
            <div id="ethm-grid-tpl" style="display:grid; grid-template-columns:repeat(auto-fill, minmax(115px, 1fr)); gap:0.45rem; max-height:220px; overflow-y:auto; margin-top:0.45rem;"></div>
          </div>
        </div>

        <div class="kartu" style="display:flex; flex-direction:column; gap:1rem;">
          <h3>Uji Keterbacaan 3 Ukuran</h3>
          <div style="display:flex; gap:1rem; align-items:flex-end; flex-wrap:wrap; justify-content:center;">
            <div style="text-align:center;">
              <div id="ethm-prev-besar" style="width:200px; border:2px solid var(--warna-garis); border-radius:10px; overflow:hidden;"></div>
              <span class="teks-sekunder" style="font-size:0.75rem;">Penuh</span>
            </div>
            <div style="text-align:center;">
              <div id="ethm-prev-sedang" style="width:110px; border:2px solid var(--warna-garis); border-radius:8px; overflow:hidden;"></div>
              <span class="teks-sekunder" style="font-size:0.75rem;">Feed</span>
            </div>
            <div style="text-align:center;">
              <div id="ethm-prev-kecil" style="width:64px; border:2px solid var(--warna-garis); border-radius:6px; overflow:hidden;"></div>
              <span class="teks-sekunder" style="font-size:0.75rem;">Ikon HP</span>
            </div>
          </div>

          <div style="display:flex; gap:0.5rem; flex-wrap:wrap; justify-content:center;">
            <button type="button" class="btn btn-utama btn-kecil" id="ethm-dl-png">⬇ Unduh PNG</button>
            <button type="button" class="btn btn-kecil" id="ethm-dl-jpg">⬇ Unduh JPG</button>
            <button type="button" class="btn btn-sekunder btn-kecil" id="ethm-simpan-aset">💾 Simpan ke Gudang Aset</button>
            ${n?`<button type="button" class="btn btn-kecil" id="ethm-simpan-proyek">✓ Pasang di Proyek</button>`:``}
          </div>
        </div>
      </div>
    `;let l=()=>{let i=t(n,r);h.querySelector(`#ethm-prev-besar`).innerHTML=i,h.querySelector(`#ethm-prev-sedang`).innerHTML=i,h.querySelector(`#ethm-prev-kecil`).innerHTML=i;let a=e(r.latar,r.warnaTeks),o=h.querySelector(`#ethm-kontras-info`);o.innerHTML=`
        <span>Rasio Kontras WCAG: <strong>${a.rasio}:1</strong> ${a.lolosAA?`✅ Lolos AA (Terbaca jelas)`:`⚠️ Kurang kontras`}</span>
        ${a.lolosAA?``:`<button type="button" class="btn btn-kecil btn-sorot" id="ethm-fix-kontras">Perbaiki Kontras</button>`}
      `,o.querySelector(`#ethm-fix-kontras`)?.addEventListener(`click`,()=>{r.warnaTeks=a.saranWarnaTeks,h.querySelector(`#ethm-warna-teks`).value=a.saranWarnaTeks,l()})},u=i(n||{judul:r.teks}),g=h.querySelector(`#ethm-saran-judul`);g.innerHTML=u.judul.map(e=>`<button type="button" class="btn btn-kecil" data-saran="${e.teks.replace(/"/g,``)}">${e.tipe}</button>`).join(``),g.querySelectorAll(`[data-saran]`).forEach(e=>{e.addEventListener(`click`,()=>{r.teks=e.dataset.saran.slice(0,44),h.querySelector(`#ethm-teks`).value=r.teks,l()})});let v=h.querySelector(`#ethm-grid-tpl`),y=()=>{v.innerHTML=a.map(e=>`
        <button type="button" class="btn btn-kecil ${r.templateId===e.id?`btn-sorot`:``}" data-tpl-id="${e.id}" style="flex-direction:column; align-items:flex-start; text-align:left; font-size:0.75rem;">
          <span style="display:inline-block; width:100%; height:10px; border-radius:4px; background:${e.latar}; border:1px solid #2B2622;"></span>
          <span>${e.nama}</span>
        </button>
      `).join(``),v.querySelectorAll(`[data-tpl-id]`).forEach(e=>{e.addEventListener(`click`,()=>{let t=a.find(t=>t.id===e.dataset.tplId);t&&(r.templateId=t.id,r.latar=t.latar,r.warnaTeks=t.teks,h.querySelector(`#ethm-latar`).value=t.latar,h.querySelector(`#ethm-warna-teks`).value=t.teks,y(),l())})})};h.querySelector(`#ethm-proyek`).addEventListener(`change`,e=>{n=_.find(t=>t.id===e.target.value)||null,n&&(r.teks=n.thumbnail?.teks||n.judul,h.querySelector(`#ethm-teks`).value=r.teks),l()}),h.querySelector(`#ethm-teks`).addEventListener(`input`,e=>{r.teks=e.target.value,l()}),h.querySelector(`#ethm-sub`).addEventListener(`input`,e=>{r.subteks=e.target.value,l()}),h.querySelector(`#ethm-lencana`).addEventListener(`input`,e=>{r.lencana=e.target.value,l()}),h.querySelector(`#ethm-latar`).addEventListener(`input`,e=>{r.latar=e.target.value,l()}),h.querySelector(`#ethm-warna-teks`).addEventListener(`input`,e=>{r.warnaTeks=e.target.value,l()}),h.querySelector(`#ethm-font`).addEventListener(`change`,e=>{r.font=e.target.value,l()}),h.querySelector(`#ethm-dl-png`).addEventListener(`click`,async()=>{p(await m(t(n,r),`image/png`,n?.pengaturan?.rasio||`9:16`),`${s(r.teks)}_thumbnail.png`)}),h.querySelector(`#ethm-dl-jpg`).addEventListener(`click`,async()=>{p(await m(t(n,r),`image/jpeg`,n?.pengaturan?.rasio||`9:16`),`${s(r.teks)}_thumbnail.jpg`)}),h.querySelector(`#ethm-simpan-aset`).addEventListener(`click`,async()=>{let e=t(n,r);await d(`aset`,{id:`thm_${Date.now().toString(36)}`,jenis:`thumbnail`,nama:r.teks,svg:e,dibuat:Date.now()}),f(`Thumbnail disimpan ke Gudang Aset!`,`sukses`)}),h.querySelector(`#ethm-simpan-proyek`)?.addEventListener(`click`,async()=>{n&&(n.thumbnail={...n.thumbnail,...r},await c(n),f(`Thumbnail dipasang ke "${n.judul}"!`,`sukses`))}),y(),l();return}let v=_[0]||null,y=v?.prompt?.target||`veo`,b=v?.prompt?.gayaPanjang||`detail`;h.innerHTML=`
    <div class="kartu" style="display:flex; flex-direction:column; gap:1rem;">
      <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:0.5rem;">
        <div>
          <h3>Pabrik Prompt Konsisten (4 Target Generator)</h3>
          <p class="teks-sekunder" style="font-size:0.86rem;">Ubah seluruh adegan, gaya visual, dan tokoh tetap proyek menjadi prompt siap salin untuk Google Flow / Veo, Krea, Midjourney, atau Umum.</p>
        </div>
        <button type="button" class="btn btn-kecil btn-sorot" id="fp-buat-contoh">+ Buat Proyek Contoh jika Kosong</button>
      </div>

      <div class="grid-3">
        <div class="bidang">
          <label class="label-bidang" for="fp-proyek">Proyek Sumber</label>
          <select id="fp-proyek" class="select">
            ${_.length?_.map(e=>`<option value="${e.id}" ${v?.id===e.id?`selected`:``}>${e.judul}</option>`).join(``):`<option value="">(Belum ada proyek)</option>`}
          </select>
        </div>
        <div class="bidang">
          <label class="label-bidang" for="fp-target">Target Format AI</label>
          <select id="fp-target" class="select">
            <option value="veo" ${y===`veo`?`selected`:``}>Google Flow / Veo</option>
            <option value="krea" ${y===`krea`?`selected`:``}>Krea</option>
            <option value="midjourney" ${y===`midjourney`?`selected`:``}>Midjourney</option>
            <option value="umum" ${y===`umum`?`selected`:``}>Umum (Netral)</option>
          </select>
        </div>
        <div class="bidang">
          <label class="label-bidang" for="fp-panjang">Kedalaman Deskripsi</label>
          <select id="fp-panjang" class="select">
            <option value="sederhana" ${b===`sederhana`?`selected`:``}>Sederhana</option>
            <option value="detail" ${b===`detail`?`selected`:``}>Detail</option>
            <option value="sinematik" ${b===`sinematik`?`selected`:``}>Sinematik</option>
          </select>
        </div>
      </div>

      <div id="fp-isi-hasil"></div>
    </div>
  `;let x=()=>{let e=h.querySelector(`#fp-isi-hasil`);if(!v){e.innerHTML=`<div class="keadaan-kosong"><p>Buat proyek terlebih dahulu atau klik tombol "Buat Proyek Contoh" di atas.</p></div>`;return}let t=n(v,{target:y,gayaPanjang:b});e.innerHTML=`
      <div style="padding:0.75rem; border:2px solid var(--warna-garis); border-radius:10px; background:var(--warna-sorot); color:var(--warna-sorot-teks); margin-bottom:0.85rem;">
        <strong style="font-size:0.86rem;">🔒 Blok Konsistensi Karakter & Gaya (Terkunci ke Semua Adegan)</strong>
        <p style="font-size:0.82rem; margin-top:0.25rem;">${t.blokKonsistensi}</p>
      </div>

      ${t.peringatan.length?`<div style="padding:0.65rem 0.85rem; border:2px solid var(--warna-aksen); border-radius:10px; margin-bottom:0.85rem; font-size:0.82rem;">
              <strong>⚠️ Pemeriksa Kontradiksi & Panjang:</strong>
              <ul style="margin:0.3rem 0 0 1.1rem;">${t.peringatan.map(e=>`<li>${e}</li>`).join(``)}</ul>
            </div>`:``}

      <div style="display:flex; flex-direction:column; gap:0.75rem;">
        ${t.scenePrompts.map((e,t)=>`
          <div class="kartu" style="padding:0.9rem;">
            <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:0.4rem; margin-bottom:0.45rem;">
              <strong>Adegan ${e.urutan}: ${e.judul}</strong>
              <div style="display:flex; gap:0.35rem;">
                <span class="badge-aktif">${e.kamera}</span>
                <button type="button" class="btn btn-kecil" data-fp-salin="${t}">Salin Prompt</button>
              </div>
            </div>
            <textarea class="textarea" rows="3" data-fp-edit="${t}">${e.positif}</textarea>
            <div class="teks-sekunder" style="font-size:0.76rem; margin-top:0.35rem;">
              <strong>Negatif:</strong> ${e.negatif}
            </div>
            <div class="teks-sekunder" style="font-size:0.76rem; margin-top:0.3rem;">
              <strong>3 Variasi Sudut Kamera:</strong> ${e.variasiKamera.join(` · `)}
            </div>
          </div>
        `).join(``)}
      </div>

      <div style="display:flex; gap:0.5rem; flex-wrap:wrap; margin-top:1rem;">
        <button type="button" class="btn btn-utama" id="fp-salin-semua">📋 Salin Semua</button>
        <button type="button" class="btn" id="fp-dl-txt">⬇ .TXT</button>
        <button type="button" class="btn" id="fp-dl-md">⬇ .MD</button>
        <button type="button" class="btn" id="fp-dl-json">⬇ .JSON</button>
        <button type="button" class="btn" id="fp-dl-csv">⬇ .CSV</button>
      </div>
    `,e.querySelectorAll(`[data-fp-edit]`).forEach(e=>{e.addEventListener(`input`,n=>{t.scenePrompts[Number(e.dataset.fpEdit)].positif=n.target.value})}),e.querySelectorAll(`[data-fp-salin]`).forEach(e=>{e.addEventListener(`click`,()=>{let n=t.scenePrompts[Number(e.dataset.fpSalin)];navigator.clipboard?.writeText(`${n.positif}\n--no ${n.negatif}`),f(`Prompt Adegan ${n.urutan} disalin!`)})});let i=s(v.judul);e.querySelector(`#fp-salin-semua`).addEventListener(`click`,()=>{navigator.clipboard?.writeText(r(t,`txt`)),f(`Seluruh prompt disalin!`,`sukses`)}),e.querySelector(`#fp-dl-txt`).addEventListener(`click`,()=>p(new Blob([r(t,`txt`)],{type:`text/plain;charset=utf-8`}),`${i}_prompt.txt`)),e.querySelector(`#fp-dl-md`).addEventListener(`click`,()=>p(new Blob([r(t,`md`)],{type:`text/markdown`}),`${i}_prompt.md`)),e.querySelector(`#fp-dl-json`).addEventListener(`click`,()=>p(new Blob([r(t,`json`)],{type:`application/json`}),`${i}_prompt.json`)),e.querySelector(`#fp-dl-csv`).addEventListener(`click`,()=>p(new Blob([r(t,`csv`)],{type:`text/csv`}),`${i}_prompt.csv`))};h.querySelector(`#fp-proyek`).addEventListener(`change`,e=>{v=_.find(t=>t.id===e.target.value)||null,x()}),h.querySelector(`#fp-target`).addEventListener(`change`,e=>{y=e.target.value,x()}),h.querySelector(`#fp-panjang`).addEventListener(`change`,e=>{b=e.target.value,x()}),h.querySelector(`#fp-buat-contoh`).addEventListener(`click`,async()=>{let e=await l({judul:`Tips Produktif 3 Menit`,ide:{topik:`Mengatur fokus kerja di pagi hari`,hookTerpilih:`Jangan langsung buka pesan pagi!`}});_.unshift(e),v=e;let t=h.querySelector(`#fp-proyek`);t.innerHTML=_.map(t=>`<option value="${t.id}" ${t.id===e.id?`selected`:``}>${t.judul}</option>`).join(``),x(),f(`Proyek contoh dibuat!`,`sukses`)}),x()}export{h as renderToolTerbitSkala};