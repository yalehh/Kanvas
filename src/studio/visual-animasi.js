import { renderPembuatLatar } from "./pembuat-latar.js";
import{H as e,P as t,Z as n,at as r,d as i,it as a,j as o,m as s,ot as c,x as l,y as u}from"./core.js";import{i as d,n as f,r as p,t as m}from"./resep.js";import{i as h,t as g}from"./renderer.js";import{renderGaleriGaya as _}from"./galeri-gaya.js";import{r as v}from"./mesin.js";async function y(n){let r=await t(),i=document.createElement(`div`);if(!r.length){i.innerHTML=`<p>Buat proyek terlebih dahulu untuk memasang "${n.nama}".</p>`,u({judul:`Pakai Tokoh di Proyek`,isiNode:i,lebarMaks:420});return}i.innerHTML=`
    <div style="display:flex; flex-direction:column; gap:0.5rem;">
      ${r.slice(0,6).map(e=>`<button type="button" class="btn" data-pid="${e.id}" style="justify-content:space-between;"><span>${e.judul}</span><span>Pasang →</span></button>`).join(``)}
    </div>
  `;let a=u({judul:`Pasang ${n.nama} ke Proyek`,isiNode:i,lebarMaks:460});i.querySelectorAll(`[data-pid]`).forEach(t=>{t.addEventListener(`click`,async()=>{let i=r.find(e=>e.id===t.dataset.pid);i&&(i.tokoh.push({...structuredClone(n),id:o(`tkh`),katalogId:n.id||null}),await e(i),a(),l(`${n.nama} ditambahkan ke "${i.judul}"!`,`sukses`))})})}function b(u,b){if(b===`panggung-gaya`){_(u);return}if(b===`bengkel-tokoh`){let e=c(`katalog-tokoh`)||[],t=c(`tokoh-bagian`)||{},s=`katalog`,h=``,g=`Semua`,_=`Semua`,b=0,x={id:o(`kustom`),nama:`Tokoh Kustom`,peran:`Kreator Studio`,kategori:`Sehari-hari & keluarga`,rakitan:p(t),warna:d(),ekspresiDefault:`senang`},S={},C=[`Semua`,...Array.from(new Set(e.map(e=>e.kategori)))],w=()=>{u.innerHTML=`
        <div class="tab-bar">
          <button type="button" class="tab-btn" data-bt-tab="katalog" aria-selected="${s===`katalog`}">Katalog 500 Tokoh</button>
          <button type="button" class="tab-btn" data-bt-tab="perakit" aria-selected="${s===`perakit`}">Perakit Tokoh Kustom</button>
        </div>
        <div id="bt-isi"></div>
      `,u.querySelectorAll(`[data-bt-tab]`).forEach(e=>{e.addEventListener(`click`,()=>{s=e.dataset.btTab,w()})});let c=u.querySelector(`#bt-isi`);if(s===`katalog`){let a=new Set(n(`tokoh-favorit`,[])),l=h.trim().toLowerCase(),u=e.filter(e=>!(g===`Favorit`&&!a.has(e.id)||g!==`Semua`&&g!==`Favorit`&&e.kategori!==g||_!==`Semua`&&e.rakitan.tubuh!==_||l&&!e.nama.toLowerCase().includes(l)&&!e.peran.toLowerCase().includes(l)&&!e.id.toLowerCase().includes(l))),d=Math.max(1,Math.ceil(u.length/24));b>=d&&(b=0);let f=u.slice(b*24,(b+1)*24);c.innerHTML=`
          <div class="kartu" style="margin-bottom:1rem; display:flex; flex-wrap:wrap; gap:0.75rem; align-items:center;">
            <input id="bt-cari" class="input" type="search" value="${h}" placeholder="Cari 500 tokoh (nama, peran, ID T001)..." style="max-width:280px;" />
            <select id="bt-kat" class="select" style="max-width:230px;">
              ${C.map(e=>`<option value="${e}" ${g===e?`selected`:``}>${e}</option>`).join(``)}
              <option value="Favorit" ${g===`Favorit`?`selected`:``}>★ Favorit</option>
            </select>
            <select id="bt-tubuh" class="select" style="max-width:200px;">
              <option value="Semua">Semua Bentuk Tubuh</option>
              ${(t.tubuh||[]).map(e=>`<option value="${e.id}" ${_===e.id?`selected`:``}>${e.nama}</option>`).join(``)}
            </select>
            <span class="teks-sekunder tabular" style="font-size:0.85rem;">${u.length} tokoh ditemukan</span>
          </div>

          <div id="bt-grid" class="grid-kartu"></div>

          <div style="display:flex; justify-content:center; align-items:center; gap:0.75rem; margin-top:1.25rem;">
            <button type="button" class="btn btn-kecil" id="bt-prev" ${b===0?`disabled`:``}>← Sebelumnya</button>
            <span class="mono">Halaman ${b+1} / ${d}</span>
            <button type="button" class="btn btn-kecil" id="bt-next" ${b>=d-1?`disabled`:``}>Berikutnya →</button>
          </div>
        `;let p=c.querySelector(`#bt-grid`);for(let e of f){let t=document.createElement(`article`);t.className=`kartu`,t.style.padding=`0.85rem`,t.style.display=`flex`,t.style.flexDirection=`column`,t.style.gap=`0.45rem`,t.innerHTML=`
            <div style="display:flex; justify-content:center; background:var(--warna-permukaan-2); border-radius:10px; padding:0.4rem;">
              ${i(e,{lebar:96,tinggi:112})}
            </div>
            <div class="meta-teks"><span>${e.id}</span> · <span>${e.peran}</span></div>
            <h3 style="font-size:0.98rem;">${e.nama}</h3>
            <p class="teks-sekunder" style="font-size:0.78rem;">${e.ciriKhas}</p>
            <div style="display:flex; gap:0.35rem; flex-wrap:wrap; margin-top:auto;">
              <button type="button" class="btn btn-kecil btn-utama" data-pakai>Pakai</button>
              <button type="button" class="btn btn-kecil" data-edit>Edit Salinan</button>
              <button type="button" class="btn btn-kecil" data-fav>${a.has(e.id)?`★`:`☆`}</button>
            </div>
          `,t.querySelector(`[data-pakai]`).addEventListener(`click`,()=>y(e)),t.querySelector(`[data-edit]`).addEventListener(`click`,()=>{x={...structuredClone(e),id:o(`kustom`),nama:`${e.nama} (Edit)`},s=`perakit`,w()}),t.querySelector(`[data-fav]`).addEventListener(`click`,()=>{let t=new Set(n(`tokoh-favorit`,[]));t.has(e.id)?t.delete(e.id):t.add(e.id),r(`tokoh-favorit`,Array.from(t)),w()}),p.appendChild(t)}c.querySelector(`#bt-cari`).addEventListener(`input`,e=>{h=e.target.value,b=0,w()}),c.querySelector(`#bt-kat`).addEventListener(`change`,e=>{g=e.target.value,b=0,w()}),c.querySelector(`#bt-tubuh`).addEventListener(`change`,e=>{_=e.target.value,b=0,w()}),c.querySelector(`#bt-prev`).addEventListener(`click`,()=>{b--,w()}),c.querySelector(`#bt-next`).addEventListener(`click`,()=>{b++,w()})}else c.innerHTML=`
          <div class="grid-2" style="align-items:start;">
            <section class="kartu" style="display:flex; flex-direction:column; align-items:center; gap:0.85rem;">
              <div style="padding:1rem; border-radius:12px; border:2px solid var(--warna-garis); background:var(--warna-permukaan-2);">
                ${i(x,{lebar:210,tinggi:250})}
              </div>
              <p class="teks-sekunder" style="font-size:0.8rem; text-align:center;">${f(x)}</p>
              <div style="display:flex; gap:0.4rem; flex-wrap:wrap; justify-content:center;">
                <button type="button" class="btn btn-kecil btn-sorot" id="bt-acak-total">🎲 Acak Total</button>
                <button type="button" class="btn btn-kecil btn-utama" id="bt-simpan-aset">💾 Simpan ke Gudang Aset</button>
                <button type="button" class="btn btn-kecil btn-sekunder" id="bt-pakai-proyek">Pakai di Proyek</button>
                <button type="button" class="btn btn-kecil" id="bt-ekspor-sheet">🖼️ Lembar Karakter PNG</button>
              </div>
            </section>

            <section class="kartu" style="display:flex; flex-direction:column; gap:0.65rem;">
              <div class="grid-2" style="gap:0.5rem;">
                <div class="bidang">
                  <label class="label-bidang">Nama Tokoh</label>
                  <input id="rk-nama" class="input" value="${x.nama}" />
                </div>
                <div class="bidang">
                  <label class="label-bidang">Peran</label>
                  <input id="rk-peran" class="input" value="${x.peran}" />
                </div>
              </div>
              <div class="grid-2" style="gap:0.5rem;">
                ${[[`tubuh`,`Bentuk Tubuh`,t.tubuh],[`kepala`,`Kepala`,t.kepala],[`rambut`,`Rambut / Topi`,t.rambut],[`pakaian`,`Pakaian`,t.pakaian],[`aksesori`,`Aksesori`,t.aksesori],[`mata`,`Mata`,t.mata],[`mulut`,`Mulut`,t.mulut]].map(([e,t,n])=>`
                    <div class="bidang">
                      <label class="label-bidang" style="display:flex; justify-content:space-between;">
                        <span>${t}</span>
                        <input type="checkbox" data-kunci="${e}" ${S[e]?`checked`:``} title="Kunci slot saat acak" />
                      </label>
                      <select class="select" data-slot="${e}">
                        ${(n||[]).map(t=>{let n=typeof t==`string`?t:t.id,r=typeof t==`string`?t:t.nama;return`<option value="${n}" ${x.rakitan[e]===n?`selected`:``}>${r}</option>`}).join(``)}
                      </select>
                    </div>
                  `).join(``)}
              </div>
              <div style="display:flex; gap:0.75rem; flex-wrap:wrap; margin-top:0.35rem;">
                <label style="font-size:0.8rem; font-weight:700;">Kulit <input type="color" id="rk-w-kulit" value="${x.warna.kulit}" /></label>
                <label style="font-size:0.8rem; font-weight:700;">Baju <input type="color" id="rk-w-baju" value="${x.warna.baju}" /></label>
                <label style="font-size:0.8rem; font-weight:700;">Rambut <input type="color" id="rk-w-rambut" value="${x.warna.rambut}" /></label>
              </div>
            </section>
          </div>
        `,c.querySelector(`#rk-nama`).addEventListener(`input`,e=>{x.nama=e.target.value}),c.querySelector(`#rk-peran`).addEventListener(`input`,e=>{x.peran=e.target.value}),c.querySelectorAll(`[data-slot]`).forEach(e=>{e.addEventListener(`change`,t=>{x.rakitan[e.dataset.slot]=t.target.value,w()})}),c.querySelectorAll(`[data-kunci]`).forEach(e=>{e.addEventListener(`change`,t=>{S[e.dataset.kunci]=t.target.checked})}),c.querySelector(`#rk-w-kulit`).addEventListener(`input`,e=>{x.warna.kulit=e.target.value,w()}),c.querySelector(`#rk-w-baju`).addEventListener(`input`,e=>{x.warna.baju=e.target.value,w()}),c.querySelector(`#rk-w-rambut`).addEventListener(`input`,e=>{x.warna.rambut=e.target.value,w()}),c.querySelector(`#bt-acak-total`).addEventListener(`click`,()=>{let e=m(t,{...x.rakitan,warnaKulit:x.warna.kulit,warnaBaju:x.warna.baju,warnaRambut:x.warna.rambut},S);x.rakitan=e.rakitan,x.warna=e.warna,w()}),c.querySelector(`#bt-simpan-aset`).addEventListener(`click`,async()=>{await a(`aset`,{id:o(`aset_tk`),jenis:`tokoh`,nama:x.nama,tokoh:structuredClone(x),dibuat:Date.now()}),l(`Tokoh kustom disimpan ke Gudang Aset!`,`sukses`)}),c.querySelector(`#bt-pakai-proyek`).addEventListener(`click`,()=>y(x)),c.querySelector(`#bt-ekspor-sheet`).addEventListener(`click`,async()=>{let e=await v(x),t=document.createElement(`a`);t.href=URL.createObjectURL(e),t.download=`${x.nama.toLowerCase().replace(/\s+/g,`-`)}-sheet.png`,t.click()})};w();return}if(b===`perpustakaan-pose`){let e=(c(`katalog-tokoh`)||[])[0]||{nama:`Contoh`,rakitan:{},warna:{}};u.innerHTML=`
      <div class="grid-kartu">
        ${s.map(t=>`
          <div class="kartu" style="padding:0.75rem; text-align:center;">
            ${i(e,{pose:t.id,lebar:90,tinggi:110})}
            <strong style="display:block; font-size:0.9rem;">${t.nama}</strong>
            <span class="teks-sekunder" style="font-size:0.76rem;">${t.kategori}</span>
          </div>
        `).join(``)}
      </div>
    `;return}if(b===`animasi-teks-kinetik`){u.innerHTML=`
      <div class="grid-2">
        <div class="kartu" style="display:flex; flex-direction:column; gap:0.8rem;">
          <h3>Animasi Teks Kinetik</h3>
          <input id="tk-teks" class="input" value="3 Rahasia Hemat!" />
          <select id="tk-mode" class="select">
            <option value="judul">Judul Melompat</option>
            <option value="hitung">Hitung Mundur 3..2..1</option>
            <option value="angka">Angka Naik Cepat</option>
            <option value="kutipan">Kutipan Besar</option>
          </select>
          <button type="button" class="btn btn-utama" id="tk-sisip">Sisipkan sebagai Teks Layar Proyek</button>
        </div>
        <div class="kartu" style="display:flex; justify-content:center; align-items:center; min-height:220px; background:var(--warna-sorot); color:var(--warna-sorot-teks);">
          <h2 id="tk-preview" style="font-size:2rem; text-align:center;">3 Rahasia Hemat!</h2>
        </div>
      </div>
    `;let n=u.querySelector(`#tk-teks`),r=u.querySelector(`#tk-preview`);n.addEventListener(`input`,()=>{r.textContent=n.value}),u.querySelector(`#tk-sisip`).addEventListener(`click`,async()=>{let r=await t();r[0]?(r[0].scenes[0].teksLayar=n.value,await e(r[0]),l(`Teks layar disisipkan ke "${r[0].judul}"!`,`sukses`)):l(`Buat proyek terlebih dahulu untuk menyisipkan teks layar.`)});return}if(b===`infografik-bergerak`){u.innerHTML=`
      <div class="grid-2">
        <div class="kartu" style="display:flex; flex-direction:column; gap:0.75rem;">
          <h3>Data Grafik (Label:Nilai per baris)</h3>
          <textarea id="ig-data" class="textarea">Senin:40&#10;Selasa:75&#10;Rabu:55&#10;Kamis:90</textarea>
          <select id="ig-jenis" class="select">
            <option value="batang">Grafik Batang</option>
            <option value="garis">Grafik Garis</option>
            <option value="donat">Grafik Donat</option>
          </select>
        </div>
        <div class="kartu" id="ig-canvas" style="display:flex; justify-content:center; align-items:center; min-height:240px;"></div>
      </div>
    `;let e=()=>{let e=u.querySelector(`#ig-data`).value.split(`
`).map(e=>{let[t,n]=e.split(`:`);return{label:(t||``).trim(),nilai:Number(n||0)}}).filter(e=>e.label),t=u.querySelector(`#ig-jenis`).value,n=Math.max(1,...e.map(e=>e.nilai)),r=[`#E4572E`,`#1F7A8C`,`#F6C85F`,`#2B2622`,`#588157`],i=``;if(t===`batang`){let t=280/Math.max(1,e.length);i=e.map((e,i)=>{let a=e.nilai/n*140;return`<rect x="${20+i*t}" y="${165-a}" width="${t*.65}" height="${a}" fill="${r[i%r.length]}" stroke="#2B2622" stroke-width="2"/><text x="${20+i*t+t*.32}" y="185" text-anchor="middle" font-size="11">${e.label}</text>`}).join(``)}else if(t===`garis`)i=`<polyline fill="none" stroke="#E4572E" stroke-width="4" points="${e.map((t,r)=>`${30+r*260/Math.max(1,e.length-1)},${165-t.nilai/n*140}`).join(` `)}"/>`;else{let t=Math.max(1,e.reduce((e,t)=>e+t.nilai,0)),n=0;i=e.map((e,i)=>{let a=e.nilai/t*251,o=`<circle cx="160" cy="100" r="40" fill="none" stroke="${r[i%r.length]}" stroke-width="24" stroke-dasharray="${a} 251" stroke-dashoffset="${-n}"/>`;return n+=a,o}).join(``)}u.querySelector(`#ig-canvas`).innerHTML=`<svg viewBox="0 0 320 200" width="100%" height="210">${i}</svg>`};u.querySelector(`#ig-data`).addEventListener(`input`,e),u.querySelector(`#ig-jenis`).addEventListener(`change`,e),e();return}return renderPembuatLatar(u);}export{b as renderToolVisual};