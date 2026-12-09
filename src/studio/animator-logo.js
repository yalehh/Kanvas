import{P as e,Q as t,ct as n,o as r,t as i,x as a}from"./core.js";import{i as o,n as s}from"./gambar.js";import{E as c}from"./mesin.js";import{i as l,o as u,r as d,s as f,t as p}from"./ekspor-tool.js";async function m(m){let[h,g,_]=await Promise.all([n(),e(),i()]),v=h.animasiLogoMasuk||[],y=h.animasiLogoKeluar||[],b=h.latarLogo||[],x=h.fontPustaka||[],S={namaMerek:_?.nama||`Kanvas Cerita`,tagline:_?.tagline||`Studio Konten Lokal`,gambarUrl:_?.logoDataUrl||``,animasiMasuk:v[0]?.id||`alm-stroke-draw`,animasiKeluar:y[0]?.id||`alk-pudar`,latarId:b[1]?.id||b[0]?.id||`llg-krem-hangat`,latarWarna:b[1]?.warna&&b[1]?.warna!==`transparent`?b[1].warna:`#1E1A17`,warnaAksen:_?.warnaUtama||`#E4572E`,warnaTeks:b[1]?.warna===`#FBF6EC`?`#2B2622`:`#FBF6EC`,font:_?.fontJudul||`Bricolage Grotesque`,durasi:3,sfxId:`ui-pop`,proyekId:g[0]?.id||``,waktuPlay:1.5,sedangPutar:!1},C=null,w=(e,n=S.durasi,r=!1)=>{let i=Math.max(0,Math.min(1,e/Math.max(1,n))),a=Math.min(1,i/.35),o=i>.78?(i-.78)/.22:0,s=1-(1-a)**3,c=1,l=0,u=0,d=1-o,f=0;S.animasiMasuk.includes(`pantul`)||S.animasiMasuk.includes(`bounce`)?c=.35+s*.65+(a<1?Math.sin(a*Math.PI*2.5)*.1:0):S.animasiMasuk.includes(`stroke`)||S.animasiMasuk.includes(`coret`)||S.animasiMasuk.includes(`gores`)?f=(1-s)*320:S.animasiMasuk.includes(`flip`)?c=.2+Math.abs(Math.cos((1-s)*Math.PI*.5))*.8:S.animasiMasuk.includes(`jatuh`)||S.animasiMasuk.includes(`geser`)?l=(1-s)*-90:S.animasiMasuk.includes(`putar`)?(u=(1-s)*-180,c=.4+s*.6):S.animasiMasuk.includes(`glitch`)?l=a<.8?Math.sin(e*45)*4:0:(d*=s,c=.7+s*.3);let p=r||S.latarId===`llg-transparan`||S.latarWarna===`transparent`?`none`:S.latarWarna,m=t(S.namaMerek||`Merek`),h=t(S.tagline||``);return`
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 360 360" width="100%" height="100%">
        ${p===`none`?``:`<rect width="360" height="360" fill="${p}"/>`}
        <g opacity="${d.toFixed(2)}" transform="translate(180, ${180+l}) rotate(${u.toFixed(1)}) scale(${c.toFixed(3)})">
          ${S.gambarUrl?`<image href="${S.gambarUrl}" x="-82" y="-102" width="164" height="164" preserveAspectRatio="xMidYMid meet"/>`:`<rect x="-64" y="-92" width="128" height="128" rx="24" fill="${S.warnaAksen}" stroke="#F6C85F" stroke-width="5" stroke-dasharray="320" stroke-dashoffset="${f.toFixed(1)}"/>
                 <text x="0" y="-12" text-anchor="middle" font-family="${S.font}, sans-serif" font-size="44" font-weight="900" fill="#FFFFFF">${m.slice(0,2).toUpperCase()}</text>`}
          <text x="0" y="74" text-anchor="middle" font-family="${S.font}, sans-serif" font-size="24" font-weight="800" fill="${S.warnaTeks}">${m}</text>
          ${h?`<text x="0" y="100" text-anchor="middle" font-family="${S.font}, sans-serif" font-size="13" font-weight="600" fill="${S.warnaAksen}">${h}</text>`:``}
        </g>
      </svg>
    `};m.innerHTML=`
    <div style="display:flex; flex-direction:column; gap:1rem;">
      ${p()}
      <div class="grid-2" style="align-items:start;">
        <div class="kartu" style="display:flex; flex-direction:column; gap:0.75rem;">
          <div style="display:flex; justify-content:space-between; align-items:center;">
            <h3>Pratinjau Intro / Outro Logo</h3>
            <button type="button" class="btn btn-utama btn-kecil" id="logo-putar">▶ Putar + SFX</button>
          </div>
          <div id="logo-kanvas" style="max-width:300px; width:100%; aspect-ratio:1/1; margin:0 auto; border:2px solid var(--warna-garis); border-radius:12px; overflow:hidden; background-image:conic-gradient(#eee 90deg,#ccc 90deg 180deg,#eee 180deg 270deg,#ccc 270deg); background-size:20px 20px;"></div>
          <input id="logo-scrub" type="range" min="0" max="3" step="0.1" value="1.5" />
          <div style="display:flex; gap:0.4rem; flex-wrap:wrap; justify-content:center;">
            <button type="button" class="btn btn-sekunder btn-kecil" id="logo-dl-webm">⬇ Video WebM</button>
            <button type="button" class="btn btn-kecil" id="logo-dl-zip">⬇ Keyframe PNG Transparan (.zip)</button>
            <button type="button" class="btn btn-kecil" id="logo-simpan-aset">💾 Simpan Aset Logo</button>
          </div>
          <p class="teks-sekunder" style="font-size:0.74rem; text-align:center;">Pastikan logo yang dianimasikan merupakan milik Anda atau berlisensi resmi.</p>
        </div>

        <div class="kartu" style="display:flex; flex-direction:column; gap:0.75rem;">
          <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:0.4rem;">
            <h3>Pengaturan Animasi Merek</h3>
            ${_?`<button type="button" class="btn btn-kecil btn-sorot" id="logo-sync-brand">🎨 Pakai Brand Kit (${t(_.nama)})</button>`:``}
          </div>

          <div id="logo-pemilih"></div>

          <div class="grid-2">
            <div class="bidang">
              <label class="label-bidang" for="logo-nama">Nama Merek / Kanal</label>
              <input id="logo-nama" class="input" value="${t(S.namaMerek)}" />
            </div>
            <div class="bidang">
              <label class="label-bidang" for="logo-tag">Tagline Pendek</label>
              <input id="logo-tag" class="input" value="${t(S.tagline)}" />
            </div>
          </div>

          <div class="grid-2">
            <div class="bidang">
              <label class="label-bidang" for="logo-masuk">Animasi Masuk (${v.length})</label>
              <select id="logo-masuk" class="select">
                ${v.map(e=>`<option value="${e.id}" ${S.animasiMasuk===e.id?`selected`:``}>${e.nama}</option>`).join(``)}
              </select>
            </div>
            <div class="bidang">
              <label class="label-bidang" for="logo-keluar">Animasi Keluar / Loop (${y.length})</label>
              <select id="logo-keluar" class="select">
                ${y.map(e=>`<option value="${e.id}" ${S.animasiKeluar===e.id?`selected`:``}>${e.nama}</option>`).join(``)}
              </select>
            </div>
          </div>

          <div class="grid-3">
            <div class="bidang">
              <label class="label-bidang" for="logo-latar">Latar (${b.length})</label>
              <select id="logo-latar" class="select">
                ${b.map(e=>`<option value="${e.id}" ${S.latarId===e.id?`selected`:``}>${e.nama}</option>`).join(``)}
              </select>
            </div>
            <div class="bidang">
              <label class="label-bidang" for="logo-font">Font Merek</label>
              <select id="logo-font" class="select">
                ${x.slice(0,15).map(e=>`<option value="${e.keluarga||e.nama}" ${S.font===(e.keluarga||e.nama)?`selected`:``}>${e.nama}</option>`).join(``)}
              </select>
            </div>
            <div class="bidang">
              <label class="label-bidang" for="logo-dur">Durasi (2–10 dtk)</label>
              <input id="logo-dur" type="number" class="input" min="2" max="10" step="0.5" value="${S.durasi}" />
            </div>
          </div>

          <div class="grid-3">
            <div class="bidang">
              <label class="label-bidang" for="logo-aksen">Warna Aksen</label>
              <input id="logo-aksen" type="color" class="input" value="${S.warnaAksen}" style="height:40px; padding:2px;" />
            </div>
            <div class="bidang">
              <label class="label-bidang" for="logo-teks-clr">Warna Teks</label>
              <input id="logo-teks-clr" type="color" class="input" value="${S.warnaTeks}" style="height:40px; padding:2px;" />
            </div>
            <div class="bidang">
              <label class="label-bidang" for="logo-sfx">Efek Suara Pendamping</label>
              <select id="logo-sfx" class="select">
                <option value="ui-pop">Pop Ringan</option>
                <option value="ui-ding">Ding Cerah</option>
                <option value="transisi-whoosh">Whoosh Halus</option>
                <option value="menang-fanfare">Fanfare Singkat</option>
              </select>
            </div>
          </div>

          <div style="display:flex; gap:0.45rem; flex-wrap:wrap; border-top:2px solid var(--warna-garis); padding-top:0.75rem;">
            <select id="logo-proyek" class="select" style="flex:1;">
              <option value="">(Buat Proyek Baru)</option>
              ${g.map(e=>`<option value="${e.id}" ${S.proyekId===e.id?`selected`:``}>${t(e.judul)}</option>`).join(``)}
            </select>
            <button type="button" class="btn btn-utama btn-kecil" id="logo-pakai-proyek">✓ Tambah Jadi Intro/Outro Scene</button>
          </div>
        </div>
      </div>
    </div>
  `;let T=()=>{m.querySelector(`#logo-kanvas`).innerHTML=w(S.waktuPlay,S.durasi);let e=m.querySelector(`#logo-scrub`);e.max=String(S.durasi),e.value=String(Math.min(S.durasi,S.waktuPlay))};return s(m.querySelector(`#logo-pemilih`),{multi:!1,bolehContoh:!1,label:`Unggah Logo (SVG / PNG Transparan / JPG) — Opsional`,onPilih:e=>{S.gambarUrl=e.dataUrl,T()}}),m.querySelector(`#logo-sync-brand`)?.addEventListener(`click`,()=>{_&&(S.namaMerek=_.nama,S.warnaAksen=_.warnaUtama||`#E4572E`,_.logoDataUrl&&(S.gambarUrl=_.logoDataUrl),m.querySelector(`#logo-nama`).value=S.namaMerek,m.querySelector(`#logo-aksen`).value=S.warnaAksen,T(),a(`Warna & identitas Brand Kit diterapkan!`,`sukses`))}),m.querySelector(`#logo-nama`).addEventListener(`input`,e=>{S.namaMerek=e.target.value,T()}),m.querySelector(`#logo-tag`).addEventListener(`input`,e=>{S.tagline=e.target.value,T()}),m.querySelector(`#logo-masuk`).addEventListener(`change`,e=>{S.animasiMasuk=e.target.value,S.waktuPlay=.6,T()}),m.querySelector(`#logo-keluar`).addEventListener(`change`,e=>{S.animasiKeluar=e.target.value,T()}),m.querySelector(`#logo-latar`).addEventListener(`change`,e=>{let t=b.find(t=>t.id===e.target.value);S.latarId=t?.id||`llg-krem-hangat`,S.latarWarna=t?.warna||`#1E1A17`,T()}),m.querySelector(`#logo-font`).addEventListener(`change`,e=>{S.font=e.target.value,r(S.font),T()}),m.querySelector(`#logo-dur`).addEventListener(`change`,e=>{S.durasi=Math.max(2,Math.min(10,Number(e.target.value||3))),T()}),m.querySelector(`#logo-aksen`).addEventListener(`input`,e=>{S.warnaAksen=e.target.value,T()}),m.querySelector(`#logo-teks-clr`).addEventListener(`input`,e=>{S.warnaTeks=e.target.value,T()}),m.querySelector(`#logo-sfx`).addEventListener(`change`,e=>{S.sfxId=e.target.value}),m.querySelector(`#logo-scrub`).addEventListener(`input`,e=>{S.waktuPlay=Number(e.target.value),T()}),m.querySelector(`#logo-putar`).addEventListener(`click`,()=>{if(S.sedangPutar)clearInterval(C),S.sedangPutar=!1,m.querySelector(`#logo-putar`).textContent=`▶ Putar + SFX`;else{S.waktuPlay=0,S.sedangPutar=!0,m.querySelector(`#logo-putar`).textContent=`⏸ Jeda`;try{let e=window.AudioContext||window.webkitAudioContext;if(e){let t=new e,n=t.createBufferSource();n.buffer=c(t,S.sfxId),n.connect(t.destination),n.start(),setTimeout(()=>t.close().catch(()=>{}),2500)}}catch{}C=setInterval(()=>{S.waktuPlay+=.08,S.waktuPlay>=S.durasi&&(S.waktuPlay=0),T()},80)}}),m.querySelector(`#logo-dl-webm`).addEventListener(`click`,async()=>{a(`Merender video logo...`,`info`);try{let e=await d({durasi:S.durasi,fps:24,w:720,h:720,buatSvgPadaWaktu:e=>w(e,S.durasi,!1)});f(e,`logo-anim-${Date.now()}.webm`),a(`Video logo WebM berhasil diekspor!`,`sukses`)}catch(e){a(e.message,`galat`)}}),m.querySelector(`#logo-dl-zip`).addEventListener(`click`,async()=>{let e=[.1,.25,.4,.65,.9,1].map(e=>w(e*S.durasi,S.durasi,!0)),t=await l(e,`logo-keyframe-transparan`,720,720);f(t,`logo-keyframe-png-${Date.now()}.zip`),a(`ZIP keyframe PNG transparan diunduh!`,`sukses`)}),m.querySelector(`#logo-simpan-aset`).addEventListener(`click`,async()=>{await o({nama:`Logo ${S.namaMerek}`,svg:w(S.durasi*.5,S.durasi,!0),dataUrl:S.gambarUrl||null,jenis:`logo`,koleksi:`Logo & Merek`,tag:[`logo`,S.animasiMasuk],dibuatDariTool:`animator-logo`}),a(`Logo disimpan ke Gudang Aset!`,`sukses`)}),m.querySelector(`#logo-proyek`).addEventListener(`change`,e=>{S.proyekId=e.target.value}),m.querySelector(`#logo-pakai-proyek`).addEventListener(`click`,async()=>{let e={id:`lgo_${Date.now().toString(36)}`,namaMerek:S.namaMerek,tagline:S.tagline,gambarUrl:S.gambarUrl,animasiMasuk:S.animasiMasuk,latarWarna:S.latarId===`llg-transparan`||S.latarWarna===`transparent`?`#1E1A17`:S.latarWarna,warnaAksen:S.warnaAksen,warnaTeks:S.warnaTeks},{proyek:t}=await u({proyekId:S.proyekId,jenis:`logo`,item:e,judulScene:`Intro/Outro ${S.namaMerek}`,durasi:S.durasi,narasi:`${S.namaMerek} — ${S.tagline}`});a(`Animasi logo disisipkan ke "${t.judul}"!`,`sukses`)}),T(),()=>clearInterval(C)}export{m as renderAnimatorLogo};