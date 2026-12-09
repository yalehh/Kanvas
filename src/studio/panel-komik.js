import{P as e,Q as t,ct as n,f as r,ot as i,x as a}from"./core.js";import{i as o,n as s}from"./gambar.js";import{n as c}from"./ai.js";import{a as l,n as u,o as d,r as f,s as p,t as m}from"./ekspor-tool.js";async function h(h){let[g,_]=await Promise.all([n(),e()]),v=g.tataLetakKomik||[],y=g.balonKata||[],b=g.onomatope||[],x=g.gayaKomik||[],S=i(`katalog-tokoh`)?.slice(0,24)||[],C={layoutId:v[2]?.id||v[0]?.id||`km-1-penuh`,gayaId:x[0]?.id||`gk-garis-tebal`,latarHalaman:`#FFFDF7`,proyekId:_[0]?.id||``,panelAktif:0,sedangPutar:!1,waktuPlay:0,panel:[{latar:`#FEF3C7`,dialog:`Eh, kok videomu sepi penonton terus?`,balon:`bulat`,ekor:`bawah-kiri`,onomatope:`BOOM!`,tokohIdx:0,gambarUrl:``},{latar:`#E0F2FE`,dialog:`Kuncinya ada di 3 detik pertama yang bikin penasaran!`,balon:`teriak`,ekor:`bawah-kanan`,onomatope:`WUSH!`,tokohIdx:1,gambarUrl:``},{latar:`#DCFCE7`,dialog:`Langsung ubah naskahmu jadi komik bergerak ini.`,balon:`bulat`,ekor:`atas-kiri`,onomatope:`BOOM!`,tokohIdx:2,gambarUrl:``}]},w=null,T=(e=-1)=>{let n=v.find(e=>e.id===C.layoutId)||v[0],i=x.find(e=>e.id===C.gayaId)||x[0],a=Array.isArray(n?.panels)&&n.panels.length?n.panels:null,o=Math.min(6,Math.max(1,a?Math.max(a.length,C.panel.length):C.panel.length)),s=o>=4?2:1,c=Math.ceil(o/s),l=(360-12*(s+1))/s,u=(640-12*(c+1))/c,d=e>=0?Math.min(o-1,Math.floor(e/(o*2)*o)):-1;return`
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 360 640" width="100%" height="100%">
        <rect width="360" height="640" fill="${i?.latar||C.latarHalaman}"/>
        ${C.panel.slice(0,o).map((e,n)=>{let o=a&&a[n%a.length],c=n%s,f=Math.floor(n/s),p=o?Math.round(o.x/100*360):12+c*(l+12),m=o?Math.round(o.y/100*640):12+f*(u+12),h=o?Math.round(o.w/100*360):l,g=o?Math.round(o.h/100*640):u,_=o?.miring||0,v=d===n,y=S[e.tokohIdx%Math.max(1,S.length)],b=h<200?.52:.76,x=y?`<g transform="translate(${p+h*.5}, ${m+g*.72}) scale(${b})">${r(y,{ekspresi:n%2==0?`kaget`:`senang`,pose:`tunjuk`})}</g>`:``,C=h*.86,w=p+h*.07,T=m+10,E=String(e.ekor||``).includes(`kiri`)?`${w+26},${T+36} ${w+18},${T+36+12} ${w+38},${T+36}`:`${w+C-38},${T+36} ${w+C-18},${T+36+12} ${w+C-26},${T+36}`,D=e.balon===`kotak`?4:e.balon===`pikir`?18:14;return`
              <g transform="${_?`rotate(${_} ${p+h/2} ${m+g/2})`:``}">
                <rect x="${p}" y="${m}" width="${h}" height="${g}" rx="6" fill="${e.latar||`#FBF6EC`}" stroke="${v?`#E4572E`:i?.garis||`#2B2622`}" stroke-width="${v?4:i?.tebalGaris||3}"/>
                ${e.gambarUrl?`<image href="${e.gambarUrl}" x="${p+2}" y="${m+2}" width="${h-4}" height="${g-4}" preserveAspectRatio="xMidYMid slice"/>`:x}
                ${e.dialog?`<g>
                        <rect x="${w}" y="${T}" width="${C}" height="36" rx="${D}" fill="#FFFFFF" stroke="#2B2622" stroke-width="2" ${e.balon===`pikir`?`stroke-dasharray="4 3"`:``}/>
                        <polygon points="${E}" fill="#FFFFFF" stroke="#2B2622" stroke-width="1.5"/>
                        <text x="${p+h/2}" y="${T+22}" text-anchor="middle" font-size="${h<200?9:11.5}" font-weight="700" fill="#2B2622">${t(e.dialog.slice(0,32))}</text>
                      </g>`:``}
                ${e.onomatope?`<text x="${p+h-10}" y="${m+g-12}" text-anchor="end" font-size="${h<200?13:18}" font-weight="900" fill="#E4572E" stroke="#FFFFFF" stroke-width="0.7">${t(e.onomatope)}</text>`:``}
              </g>
            `}).join(``)}
      </svg>
    `};h.innerHTML=`
    <div style="display:flex; flex-direction:column; gap:1rem;">
      ${m()}
      <div class="grid-2" style="align-items:start;">
        <div class="kartu" style="display:flex; flex-direction:column; gap:0.75rem;">
          <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:0.4rem;">
            <h3>Pratinjau Panel Komik</h3>
            <button type="button" class="btn btn-utama btn-kecil" id="komik-putar">▶ Putar Sorot Panel</button>
          </div>
          <div id="komik-kanvas" style="max-width:300px; width:100%; margin:0 auto; aspect-ratio:9/16; border:2px solid var(--warna-garis); border-radius:12px; overflow:hidden;"></div>
          <div style="display:flex; gap:0.4rem; flex-wrap:wrap; justify-content:center;">
            <button type="button" class="btn btn-kecil" id="komik-dl-png">⬇ PNG</button>
            <button type="button" class="btn btn-kecil" id="komik-dl-pdf">⬇ PDF Cetak</button>
            <button type="button" class="btn btn-sekunder btn-kecil" id="komik-dl-webm">⬇ Video WebM</button>
            <button type="button" class="btn btn-kecil" id="komik-simpan-aset">💾 Simpan Aset</button>
          </div>
        </div>

        <div class="kartu" style="display:flex; flex-direction:column; gap:0.8rem;">
          <h3>Pengaturan Halaman & Panel</h3>

          <div class="grid-2">
            <div class="bidang">
              <label class="label-bidang" for="komik-layout">Tata Letak (${v.length})</label>
              <select id="komik-layout" class="select">
                ${v.map(e=>`<option value="${e.id}" ${C.layoutId===e.id?`selected`:``}>${e.nama} (${e.panels?.length||1} panel)</option>`).join(``)}
              </select>
            </div>
            <div class="bidang">
              <label class="label-bidang" for="komik-gaya">Gaya Gambar (${x.length})</label>
              <select id="komik-gaya" class="select">
                ${x.map(e=>`<option value="${e.id}" ${C.gayaId===e.id?`selected`:``}>${e.nama}</option>`).join(``)}
              </select>
            </div>
          </div>

          <div class="bidang" style="border:1.5px solid var(--warna-garis); border-radius:10px; padding:0.65rem; background:var(--warna-permukaan-2);">
            <label class="label-bidang" for="komik-ai-teks">Ubah Naskah Jadi Panel Komik (AI / Mode Demo)</label>
            <textarea id="komik-ai-teks" class="textarea" rows="2" placeholder="Tempel dialog atau cerita per baris..."></textarea>
            <button type="button" class="btn btn-kecil btn-sorot" id="komik-ai-btn" style="margin-top:0.4rem; align-self:flex-start;">✨ Bagi ke Panel Otomatis</button>
          </div>

          <div style="display:flex; justify-content:space-between; align-items:center;">
            <div id="komik-tab-panel" style="display:flex; gap:0.35rem; flex-wrap:wrap;"></div>
            <button type="button" class="btn btn-kecil" id="komik-tambah-panel">+ Panel</button>
          </div>

          <div id="komik-editor-panel"></div>

          <div style="display:flex; gap:0.45rem; flex-wrap:wrap; border-top:2px solid var(--warna-garis); padding-top:0.75rem;">
            <select id="komik-proyek" class="select" style="flex:1;">
              <option value="">(Buat Proyek Baru)</option>
              ${_.map(e=>`<option value="${e.id}" ${C.proyekId===e.id?`selected`:``}>${t(e.judul)}</option>`).join(``)}
            </select>
            <button type="button" class="btn btn-utama btn-kecil" id="komik-pakai-proyek">✓ Pakai di Proyek</button>
          </div>
        </div>
      </div>
    </div>
  `;let E=()=>{h.querySelector(`#komik-kanvas`).innerHTML=T(C.sedangPutar?C.waktuPlay:-1)},D=()=>{let e=h.querySelector(`#komik-tab-panel`);e.innerHTML=C.panel.map((e,t)=>`<button type="button" class="chip ${t===C.panelAktif?`aktif`:``}" data-kp-tab="${t}">Panel ${t+1}</button>`).join(``),e.querySelectorAll(`[data-kp-tab]`).forEach(e=>{e.addEventListener(`click`,()=>{C.panelAktif=Number(e.dataset.kpTab),D()})});let n=C.panel[C.panelAktif]||C.panel[0],r=h.querySelector(`#komik-editor-panel`);r.innerHTML=`
      <div style="display:flex; flex-direction:column; gap:0.65rem;">
        <div class="bidang">
          <label class="label-bidang" for="kp-dialog">Dialog Balon Kata</label>
          <input id="kp-dialog" class="input" value="${t(n.dialog)}" />
        </div>
        <div class="grid-3">
          <div class="bidang">
            <label class="label-bidang" for="kp-balon">Bentuk Balon (${y.length})</label>
            <select id="kp-balon" class="select">
              ${y.map(e=>`<option value="${e.bentuk}" ${n.balon===e.bentuk?`selected`:``}>${e.nama}</option>`).join(``)}
            </select>
          </div>
          <div class="bidang">
            <label class="label-bidang" for="kp-ekor">Arah Ekor Balon</label>
            <select id="kp-ekor" class="select">
              <option value="bawah-kiri" ${n.ekor===`bawah-kiri`?`selected`:``}>Bawah Kiri</option>
              <option value="bawah-kanan" ${n.ekor===`bawah-kanan`?`selected`:``}>Bawah Kanan</option>
              <option value="atas-kiri" ${n.ekor===`atas-kiri`?`selected`:``}>Atas Kiri</option>
            </select>
          </div>
          <div class="bidang">
            <label class="label-bidang" for="kp-onoma">Onomatope (${b.length})</label>
            <select id="kp-onoma" class="select">
              <option value="">(Tanpa Efek Teks)</option>
              ${b.map(e=>`<option value="${e.teks}" ${n.onomatope===e.teks?`selected`:``}>${e.teks} (${e.kategori||e.nuansa||`Efek`})</option>`).join(``)}
            </select>
          </div>
        </div>
        <div class="grid-2">
          <div class="bidang">
            <label class="label-bidang" for="kp-tokoh">Tokoh Panel (Katalog)</label>
            <select id="kp-tokoh" class="select">
              ${S.map((e,r)=>`<option value="${r}" ${n.tokohIdx===r?`selected`:``}>${t(e.nama)} (${e.peran})</option>`).join(``)}
            </select>
          </div>
          <div class="bidang">
            <label class="label-bidang" for="kp-latar">Warna Panel</label>
            <input id="kp-latar" type="color" class="input" value="${n.latar||`#FEF3C7`}" style="height:40px; padding:2px;" />
          </div>
        </div>
        <div id="kp-foto-panel"></div>
      </div>
    `,r.querySelector(`#kp-dialog`).addEventListener(`input`,e=>{n.dialog=e.target.value,E()}),r.querySelector(`#kp-balon`).addEventListener(`change`,e=>{n.balon=e.target.value,E()}),r.querySelector(`#kp-ekor`).addEventListener(`change`,e=>{n.ekor=e.target.value,E()}),r.querySelector(`#kp-onoma`).addEventListener(`change`,e=>{n.onomatope=e.target.value,E()}),r.querySelector(`#kp-tokoh`).addEventListener(`change`,e=>{n.tokohIdx=Number(e.target.value),n.gambarUrl=``,E()}),r.querySelector(`#kp-latar`).addEventListener(`input`,e=>{n.latar=e.target.value,E()}),s(r.querySelector(`#kp-foto-panel`),{multi:!1,bolehContoh:!1,label:`Atau Pakai Foto/Potongan Sendiri di Panel Ini`,onPilih:e=>{n.gambarUrl=e.dataUrl,E()}})};return h.querySelector(`#komik-layout`).addEventListener(`change`,e=>{C.layoutId=e.target.value;let t=v.find(e=>e.id===C.layoutId);for(;C.panel.length<Math.min(6,t?.panels?.length||3);)C.panel.push({latar:`#FBF6EC`,dialog:`Lanjutan panel ${C.panel.length+1}`,balon:`bulat`,ekor:`bawah-kiri`,onomatope:``,tokohIdx:C.panel.length,gambarUrl:``});D(),E()}),h.querySelector(`#komik-gaya`).addEventListener(`change`,e=>{C.gayaId=e.target.value,E()}),h.querySelector(`#komik-tambah-panel`).addEventListener(`click`,()=>{C.panel.length>=6?a(`Maksimal 6 panel per halaman komik.`,`peringatan`):(C.panel.push({latar:`#FBF6EC`,dialog:`Dialog panel baru...`,balon:`bulat`,ekor:`bawah-kiri`,onomatope:`KLIK!`,tokohIdx:C.panel.length,gambarUrl:``}),C.panelAktif=C.panel.length-1,D(),E())}),h.querySelector(`#komik-ai-btn`).addEventListener(`click`,async()=>{let e=h.querySelector(`#komik-ai-teks`).value.trim(),t=(await c({sistem:`Bagi naskah menjadi 3-6 panel komik singkat dalam JSON {"panel":[{"dialog","onomatope"}]}.`,pengguna:e||`Tips membuat konten komik pendek`,format:`panel-komik`,konteks:{naskah:e,topik:`konten video pendek`}})).data?.panel||[];t.length&&(C.panel=t.map((e,t)=>({latar:[`#FEF3C7`,`#E0F2FE`,`#DCFCE7`,`#FFE4E6`][t%4],dialog:e.dialog||``,balon:t===1?`teriak`:`bulat`,ekor:t%2==0?`bawah-kiri`:`bawah-kanan`,onomatope:e.onomatope||``,tokohIdx:t,gambarUrl:``})),C.panelAktif=0,D(),E(),a(`Naskah berhasil dibagi menjadi panel komik!`,`sukses`))}),h.querySelector(`#komik-putar`).addEventListener(`click`,()=>{if(C.sedangPutar){clearInterval(w),C.sedangPutar=!1,h.querySelector(`#komik-putar`).textContent=`▶ Putar Sorot Panel`,E();return}C.sedangPutar=!0,h.querySelector(`#komik-putar`).textContent=`⏸ Hentikan`;let e=Math.max(2,C.panel.length*2);w=setInterval(()=>{C.waktuPlay=(C.waktuPlay+.25)%e,E()},250)}),h.querySelector(`#komik-dl-png`).addEventListener(`click`,async()=>{let e=await l(T(-1),1080,1920,`image/png`);p(e,`panel-komik-${Date.now()}.png`)}),h.querySelector(`#komik-dl-pdf`).addEventListener(`click`,async()=>{let e=await u([T(-1)],720,1280);p(e,`panel-komik-${Date.now()}.pdf`),a(`Berkas PDF siap cetak diunduh!`,`sukses`)}),h.querySelector(`#komik-dl-webm`).addEventListener(`click`,async()=>{a(`Merender video Panel Komik...`,`info`);try{let e=Math.max(3,C.panel.length*1.5),t=await f({durasi:e,fps:24,w:540,h:960,buatSvgPadaWaktu:e=>T(e)});p(t,`panel-komik-${Date.now()}.webm`),a(`Video Panel Komik diekspor!`,`sukses`)}catch(e){a(e.message,`galat`)}}),h.querySelector(`#komik-simpan-aset`).addEventListener(`click`,async()=>{await o({nama:`Halaman Komik (${C.panel.length} Panel)`,svg:T(-1),jenis:`gambar`,koleksi:`Panel Komik`,tag:[`komik`],dibuatDariTool:`panel-komik`}),a(`Halaman komik disimpan ke Gudang Aset!`,`sukses`)}),h.querySelector(`#komik-proyek`).addEventListener(`change`,e=>{C.proyekId=e.target.value}),h.querySelector(`#komik-pakai-proyek`).addEventListener(`click`,async()=>{let e={id:`kmk_${Date.now().toString(36)}`,latar:C.latarHalaman,panel:C.panel},{proyek:t}=await d({proyekId:C.proyekId,jenis:`komik`,item:e,judulScene:`Adegan Panel Komik`,durasi:Math.max(4,C.panel.length*2),narasi:C.panel.map(e=>e.dialog).filter(Boolean).join(`. `)});a(`Panel Komik disisipkan ke "${t.judul}"!`,`sukses`)}),D(),E(),()=>clearInterval(w)}export{h as renderPanelKomik};