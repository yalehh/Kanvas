import{G as e,K as t,h as n,q as r}from"./core.js";import{t as i}from"./chip-filter.js";function a(o){let{tujuan:s,tahap:c}=r(),l={kata:``,tujuan:`Semua`,tahap:`Semua`};o.innerHTML=`
    <div style="margin-bottom:1.5rem;">
      <h1>Semua Tool Studio</h1>
      <p class="teks-sekunder" style="margin-top:0.4rem;">Jelajahi 41 perangkat produksi konten video pendek, dikelompokkan per tahap kerja dan tujuan konten.</p>
    </div>

    <div class="kartu" style="margin-bottom:1.75rem; display:flex; flex-direction:column; gap:1rem;">
      <div class="bidang">
        <label class="label-bidang" for="cari-semua-tool">Cari tool</label>
        <input id="cari-semua-tool" class="input" type="search" placeholder="Ketik nama tool atau kata kunci..." />
      </div>

      <div>
        <div class="label-bidang" style="margin-bottom:0.4rem;">Filter Tujuan Konten</div>
        <div id="filter-tujuan"></div>
      </div>

      <div>
        <div class="label-bidang" style="margin-bottom:0.4rem;">Filter Tahap Kerja</div>
        <div id="filter-tahap"></div>
      </div>
    </div>

    <div id="ringkasan-jumlah-tool" class="teks-sekunder" style="margin-bottom:1rem; font-size:0.9rem;" aria-live="polite"></div>
    <div id="wadah-grup-tool"></div>
  `;let u=o.querySelector(`#filter-tujuan`),d=o.querySelector(`#filter-tahap`),f=o.querySelector(`#wadah-grup-tool`),p=o.querySelector(`#ringkasan-jumlah-tool`),m=o.querySelector(`#cari-semua-tool`),h=()=>{let r=e(l),i=t(r);if(p.textContent=`Menampilkan ${r.length} tool`,f.innerHTML=``,r.length===0)f.innerHTML=`
        <div class="keadaan-kosong">
          <div style="font-size:2rem;" aria-hidden="true">🔎</div>
          <h3>Tool tidak ditemukan</h3>
          <p class="teks-sekunder">Coba ubah kata kunci pencarian atau setel ulang filter tujuan dan tahap kerja.</p>
          <button type="button" class="btn" id="btn-reset-filter-tool">Setel Ulang Filter</button>
        </div>
      `,f.querySelector(`#btn-reset-filter-tool`).addEventListener(`click`,()=>{l={kata:``,tujuan:`Semua`,tahap:`Semua`},m.value=``,a(o)});else for(let e of i){let t=document.createElement(`section`);t.style.marginBottom=`2.25rem`,t.innerHTML=`
        <div class="kepala-bagian">
          <h2>${e.tahap}</h2>
          <span class="teks-sekunder tabular" style="font-size:0.9rem;">${e.tools.length} tool</span>
        </div>
        <div class="grid-kartu"></div>
      `;let r=t.querySelector(`.grid-kartu`);for(let t of e.tools)r.appendChild(n(t));f.appendChild(t)}};u.appendChild(i({daftar:s,aktifId:l.tujuan,labelAria:`Filter berdasarkan tujuan konten`,onPilih:e=>{l.tujuan=e,h()}})),d.appendChild(i({daftar:c,aktifId:l.tahap,labelAria:`Filter berdasarkan tahap kerja`,onPilih:e=>{l.tahap=e,h()}})),m.addEventListener(`input`,()=>{l.kata=m.value,h()}),h()}export{a as renderSemuaTool};