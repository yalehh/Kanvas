import{H as e,M as t,N as n,P as r,Q as i,ot as a,x as o}from"./core.js";import{n as s}from"./ai.js";import{a as c,n as l,x as u}from"./mesin.js";function d(e,t,n=`text/plain;charset=utf-8`){let r=URL.createObjectURL(new Blob([e],{type:n})),i=document.createElement(`a`);i.href=r,i.download=t,i.click(),setTimeout(()=>URL.revokeObjectURL(r),1e3)}async function f(p,m){let h=await r(),g=h[0]||null,_=async(e=`Naskah Video Pendek`)=>g||(g=await t({judul:e}),h.unshift(g),g);if(m===`papan-cerita`){let t=await _(`Papan Cerita Baru`),r=()=>{p.innerHTML=`
        <div class="kartu" style="display:flex; flex-direction:column; gap:1rem;">
          <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:0.5rem;">
            <div>
              <h3>Papan Cerita Interaktif</h3>
              <p class="teks-sekunder" style="font-size:0.84rem;">Total durasi: <strong>${(t.scenes||[]).reduce((e,t)=>e+Math.max(1,Number(t.durasi||5)),0)} detik</strong> (${t.scenes.length} adegan)</p>
            </div>
            <div style="display:flex; gap:0.4rem; flex-wrap:wrap;">
              <select id="pc-proyek" class="select" style="width:auto;">
                ${h.map(e=>`<option value="${e.id}" ${e.id===t.id?`selected`:``}>${i(e.judul)}</option>`).join(``)}
              </select>
              <button type="button" class="btn btn-kecil btn-sorot" id="pc-tambah">+ Tambah Kartu</button>
              <button type="button" class="btn btn-utama btn-kecil" id="pc-simpan">💾 Simpan ke Proyek</button>
            </div>
          </div>

          <div style="display:grid; grid-template-columns:repeat(auto-fill, minmax(240px, 1fr)); gap:0.75rem;">
            ${t.scenes.map((e,n)=>`
              <div class="kartu" style="padding:0.8rem; display:flex; flex-direction:column; gap:0.45rem; background:var(--warna-permukaan-2);">
                <div style="display:flex; justify-content:space-between; align-items:center;">
                  <strong>#${n+1} · ${i(e.judul)}</strong>
                  <div style="display:flex; gap:0.2rem;">
                    <button type="button" class="btn btn-kecil" data-pc-geser="${n}:-1" ${n===0?`disabled`:``}>◀</button>
                    <button type="button" class="btn btn-kecil" data-pc-geser="${n}:1" ${n===t.scenes.length-1?`disabled`:``}>▶</button>
                  </div>
                </div>
                <label class="label-bidang">Narasi</label>
                <textarea class="textarea" rows="2" data-pc-field="${n}:narasi">${i(e.narasi)}</textarea>
                <label class="label-bidang">Catatan Visual & Kamera</label>
                <input class="input" data-pc-field="${n}:deskripsiVisual" value="${i(e.deskripsiVisual)}" />
                <div class="grid-2">
                  <div class="bidang">
                    <label class="label-bidang">Durasi (dtk)</label>
                    <input type="number" class="input" min="1" max="30" data-pc-field="${n}:durasi" value="${e.durasi}" />
                  </div>
                  <div class="bidang">
                    <label class="label-bidang">Kamera</label>
                    <select class="select" data-pc-field="${n}:efekKamera">
                      ${[`diam`,`zoomMasuk`,`zoomKeluar`,`geserKiri`,`geserKanan`,`goyang`].map(t=>`<option value="${t}" ${e.efekKamera===t?`selected`:``}>${t}</option>`).join(``)}
                    </select>
                  </div>
                </div>
              </div>
            `).join(``)}
          </div>
        </div>
      `,p.querySelector(`#pc-proyek`).addEventListener(`change`,async e=>{g=h.find(t=>t.id===e.target.value)||t,f(p,`papan-cerita`)}),p.querySelectorAll(`[data-pc-field]`).forEach(e=>{e.addEventListener(`change`,()=>{let[n,i]=e.dataset.pcField.split(`:`);t.scenes[Number(n)][i]=i===`durasi`?Math.max(1,Number(e.value||4)):e.value,i===`durasi`&&r()})}),p.querySelectorAll(`[data-pc-geser]`).forEach(e=>{e.addEventListener(`click`,()=>{let[n,i]=e.dataset.pcGeser.split(`:`),a=Number(n),o=a+Number(i);if(o<0||o>=t.scenes.length)return;let s=t.scenes[a];t.scenes[a]=t.scenes[o],t.scenes[o]=s,t.scenes.forEach((e,t)=>e.urutan=t+1),r()})}),p.querySelector(`#pc-tambah`).addEventListener(`click`,()=>{t.scenes.push(n(t.scenes.length+1,`Adegan tambahan baru.`)),r()}),p.querySelector(`#pc-simpan`).addEventListener(`click`,async()=>{await e(t),o(`Papan cerita disimpan ke "${t.judul}"!`,`sukses`)})};r();return}if(m===`penulis-naskah`){let t=await _(`Naskah Terstruktur`);p.innerHTML=`
      <div class="kartu" style="display:flex; flex-direction:column; gap:0.85rem;">
        <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:0.5rem;">
          <h3>Penulis Naskah Terstruktur</h3>
          <div style="display:flex; gap:0.4rem; flex-wrap:wrap;">
            <select id="pn-durasi" class="select" style="width:auto;">
              <option value="15">Templat 15 detik</option>
              <option value="30" selected>Templat 30 detik</option>
              <option value="60">Templat 60 detik</option>
              <option value="90">Templat 90 detik</option>
            </select>
            <button type="button" class="btn btn-kecil btn-sorot" id="pn-buat">✨ Susun Draf AI/Demo</button>
          </div>
        </div>
        <div class="bidang">
          <label class="label-bidang" for="pn-topik">Topik & Pesan Utama</label>
          <input id="pn-topik" class="input" value="${i(t.ide?.topik||t.judul)}" />
        </div>
        <div id="pn-daftar" style="display:flex; flex-direction:column; gap:0.55rem;"></div>
        <div style="display:flex; gap:0.45rem; flex-wrap:wrap;">
          <button type="button" class="btn btn-utama btn-kecil" id="pn-simpan">💾 Simpan ke Scene Proyek</button>
          <button type="button" class="btn btn-kecil" id="pn-txt">⬇ .TXT</button>
          <button type="button" class="btn btn-kecil" id="pn-md">⬇ .MD</button>
          <button type="button" class="btn btn-kecil" id="pn-json">⬇ .JSON</button>
        </div>
      </div>
    `;let r=()=>{let e=p.querySelector(`#pn-daftar`);e.innerHTML=t.scenes.map((e,t)=>`
        <div style="border:1.5px solid var(--warna-garis); border-radius:10px; padding:0.65rem;">
          <div style="display:flex; justify-content:space-between; margin-bottom:0.3rem;">
            <strong>${t+1}. ${i(e.judul)}</strong>
            <span class="teks-sekunder" style="font-size:0.78rem;">Estimasi bicara: ~${u(e.narasi).toFixed(1)} dtk</span>
          </div>
          <textarea class="textarea" rows="2" data-pn-nar="${t}">${i(e.narasi)}</textarea>
        </div>
      `).join(``),e.querySelectorAll(`[data-pn-nar]`).forEach(e=>{e.addEventListener(`input`,()=>{t.scenes[Number(e.dataset.pnNar)].narasi=e.value})})};p.querySelector(`#pn-buat`).addEventListener(`click`,async()=>{let e=Number(p.querySelector(`#pn-durasi`).value||30),i=p.querySelector(`#pn-topik`).value.trim()||`tips produktif`,a=await s({sistem:`Susun naskah video pendek terstruktur dalam JSON {"scenes":[{"judul","durasi","narasi","deskripsiVisual","teksLayar"}]}.`,pengguna:`Topik: ${i}, durasi ${e} detik.`,format:`naskah`,konteks:{topik:i,durasi:e}});a.data?.scenes?.length&&(t.scenes=a.data.scenes.map((e,t)=>({...n(t+1,e.narasi),judul:e.judul||`Adegan ${t+1}`,durasi:e.durasi||5,deskripsiVisual:e.deskripsiVisual||``,teksLayar:e.teksLayar||``})),r(),o(`Draf naskah disusun!`,`sukses`))}),p.querySelector(`#pn-simpan`).addEventListener(`click`,async()=>{await e(t),o(`Naskah disimpan ke "${t.judul}"!`,`sukses`)});let a=l(t.judul);p.querySelector(`#pn-txt`).addEventListener(`click`,()=>d(c(t,`txt`),`${a}.txt`)),p.querySelector(`#pn-md`).addEventListener(`click`,()=>d(c(t,`md`),`${a}.md`)),p.querySelector(`#pn-json`).addEventListener(`click`,()=>d(c(t,`json`),`${a}.json`,`application/json`)),r();return}if(m===`pemoles-naskah`){p.innerHTML=`
      <div class="kartu" style="display:flex; flex-direction:column; gap:0.85rem;">
        <h3>Pemoles Gaya Bahasa Naskah</h3>
        <div class="grid-2">
          <div class="bidang">
            <label class="label-bidang" for="pmn-asal">Naskah Awal (Baku / Kaku)</label>
            <textarea id="pmn-asal" class="textarea" rows="5">Pada kesempatan kali ini, kami akan menjelaskan mengenai cara mengatur waktu yang merupakan faktor penting dalam pekerjaan sehari-hari.</textarea>
          </div>
          <div class="bidang">
            <label class="label-bidang" for="pmn-hasil">Hasil Setelah Dipoles</label>
            <textarea id="pmn-hasil" class="textarea" rows="5" placeholder="Klik tombol Poles Naskah..."></textarea>
          </div>
        </div>
        <div style="display:flex; gap:0.5rem; flex-wrap:wrap; align-items:center;">
          <select id="pmn-gaya" class="select" style="width:auto;">
            <option value="santai">Bahasa Lisan Santai</option>
            <option value="tegas">Tegas & Berwibawa</option>
            <option value="jawa">Nuansa Akrab Jawa (Mas/Mbak)</option>
            <option value="sunda">Nuansa Akrab Sunda (Aa/Teteh)</option>
          </select>
          <button type="button" class="btn btn-utama btn-kecil" id="pmn-btn">✨ Poles Naskah</button>
          <button type="button" class="btn btn-kecil" id="pmn-salin">📋 Salin Hasil</button>
        </div>
      </div>
    `,p.querySelector(`#pmn-btn`).addEventListener(`click`,async()=>{let e=p.querySelector(`#pmn-asal`).value.trim(),t=p.querySelector(`#pmn-gaya`).value,n=await s({sistem:`Ubah teks menjadi gaya lisan video pendek dalam JSON {"hasil","catatan"}.`,pengguna:`Gaya: ${t}. Teks: ${e}`,format:`pemoles-naskah`,konteks:{teks:e,gaya:t}});p.querySelector(`#pmn-hasil`).value=n.data?.hasil||e,o(`Naskah dipoles!`,`sukses`)}),p.querySelector(`#pmn-salin`).addEventListener(`click`,()=>{navigator.clipboard?.writeText(p.querySelector(`#pmn-hasil`).value),o(`Hasil salin ke papan klip!`)});return}if(m===`pembuat-dialog`){let t=a(`katalog-tokoh`)?.slice(0,12)||[],r=[{tokoh:t[0]?.nama||`Budi`,ekspresi:`bingung`,teks:`Kenapa video edukasiku sering dilewati penonton di detik ke-2?`},{tokoh:t[1]?.nama||`Sari`,ekspresi:`senang`,teks:`Karena pembukanya terlalu lama salam! Mulai langsung dengan pertanyaan tajam.`}];p.innerHTML=`
      <div class="kartu" style="display:flex; flex-direction:column; gap:0.85rem;">
        <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:0.5rem;">
          <h3>Pembuat Dialog 2–3 Tokoh</h3>
          <div style="display:flex; gap:0.4rem;">
            <button type="button" class="btn btn-kecil btn-sorot" id="pdg-ai">✨ Buat Dialog AI/Demo</button>
            <button type="button" class="btn btn-kecil" id="pdg-tambah">+ Baris Dialog</button>
          </div>
        </div>
        <div id="pdg-daftar" style="display:flex; flex-direction:column; gap:0.5rem;"></div>
        <button type="button" class="btn btn-utama btn-kecil" id="pdg-proyek" style="align-self:flex-start;">✓ Petakan Dialog ke Scene Proyek</button>
      </div>
    `;let c=()=>{let e=p.querySelector(`#pdg-daftar`);e.innerHTML=r.map((e,t)=>`
        <div style="display:flex; gap:0.5rem; align-items:center; flex-wrap:wrap; border:1.5px solid var(--warna-garis); border-radius:10px; padding:0.5rem;">
          <input class="input" style="width:130px;" data-dg-tokoh="${t}" value="${i(e.tokoh)}" />
          <select class="select" style="width:110px;" data-dg-eks="${t}">
            ${[`senang`,`kaget`,`bingung`,`berpikir`,`bangga`].map(t=>`<option value="${t}" ${e.ekspresi===t?`selected`:``}>${t}</option>`).join(``)}
          </select>
          <input class="input" style="flex:1; min-width:200px;" data-dg-teks="${t}" value="${i(e.teks)}" />
        </div>
      `).join(``),e.querySelectorAll(`[data-dg-tokoh]`).forEach(e=>e.addEventListener(`input`,()=>r[Number(e.dataset.dgTokoh)].tokoh=e.value)),e.querySelectorAll(`[data-dg-eks]`).forEach(e=>e.addEventListener(`change`,()=>r[Number(e.dataset.dgEks)].ekspresi=e.value)),e.querySelectorAll(`[data-dg-teks]`).forEach(e=>e.addEventListener(`input`,()=>r[Number(e.dataset.dgTeks)].teks=e.value))};p.querySelector(`#pdg-tambah`).addEventListener(`click`,()=>{r.push({tokoh:`Budi`,ekspresi:`senang`,teks:`Dialog lanjutan...`}),c()}),p.querySelector(`#pdg-ai`).addEventListener(`click`,async()=>{let e=await s({sistem:`Buat 4 baris dialog dua tokoh dalam JSON {"dialog":[{"tokoh","ekspresi","teks"}]}.`,pengguna:`Tips produksi konten cepat`,format:`dialog`,konteks:{topik:`konten video pendek`}});e.data?.dialog?.length&&(r=e.data.dialog,c(),o(`Dialog otomatis dibuat!`,`sukses`))}),p.querySelector(`#pdg-proyek`).addEventListener(`click`,async()=>{let t=await _(`Sketsa Dialog Tokoh`);t.scenes=r.map((e,t)=>({...n(t+1,`${e.tokoh}: ${e.teks}`),judul:`Giliran ${e.tokoh}`,durasi:Math.max(3,Math.ceil(u(e.teks))),teksLayar:`${e.tokoh}: "${e.teks.slice(0,32)}"`})),await e(t),o(`Dialog dipetakan ke proyek "${t.judul}"!`,`sukses`)}),c();return}if(m===`pembuat-kuis-cepat`){p.innerHTML=`
      <div class="kartu" style="display:flex; flex-direction:column; gap:0.85rem;">
        <h3>Pembuat Kuis Interaktif 3–5 Detik</h3>
        <div class="grid-2">
          <div class="bidang">
            <label class="label-bidang" for="pkz-tanya">Pertanyaan Kuis</label>
            <input id="pkz-tanya" class="input" value="Apa nama rumah adat tradisional dari Sumatera Barat?" />
          </div>
          <div class="bidang">
            <label class="label-bidang" for="pkz-jeda">Jeda Berpikir (detik)</label>
            <input id="pkz-jeda" type="number" class="input" min="2" max="10" value="4" />
          </div>
        </div>
        <div class="grid-2">
          <div class="bidang">
            <label class="label-bidang" for="pkz-jawab">Jawaban Benar</label>
            <input id="pkz-jawab" class="input" value="Rumah Gadang!" />
          </div>
          <div class="bidang">
            <label class="label-bidang" for="pkz-penjelasan">Fakta Tambahan Singkat</label>
            <input id="pkz-penjelasan" class="input" value="Atapnya yang melengkung menyerupai tanduk kerbau disebut gonjong." />
          </div>
        </div>
        <button type="button" class="btn btn-utama btn-kecil" id="pkz-buat" style="align-self:flex-start;">✨ Buat 3 Adegan Kuis (+ SFX Jam & Ding)</button>
      </div>
    `,p.querySelector(`#pkz-buat`).addEventListener(`click`,async()=>{let t=p.querySelector(`#pkz-tanya`).value.trim(),r=p.querySelector(`#pkz-jawab`).value.trim(),i=p.querySelector(`#pkz-penjelasan`).value.trim(),a=Math.max(2,Number(p.querySelector(`#pkz-jeda`).value||4)),s=await _(`Kuis: ${t.slice(0,28)}`);s.scenes=[{...n(1,t),judul:`Pertanyaan`,durasi:4,teksLayar:`TEBAK CEPAT!`},{...n(2,`Hitung mundur ${a} detik! Tulis tebakanmu sekarang.`),judul:`Hitung Mundur`,durasi:a,teksLayar:`⏱ ${a}.. 3.. 2.. 1..`},{...n(3,`Jawabannya adalah ${r} ${i}`),judul:`Jawaban & Fakta`,durasi:5,teksLayar:r.toUpperCase()}],s.audio=s.audio||{},s.audio.efek=[{id:`sfx_kuis1`,sfxId:`ui-tick`,waktu:4.2,volume:.7},{id:`sfx_kuis2`,sfxId:`ui-ding`,waktu:4+a,volume:.85}],await e(s),o(`Proyek kuis siap diputar di "${s.judul}"!`,`sukses`)});return}let v=await _(`Evaluasi Retensi Naskah`),{skor:y,temu:b}=(()=>{let e=v.scenes||[],t=[],n=100,r=(e[0]?.narasi||``).trim();(/^(halo|hai|assalam|selamat pagi)/i.test(r)||r.split(/\s+/).length>22)&&(n-=20,t.push({tingkat:`Penting`,saran:`Detik 0–3 terlalu lama basa-basi. Mulai langsung dengan pertanyaan, konflik, atau angka mengejutkan.`}));let i=e.filter(e=>Number(e.durasi||5)>7);return i.length&&(n-=15,t.push({tingkat:`Ritme`,saran:`${i.length} adegan berdurasi >7 detik. Pecah menjadi potongan 3–5 detik agar visual tidak statis.`})),e.length>=3&&!e.some((e,t)=>t>0&&/lihat|tapi|uniknya|rahasianya|padahal/i.test(e.narasi||``))&&(n-=12,t.push({tingkat:`Mid-Hook`,saran:`Tambahkan kalimat pengait tengah (misalnya "Tapi tunggu, bagian terpentingnya...") di adegan tengah.`})),/simpan|bagikan|komentar|tulis|coba|ikuti/i.test(e[e.length-1]?.narasi||``)||(n-=10,t.push({tingkat:`Penutup`,saran:`Akhiri video dengan ajakan bertindak yang spesifik.`})),{skor:Math.max(40,n),temu:t}})();p.innerHTML=`
    <div class="kartu" style="display:flex; flex-direction:column; gap:0.85rem;">
      <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:0.5rem;">
        <div>
          <h3>Audit Skor Retensi Naskah</h3>
          <p class="teks-sekunder" style="font-size:0.84rem;">Proyek aktif: <strong>${i(v.judul)}</strong></p>
        </div>
        <div style="padding:0.5rem 1rem; border:2px solid var(--warna-garis); border-radius:12px; background:var(--warna-sorot); color:var(--warna-sorot-teks); font-weight:800; font-size:1.25rem;">
          Skor: ${y}/100
        </div>
      </div>
      ${b.length?`<ul style="margin:0 0 0 1.2rem; display:flex; flex-direction:column; gap:0.5rem;">
              ${b.map(e=>`<li><strong>[${e.tingkat}]</strong> ${i(e.saran)}</li>`).join(``)}
            </ul>`:`<p style="font-weight:700; color:var(--warna-sekunder);">✅ Alur naskah sudah padat, pembuka cepat, dan punya penutup jelas!</p>`}
      <a href="#/proyek/${v.id}/langkah/2" class="btn btn-utama btn-kecil" style="align-self:flex-start;">Perbaiki Naskah di Wizard Langkah 2 →</a>
    </div>
  `}export{f as renderToolNaskahCerita};