import{A as e,B as t,D as n,E as r,I as i,L as a,N as o,O as s,P as c,R as l,S as u,T as d,_ as f,d as p,h as m,k as h,n as g,p as _,v,w as y,y as b,z as x}from"./mesin.js";import{n as S}from"./ai.js";import{H as C,P as w,X as T,it as E,j as D,x as O,y as k}from"./core.js";import{t as A}from"./model.js";function j(e,t){let n=URL.createObjectURL(e),r=document.createElement(`a`);r.href=n,r.download=t,r.click(),setTimeout(()=>URL.revokeObjectURL(n),1e3)}async function M({jenis:e,nama:t,asetId:n,sfxId:r,trackId:i}){let a=await w();if(!a.length){O(`Buat proyek terlebih dahulu agar bisa memasang audio.`,`galat`);return}let o=document.createElement(`div`);o.style.display=`flex`,o.style.flexDirection=`column`,o.style.gap=`0.55rem`,o.innerHTML=a.slice(0,6).map(e=>`<button type="button" class="btn" data-pid="${e.id}" style="justify-content:space-between;"><span>${e.judul}</span><span>Pasang →</span></button>`).join(``);let s=k({judul:`Pasang ${t||`Audio`} ke Proyek`,isiNode:o,lebarMaks:460});o.querySelectorAll(`[data-pid]`).forEach(t=>{t.addEventListener(`click`,async()=>{let o=a.find(e=>e.id===t.dataset.pid);o&&(e===`musik`?o.audio.musik={...o.audio.musik||{},trackId:i||o.audio.musik?.trackId,uploadId:n||null}:e===`sfx`?o.audio.efek.push({id:D(`ef`),sfxId:r,waktu:.5,volume:.85}):e===`rekaman`&&o.scenes[0]&&(o.scenes[0].audio={...o.scenes[0].audio||{},sumber:`rekaman`,rekamanId:n}),o.timeline=A(o),await C(o),s(),O(`Berhasil dipasang ke "${o.judul}"!`,`sukses`))})})}function N(D,k){if(k===`ruang-rekam-suara`){let e=null,t=null,n=null,r=0;D.innerHTML=`
      <div class="grid-2" style="align-items:start;">
        <div class="kartu" style="display:flex; flex-direction:column; gap:0.9rem;">
          <h3>Studio Rekaman Suara Lokal</h3>
          <p class="teks-sekunder" style="font-size:0.875rem;">Rekam narasi suaramu langsung di browser tanpa unggah ke server. Hitung mundur 3 detik sebelum merekam.</p>

          <div class="bidang">
            <label class="label-bidang" for="rekam-nama">Nama Rekaman</label>
            <input id="rekam-nama" class="input" value="Rekaman Narasi Baru" />
          </div>

          <div class="bidang">
            <label class="label-bidang" for="rekam-naskah-baca">Contekan Naskah Saat Membaca</label>
            <textarea id="rekam-naskah-baca" class="textarea" rows="3" placeholder="Tulis atau tempel naskah untuk dibaca saat merekam..."></textarea>
          </div>

          <div>
            <div style="display:flex; justify-content:space-between; font-size:0.8rem; margin-bottom:0.25rem;">
              <span>Meter Kekuatan Suara</span>
              <span id="rekam-status" class="mono">Siap merekam</span>
            </div>
            <div style="height:14px; border:2px solid var(--warna-garis); border-radius:99px; overflow:hidden; background:var(--warna-permukaan-2);">
              <div id="rekam-meter-bar" style="height:100%; width:0%; background:var(--warna-aksen-2); transition:width 60ms;"></div>
            </div>
          </div>

          <div style="display:flex; gap:0.5rem; flex-wrap:wrap;">
            <button type="button" class="btn btn-utama" id="btn-mulai-rekam">🎙️ Mulai Rekam (Hitung 3s)</button>
            <button type="button" class="btn btn-bahaya" id="btn-henti-rekam" disabled>⏹ Hentikan</button>
            <button type="button" class="btn btn-kecil" id="btn-buat-contoh-rekam">✨ Buat Sampel Audio Demo</button>
          </div>
        </div>

        <div class="kartu" style="display:flex; flex-direction:column; gap:0.85rem;">
          <h3>Hasil & Penyimpanan</h3>
          <div id="rekam-hasil-wadah" class="keadaan-kosong" style="padding:1.5rem;">
            <p class="teks-sekunder">Belum ada rekaman sesi ini. Klik "Mulai Rekam" atau buat sampel audio demo.</p>
          </div>
          <div style="border-top:1px solid var(--warna-garis-halus); padding-top:0.75rem;">
            <strong style="font-size:0.88rem;">Daftar Rekaman Tersimpan di Gudang Aset</strong>
            <div id="rekam-aset-list" style="margin-top:0.5rem; display:flex; flex-direction:column; gap:0.4rem;"></div>
          </div>
        </div>
      </div>
    `;let i=D.querySelector(`#rekam-meter-bar`),a=D.querySelector(`#rekam-status`),o=D.querySelector(`#btn-mulai-rekam`),s=D.querySelector(`#btn-henti-rekam`),c=D.querySelector(`#rekam-hasil-wadah`),l=D.querySelector(`#rekam-aset-list`),u=async()=>{let e=(await T(`aset`)).filter(e=>e.jenis===`audio`);l.innerHTML=e.length?e.slice(-6).reverse().map(e=>`<div style="display:flex; justify-content:space-between; align-items:center; font-size:0.82rem; padding:0.4rem 0.6rem; border:1px solid var(--warna-garis); border-radius:8px;">
                <span>🎙️ ${e.nama} (${Math.round((e.ukuran||0)/1024)} KB)</span>
                <button type="button" class="btn btn-kecil" data-pasang-rek="${e.id}" data-nama-rek="${e.nama}">Pakai</button>
              </div>`).join(``):`<span class="teks-sekunder" style="font-size:0.82rem;">Belum ada rekaman tersimpan.</span>`,l.querySelectorAll(`[data-pasang-rek]`).forEach(e=>{e.addEventListener(`click`,()=>M({jenis:`rekaman`,nama:e.dataset.namaRek,asetId:e.dataset.pasangRek}))})},d=(e,r)=>{t=e,n&&URL.revokeObjectURL(n),n=URL.createObjectURL(e),c.className=``,c.style=`display:flex; flex-direction:column; gap:0.65rem;`,c.innerHTML=`
        <strong>${r}</strong>
        <audio controls src="${n}" style="width:100%;"></audio>
        <div style="display:flex; gap:0.45rem; flex-wrap:wrap;">
          <button type="button" class="btn btn-utama btn-kecil" id="btn-simpan-rek">💾 Simpan ke Gudang Aset</button>
          <button type="button" class="btn btn-sekunder btn-kecil" id="btn-unduh-rek">⬇ Unduh Audio</button>
        </div>
      `,c.querySelector(`#btn-simpan-rek`).addEventListener(`click`,async()=>{let e=D.querySelector(`#rekam-nama`).value.trim()||`Rekaman Narasi`,n=`rek_${Date.now().toString(36)}`;await E(`aset`,{id:n,jenis:`audio`,nama:e,data:await t.arrayBuffer(),ukuran:t.size}),O(`Rekaman disimpan ke Gudang Aset!`,`sukses`),u()}),c.querySelector(`#btn-unduh-rek`).addEventListener(`click`,()=>{j(t,`${g(D.querySelector(`#rekam-nama`).value)}.wav`)})};return o.addEventListener(`click`,async()=>{o.disabled=!0;for(let e=3;e>=1;e--)a.textContent=`Mulai dalam ${e}...`,await new Promise(e=>setTimeout(e,700));try{a.textContent=`Merekam...`,s.disabled=!1,e=await v(e=>{r=Math.min(100,Math.round(e*220)),i.style.width=`${r}%`})}catch(e){a.textContent=`Mikrofon tidak tersedia`,o.disabled=!1,s.disabled=!0,O(e.message,`galat`)}}),s.addEventListener(`click`,async()=>{if(!e)return;let t=await e.hentikan();e=null,s.disabled=!0,o.disabled=!1,i.style.width=`0%`,a.textContent=`Selesai merekam`,d(t,`Rekaman Suara Baru`)}),D.querySelector(`#btn-buat-contoh-rekam`).addEventListener(`click`,async()=>{let e=new(window.OfflineAudioContext||window.webkitOfflineAudioContext)(1,132300,44100),t=m(e,3,`narator-hangat`),n=e.createBufferSource();n.buffer=t,n.connect(e.destination),n.start();let r=await e.startRendering(),i=p(r);d(i,`Sampel Narasi Sintetis (3 detik WAV)`),a.textContent=`Sampel siap`}),u(),()=>{n&&URL.revokeObjectURL(n)}}if(k===`pembersih-audio`){let e=null,t=null,n=null;D.innerHTML=`
      <div class="grid-2" style="align-items:start;">
        <div class="kartu" style="display:flex; flex-direction:column; gap:0.85rem;">
          <h3>Pembersih & Perapi Audio</h3>
          <p class="teks-sekunder" style="font-size:0.85rem;">Kurangi dengung frekuensi rendah, ratakan kekerasan suara (normalisasi), dan potong hening berlebih secara lokal.</p>

          <div class="bidang">
            <label class="label-bidang" for="bersih-file">Unggah Berkas Audio (WAV/MP3/WebM)</label>
            <input id="bersih-file" class="input" type="file" accept="audio/*" />
          </div>
          <button type="button" class="btn btn-kecil" id="btn-sampel-kotor">🧪 Muat Contoh Audio Bernoise</button>

          <label style="display:flex; align-items:center; gap:0.5rem; font-weight:700; font-size:0.875rem;">
            <input type="checkbox" id="chk-highpass" checked /> Pangkas Dengung Bawah (High-pass 85 Hz)
          </label>
          <label style="display:flex; align-items:center; gap:0.5rem; font-weight:700; font-size:0.875rem;">
            <input type="checkbox" id="chk-normal" checked /> Normalisasi Puncak (-1 dB)
          </label>
          <label style="display:flex; align-items:center; gap:0.5rem; font-weight:700; font-size:0.875rem;">
            <input type="checkbox" id="chk-trim" checked /> Potong Hening Awal & Akhir
          </label>

          <button type="button" class="btn btn-utama" id="btn-proses-bersih" disabled>✨ Bersihkan Audio</button>
        </div>

        <div class="kartu" style="display:flex; flex-direction:column; gap:0.85rem;">
          <h3>Gelombang & Hasil</h3>
          <div id="wadah-wave-bersih" style="display:flex; align-items:flex-end; gap:3px; height:80px; padding:0.5rem; border:2px solid var(--warna-garis); border-radius:10px; background:var(--warna-permukaan-2);">
            <span class="teks-sekunder" style="font-size:0.82rem; margin:auto;">Muat berkas audio untuk melihat gelombang.</span>
          </div>
          <div id="wadah-hasil-bersih"></div>
        </div>
      </div>
    `;let r=e=>{let t=s(e,40);D.querySelector(`#wadah-wave-bersih`).innerHTML=t.map(e=>`<div style="flex:1; height:${Math.max(8,e*100)}%; background:var(--warna-aksen-2); border-radius:3px;"></div>`).join(``),D.querySelector(`#btn-proses-bersih`).disabled=!1};return D.querySelector(`#bersih-file`).addEventListener(`change`,async t=>{let n=t.target.files?.[0];n&&(e=await _().decodeAudioData(await n.arrayBuffer()),r(e))}),D.querySelector(`#btn-sampel-kotor`).addEventListener(`click`,()=>{let t=_(),n=t.sampleRate,i=t.createBuffer(1,n*3,n),a=i.getChannelData(0);for(let e=0;e<a.length;e++){let t=e/n,r=t>.4&&t<2.5?Math.sin(2*Math.PI*190*t)*.25:0,i=Math.sin(2*Math.PI*50*t)*.08+(Math.random()*2-1)*.02;a[e]=r+i}e=i,r(i),O(`Contoh audio dengan dengung 50Hz dimuat.`)}),D.querySelector(`#btn-proses-bersih`).addEventListener(`click`,async()=>{if(!e)return;let i=D.querySelector(`#chk-highpass`).checked,a=D.querySelector(`#chk-normal`).checked,o=D.querySelector(`#chk-trim`).checked,s=e.sampleRate,c=new(window.OfflineAudioContext||window.webkitOfflineAudioContext)(1,e.length,s),l=c.createBufferSource();if(l.buffer=e,i){let e=c.createBiquadFilter();e.type=`highpass`,e.frequency.value=85,l.connect(e),e.connect(c.destination)}else l.connect(c.destination);l.start();let u=(await c.startRendering()).getChannelData(0);if(o){let e=0,t=u.length-1;for(;e<t&&Math.abs(u[e])<.03;)e++;for(;t>e&&Math.abs(u[t])<.03;)t--;u=u.slice(Math.max(0,e-800),Math.min(u.length,t+800))}if(a){let e=.001;for(let t=0;t<u.length;t++)e=Math.max(e,Math.abs(u[t]));let t=.89/e;for(let e=0;e<u.length;e++)u[e]*=t}let d=c.createBuffer(1,Math.max(1e3,u.length),s);d.copyToChannel(u,0),t=d,r(t);let f=p(t);n&&URL.revokeObjectURL(n),n=URL.createObjectURL(f);let m=D.querySelector(`#wadah-hasil-bersih`);m.innerHTML=`
        <strong>Audio Sudah Dibersihkan (${t.duration.toFixed(2)}s)</strong>
        <audio controls src="${n}" style="width:100%; margin:0.5rem 0;"></audio>
        <div style="display:flex; gap:0.5rem;">
          <button type="button" class="btn btn-utama btn-kecil" id="dl-wav-bersih">⬇ Unduh .WAV</button>
          <button type="button" class="btn btn-sekunder btn-kecil" id="sv-aset-bersih">💾 Simpan ke Aset</button>
        </div>
      `,m.querySelector(`#dl-wav-bersih`).addEventListener(`click`,()=>j(f,`audio-bersih.wav`)),m.querySelector(`#sv-aset-bersih`).addEventListener(`click`,async()=>{await E(`aset`,{id:`rek_${Date.now().toString(36)}`,jenis:`audio`,nama:`Audio Dibersihkan`,data:await f.arrayBuffer(),ukuran:f.size}),O(`Audio bersih disimpan ke Gudang Aset!`,`sukses`)})}),()=>{n&&URL.revokeObjectURL(n)}}if(k===`gudang-efek-suara`){let e=`Semua`,t=``,n=1,i=1;D.innerHTML=`
      <div class="kartu" style="margin-bottom:1.25rem; display:flex; flex-direction:column; gap:0.75rem;">
        <div class="grid-3">
          <div class="bidang">
            <label class="label-bidang" for="sfx-cari">Cari 84 Efek Suara</label>
            <input id="sfx-cari" class="input" type="search" placeholder="Ketik: boing, hujan, laser, klik..." />
          </div>
          <div class="bidang">
            <label class="label-bidang" for="sfx-kelompok">Kategori</label>
            <select id="sfx-kelompok" class="select">
              ${d.map(e=>`<option value="${e}">${e}</option>`).join(``)}
            </select>
          </div>
          <div class="bidang">
            <label class="label-bidang">Nada (<span id="sfx-pitch-val">1.0</span>x) & Durasi (<span id="sfx-dur-val">1.0</span>x)</label>
            <div style="display:flex; gap:0.4rem;">
              <input id="sfx-pitch" type="range" min="0.5" max="1.8" step="0.1" value="1" style="flex:1;" />
              <input id="sfx-dur" type="range" min="0.5" max="2" step="0.1" value="1" style="flex:1;" />
            </div>
          </div>
        </div>
      </div>
      <div id="grid-sfx" class="grid-3"></div>
    `;let a=()=>{let a=t.trim().toLowerCase(),o=y.filter(t=>(e===`Semua`||t.kelompok===e)&&(!a||t.nama.toLowerCase().includes(a)||t.kelompok.toLowerCase().includes(a))),s=D.querySelector(`#grid-sfx`);s.innerHTML=o.map(e=>`
        <article class="kartu" style="padding:0.9rem; display:flex; flex-direction:column; gap:0.5rem;">
          <div class="meta-teks"><span>${e.kelompok}</span><span>${e.durasiDefault}s</span></div>
          <strong>${e.nama}</strong>
          <div style="display:flex; gap:0.4rem; margin-top:auto;">
            <button type="button" class="btn btn-kecil" data-sfx-main="${e.id}">▶ Putar</button>
            <button type="button" class="btn btn-kecil btn-utama" data-sfx-pakai="${e.id}">+ Pasang</button>
          </div>
        </article>
      `).join(``),s.querySelectorAll(`[data-sfx-main]`).forEach(e=>{e.addEventListener(`click`,()=>{let t=y.find(t=>t.id===e.dataset.sfxMain),a=_();if(!a||!t)return;let o=a.createBufferSource();o.buffer=r(a,t.id,{pitch:n,durasi:t.durasiDefault*i}),o.connect(a.destination),o.start()})}),s.querySelectorAll(`[data-sfx-pakai]`).forEach(e=>{e.addEventListener(`click`,()=>{M({jenis:`sfx`,nama:y.find(t=>t.id===e.dataset.sfxPakai)?.nama,sfxId:e.dataset.sfxPakai})})})};D.querySelector(`#sfx-cari`).addEventListener(`input`,e=>{t=e.target.value,a()}),D.querySelector(`#sfx-kelompok`).addEventListener(`change`,t=>{e=t.target.value,a()}),D.querySelector(`#sfx-pitch`).addEventListener(`input`,e=>{n=Number(e.target.value),D.querySelector(`#sfx-pitch-val`).textContent=n.toFixed(1)}),D.querySelector(`#sfx-dur`).addEventListener(`input`,e=>{i=Number(e.target.value),D.querySelector(`#sfx-dur-val`).textContent=i.toFixed(1)}),a();return}if(k===`pencampur-musik`){let t=`Semua`,r=h[0],i=r.bpm,a=0,o=null;D.innerHTML=`
      <div class="grid-2" style="align-items:start;">
        <div class="kartu" style="display:flex; flex-direction:column; gap:0.75rem;">
          <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:0.5rem;">
            <h3>104 Musik Prosedural</h3>
            <label class="btn btn-kecil" style="cursor:pointer;">
              📁 Unggah Audio Sendiri
              <input id="musik-upload-input" type="file" accept="audio/*" hidden />
            </label>
          </div>
          <select id="musik-mood-sel" class="select">
            ${e.map(e=>`<option value="${e}">${e}</option>`).join(``)}
          </select>
          <div id="daftar-musik-list" style="display:flex; flex-direction:column; gap:0.4rem; max-height:380px; overflow-y:auto;"></div>
        </div>

        <div class="kartu" id="panel-editor-musik" style="display:flex; flex-direction:column; gap:0.85rem;"></div>
      </div>
    `;let c=()=>{if(o){try{o.stop()}catch{}o=null}},l=()=>{let e=h.filter(e=>t===`Semua`||e.mood===t),n=D.querySelector(`#daftar-musik-list`);n.innerHTML=e.map(e=>`
        <button type="button" class="btn ${r.id===e.id?`btn-sorot`:``}" data-pilih-track="${e.id}" style="justify-content:space-between;">
          <span>${e.nama}</span>
          <span class="mono" style="font-size:0.76rem;">${e.bpm} BPM · ${e.skala}</span>
        </button>
      `).join(``),n.querySelectorAll(`[data-pilih-track]`).forEach(e=>{e.addEventListener(`click`,()=>{r=h.find(t=>t.id===e.dataset.pilihTrack)||h[0],i=r.bpm,l(),u()})})},u=()=>{let e=D.querySelector(`#panel-editor-musik`);e.innerHTML=`
        <div>
          <span class="badge-aktif">${r.mood}</span>
          <h3 style="margin-top:0.4rem;">${r.nama}</h3>
          <p class="teks-sekunder mono" style="font-size:0.8rem;">Tangga Nada: ${r.skala} · Instrumen: ${r.instrumen}</p>
        </div>

        <div class="bidang">
          <label class="label-bidang">Tempo BPM: <span id="val-bpm">${i}</span></label>
          <input id="sl-bpm" type="range" min="60" max="155" value="${i}" />
        </div>
        <div class="bidang">
          <label class="label-bidang">Geser Kunci Nada (Semitone): <span id="val-kunci">${a}</span></label>
          <input id="sl-kunci" type="range" min="-6" max="6" value="${a}" />
        </div>

        <div id="wave-musik" style="display:flex; align-items:flex-end; gap:3px; height:64px; padding:0.4rem; border:2px solid var(--warna-garis); border-radius:10px; background:var(--warna-permukaan-2);"></div>

        <div style="display:flex; gap:0.5rem; flex-wrap:wrap;">
          <button type="button" class="btn btn-utama" id="btn-main-musik">▶ Putar 8 Detik</button>
          <button type="button" class="btn" id="btn-stop-musik">⏹ Henti</button>
          <button type="button" class="btn btn-sekunder" id="btn-pakai-musik">+ Pasang ke Proyek</button>
          <button type="button" class="btn" id="btn-unduh-musik">⬇ Unduh .WAV</button>
        </div>
      `;let t=()=>{let t=_();if(!t)return;let o=n(t,r.id,8,{bpm:i,kunciNada:a}),c=s(o,36);e.querySelector(`#wave-musik`).innerHTML=c.map(e=>`<div style="flex:1; height:${Math.max(10,e*100)}%; background:var(--warna-aksen); border-radius:3px;"></div>`).join(``)};t(),e.querySelector(`#sl-bpm`).addEventListener(`input`,n=>{i=Number(n.target.value),e.querySelector(`#val-bpm`).textContent=i,t()}),e.querySelector(`#sl-kunci`).addEventListener(`input`,n=>{a=Number(n.target.value),e.querySelector(`#val-kunci`).textContent=a,t()}),e.querySelector(`#btn-main-musik`).addEventListener(`click`,()=>{c();let e=_();if(!e)return;let t=e.createBufferSource();t.buffer=n(e,r.id,8,{bpm:i,kunciNada:a}),t.connect(e.destination),t.start(),o=t}),e.querySelector(`#btn-stop-musik`).addEventListener(`click`,c),e.querySelector(`#btn-pakai-musik`).addEventListener(`click`,()=>{M({jenis:`musik`,nama:r.nama,trackId:r.id})}),e.querySelector(`#btn-unduh-musik`).addEventListener(`click`,async()=>{let e=new(window.OfflineAudioContext||window.webkitOfflineAudioContext)(1,441e3,44100),t=n(e,r.id,10,{bpm:i,kunciNada:a});j(p(t),`${r.id}.wav`)})};return D.querySelector(`#musik-mood-sel`).addEventListener(`change`,e=>{t=e.target.value,l()}),D.querySelector(`#musik-upload-input`).addEventListener(`change`,async e=>{let t=e.target.files?.[0];if(!t)return;let n=`mus_${Date.now().toString(36)}`;await E(`aset`,{id:n,jenis:`audio`,nama:t.name,data:await t.arrayBuffer(),ukuran:t.size}),O(`"${t.name}" disimpan ke Gudang Aset!`,`sukses`),M({jenis:`musik`,nama:t.name,asetId:n})}),l(),u(),c}if(k===`penerjemah-dubbing`){D.innerHTML=`
      <div class="kartu" style="display:flex; flex-direction:column; gap:1rem;">
        <h3>Penerjemah Naskah & Dubbing</h3>
        <div class="grid-2">
          <div class="bidang">
            <label class="label-bidang" for="dub-proyek">Muat Narasi dari Proyek (Opsional)</label>
            <select id="dub-proyek" class="select"><option value="">-- Ketik manual di bawah --</option></select>
          </div>
          <div class="bidang">
            <label class="label-bidang" for="dub-bahasa">Bahasa / Gaya Target</label>
            <select id="dub-bahasa" class="select">
              <option value="Inggris">Bahasa Inggris (English)</option>
              <option value="Basa Jawa">Basa Jawa (Ngoko Alus)</option>
              <option value="Basa Sunda">Basa Sunda</option>
              <option value="Bahasa Baku">Bahasa Indonesia Baku</option>
              <option value="Bahasa Santai">Bahasa Indonesia Santai</option>
            </select>
          </div>
        </div>

        <div class="grid-2">
          <div class="bidang">
            <label class="label-bidang" for="dub-sumber">Teks Narasi Asli (per baris = per adegan)</label>
            <textarea id="dub-sumber" class="textarea" rows="6" placeholder="Tulis kalimat narasi di sini..."></textarea>
          </div>
          <div class="bidang">
            <label class="label-bidang" for="dub-hasil">Hasil Terjemahan</label>
            <textarea id="dub-hasil" class="textarea" rows="6" placeholder="Hasil terjemahan akan muncul di sini..."></textarea>
          </div>
        </div>

        <div style="display:flex; gap:0.5rem; flex-wrap:wrap;">
          <button type="button" class="btn btn-utama" id="btn-terjemahkan">🌐 Terjemahkan Narasi</button>
          <button type="button" class="btn" id="btn-dengar-dub">▶ Pratinjau Suara Hasil</button>
          <button type="button" class="btn btn-sekunder" id="btn-terapkan-dub" disabled>Simpan Terjemahan ke Proyek</button>
        </div>
      </div>
    `;let e=[],t=null;return w().then(t=>{e=t;let n=D.querySelector(`#dub-proyek`);t.forEach(e=>{let t=document.createElement(`option`);t.value=e.id,t.textContent=e.judul,n.appendChild(t)})}),D.querySelector(`#dub-proyek`).addEventListener(`change`,n=>{t=e.find(e=>e.id===n.target.value)||null,t?(D.querySelector(`#dub-sumber`).value=t.scenes.map(e=>e.narasi).join(`
`),D.querySelector(`#btn-terapkan-dub`).disabled=!1):D.querySelector(`#btn-terapkan-dub`).disabled=!0}),D.querySelector(`#btn-terjemahkan`).addEventListener(`click`,async()=>{let e=D.querySelector(`#dub-sumber`).value.split(`
`).filter(e=>e.trim());if(!e.length){O(`Isi teks narasi terlebih dahulu.`,`galat`);return}let n=D.querySelector(`#dub-bahasa`).value,r=await S({sistem:`Kamu penerjemah naskah video pendek yang menjaga ritme bicara alami.`,pengguna:`Terjemahkan baris berikut ke ${n}: ${JSON.stringify(e)}`,format:`terjemahan`,konteks:{bahasaTarget:n,scenes:e.map((e,n)=>({id:t?.scenes?.[n]?.id||`s_${n}`,narasi:e}))}});D.querySelector(`#dub-hasil`).value=(r.data?.terjemahan||[]).map(e=>e.teks).join(`
`),O(`Terjemahan selesai dibuat!`,`sukses`)}),D.querySelector(`#btn-dengar-dub`).addEventListener(`click`,()=>{let e=D.querySelector(`#dub-hasil`).value||D.querySelector(`#dub-sumber`).value;b(u(e),{presetId:`narator-hangat`})}),D.querySelector(`#btn-terapkan-dub`).addEventListener(`click`,async()=>{if(!t)return;let e=D.querySelector(`#dub-hasil`).value.split(`
`);t.scenes.forEach((t,n)=>{e[n]?.trim()&&(t.narasi=e[n].trim())}),t.timeline=A(t),await C(t),O(`Narasi "${t.judul}" diperbarui!`,`sukses`)}),f}if(k===`meja-subtitle`){let e=`Semua`,n=o[0],r=`bawah`,i=!0,a=`Jangan lewatkan trik hemat waktu 30% ini!`;D.innerHTML=`
      <div class="grid-2" style="align-items:start;">
        <div class="kartu" style="display:flex; flex-direction:column; gap:0.75rem;">
          <h3>52 Gaya Subtitle Siap Pakai</h3>
          <select id="sub-kelompok" class="select">
            ${c.map(e=>`<option value="${e}">${e}</option>`).join(``)}
          </select>
          <div class="bidang">
            <label class="label-bidang" for="sub-teks-contoh">Teks Pratinjau</label>
            <input id="sub-teks-contoh" class="input" value="${a}" />
          </div>
          <div class="grid-2">
            <div class="bidang">
              <label class="label-bidang" for="sub-posisi">Posisi</label>
              <select id="sub-posisi" class="select">
                <option value="bawah" selected>Bawah</option>
                <option value="tengah">Tengah</option>
                <option value="atas">Atas</option>
              </select>
            </div>
            <label style="display:flex; align-items:center; gap:0.4rem; margin-top:1.4rem; font-size:0.84rem; font-weight:700;">
              <input type="checkbox" id="sub-zona" checked /> Tampilkan Zona Aman
            </label>
          </div>
          <div id="daftar-gaya-sub" style="display:grid; grid-template-columns:repeat(auto-fill, minmax(150px, 1fr)); gap:0.5rem; max-height:320px; overflow-y:auto;"></div>
        </div>

        <div class="kartu" style="display:flex; flex-direction:column; align-items:center; gap:0.85rem;">
          <h3>Pratinjau 9:16</h3>
          <div id="kanvas-meja-sub" style="position:relative; width:270px; height:480px; border:2px solid var(--warna-garis); border-radius:14px; overflow:hidden; background:linear-gradient(160deg, #1F7A8C, #2B2622); display:flex; flex-direction:column; align-items:center; justify-content:flex-end; padding:1rem;"></div>
          <button type="button" class="btn btn-utama" id="btn-terapkan-gaya-sub">Pasang Gaya ke Proyek</button>
        </div>
      </div>
    `;let s=()=>{let e=D.querySelector(`#kanvas-meja-sub`),o=r===`atas`?`flex-start`:r===`tengah`?`center`:`flex-end`;e.style.justifyContent=o;let s=(t(a,0,4,4)[0]?.kataList||[]).map(e=>`<span style="color:${e.kunci?n.warnaKunci:n.warnaTeks};">${e.kata}</span>`).join(` `);e.innerHTML=`
        ${i?`<div style="position:absolute; inset:0; pointer-events:none;">
                <div style="position:absolute; right:8px; bottom:90px; width:36px; height:160px; border:1px dashed rgba(255,255,255,0.55); border-radius:8px; display:flex; align-items:center; justify-content:center; color:#fff; font-size:0.65rem; writing-mode:vertical-rl;">Ikon Sosial</div>
                <div style="position:absolute; left:10px; right:10px; bottom:10px; height:52px; border:1px dashed rgba(255,255,255,0.55); border-radius:8px; color:rgba(255,255,255,0.8); font-size:0.68rem; display:flex; align-items:center; justify-content:center;">Zona Caption Platform</div>
              </div>`:``}
        <div style="margin:${r===`bawah`?`0 0 72px 0`:r===`atas`?`40px 0 0 0`:`0`}; padding:0.45rem 0.75rem; border-radius:10px; background:${n.warnaLatar}; font-family:'${n.font}', sans-serif; font-weight:${n.tebal}; font-size:1.15rem; text-align:center; text-shadow:${n.warnaGaris===`transparent`?`none`:`0 2px 0 ${n.warnaGaris}`}; max-width:92%; z-index:2;">
          ${s}
        </div>
      `},l=()=>{let t=o.filter(t=>e===`Semua`||t.kelompok===e),r=D.querySelector(`#daftar-gaya-sub`);r.innerHTML=t.map(e=>`
        <button type="button" class="btn btn-kecil ${n.id===e.id?`btn-sorot`:``}" data-gaya-sub="${e.id}" style="flex-direction:column; align-items:flex-start; text-align:left;">
          <span style="font-size:0.78rem;">${e.nama}</span>
          <span class="teks-sekunder" style="font-size:0.68rem;">${e.font} · ${e.kelompok}</span>
        </button>
      `).join(``),r.querySelectorAll(`[data-gaya-sub]`).forEach(e=>{e.addEventListener(`click`,()=>{n=o.find(t=>t.id===e.dataset.gayaSub)||o[0],l(),s()})})};D.querySelector(`#sub-kelompok`).addEventListener(`change`,t=>{e=t.target.value,l()}),D.querySelector(`#sub-teks-contoh`).addEventListener(`input`,e=>{a=e.target.value,s()}),D.querySelector(`#sub-posisi`).addEventListener(`change`,e=>{r=e.target.value,s()}),D.querySelector(`#sub-zona`).addEventListener(`change`,e=>{i=e.target.checked,s()}),D.querySelector(`#btn-terapkan-gaya-sub`).addEventListener(`click`,async()=>{let e=await w();if(!e.length){O(`Buat proyek terlebih dahulu untuk memasang gaya subtitle.`,`galat`);return}let t=e[0];t.subtitle.gayaDefault=n.id,t.subtitle.posisi=r,await C(t),O(`Gaya "${n.nama}" dipasang ke "${t.judul}"!`,`sukses`)}),l(),s();return}if(k===`editor-srt`){let e=[{mulai:0,selesai:2.5,teks:`Tahukah kamu kebiasaan kecil ini sangat membantu?`},{mulai:2.5,selesai:5.5,teks:`Cukup siapkan catatan harian selama 5 menit setiap pagi.`}];D.innerHTML=`
      <div class="kartu" style="display:flex; flex-direction:column; gap:0.9rem;">
        <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:0.5rem;">
          <h3>Editor Subtitle SRT & VTT</h3>
          <div style="display:flex; gap:0.4rem; flex-wrap:wrap;">
            <label class="btn btn-kecil" style="cursor:pointer;">
              📂 Impor .SRT / .VTT
              <input id="srt-impor-file" type="file" accept=".srt,.vtt,.txt" hidden />
            </label>
            <button type="button" class="btn btn-kecil" id="srt-muat-proyek">📥 Muat dari Proyek Terakhir</button>
            <button type="button" class="btn btn-kecil" id="srt-geser-maju">+0.5s Semua</button>
            <button type="button" class="btn btn-kecil" id="srt-geser-mundur">-0.5s Semua</button>
          </div>
        </div>

        <div id="srt-tabel-wadah" style="display:flex; flex-direction:column; gap:0.5rem;"></div>

        <div style="display:flex; gap:0.5rem; flex-wrap:wrap;">
          <button type="button" class="btn btn-kecil" id="srt-tambah-baris">+ Tambah Segmen</button>
          <button type="button" class="btn btn-utama btn-kecil" id="srt-ekspor-srt">⬇ Unduh .SRT</button>
          <button type="button" class="btn btn-sekunder btn-kecil" id="srt-ekspor-vtt">⬇ Unduh .VTT</button>
        </div>
      </div>
    `;let t=()=>{let n=D.querySelector(`#srt-tabel-wadah`);n.innerHTML=e.map((e,t)=>`
        <div style="display:grid; grid-template-columns:80px 80px 1fr auto; gap:0.45rem; align-items:center;">
          <input type="number" step="0.1" min="0" class="input" data-srt-mulai="${t}" value="${e.mulai.toFixed(1)}" aria-label="Waktu mulai baris ${t+1}" />
          <input type="number" step="0.1" min="0" class="input" data-srt-selesai="${t}" value="${e.selesai.toFixed(1)}" aria-label="Waktu selesai baris ${t+1}" />
          <input type="text" class="input" data-srt-teks="${t}" value="${e.teks.replace(/"/g,``)}" aria-label="Teks subtitle baris ${t+1}" />
          <button type="button" class="btn btn-kecil btn-bahaya" data-srt-hapus="${t}" aria-label="Hapus baris">✕</button>
        </div>
      `).join(``),n.querySelectorAll(`[data-srt-mulai]`).forEach(t=>t.addEventListener(`change`,n=>{e[Number(t.dataset.srtMulai)].mulai=Math.max(0,Number(n.target.value))})),n.querySelectorAll(`[data-srt-selesai]`).forEach(t=>t.addEventListener(`change`,n=>{e[Number(t.dataset.srtSelesai)].selesai=Math.max(0,Number(n.target.value))})),n.querySelectorAll(`[data-srt-teks]`).forEach(t=>t.addEventListener(`input`,n=>{e[Number(t.dataset.srtTeks)].teks=n.target.value})),n.querySelectorAll(`[data-srt-hapus]`).forEach(n=>n.addEventListener(`click`,()=>{e.splice(Number(n.dataset.srtHapus),1),t()}))};D.querySelector(`#srt-impor-file`).addEventListener(`change`,async n=>{let r=n.target.files?.[0];if(!r)return;let i=x(await r.text());i.length&&(e=i,t(),O(`${i.length} segmen berhasil dimuat!`,`sukses`))}),D.querySelector(`#srt-muat-proyek`).addEventListener(`click`,async()=>{let n=await w();if(!n.length)return O(`Belum ada proyek.`,`galat`);e=l(n[0]).map(e=>({mulai:e.mulai,selesai:e.selesai,teks:e.teks})),t(),O(`Dimuat dari "${n[0].judul}"!`)}),D.querySelector(`#srt-geser-maju`).addEventListener(`click`,()=>{e=e.map(e=>({...e,mulai:e.mulai+.5,selesai:e.selesai+.5})),t()}),D.querySelector(`#srt-geser-mundur`).addEventListener(`click`,()=>{e=e.map(e=>({...e,mulai:Math.max(0,e.mulai-.5),selesai:Math.max(.2,e.selesai-.5)})),t()}),D.querySelector(`#srt-tambah-baris`).addEventListener(`click`,()=>{let n=e[e.length-1]?.selesai||0;e.push({mulai:n,selesai:n+2.5,teks:`Teks baru`}),t()}),D.querySelector(`#srt-ekspor-srt`).addEventListener(`click`,()=>{j(new Blob([i(e)],{type:`text/plain;charset=utf-8`}),`subtitle.srt`)}),D.querySelector(`#srt-ekspor-vtt`).addEventListener(`click`,()=>{j(new Blob([a(e)],{type:`text/vtt;charset=utf-8`}),`subtitle.vtt`)}),t();return}let N=[`Pagi datang membawa cahaya baru`,`Langkah kecil menuju mimpi besar`,`Jangan ragu melangkah hari ini`,`Cerita kita baru saja dimulai`],P=[],F=0;D.innerHTML=`
    <div class="grid-2" style="align-items:start;">
      <div class="kartu" style="display:flex; flex-direction:column; gap:0.85rem;">
        <h3>Editor Video Lirik</h3>
        <div class="bidang">
          <label class="label-bidang" for="lirik-input">Daftar Baris Lirik (1 baris per segmen)</label>
          <textarea id="lirik-input" class="textarea" rows="6">${N.join(`
`)}</textarea>
        </div>
        <div style="display:flex; gap:0.5rem; flex-wrap:wrap;">
          <button type="button" class="btn btn-utama" id="btn-mulai-ketuk">⏱️ Mulai Sinkronisasi Ketuk</button>
          <button type="button" class="btn btn-sorot" id="btn-tandai-baris" disabled>👇 Tandai Baris Berikutnya</button>
        </div>
      </div>

      <div class="kartu" style="display:flex; flex-direction:column; gap:0.85rem;">
        <h3>Hasil Timing Lirik</h3>
        <div id="lirik-preview" style="display:flex; flex-direction:column; gap:0.35rem; max-height:260px; overflow-y:auto;"></div>
        <button type="button" class="btn btn-sekunder btn-kecil" id="btn-ekspor-lirik-srt" disabled>⬇ Unduh Lirik .SRT</button>
      </div>
    </div>
  `;let I=()=>{let e=D.querySelector(`#lirik-preview`);e.innerHTML=N.map((e,t)=>{let n=P[t];return`<div style="padding:0.4rem 0.6rem; border:1px solid var(--warna-garis); border-radius:8px; font-size:0.84rem; background:${n?`var(--warna-sorot)`:`var(--warna-permukaan-2)`};">
          <span class="mono" style="font-size:0.75rem;">${n?`${n.mulai.toFixed(1)}s–${n.selesai.toFixed(1)}s`:`Belum ditandai`}</span> · <strong>${e}</strong>
        </div>`}).join(``),D.querySelector(`#btn-ekspor-lirik-srt`).disabled=P.length===0};D.querySelector(`#btn-mulai-ketuk`).addEventListener(`click`,()=>{N=D.querySelector(`#lirik-input`).value.split(`
`).map(e=>e.trim()).filter(Boolean),P=[],F=performance.now(),D.querySelector(`#btn-tandai-baris`).disabled=!1,O(`Klik "Tandai Baris Berikutnya" mengikuti irama!`),I()}),D.querySelector(`#btn-tandai-baris`).addEventListener(`click`,()=>{let e=P.length;if(e>=N.length)return;let t=(performance.now()-F)/1e3,n=e===0?0:P[e-1].selesai;P.push({mulai:n,selesai:Math.max(n+1.2,t),teks:N[e]}),P.length>=N.length&&(D.querySelector(`#btn-tandai-baris`).disabled=!0,O(`Semua baris lirik selesai ditandai!`,`sukses`)),I()}),D.querySelector(`#btn-ekspor-lirik-srt`).addEventListener(`click`,()=>{j(new Blob([i(P)],{type:`text/plain;charset=utf-8`}),`video-lirik.srt`)}),I()}export{N as renderToolSuaraSubtitle};