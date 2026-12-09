import{P as e,Q as t,a as n,ct as r,n as i,r as a,s as o,u as s,x as c}from"./core.js";import{i as l,n as u}from"./gambar.js";import{o as d,r as f,s as p,t as m}from"./ekspor-tool.js";async function h(h){let[g,_]=await Promise.all([r(),e()]),v=g.efekGerak||[],y=g.transisi||[],b=g.filter||[],x=g.bingkai||[],S=g.templateFoto||[],C={foto:[],aktifIdx:0,rasio:`9:16`,bpm:110,modeNarasi:!1,waktuPlay:0,sedangPutar:!1,cariEfek:``,filterKelompokEfek:`Semua`,proyekId:_[0]?.id||``,stikerAktif:null},w=null,T=()=>Math.max(1,C.foto.reduce((e,t)=>e+Math.max(1,Number(t.durasi||4)),0)),E=e=>({id:e.id||`ft_${Date.now().toString(36)}_${Math.random().toString(36).slice(2,5)}`,nama:e.nama||`Foto`,dataUrl:e.dataUrl,durasi:e.durasi||4,efek:e.efek||`gb-ken-masuk`,transisi:e.transisi||`pudar`,durasiTransisi:e.durasiTransisi||.5,arahTransisi:e.arahTransisi||`kiri`,filterCss:e.filterCss||``,filterId:e.filterId||`normal`,bingkaiId:e.bingkaiId||`tanpa-bingkai`,warnaBingkai:e.warnaBingkai||`#1E1A17`,polaroid:!!e.polaroid,teks:e.teks||``,narasi:e.narasi||``,fokus:e.fokus||{x:50,y:50},stikerSvg:e.stikerSvg||``}),D=e=>{let n=C.rasio===`1:1`?400:C.rasio===`16:9`?480:320,r=C.rasio===`1:1`?400:C.rasio===`16:9`?270:568;if(!C.foto.length)return`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${n} ${r}" width="100%" height="100%"><rect width="${n}" height="${r}" fill="#FBF6EC"/><text x="${n/2}" y="${r/2}" text-anchor="middle" font-size="14" font-weight="700" fill="#2B2622">Unggah atau klik Pakai Foto Contoh</text></svg>`;let i=0,a=C.foto[C.foto.length-1],o=C.foto.length-1,c=0;for(let t=0;t<C.foto.length;t++){let n=C.foto[t],r=Math.max(1,Number(n.durasi||4));if(e<=i+r){a=n,o=t,c=Math.max(0,e-i);break}i+=r}let l=Math.max(0,Math.min(1,c/Math.max(1,Number(a.durasi||4)))),u=v.find(e=>e.id===a.efek),d=s(a.efek,l,n,r,a.fokus,u?.param),f=o===0&&e<.05?1:Math.min(1,Math.max(.25,c/Math.max(.15,a.durasiTransisi||.5))),p=o>0&&a.transisi.includes(`pudar`)?f:1,m=o>0&&a.transisi.includes(`geser`)?(1-f)*n*.25:0;return`
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${n} ${r}" width="100%" height="100%">
        <rect width="${n}" height="${r}" fill="${a.warnaBingkai||`#1E1A17`}"/>
        <g opacity="${p.toFixed(2)}" transform="translate(${m.toFixed(1)}, 0)">
          <g transform="translate(${(n/2+d.tx).toFixed(1)}, ${(r/2+d.ty).toFixed(1)}) rotate(${d.rot.toFixed(2)}) scale(${d.skala.toFixed(3)}) translate(${-n/2}, ${-r/2})" style="${a.filterCss&&a.filterCss!==`none`?`filter:${a.filterCss}`:``}">
            <image href="${a.dataUrl}" x="0" y="0" width="${n}" height="${r}" preserveAspectRatio="xMidYMid slice"/>
          </g>
        </g>
        ${a.polaroid?`<rect x="14" y="14" width="${n-28}" height="${r-44}" fill="none" stroke="#FFFFFF" stroke-width="14"/>`:``}
        <circle cx="${(a.fokus?.x??50)/100*n}" cy="${(a.fokus?.y??50)/100*r}" r="8" fill="none" stroke="#F6C85F" stroke-width="2" stroke-dasharray="3 2" opacity="0.65"/>
        ${a.stikerSvg?`<g transform="translate(${n-64}, 24) scale(0.75)">${a.stikerSvg}</g>`:``}
        ${a.teks?`<g transform="translate(${n/2}, ${r*.85})">
                <rect x="${-n*.42}" y="-20" width="${n*.84}" height="40" rx="10" fill="#F6C85F" stroke="#2B2622" stroke-width="2"/>
                <text x="0" y="5" text-anchor="middle" font-size="14" font-weight="800" fill="#2B2622">${t(a.teks.slice(0,38))}</text>
              </g>`:``}
      </svg>
    `};h.innerHTML=`
    <div style="display:flex; flex-direction:column; gap:1rem;">
      ${m()}
      <div id="fjg-pemilih"></div>

      <div class="grid-2" style="align-items:start;">
        <div class="kartu" style="display:flex; flex-direction:column; gap:0.75rem;">
          <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:0.5rem;">
            <h3>Pratinjau Kanvas</h3>
            <div style="display:flex; gap:0.35rem; align-items:center;">
              <select id="fjg-rasio" class="select" style="width:auto; padding:0.3rem 0.5rem;">
                <option value="9:16">9:16 Vertikal</option>
                <option value="1:1">1:1 Persegi</option>
                <option value="16:9">16:9 Lanskap</option>
              </select>
              <button type="button" class="btn btn-utama btn-kecil" id="fjg-putar">▶ Putar</button>
            </div>
          </div>

          <div id="fjg-kanvas" title="Klik kanvas untuk menandai titik fokus gerak" style="max-width:300px; width:100%; margin:0 auto; aspect-ratio:9/16; border:2px solid var(--warna-garis); border-radius:12px; overflow:hidden; cursor:crosshair; background:#1E1A17;"></div>
          <p class="teks-sekunder" style="font-size:0.76rem; text-align:center;">Klik area foto di atas untuk memindahkan titik fokus Zoom/Pan.</p>

          <div style="display:flex; align-items:center; gap:0.5rem;">
            <input id="fjg-scrubber" type="range" min="0" max="10" step="0.1" value="0" style="flex:1;" />
            <span id="fjg-waktu-teks" style="font-size:0.78rem; font-weight:700; min-width:70px; text-align:right;">0.0 / 0.0 dtk</span>
          </div>

          <div style="border-top:2px solid var(--warna-garis); padding-top:0.65rem;">
            <strong style="font-size:0.84rem;">Urutan Foto (Klik untuk edit, pakai ◀ ▶ untuk geser):</strong>
            <div id="fjg-daftar-foto" style="display:flex; gap:0.5rem; overflow-x:auto; padding:0.5rem 0;"></div>
          </div>
        </div>

        <div class="kartu" style="display:flex; flex-direction:column; gap:0.8rem;">
          <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:0.4rem;">
            <h3>Properti & Katalog Efek</h3>
            <button type="button" class="btn btn-kecil btn-sorot" id="fjg-acak-semua">🎲 Acak Gaya</button>
          </div>

          <div class="bidang">
            <label class="label-bidang" for="fjg-template">Template Cepat (${S.length} pilihan)</label>
            <select id="fjg-template" class="select">
              <option value="">-- Terapkan template ke semua foto --</option>
              ${S.map(e=>`<option value="${e.id}">${t(e.nama)} (${e.kategori})</option>`).join(``)}
            </select>
          </div>

          <div style="display:flex; gap:0.5rem; flex-wrap:wrap; align-items:flex-end; padding:0.55rem; border:1.5px solid var(--warna-garis); border-radius:10px; background:var(--warna-permukaan-2);">
            <div class="bidang" style="flex:1; min-width:120px;">
              <label class="label-bidang" for="fjg-bpm">Sinkron Ketukan Musik (BPM)</label>
              <input id="fjg-bpm" type="number" class="input" value="110" min="60" max="180" />
            </div>
            <button type="button" class="btn btn-kecil btn-sekunder" id="fjg-cocok-bpm">🎵 Cocokkan dengan Musik</button>
          </div>

          <div id="fjg-properti-foto"></div>

          <div style="display:flex; gap:0.45rem; flex-wrap:wrap; border-top:2px solid var(--warna-garis); padding-top:0.75rem;">
            <select id="fjg-proyek" class="select" style="flex:1; min-width:160px;">
              <option value="">(Buat Proyek Baru jika dipakai)</option>
              ${_.map(e=>`<option value="${e.id}" ${C.proyekId===e.id?`selected`:``}>${t(e.judul)}</option>`).join(``)}
            </select>
            <button type="button" class="btn btn-utama btn-kecil" id="fjg-pakai-proyek">✓ Pakai di Proyek</button>
            <button type="button" class="btn btn-kecil" id="fjg-simpan-aset">💾 Simpan Aset</button>
            <button type="button" class="btn btn-sekunder btn-kecil" id="fjg-ekspor-video">⬇ Ekspor Video WebM</button>
          </div>

          <div id="fjg-preset-panel"></div>
        </div>
      </div>
    </div>
  `;let O=()=>{let e=h.querySelector(`#fjg-kanvas`);e.style.aspectRatio=C.rasio.replace(`:`,`/`),e.innerHTML=D(C.waktuPlay);let t=T(),n=h.querySelector(`#fjg-scrubber`);n.max=String(t),n.value=String(Math.min(t,C.waktuPlay)),h.querySelector(`#fjg-waktu-teks`).textContent=`${C.waktuPlay.toFixed(1)} / ${t.toFixed(1)} dtk`},k=()=>{let e=h.querySelector(`#fjg-daftar-foto`);C.foto.length?(e.innerHTML=C.foto.map((e,n)=>`
      <div class="kartu" style="padding:0.4rem; min-width:112px; flex-shrink:0; border-color:${n===C.aktifIdx?`var(--warna-aksen)`:`var(--warna-garis)`}; background:${n===C.aktifIdx?`var(--warna-sorot)`:`var(--warna-permukaan)`};">
        <button type="button" data-fjg-pilih="${n}" style="border:none; background:none; padding:0; cursor:pointer; width:100%; text-align:left;">
          <img src="${e.dataUrl}" alt="${t(e.nama)}" style="width:100%; height:64px; object-fit:cover; border-radius:6px;" />
          <div style="font-size:0.72rem; font-weight:700; margin-top:0.25rem;">#${n+1} · ${e.durasi}s</div>
        </button>
        <div style="display:flex; justify-content:space-between; margin-top:0.25rem; gap:0.2rem;">
          <button type="button" class="btn btn-kecil" style="padding:0.1rem 0.35rem;" data-fjg-geser="${n}:-1" ${n===0?`disabled`:``}>◀</button>
          <button type="button" class="btn btn-kecil" style="padding:0.1rem 0.35rem;" data-fjg-geser="${n}:1" ${n===C.foto.length-1?`disabled`:``}>▶</button>
          <button type="button" class="btn btn-kecil btn-bahaya" style="padding:0.1rem 0.35rem;" data-fjg-hapus="${n}">✕</button>
        </div>
      </div>
    `).join(``),e.querySelectorAll(`[data-fjg-pilih]`).forEach(e=>{e.addEventListener(`click`,()=>{C.aktifIdx=Number(e.dataset.fjgPilih),k(),A();let t=0;for(let e=0;e<C.aktifIdx;e++)t+=Number(C.foto[e].durasi||4);C.waktuPlay=t+.2,O()})}),e.querySelectorAll(`[data-fjg-geser]`).forEach(e=>{e.addEventListener(`click`,()=>{let[t,n]=e.dataset.fjgGeser.split(`:`),r=Number(t),i=r+Number(n);if(i<0||i>=C.foto.length)return;let a=C.foto[r];C.foto[r]=C.foto[i],C.foto[i]=a,C.aktifIdx=i,k(),O()})}),e.querySelectorAll(`[data-fjg-hapus]`).forEach(e=>{e.addEventListener(`click`,()=>{C.foto.splice(Number(e.dataset.fjgHapus),1),C.aktifIdx=Math.max(0,Math.min(C.aktifIdx,C.foto.length-1)),k(),A(),O()})})):e.innerHTML=`<span class="teks-sekunder" style="font-size:0.8rem;">Belum ada foto. Unggah beberapa foto atau klik "Pakai Foto Contoh" di atas.</span>`},A=()=>{let e=h.querySelector(`#fjg-properti-foto`),n=C.foto[C.aktifIdx];if(!n){e.innerHTML=`<p class="teks-sekunder" style="font-size:0.84rem;">Pilih foto untuk mengatur efek gerak (${v.length}), transisi (${y.length}), filter (${b.length}), dan teks layar.</p>`;return}let r=i(`efek-gerak`),s=v.filter(e=>{let t=e.kategori||e.kelompok||`Gerak`,n=!C.cariEfek||e.nama.toLowerCase().includes(C.cariEfek),i=C.filterKelompokEfek===`Semua`||(C.filterKelompokEfek===`Favorit`?r.has(e.id):t===C.filterKelompokEfek);return n&&i});e.innerHTML=`
      <div style="display:flex; flex-direction:column; gap:0.65rem;">
        <div class="grid-2">
          <div class="bidang">
            <label class="label-bidang" for="fjg-dur">Durasi Foto (dtk)</label>
            <input id="fjg-dur" type="number" class="input" min="1" max="30" step="0.5" value="${n.durasi}" />
          </div>
          <div class="bidang">
            <label class="label-bidang" for="fjg-teks">Teks Layar Foto</label>
            <input id="fjg-teks" class="input" value="${t(n.teks)}" placeholder="Contoh: Momen terbaik..." />
          </div>
        </div>

        <div class="bidang">
          <div style="display:flex; justify-content:space-between; align-items:center;">
            <label class="label-bidang" for="fjg-narasi">Mode Foto dengan Narasi (auto-durasi kata)</label>
            <button type="button" class="btn btn-kecil" id="fjg-hitung-narasi">⏱ Hitung Durasi dari Narasi</button>
          </div>
          <textarea id="fjg-narasi" class="textarea" rows="2" placeholder="Tulis narasi untuk foto ini agar durasinya pas...">${t(n.narasi)}</textarea>
        </div>

        <div class="bidang">
          <div style="display:flex; justify-content:space-between; align-items:center; gap:0.4rem;">
            <label class="label-bidang" for="fjg-efek">Efek Gerak (${v.length} pilihan)</label>
            <button type="button" class="btn btn-kecil" id="fjg-fav-efek">${r.has(n.efek)?`⭐ Favorit`:`☆ Favoritkan`}</button>
          </div>
          <div style="display:flex; gap:0.35rem; margin-bottom:0.35rem;">
            <input id="fjg-cari-efek" class="input" placeholder="Cari efek gerak..." value="${t(C.cariEfek)}" />
            <select id="fjg-kat-efek" class="select" style="width:auto;">
              <option value="Semua">Semua</option>
              <option value="Favorit">Favorit</option>
              ${[...new Set(v.map(e=>e.kategori||e.kelompok||`Gerak`))].map(e=>`<option value="${e}" ${C.filterKelompokEfek===e?`selected`:``}>${e}</option>`).join(``)}
            </select>
          </div>
          <select id="fjg-efek" class="select">
            ${s.map(e=>`<option value="${e.id}" ${n.efek===e.id?`selected`:``}>${e.nama} (${e.kategori||e.kelompok||`Gerak`})</option>`).join(``)}
          </select>
        </div>

        <div class="grid-2">
          <div class="bidang">
            <label class="label-bidang" for="fjg-transisi">Transisi (${y.length})</label>
            <select id="fjg-transisi" class="select">
              ${y.map(e=>`<option value="${e.id}" ${n.transisi===e.id?`selected`:``}>${e.nama}</option>`).join(``)}
            </select>
          </div>
          <div class="bidang">
            <label class="label-bidang" for="fjg-filter">Filter Warna (${b.length})</label>
            <select id="fjg-filter" class="select">
              ${b.map(e=>`<option value="${e.id}" ${n.filterId===e.id?`selected`:``}>${e.nama}</option>`).join(``)}
            </select>
          </div>
        </div>

        <div class="grid-2">
          <div class="bidang">
            <label class="label-bidang" for="fjg-bingkai">Bingkai & Latar (${x.length})</label>
            <select id="fjg-bingkai" class="select">
              ${x.map(e=>`<option value="${e.id}" ${n.bingkaiId===e.id?`selected`:``}>${e.nama}</option>`).join(``)}
            </select>
          </div>
          <div style="display:flex; align-items:flex-end; gap:0.4rem;">
            <button type="button" class="btn btn-kecil" id="fjg-stiker-btn">✨ Tambah Stiker Ikon</button>
            ${n.stikerSvg?`<button type="button" class="btn btn-kecil btn-bahaya" id="fjg-hapus-stiker">Hapus Stiker</button>`:``}
          </div>
        </div>
      </div>
    `,e.querySelector(`#fjg-dur`).addEventListener(`change`,e=>{n.durasi=Math.max(1,Number(e.target.value||4)),k(),O()}),e.querySelector(`#fjg-teks`).addEventListener(`input`,e=>{n.teks=e.target.value,O()}),e.querySelector(`#fjg-narasi`).addEventListener(`input`,e=>{n.narasi=e.target.value}),e.querySelector(`#fjg-hitung-narasi`).addEventListener(`click`,()=>{let t=n.narasi.trim().split(/\s+/).filter(Boolean).length;t?(n.durasi=Math.max(2,Math.round(t/2.2*2)/2),e.querySelector(`#fjg-dur`).value=String(n.durasi),k(),O(),c(`Durasi disesuaikan ke ${n.durasi} detik untuk ${t} kata.`,`sukses`)):c(`Isi teks narasi terlebih dahulu.`,`peringatan`)}),e.querySelector(`#fjg-cari-efek`).addEventListener(`input`,e=>{C.cariEfek=e.target.value.trim().toLowerCase(),A()}),e.querySelector(`#fjg-kat-efek`).addEventListener(`change`,e=>{C.filterKelompokEfek=e.target.value,A()}),e.querySelector(`#fjg-efek`).addEventListener(`change`,e=>{n.efek=e.target.value,O()}),e.querySelector(`#fjg-fav-efek`).addEventListener(`click`,()=>{o(`efek-gerak`,n.efek),A()}),e.querySelector(`#fjg-transisi`).addEventListener(`change`,e=>{n.transisi=e.target.value,O()}),e.querySelector(`#fjg-filter`).addEventListener(`change`,e=>{let t=b.find(t=>t.id===e.target.value);n.filterId=t?.id||`normal`;let r=t?.cssFilter||t?.css||``;n.filterCss=r===`none`?``:r,O()}),e.querySelector(`#fjg-bingkai`).addEventListener(`change`,e=>{let t=x.find(t=>t.id===e.target.value);n.bingkaiId=t?.id||`tanpa-bingkai`,n.warnaBingkai=t?.warnaLatar||t?.warna||`#1E1A17`,n.polaroid=n.bingkaiId.includes(`polaroid`),O()}),e.querySelector(`#fjg-stiker-btn`).addEventListener(`click`,()=>{a({tabAwal:`ikon`,onPilihIkon:e=>{let t=String(e.svg||``).replace(/^<svg[^>]*>/i,``).replace(/<\/svg>\s*$/i,``);n.stikerSvg=`<g style="color:${e.warnaDefault||`#E4572E`}; stroke:#2B2622;" stroke-width="2">${t}</g>`,A(),O()}})}),e.querySelector(`#fjg-hapus-stiker`)?.addEventListener(`click`,()=>{n.stikerSvg=``,A(),O()})};return u(h.querySelector(`#fjg-pemilih`),{multi:!0,label:`Tambahkan Satu atau Banyak Foto`,onPilih:e=>{let t=(Array.isArray(e)?e:[e]).map((e,t)=>E({...e,efek:v[(C.foto.length+t)%Math.max(1,v.length)]?.id||`gb-ken-masuk`}));C.foto.push(...t),C.foto.length===t.length&&(C.aktifIdx=0),k(),A(),O(),c(`${t.length} foto ditambahkan ke linimasa!`,`sukses`)}}),h.querySelector(`#fjg-kanvas`).addEventListener(`click`,e=>{let t=C.foto[C.aktifIdx];if(!t)return;let n=e.currentTarget.getBoundingClientRect();t.fokus={x:Math.round((e.clientX-n.left)/n.width*100),y:Math.round((e.clientY-n.top)/n.height*100)},O(),c(`Titik fokus diatur ke (${t.fokus.x}%, ${t.fokus.y}%).`)}),h.querySelector(`#fjg-rasio`).addEventListener(`change`,e=>{C.rasio=e.target.value,O()}),h.querySelector(`#fjg-scrubber`).addEventListener(`input`,e=>{C.waktuPlay=Number(e.target.value||0),O()}),h.querySelector(`#fjg-putar`).addEventListener(`click`,()=>{if(!C.foto.length)return;if(C.sedangPutar){clearInterval(w),C.sedangPutar=!1,h.querySelector(`#fjg-putar`).textContent=`▶ Putar`;return}C.sedangPutar=!0,h.querySelector(`#fjg-putar`).textContent=`⏸ Jeda`;let e=T();w=setInterval(()=>{C.waktuPlay+=.1,C.waktuPlay>=e&&(C.waktuPlay=0),O()},100)}),h.querySelector(`#fjg-template`).addEventListener(`change`,e=>{let t=S.find(t=>t.id===e.target.value);t&&C.foto.length&&(C.foto.forEach((e,n)=>{e.durasi=t.durasiPerFoto||3,e.efek=t.efekGerak||v[n*3%v.length]?.id||`gb-ken-masuk`,e.transisi=t.transisi||`pudar`;let r=b.find(e=>e.id===t.filterId);r&&(e.filterId=r.id,e.filterCss=r.cssFilter===`none`?``:r.cssFilter||``);let i=x.find(e=>e.id===t.bingkaiId);i&&(e.bingkaiId=i.id,e.warnaBingkai=i.warnaLatar||`#1E1A17`,e.polaroid=i.id.includes(`polaroid`))}),k(),A(),O(),c(`Template "${t.nama}" diterapkan ke seluruh foto!`,`sukses`))}),h.querySelector(`#fjg-cocok-bpm`).addEventListener(`click`,()=>{let e=Math.max(60,Math.min(180,Number(h.querySelector(`#fjg-bpm`).value||110))),t=Number((60/e*4).toFixed(2));C.foto.forEach(e=>{e.durasi=Math.max(1.5,t)}),k(),A(),O(),c(`Durasi disinkronkan ke ${t} dtk/foto (${e} BPM, 4 ketukan).`,`sukses`)}),h.querySelector(`#fjg-acak-semua`).addEventListener(`click`,()=>{C.foto.length?(C.foto.forEach(e=>{e.efek=v[Math.floor(Math.random()*v.length)]?.id||`gb-ken-masuk`,e.transisi=y[Math.floor(Math.random()*y.length)]?.id||`pudar`;let t=b[Math.floor(Math.random()*b.length)];t&&(e.filterId=t.id,e.filterCss=t.cssFilter===`none`?``:t.cssFilter||``)}),A(),O(),c(`Efek gerak & filter diacak!`,`sukses`)):c(`Tambahkan foto terlebih dahulu.`,`peringatan`)}),h.querySelector(`#fjg-proyek`).addEventListener(`change`,e=>{C.proyekId=e.target.value}),h.querySelector(`#fjg-pakai-proyek`).addEventListener(`click`,async()=>{if(!C.foto.length){c(`Tambahkan minimal 1 foto sebelum menyisipkan ke proyek.`,`peringatan`);return}let e={id:`sld_${Date.now().toString(36)}`,judul:`Slideshow ${C.foto.length} Foto`,foto:C.foto},{proyek:t}=await d({proyekId:C.proyekId,jenis:`slideshow`,item:e,judulScene:`Slideshow Foto Bergerak`,durasi:T(),narasi:C.foto.map(e=>e.narasi||e.teks).filter(Boolean).join(`. `)||`Cerita lewat rangkaian foto.`});c(`Disisipkan ke proyek "${t.judul}"!`,`sukses`)}),h.querySelector(`#fjg-simpan-aset`).addEventListener(`click`,async()=>{let e=C.foto[C.aktifIdx];e&&(await l({nama:`Foto Gerak - ${e.nama}`,dataUrl:e.dataUrl,jenis:`gambar`,koleksi:`Foto Jadi Gerak`,tag:[`foto-gerak`,e.efek],dibuatDariTool:`foto-jadi-gerak`}),c(`Foto disimpan ke Gudang Aset!`,`sukses`))}),h.querySelector(`#fjg-ekspor-video`).addEventListener(`click`,async()=>{if(!C.foto.length)c(`Tambahkan foto terlebih dahulu.`,`peringatan`);else{c(`Merender video Foto Jadi Gerak...`,`info`);try{let e=C.rasio===`1:1`?720:C.rasio===`16:9`?960:540,t=C.rasio===`1:1`?720:C.rasio===`16:9`?540:960,n=await f({durasi:Math.min(20,T()),fps:24,w:e,h:t,buatSvgPadaWaktu:e=>D(e)});p(n,`foto-jadi-gerak-${Date.now()}.webm`),c(`Video WebM berhasil diekspor!`,`sukses`)}catch(e){c(e.message,`galat`)}}}),n(h.querySelector(`#fjg-preset-panel`),{jenis:`foto-jadi-gerak`,ambilKonfig:()=>{let e=C.foto[C.aktifIdx];return e?{efek:e.efek,transisi:e.transisi,filterId:e.filterId,filterCss:e.filterCss,bingkaiId:e.bingkaiId}:{}},terapkanKonfig:e=>{let t=C.foto[C.aktifIdx];t&&e&&(Object.assign(t,e),A(),O())}}),k(),A(),O(),()=>clearInterval(w)}export{h as renderFotoJadiGerak};