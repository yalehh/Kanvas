import{P as e,Q as t,a as n,ct as r,f as i,o as a,ot as o,r as s,t as c,x as l}from"./core.js";import{n as u}from"./ai.js";import{a as d}from"./prompt-thumbnail.js";import{a as f,i as p,n as m,o as h,r as g,s as _,t as v}from"./ekspor-tool.js";function y(e){return e===`4:5`?{w:432,h:540,ew:1080,eh:1350}:e===`9:16`?{w:320,h:568,ew:1080,eh:1920}:e===`16:9`?{w:512,h:288,ew:1920,eh:1080}:{w:440,h:440,ew:1080,eh:1080}}async function b(b){let[x,S,C]=await Promise.all([r(),e(),c()]),w=x.templateKarusel||[],T=x.gayaKarusel||[],E=x.tataLetakSlide||[],D=x.fontPustaka||[],O=o(`katalog-tokoh`)?.slice(0,20)||[],k=(e,t=`Poin Penting`,n=`Tulis penjelasan ringkas di sini agar mudah dibaca dalam sekali lirik.`)=>({id:`sld_${Date.now().toString(36)}_${e}`,judul:t,isi:n,layoutId:E[e%Math.max(1,E.length)]?.id||`tsl-judul-tengah`,latar:C?.warnaLatar||`#FBF6EC`,warnaTeks:`#2B2622`,warnaAksen:C?.warnaUtama||`#E4572E`,font:C?.fontJudul||`Bricolage Grotesque`,tampilTokoh:e===0||e===3,tokohIdx:e%Math.max(1,O.length),ikonSvg:``,tampilWatermark:!!C,watermarkTeks:C?.nama?`@${C.nama.toLowerCase().replace(/\s+/g,``)}`:`@kanvascerita`}),A={rasio:`4:5`,templateId:w[0]?.id||`krs-tpl-1`,gayaId:T[0]?.id||`krs-gaya-1`,aktifIdx:0,proyekId:S[0]?.id||``,slides:[k(0,`5 Kebiasaan Kreator yang Bikin Konten Konsisten`,`Geser ke kanan untuk rangkuman cepat yang langsung bisa diterapkan →`),k(1,`1. Siapkan Bank Ide Seminggu Sekali`,`Kumpulkan 10 topik dalam 15 menit agar tidak bingung saat hari rekam tiba.`),k(2,`2. Tulis Hook 3 Detik Pertama`,`Gunakan pertanyaan mengejutkan atau fakta singkat sebelum masuk isi materi.`),k(3,`3. Simpan & Coba Hari Ini!`,`Bagikan karusel ini ke timmu dan tulis tips andalanmu di komentar.`)]},j=(e,n,r)=>{let{w:a,h:o}=y(A.rasio),s=O[e.tokohIdx%Math.max(1,O.length)],c=`${e.judul} ${e.isi}`.trim().split(/\s+/).filter(Boolean),l=[],u=``;for(let t of(e.isi||``).split(/\s+/))(u+` `+t).trim().length>34?(u&&l.push(u),u=t):u=(u+` `+t).trim();u&&l.push(u);let d=[],f=``;for(let t of(e.judul||``).split(/\s+/))(f+` `+t).trim().length>22?(f&&d.push(f),f=t):f=(f+` `+t).trim();f&&d.push(f);let p=e.tampilTokoh&&s?`<g transform="translate(${a-78}, ${o-102}) scale(0.56)">${i(s,{pose:n===0?`melambai`:`tunjuk`,ekspresi:`senang`})}</g>`:``;return`
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${a} ${o}" width="100%" height="100%">
        <rect width="${a}" height="${o}" fill="${e.latar}"/>
        <rect x="14" y="14" width="${a-28}" height="${o-28}" rx="18" fill="none" stroke="${e.warnaTeks}" stroke-width="3"/>
        <rect x="26" y="26" width="72" height="28" rx="8" fill="${e.warnaAksen}" stroke="${e.warnaTeks}" stroke-width="2"/>
        <text x="62" y="45" text-anchor="middle" font-size="12" font-weight="800" fill="#FFFFFF">${n+1} / ${r}</text>
        ${e.ikonSvg?`<g transform="translate(${a-26-48}, 22)">${e.ikonSvg}</g>`:``}

        <g transform="translate(26, ${Math.round(o*.25)})">
          ${d.slice(0,3).map((n,r)=>`<text x="0" y="${r*32}" font-family="${e.font}, sans-serif" font-size="25" font-weight="900" fill="${e.warnaTeks}">${t(n)}</text>`).join(``)}
        </g>

        <g transform="translate(26, ${Math.round(o*.49)})">
          ${l.slice(0,6).map((n,r)=>`<text x="0" y="${r*22}" font-family="Plus Jakarta Sans, sans-serif" font-size="15" font-weight="600" fill="${e.warnaTeks}" opacity="0.9">${t(n)}</text>`).join(``)}
        </g>

        ${p}

        ${e.tampilWatermark?`<text x="26" y="${o-26}" font-size="12" font-weight="700" fill="${e.warnaTeks}" opacity="0.65">${t(e.watermarkTeks)}</text>`:``}
        ${n<r-1?`<text x="${a-26}" y="${o-26}" text-anchor="end" font-size="13" font-weight="800" fill="${e.warnaAksen}">Geser →</text>`:`<text x="${a-26}" y="${o-26}" text-anchor="end" font-size="13" font-weight="800" fill="${e.warnaAksen}">Simpan 💾</text>`}
        ${c.length>45?`<rect x="14" y="14" width="${a-28}" height="8" fill="#E4572E"/>`:``}
      </svg>
    `};b.innerHTML=`
    <div style="display:flex; flex-direction:column; gap:1rem;">
      ${v()}
      <div class="grid-2" style="align-items:start;">
        <div class="kartu" style="display:flex; flex-direction:column; gap:0.75rem;">
          <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:0.4rem;">
            <h3>Pratinjau Slide (${A.slides.length} slide)</h3>
            <select id="krs-rasio" class="select" style="width:auto; padding:0.3rem 0.5rem;">
              <option value="4:5" selected>4:5 Feed IG (1080×1350)</option>
              <option value="1:1">1:1 Persegi (1080×1080)</option>
              <option value="9:16">9:16 Vertikal (1080×1920)</option>
              <option value="16:9">16:9 Lanskap (1920×1080)</option>
            </select>
          </div>

          <div id="krs-kanvas" style="max-width:340px; width:100%; margin:0 auto; border:2px solid var(--warna-garis); border-radius:12px; overflow:hidden;"></div>
          <div id="krs-pemeriksa" style="padding:0.5rem 0.7rem; border:1.5px solid var(--warna-garis); border-radius:10px; font-size:0.8rem;"></div>

          <div style="display:flex; gap:0.35rem; flex-wrap:wrap; justify-content:center;">
            <button type="button" class="btn btn-kecil" id="krs-dl-png">⬇ Slide PNG</button>
            <button type="button" class="btn btn-utama btn-kecil" id="krs-dl-zip">⬇ Semua Slide (.zip)</button>
            <button type="button" class="btn btn-kecil" id="krs-dl-pdf">⬇ PDF Multi-Halaman</button>
            <button type="button" class="btn btn-sekunder btn-kecil" id="krs-dl-webm">⬇ Video Slide (.webm)</button>
          </div>
        </div>

        <div class="kartu" style="display:flex; flex-direction:column; gap:0.8rem;">
          <div style="border:1.5px solid var(--warna-garis); border-radius:10px; padding:0.65rem; background:var(--warna-permukaan-2);">
            <label class="label-bidang" for="krs-ai-topik">Ubah Topik / Naskah Jadi Slide Otomatis (AI / Mode Demo)</label>
            <div style="display:flex; gap:0.4rem; margin-top:0.3rem;">
              <input id="krs-ai-topik" class="input" placeholder="Contoh: 5 cara hemat kuota & baterai saat merekam video" />
              <button type="button" class="btn btn-kecil btn-sorot" id="krs-ai-btn">✨ Buat Slide</button>
            </div>
          </div>

          <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:0.4rem;">
            <div id="krs-tab-slides" style="display:flex; gap:0.3rem; flex-wrap:wrap;"></div>
            <div style="display:flex; gap:0.3rem;">
              <button type="button" class="btn btn-kecil" id="krs-tambah">+ Slide</button>
              <button type="button" class="btn btn-kecil" id="krs-duplikat">⧉ Duplikat</button>
              <button type="button" class="btn btn-kecil btn-bahaya" id="krs-hapus">✕</button>
            </div>
          </div>

          <div class="grid-3">
            <div class="bidang">
              <label class="label-bidang" for="krs-tpl">Template (${w.length})</label>
              <select id="krs-tpl" class="select">
                ${w.map(e=>`<option value="${e.id}">${e.nama}</option>`).join(``)}
              </select>
            </div>
            <div class="bidang">
              <label class="label-bidang" for="krs-gaya">Gaya (${T.length})</label>
              <select id="krs-gaya" class="select">
                ${T.map(e=>`<option value="${e.id}">${e.nama}</option>`).join(``)}
              </select>
            </div>
            <div class="bidang">
              <label class="label-bidang" for="krs-lay">Tata Letak (${E.length})</label>
              <select id="krs-lay" class="select">
                ${E.map(e=>`<option value="${e.id}">${e.nama}</option>`).join(``)}
              </select>
            </div>
          </div>

          <div id="krs-editor-slide"></div>

          <div style="display:flex; gap:0.45rem; flex-wrap:wrap; border-top:2px solid var(--warna-garis); padding-top:0.75rem;">
            <button type="button" class="btn btn-kecil btn-sorot" id="krs-sync-semua">🎨 Terapkan Warna & Font ke Semua Slide</button>
            <select id="krs-proyek" class="select" style="flex:1; min-width:160px;">
              <option value="">(Buat Proyek Baru)</option>
              ${S.map(e=>`<option value="${e.id}" ${A.proyekId===e.id?`selected`:``}>${t(e.judul)}</option>`).join(``)}
            </select>
            <button type="button" class="btn btn-utama btn-kecil" id="krs-pakai-proyek">✓ Pakai di Proyek</button>
          </div>

          <div id="krs-preset"></div>
        </div>
      </div>
    </div>
  `;let M=()=>{let e=A.slides[A.aktifIdx]||A.slides[0],t=b.querySelector(`#krs-kanvas`);t.innerHTML=j(e,A.aktifIdx,A.slides.length);let n=`${e.judul} ${e.isi}`.trim().split(/\s+/).filter(Boolean).length,r=d(e.latar,e.warnaTeks);b.querySelector(`#krs-pemeriksa`).innerHTML=`
      <span>📝 Jumlah kata slide ini: <strong>${n}</strong> ${n>45?`⚠️ Terlalu padat (saran ≤40 kata)`:`✅ Ringkas`}</span>
      · <span>🎨 Kontras: <strong>${r.rasio}:1</strong> ${r.lolosAA?`✅ AA`:`⚠️ Kurang jelas`}</span>
    `},N=()=>{let e=b.querySelector(`#krs-tab-slides`);e.innerHTML=A.slides.map((e,t)=>`<button type="button" class="chip ${t===A.aktifIdx?`aktif`:``}" data-ks-tab="${t}">${t+1}</button>`).join(``),e.querySelectorAll(`[data-ks-tab]`).forEach(e=>{e.addEventListener(`click`,()=>{A.aktifIdx=Number(e.dataset.ksTab),N(),M()})});let n=A.slides[A.aktifIdx],r=b.querySelector(`#krs-editor-slide`);r.innerHTML=`
      <div style="display:flex; flex-direction:column; gap:0.6rem;">
        <div class="bidang">
          <label class="label-bidang" for="ks-judul">Judul Slide ${A.aktifIdx+1}</label>
          <input id="ks-judul" class="input" value="${t(n.judul)}" />
        </div>
        <div class="bidang">
          <label class="label-bidang" for="ks-isi">Isi Slide</label>
          <textarea id="ks-isi" class="textarea" rows="3">${t(n.isi)}</textarea>
        </div>
        <div class="grid-4" style="display:grid; grid-template-columns:repeat(auto-fit, minmax(110px, 1fr)); gap:0.5rem;">
          <div class="bidang">
            <label class="label-bidang" for="ks-latar">Latar</label>
            <input id="ks-latar" type="color" class="input" value="${n.latar}" style="height:38px; padding:2px;" />
          </div>
          <div class="bidang">
            <label class="label-bidang" for="ks-teks">Teks</label>
            <input id="ks-teks" type="color" class="input" value="${n.warnaTeks}" style="height:38px; padding:2px;" />
          </div>
          <div class="bidang">
            <label class="label-bidang" for="ks-aksen">Aksen</label>
            <input id="ks-aksen" type="color" class="input" value="${n.warnaAksen}" style="height:38px; padding:2px;" />
          </div>
          <div class="bidang">
            <label class="label-bidang" for="ks-font">Font</label>
            <select id="ks-font" class="select">
              ${D.slice(0,15).map(e=>`<option value="${e.keluarga||e.nama}" ${n.font===(e.keluarga||e.nama)?`selected`:``}>${e.nama}</option>`).join(``)}
            </select>
          </div>
        </div>
        <div style="display:flex; gap:0.5rem; flex-wrap:wrap; align-items:center;">
          <label style="display:flex; align-items:center; gap:0.35rem; font-size:0.84rem;">
            <input type="checkbox" id="ks-tokoh" ${n.tampilTokoh?`checked`:``} /> Tampilkan Tokoh Katalog
          </label>
          <label style="display:flex; align-items:center; gap:0.35rem; font-size:0.84rem;">
            <input type="checkbox" id="ks-wm" ${n.tampilWatermark?`checked`:``} /> Watermark
          </label>
          <button type="button" class="btn btn-kecil" id="ks-ikon-btn">✨ Pilih Ikon SVG</button>
          <button type="button" class="btn btn-kecil" id="ks-palet-btn">🎨 Pilih Palet</button>
        </div>
      </div>
    `,r.querySelector(`#ks-judul`).addEventListener(`input`,e=>{n.judul=e.target.value,M()}),r.querySelector(`#ks-isi`).addEventListener(`input`,e=>{n.isi=e.target.value,M()}),r.querySelector(`#ks-latar`).addEventListener(`input`,e=>{n.latar=e.target.value,M()}),r.querySelector(`#ks-teks`).addEventListener(`input`,e=>{n.warnaTeks=e.target.value,M()}),r.querySelector(`#ks-aksen`).addEventListener(`input`,e=>{n.warnaAksen=e.target.value,M()}),r.querySelector(`#ks-font`).addEventListener(`change`,e=>{n.font=e.target.value,a(n.font),M()}),r.querySelector(`#ks-tokoh`).addEventListener(`change`,e=>{n.tampilTokoh=e.target.checked,M()}),r.querySelector(`#ks-wm`).addEventListener(`change`,e=>{n.tampilWatermark=e.target.checked,M()}),r.querySelector(`#ks-ikon-btn`).addEventListener(`click`,()=>{s({tabAwal:`ikon`,onPilihIkon:e=>{let t=String(e.svg||``).replace(/^<svg[^>]*>/i,``).replace(/<\/svg>\s*$/i,``);n.ikonSvg=`<g style="color:${n.warnaAksen}; stroke:${n.warnaTeks};" stroke-width="2">${t}</g>`,M()}})}),r.querySelector(`#ks-palet-btn`).addEventListener(`click`,()=>{s({tabAwal:`palet`,onPilihPalet:e=>{let t=Array.isArray(e.warna)?null:e.warna;n.latar=t?t.latar||`#FBF6EC`:e.warna[4]||e.warna[0],n.warnaAksen=t?t.utama||`#E4572E`:e.warna[0],n.warnaTeks=t?t.teks||`#2B2622`:e.warna[3]||`#2B2622`,N(),M()}})})};b.querySelector(`#krs-rasio`).addEventListener(`change`,e=>{A.rasio=e.target.value,M()}),b.querySelector(`#krs-tpl`).addEventListener(`change`,e=>{let t=w.findIndex(t=>t.id===e.target.value),n=w[t],r=A.slides[A.aktifIdx];if(n&&r){let e=T[t%Math.max(1,T.length)];r.latar=n.latar||e?.latar||`#FBF6EC`,r.warnaAksen=n.aksen||e?.aksen||`#E4572E`;let i=d(r.latar,`#2B2622`);r.warnaTeks=e?.teks||(i.lolosAA?`#2B2622`:`#FFFFFF`),N(),M()}}),b.querySelector(`#krs-gaya`).addEventListener(`change`,e=>{let t=T.find(t=>t.id===e.target.value),n=A.slides[A.aktifIdx];t&&n&&(n.latar=t.latar||n.latar,n.warnaTeks=t.teks||n.warnaTeks,n.warnaAksen=t.aksen||n.warnaAksen,N(),M())}),b.querySelector(`#krs-lay`).addEventListener(`change`,e=>{A.slides[A.aktifIdx].layoutId=e.target.value,M()}),b.querySelector(`#krs-tambah`).addEventListener(`click`,()=>{A.slides.length>=20?l(`Maksimal 20 slide karusel.`,`peringatan`):(A.slides.push(k(A.slides.length,`Slide ${A.slides.length+1}`,`Poin baru yang singkat dan jelas.`)),A.aktifIdx=A.slides.length-1,N(),M())}),b.querySelector(`#krs-duplikat`).addEventListener(`click`,()=>{if(A.slides.length>=20)return;let e={...structuredClone(A.slides[A.aktifIdx]),id:`sld_${Date.now().toString(36)}`};A.slides.splice(A.aktifIdx+1,0,e),A.aktifIdx++,N(),M()}),b.querySelector(`#krs-hapus`).addEventListener(`click`,()=>{A.slides.length<=1?l(`Minimal sisakan 1 slide.`,`peringatan`):(A.slides.splice(A.aktifIdx,1),A.aktifIdx=Math.max(0,Math.min(A.aktifIdx,A.slides.length-1)),N(),M())}),b.querySelector(`#krs-sync-semua`).addEventListener(`click`,()=>{let e=A.slides[A.aktifIdx];A.slides.forEach(t=>{t.latar=e.latar,t.warnaTeks=e.warnaTeks,t.warnaAksen=e.warnaAksen,t.font=e.font,t.tampilWatermark=e.tampilWatermark,t.watermarkTeks=e.watermarkTeks}),M(),l(`Gaya slide ini disinkronkan ke seluruh slide!`,`sukses`)}),b.querySelector(`#krs-ai-btn`).addEventListener(`click`,async()=>{let e=b.querySelector(`#krs-ai-topik`).value.trim()||`5 trik membuat video pendek menarik`,t=(await u({sistem:`Buat 5 slide karusel edukatif berbahasa Indonesia dalam JSON {"slides":[{"judul","isi"}]}.`,pengguna:e,format:`karusel`,konteks:{judul:e,topik:e}})).data?.slides||[];if(t.length){let e=A.slides[0];A.slides=t.map((t,n)=>({...k(n,t.judul,t.isi),latar:e.latar,warnaTeks:e.warnaTeks,warnaAksen:e.warnaAksen,font:e.font})),A.aktifIdx=0,N(),M(),l(`${t.length} slide karusel berhasil dibuat!`,`sukses`)}}),b.querySelector(`#krs-dl-png`).addEventListener(`click`,async()=>{let{ew:e,eh:t}=y(A.rasio),n=j(A.slides[A.aktifIdx],A.aktifIdx,A.slides.length),r=await f(n,e,t,`image/png`);_(r,`karusel-slide-${A.aktifIdx+1}.png`)}),b.querySelector(`#krs-dl-zip`).addEventListener(`click`,async()=>{l(`Mengemas seluruh slide ke ZIP...`,`info`);let{ew:e,eh:t}=y(A.rasio),n=A.slides.map((e,t)=>j(e,t,A.slides.length)),r=await p(n,`karusel`,e,t);_(r,`karusel-${A.slides.length}-slide.zip`),l(`ZIP seluruh slide berhasil diunduh!`,`sukses`)}),b.querySelector(`#krs-dl-pdf`).addEventListener(`click`,async()=>{let{ew:e,eh:t}=y(A.rasio),n=A.slides.map((e,t)=>j(e,t,A.slides.length)),r=await m(n,Math.round(e*.65),Math.round(t*.65));_(r,`karusel-${A.slides.length}-slide.pdf`),l(`PDF Karusel siap unggah diunduh!`,`sukses`)}),b.querySelector(`#krs-dl-webm`).addEventListener(`click`,async()=>{l(`Merender video karusel...`,`info`);try{let e=A.slides.length*1.8,{w:t,h:n}=y(A.rasio),r=await g({durasi:e,fps:24,w:Math.round(t*1.5),h:Math.round(n*1.5),buatSvgPadaWaktu:t=>{let n=Math.min(A.slides.length-1,Math.floor(t/e*A.slides.length));return j(A.slides[n],n,A.slides.length)}});_(r,`video-karusel-${Date.now()}.webm`),l(`Video karusel WebM diekspor!`,`sukses`)}catch(e){l(e.message,`galat`)}}),b.querySelector(`#krs-proyek`).addEventListener(`change`,e=>{A.proyekId=e.target.value}),b.querySelector(`#krs-pakai-proyek`).addEventListener(`click`,async()=>{let e={id:`krs_${Date.now().toString(36)}`,slides:A.slides},{proyek:t}=await h({proyekId:A.proyekId,jenis:`karusel`,item:e,judulScene:`Karusel ${A.slides.length} Slide`,durasi:Math.max(4,A.slides.length*1.5),narasi:A.slides.map(e=>e.judul).join(`. `)});l(`Karusel disisipkan ke "${t.judul}"!`,`sukses`)}),n(b.querySelector(`#krs-preset`),{jenis:`karusel`,ambilKonfig:()=>{let e=A.slides[A.aktifIdx];return{latar:e.latar,warnaTeks:e.warnaTeks,warnaAksen:e.warnaAksen,font:e.font}},terapkanKonfig:e=>{A.slides.forEach(t=>Object.assign(t,e)),N(),M()}}),N(),M()}export{b as renderPembuatKarusel};