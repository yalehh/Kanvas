import{i as e,n as t}from"./gambar.js";import{P as n,Q as r,v as i,x as a}from"./core.js";import{o,s,t as c}from"./ekspor-tool.js";async function l(l){let u=await n(),d={sumberUrl:``,nama:`potongan-objek`,w:480,h:480,mode:`warna`,toleransi:42,haluskan:1,garisStiker:0,bayangan:!1,latarPratinjau:`catur`,warnaLatar:`#1F7A8C`,targetRgb:null,poligon:[],riwayatMask:[],indeksMask:-1,ukuranKuas:14,proyekId:u[0]?.id||``,mlDiizinkan:!1,batalProses:!1},f=null,p=null,m=!1;l.innerHTML=`
    <div style="display:flex; flex-direction:column; gap:1rem;">
      ${c()}
      <div style="padding:0.55rem 0.75rem; border:2px solid var(--warna-garis); border-radius:10px; background:var(--warna-sorot); color:var(--warna-sorot-teks); font-size:0.8rem;">
        ℹ️ <strong>Kejujuran Alat Lokal:</strong> Pemotongan tanpa server ini bekerja paling rapi pada latar polos atau kontras jelas. Untuk foto ramai, gunakan kombinasi <strong>Goresan Latar/Objek</strong>, <strong>Laso Poligon</strong>, dan <strong>Kuas Sempurnakan</strong>.
      </div>

      <div id="plg-pemilih"></div>

      <div class="grid-2" style="align-items:start;">
        <div class="kartu" style="display:flex; flex-direction:column; gap:0.75rem;">
          <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:0.4rem;">
            <h3>Kanvas Potongan</h3>
            <div style="display:flex; gap:0.35rem;">
              <button type="button" class="btn btn-kecil" id="plg-undo" disabled>↶ Undo</button>
              <button type="button" class="btn btn-kecil" id="plg-redo" disabled>↷ Redo</button>
              <button type="button" class="btn btn-kecil" id="plg-reset" disabled>⟲ Reset</button>
            </div>
          </div>

          <div id="plg-bungkus-kanvas" style="position:relative; width:100%; max-width:360px; margin:0 auto; aspect-ratio:1/1; border:2px solid var(--warna-garis); border-radius:12px; overflow:hidden; display:flex; align-items:center; justify-content:center; background-image:conic-gradient(#ece8e1 90deg,#d8d1c5 90deg 180deg,#ece8e1 180deg 270deg,#d8d1c5 270deg); background-size:20px 20px;">
            <canvas id="plg-kanvas" width="480" height="480" style="max-width:100%; max-height:100%; cursor:crosshair; touch-action:none;"></canvas>
          </div>
          <p id="plg-petunjuk" class="teks-sekunder" style="font-size:0.76rem; text-align:center;">Unggah foto atau klik "Pakai Foto Contoh" untuk mulai memotong latar.</p>

          <div style="display:flex; gap:0.4rem; flex-wrap:wrap; justify-content:center;">
            <button type="button" class="btn btn-utama btn-kecil" id="plg-dl-png">⬇ Unduh PNG Transparan</button>
            <button type="button" class="btn btn-sekunder btn-kecil" id="plg-simpan-aset">💾 Simpan Potongan ke Aset</button>
          </div>
        </div>

        <div class="kartu" style="display:flex; flex-direction:column; gap:0.75rem;">
          <h3>Alat Seleksi & Penyempurnaan</h3>

          <div style="display:flex; gap:0.35rem; flex-wrap:wrap;" role="group" aria-label="Pilih mode alat">
            <button type="button" class="chip aktif" data-plg-mode="warna">🎯 Pilih Warna Latar</button>
            <button type="button" class="chip" data-plg-mode="gores-latar">🖌️ Tandai Latar</button>
            <button type="button" class="chip" data-plg-mode="gores-objek">🟢 Pulihkan Objek</button>
            <button type="button" class="chip" data-plg-mode="laso">📐 Laso Poligon</button>
            <button type="button" class="chip" data-plg-mode="kuas-hapus">🧽 Kuas Hapus</button>
            <button type="button" class="chip" data-plg-mode="kuas-pulih">✨ Kuas Pulih</button>
          </div>

          <div id="plg-laso-kontrol" style="display:none; gap:0.4rem; align-items:center; padding:0.45rem; border:1.5px solid var(--warna-garis); border-radius:8px; background:var(--warna-permukaan-2);">
            <span style="font-size:0.78rem;">Klik beberapa titik mengelilingi objek (<strong id="plg-laso-jml">0</strong> titik)</span>
            <button type="button" class="btn btn-kecil btn-utama" id="plg-laso-terapkan">Potong Sesuai Poligon</button>
            <button type="button" class="btn btn-kecil" id="plg-laso-batal">Bersihkan Titik</button>
          </div>

          <div class="grid-2">
            <div class="bidang">
              <label class="label-bidang" for="plg-tol">Toleransi Warna: <span id="plg-tol-val">42</span></label>
              <input id="plg-tol" type="range" min="8" max="130" value="42" />
            </div>
            <div class="bidang">
              <label class="label-bidang" for="plg-kuas">Ukuran Kuas: <span id="plg-kuas-val">14</span>px</label>
              <input id="plg-kuas" type="range" min="4" max="42" value="14" />
            </div>
          </div>

          <div class="grid-2">
            <div class="bidang">
              <label class="label-bidang" for="plg-feather">Haluskan Tepi (Feather): <span id="plg-feather-val">1</span>px</label>
              <input id="plg-feather" type="range" min="0" max="6" value="1" />
            </div>
            <div class="bidang">
              <label class="label-bidang" for="plg-stiker">Garis Tepi Stiker Putih: <span id="plg-stiker-val">0</span>px</label>
              <input id="plg-stiker" type="range" min="0" max="14" value="0" />
            </div>
          </div>

          <div style="display:flex; gap:0.45rem; flex-wrap:wrap; align-items:center;">
            <button type="button" class="btn btn-kecil" id="plg-tepi-kecil">➖ Ciutkan Tepi</button>
            <button type="button" class="btn btn-kecil" id="plg-tepi-besar">➕ Lebarkan Tepi</button>
            <button type="button" class="btn btn-kecil btn-sorot" id="plg-otomatis-pojok">🪄 Hapus Latar dari Tepi Gambar</button>
            <label style="display:flex; align-items:center; gap:0.35rem; font-size:0.82rem;">
              <input type="checkbox" id="plg-bayangan" /> Bayangan Halus
            </label>
          </div>

          <div class="grid-2" style="border-top:1.5px solid var(--warna-garis); padding-top:0.6rem;">
            <div class="bidang">
              <label class="label-bidang" for="plg-latar-mode">Latar Pratinjau</label>
              <select id="plg-latar-mode" class="select">
                <option value="catur">Kotak Transparan</option>
                <option value="gelap">Gelap (#1E1A17)</option>
                <option value="terang">Terang (#FFFFFF)</option>
                <option value="warna">Warna Solid Kustom</option>
              </select>
            </div>
            <div class="bidang">
              <label class="label-bidang" for="plg-warna-latar">Warna Latar Kustom</label>
              <input id="plg-warna-latar" type="color" class="input" value="#1F7A8C" style="height:40px; padding:2px;" />
            </div>
          </div>

          <div style="border:1.5px dashed var(--warna-garis); border-radius:10px; padding:0.55rem; font-size:0.78rem;">
            <div style="display:flex; justify-content:space-between; align-items:center; gap:0.5rem;">
              <span><strong>Mode ML Browser (Opsional):</strong> Nonaktif secara bawaan.</span>
              <button type="button" class="btn btn-kecil" id="plg-ml-toggle">Aktifkan Info ML</button>
            </div>
            <p class="teks-sekunder" id="plg-ml-status" style="margin-top:0.25rem;">Tidak mengunduh model apa pun tanpa izin Anda.</p>
          </div>

          <div style="display:flex; gap:0.45rem; flex-wrap:wrap; border-top:2px solid var(--warna-garis); padding-top:0.7rem;">
            <select id="plg-proyek" class="select" style="flex:1; min-width:150px;">
              <option value="">(Buat Proyek Baru)</option>
              ${u.map(e=>`<option value="${e.id}" ${d.proyekId===e.id?`selected`:``}>${r(e.judul)}</option>`).join(``)}
            </select>
            <button type="button" class="btn btn-utama btn-kecil" id="plg-pakai-proyek">✓ Pakai Potongan di Proyek</button>
          </div>
        </div>
      </div>
    </div>
  `;let h=l.querySelector(`#plg-kanvas`),g=h.getContext(`2d`,{willReadFrequently:!0}),_=l.querySelector(`#plg-bungkus-kanvas`),v=()=>{p&&(d.riwayatMask=d.riwayatMask.slice(0,d.indeksMask+1),d.riwayatMask.push(new Uint8Array(p)),d.riwayatMask.length>15&&d.riwayatMask.shift(),d.indeksMask=d.riwayatMask.length-1,y())},y=()=>{l.querySelector(`#plg-undo`).disabled=d.indeksMask<=0,l.querySelector(`#plg-redo`).disabled=d.indeksMask>=d.riwayatMask.length-1,l.querySelector(`#plg-reset`).disabled=!f},b=()=>{d.latarPratinjau===`gelap`?(_.style.backgroundImage=`none`,_.style.backgroundColor=`#1E1A17`):d.latarPratinjau===`terang`?(_.style.backgroundImage=`none`,_.style.backgroundColor=`#FFFFFF`):d.latarPratinjau===`warna`?(_.style.backgroundImage=`none`,_.style.backgroundColor=d.warnaLatar):(_.style.backgroundColor=`transparent`,_.style.backgroundImage=`conic-gradient(#ece8e1 90deg,#d8d1c5 90deg 180deg,#ece8e1 180deg 270deg,#d8d1c5 270deg)`)},x=()=>{if(!f||!p)return;let e=d.w,t=d.h,n=new ImageData(new Uint8ClampedArray(f.data),e,t),r=Number(d.haluskan||0);for(let i=0;i<t;i++)for(let a=0;a<e;a++){let o=i*e+a,s=p[o];if(r>0&&s>0&&s<255)s=Math.round(s);else if(r>0&&a>0&&a<e-1&&i>0&&i<t-1){let t=p[o]+p[o-1]+p[o+1]+p[o-e]+p[o+e];s=t>0&&t<1275?Math.round(t/5):p[o]}n.data[o*4+3]=s}let i=document.createElement(`canvas`);if(i.width=e,i.height=t,i.getContext(`2d`).putImageData(n,0,0),g.clearRect(0,0,e,t),g.save(),d.bayangan&&(g.shadowColor=`rgba(0,0,0,0.42)`,g.shadowBlur=12,g.shadowOffsetY=6),d.garisStiker>0){let n=d.garisStiker,r=document.createElement(`canvas`);r.width=e,r.height=t;let a=r.getContext(`2d`);a.drawImage(i,0,0),a.globalCompositeOperation=`source-in`,a.fillStyle=`#FFFFFF`,a.fillRect(0,0,e,t);for(let e=0;e<12;e++){let t=e/12*Math.PI*2;g.drawImage(r,Math.cos(t)*n,Math.sin(t)*n)}}if(g.drawImage(i,0,0),g.restore(),d.mode===`laso`&&d.poligon.length){g.save(),g.strokeStyle=`#E4572E`,g.lineWidth=2.5,g.setLineDash([5,3]),g.beginPath(),d.poligon.forEach((e,t)=>{t===0?g.moveTo(e.x,e.y):g.lineTo(e.x,e.y)}),g.stroke();for(let e of d.poligon)g.fillStyle=`#F6C85F`,g.fillRect(e.x-4,e.y-4,8,8);g.restore()}},S=async(e,t)=>{let n=new Image;await new Promise((t,r)=>{n.onload=t,n.onerror=r,n.src=e});let r=Math.min(1,520/Math.max(n.naturalWidth||480,n.naturalHeight||480));d.w=Math.max(120,Math.round((n.naturalWidth||480)*r)),d.h=Math.max(120,Math.round((n.naturalHeight||480)*r)),d.sumberUrl=e,d.nama=(t||`potongan`).replace(/\.[^.]+$/,``),h.width=d.w,h.height=d.h,g.clearRect(0,0,d.w,d.h),g.drawImage(n,0,0,d.w,d.h),f=g.getImageData(0,0,d.w,d.h),p=new Uint8Array(d.w*d.h).fill(255),d.riwayatMask=[],d.indeksMask=-1,d.poligon=[],v(),x(),l.querySelector(`#plg-petunjuk`).textContent=`Klik warna latar pada gambar atau pilih mode seleksi di kanan.`},C=(e,t,n=!0)=>{if(!f||!p)return;let r=d.w,i=d.h,a=f.data,o=Math.max(0,Math.min(r-1,Math.round(e))),s=Math.max(0,Math.min(i-1,Math.round(t))),c=(s*r+o)*4,l=a[c],u=a[c+1],m=a[c+2],h=d.toleransi,g=h*h*3;if(n){let e=new Uint8Array(r*i),t=[s*r+o];for(;t.length;){let n=t.pop();if(e[n])continue;e[n]=1;let o=a[n*4]-l,s=a[n*4+1]-u,c=a[n*4+2]-m;if(o*o+s*s+c*c<=g){p[n]=0;let e=n%r,a=(n-e)/r;e>0&&t.push(n-1),e<r-1&&t.push(n+1),a>0&&t.push(n-r),a<i-1&&t.push(n+r)}}}else for(let e=0;e<r*i;e++){let t=a[e*4]-l,n=a[e*4+1]-u,r=a[e*4+2]-m;t*t+n*n+r*r<=g&&(p[e]=0)}v(),x()},w=(e,t,n)=>{if(!p)return;let r=d.w,i=d.h,a=Math.max(2,Number(d.ukuranKuas||14)),o=a*a;for(let s=-a;s<=a;s++)for(let c=-a;c<=a;c++){if(c*c+s*s>o)continue;let a=Math.round(e+c),l=Math.round(t+s);a>=0&&a<r&&l>=0&&l<i&&(p[l*r+a]=n)}x()},T=e=>{let t=h.getBoundingClientRect();return{x:(e.clientX-t.left)/t.width*d.w,y:(e.clientY-t.top)/t.height*d.h}};h.addEventListener(`pointerdown`,e=>{if(!f)return;let{x:t,y:n}=T(e);if(d.mode===`warna`)C(t,n,!0);else if(d.mode===`laso`)d.poligon.push({x:t,y:n}),l.querySelector(`#plg-laso-jml`).textContent=String(d.poligon.length),x();else{m=!0;let e=d.mode===`kuas-hapus`||d.mode===`gores-latar`?0:255;d.mode===`gores-latar`?C(t,n,!0):w(t,n,e)}}),h.addEventListener(`pointermove`,e=>{if(!m||!f)return;let{x:t,y:n}=T(e);d.mode===`kuas-hapus`||d.mode===`gores-latar`?w(t,n,0):(d.mode===`kuas-pulih`||d.mode===`gores-objek`)&&w(t,n,255)}),window.addEventListener(`pointerup`,()=>{m&&(m=!1,v())}),t(l.querySelector(`#plg-pemilih`),{multi:!1,label:`Unggah Foto atau Ambil dari Gudang Aset`,onPilih:e=>S(e.dataUrl,e.nama)}),l.querySelectorAll(`[data-plg-mode]`).forEach(e=>{e.addEventListener(`click`,()=>{d.mode=e.dataset.plgMode,l.querySelectorAll(`[data-plg-mode]`).forEach(e=>e.classList.toggle(`aktif`,e.dataset.plgMode===d.mode)),l.querySelector(`#plg-laso-kontrol`).style.display=d.mode===`laso`?`flex`:`none`,x()})}),l.querySelector(`#plg-laso-terapkan`).addEventListener(`click`,()=>{if(!p||d.poligon.length<3){a(`Buat minimal 3 titik poligon terlebih dahulu.`,`peringatan`);return}let e=d.w,t=d.h,n=document.createElement(`canvas`);n.width=e,n.height=t;let r=n.getContext(`2d`);r.fillStyle=`#FFFFFF`,r.beginPath(),d.poligon.forEach((e,t)=>t===0?r.moveTo(e.x,e.y):r.lineTo(e.x,e.y)),r.closePath(),r.fill();let i=r.getImageData(0,0,e,t).data;for(let n=0;n<e*t;n++)p[n]=i[n*4+3]>128?255:0;d.poligon=[],l.querySelector(`#plg-laso-jml`).textContent=`0`,v(),x(),a(`Objek dipotong mengikuti poligon!`,`sukses`)}),l.querySelector(`#plg-laso-batal`).addEventListener(`click`,()=>{d.poligon=[],l.querySelector(`#plg-laso-jml`).textContent=`0`,x()}),l.querySelector(`#plg-otomatis-pojok`).addEventListener(`click`,()=>{f&&(C(2,2,!0),a(`Latar serupa di tepi gambar dihapus!`,`sukses`))});let E=e=>{if(!p)return;let t=d.w,n=d.h,r=new Uint8Array(p);for(let i=1;i<n-1;i++)for(let n=1;n<t-1;n++){let a=i*t+n;e?(p[a-1]>200||p[a+1]>200||p[a-t]>200||p[a+t]>200)&&(r[a]=255):(p[a-1]<50||p[a+1]<50||p[a-t]<50||p[a+t]<50)&&(r[a]=0)}p=r,v(),x()};l.querySelector(`#plg-tepi-kecil`).addEventListener(`click`,()=>E(!1)),l.querySelector(`#plg-tepi-besar`).addEventListener(`click`,()=>E(!0)),l.querySelector(`#plg-tol`).addEventListener(`input`,e=>{d.toleransi=Number(e.target.value),l.querySelector(`#plg-tol-val`).textContent=String(d.toleransi)}),l.querySelector(`#plg-kuas`).addEventListener(`input`,e=>{d.ukuranKuas=Number(e.target.value),l.querySelector(`#plg-kuas-val`).textContent=String(d.ukuranKuas)}),l.querySelector(`#plg-feather`).addEventListener(`input`,e=>{d.haluskan=Number(e.target.value),l.querySelector(`#plg-feather-val`).textContent=String(d.haluskan),x()}),l.querySelector(`#plg-stiker`).addEventListener(`input`,e=>{d.garisStiker=Number(e.target.value),l.querySelector(`#plg-stiker-val`).textContent=String(d.garisStiker),x()}),l.querySelector(`#plg-bayangan`).addEventListener(`change`,e=>{d.bayangan=e.target.checked,x()}),l.querySelector(`#plg-latar-mode`).addEventListener(`change`,e=>{d.latarPratinjau=e.target.value,b()}),l.querySelector(`#plg-warna-latar`).addEventListener(`input`,e=>{d.warnaLatar=e.target.value,d.latarPratinjau=`warna`,l.querySelector(`#plg-latar-mode`).value=`warna`,b()}),l.querySelector(`#plg-undo`).addEventListener(`click`,()=>{d.indeksMask<=0||(d.indeksMask--,p=new Uint8Array(d.riwayatMask[d.indeksMask]),y(),x())}),l.querySelector(`#plg-redo`).addEventListener(`click`,()=>{d.indeksMask>=d.riwayatMask.length-1||(d.indeksMask++,p=new Uint8Array(d.riwayatMask[d.indeksMask]),y(),x())}),l.querySelector(`#plg-reset`).addEventListener(`click`,()=>{p&&(p.fill(255),v(),x())}),l.querySelector(`#plg-ml-toggle`).addEventListener(`click`,async()=>{await i({judul:`Aktifkan Informasi Mode ML Opsional?`,pesan:`Segmentasi ML berbasis browser memerlukan unduhan berkas model ~45 MB dari CDN eksternal saat dipakai dan membutuhkan perangkat bertenaga. Tetap lanjutkan?`,labelYa:`Ya, Saya Mengerti`})&&(d.mlDiizinkan=!0,l.querySelector(`#plg-ml-status`).textContent=`Izin ML dicatat. Saat offline, mode lokal (Pilih Warna, Goresan, & Laso) tetap berjalan penuh tanpa unduhan eksternal.`,a(`Mode ML dicatat. Gunakan alat lokal kapan saja.`,`info`))}),l.querySelector(`#plg-dl-png`).addEventListener(`click`,()=>{f?h.toBlob(e=>{e&&s(e,`${d.nama}-potongan.png`)},`image/png`):a(`Muat gambar terlebih dahulu.`,`peringatan`)}),l.querySelector(`#plg-simpan-aset`).addEventListener(`click`,async()=>{if(!f)return;let t=h.toDataURL(`image/png`);await e({nama:`${d.nama} (Potongan)`,dataUrl:t,jenis:`potongan`,koleksi:`Potongan Objek`,tag:[`potongan`,`transparan`],dibuatDariTool:`penghapus-latar-gambar`}),a(`Potongan PNG transparan disimpan ke Gudang Aset!`,`sukses`)}),l.querySelector(`#plg-proyek`).addEventListener(`change`,e=>{d.proyekId=e.target.value}),l.querySelector(`#plg-pakai-proyek`).addEventListener(`click`,async()=>{if(!f){a(`Muat dan potong gambar terlebih dahulu.`,`peringatan`);return}let e={id:`ptg_${Date.now().toString(36)}`,gambarUrl:h.toDataURL(`image/png`),latarWarna:d.latarPratinjau===`warna`?d.warnaLatar:`#1F7A8C`},{proyek:t}=await o({proyekId:d.proyekId,jenis:`potongan`,item:e,judulScene:`Potongan ${d.nama}`,durasi:4,narasi:`Sorotan visual ${d.nama}.`});a(`Potongan disisipkan ke "${t.judul}"!`,`sukses`)})}export{l as renderPenghapusLatar};