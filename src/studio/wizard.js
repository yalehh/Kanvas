import { renderLangkah3Studio } from "./langkah3-panel.js";
import{A as e,F as t,H as n,I as r,L as i,N as a,O as o,S as s,at as c,d as l,g as u,it as d,j as f,k as p,m,ot as h,p as g,v as _,w as v,x as y,y as b}from"./core.js";import{A as x,C as S,D as C,E as w,F as T,I as E,L as D,M as O,N as k,R as A,_ as ee,a as j,b as M,c as N,d as P,f as F,g as te,i as ne,j as re,k as I,m as L,n as R,o as ie,p as z,r as ae,s as oe,t as se,u as ce,v as le,w as B,x as V,y as H}from"./mesin.js";import{n as U,t as W}from"./ai.js";import{i as G,t as K}from"./renderer.js";import{a as ue,i as de,n as q,r as fe,t as J}from"./model.js";import{a as pe,i as me,n as he,o as Y,r as ge,t as X}from"./prompt-thumbnail.js";function _e(e,t,{tandaiUbah:n,perbaruiFooter:r}){let i=h(`bank-ide`)||{},a=(h(`kategori`)||{tujuan:[]}).tujuan.filter(e=>e.id!==`Semua`),s=Object.keys(i),c=`topik`,l=s[0]||``,u=!1,d=new o(50);d.catat(t.ide);let f=()=>{d.catat(t.ide),n(),r()},p=()=>{let o=W(),m=t.ide.hookKandidat||[];e.innerHTML=`
      <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:0.5rem; margin-bottom:1rem;">
        <div>
          <h2>Langkah 1: Sumber Ide & Hook 3 Detik</h2>
          <p class="teks-sekunder" style="font-size:0.9rem;">Tentukan topik dan pilih kalimat pembuka paling kuat sebelum menyusun naskah.</p>
        </div>
        <div style="display:flex; align-items:center; gap:0.5rem;">
          ${o?`<span class="penanda-demo">Mode Demo</span>`:``}
          <button type="button" class="btn btn-kecil" id="btn-undo-ide" ${d.bisaUndo()?``:`disabled`} title="Urungkan (Ctrl+Z)">↶ Undo</button>
          <button type="button" class="btn btn-kecil" id="btn-redo-ide" ${d.bisaRedo()?``:`disabled`} title="Ulangi (Ctrl+Y)">↷ Redo</button>
        </div>
      </div>

      <div class="grid-2" style="align-items:start;">
        <section class="kartu" style="display:flex; flex-direction:column; gap:1rem;">
          <div class="tab-bar" role="tablist" aria-label="Sumber ide">
            <button type="button" class="tab-btn" role="tab" data-tab="topik" aria-selected="${c===`topik`}">Tulis topik</button>
            <button type="button" class="tab-btn" role="tab" data-tab="artikel" aria-selected="${c===`artikel`}">Tempel teks artikel</button>
            <button type="button" class="tab-btn" role="tab" data-tab="bank" aria-selected="${c===`bank`}">Pilih dari bank ide</button>
          </div>

          <div id="panel-sumber-ide"></div>

          <div class="bidang">
            <label class="label-bidang" for="ide-catatan">Catatan Tambahan / Kutipan (opsional)</label>
            <textarea id="ide-catatan" class="textarea" style="min-height:76px;" placeholder="Fakta kunci atau pesan utama yang wajib muncul...">${t.ide.catatan||``}</textarea>
          </div>

          <div style="display:flex; flex-wrap:wrap; gap:0.5rem;">
            <a href="#/tool/ruang-ide" class="btn btn-kecil">💡 Buka Ruang Ide</a>
            <a href="#/tool/peringkas-artikel" class="btn btn-kecil">📰 Peringkas Artikel</a>
            <a href="#/tool/bank-kutipan-fakta" class="btn btn-kecil">📚 Bank Kutipan</a>
          </div>
        </section>

        <section class="kartu" style="display:flex; flex-direction:column; gap:0.85rem;">
          <h3>Pengaturan Video</h3>
          <div class="grid-2" style="gap:0.75rem;">
            <div class="bidang">
              <label class="label-bidang" for="set-durasi">Durasi Target</label>
              <select id="set-durasi" class="select">
                ${[15,30,60,90].map(e=>`<option value="${e}" ${Number(t.pengaturan.durasi)===e?`selected`:``}>${e} detik</option>`).join(``)}
              </select>
            </div>
            <div class="bidang">
              <label class="label-bidang" for="set-rasio">Rasio Layar</label>
              <select id="set-rasio" class="select">
                <option value="9:16" ${t.pengaturan.rasio===`9:16`?`selected`:``}>9:16 (Vertikal)</option>
                <option value="1:1" ${t.pengaturan.rasio===`1:1`?`selected`:``}>1:1 (Persegi)</option>
                <option value="16:9" ${t.pengaturan.rasio===`16:9`?`selected`:``}>16:9 (Lanskap)</option>
              </select>
            </div>
          </div>

          <div class="grid-2" style="gap:0.75rem;">
            <div class="bidang">
              <label class="label-bidang" for="set-bahasa">Bahasa & Dialek</label>
              <select id="set-bahasa" class="select">
                ${[`Indonesia baku`,`Indonesia santai`,`Jawa`,`Sunda`].map(e=>`<option value="${e}" ${t.pengaturan.bahasa===e?`selected`:``}>${e}</option>`).join(``)}
              </select>
            </div>
            <div class="bidang">
              <label class="label-bidang" for="set-tujuan">Tujuan Konten</label>
              <select id="set-tujuan" class="select">
                ${a.map(e=>`<option value="${e.id}" ${t.pengaturan.tujuan===e.id?`selected`:``}>${e.nama}</option>`).join(``)}
              </select>
            </div>
          </div>

          <div class="bidang">
            <label class="label-bidang" for="set-nada">Nada Penyampaian</label>
            <select id="set-nada" class="select">
              ${[`lucu`,`serius`,`dramatis`,`hangat`].map(e=>`<option value="${e}" ${t.pengaturan.nada===e?`selected`:``}>${e[0].toUpperCase()+e.slice(1)}</option>`).join(``)}
            </select>
          </div>
        </section>
      </div>

      <section class="kartu" style="margin-top:1.5rem;">
        <div class="kepala-bagian">
          <div>
            <h3>Kalimat Pembuka (Hook 3 Detik)</h3>
            <p class="teks-sekunder" style="font-size:0.85rem;">Pilih satu hook terbaik atau tulis milikmu sendiri.</p>
          </div>
          <button type="button" class="btn btn-utama" id="btn-buat-5-hook" ${u?`disabled`:``}>
            ${u?`Menyusun hook...`:`🎣 Buatkan 5 variasi hook`}
          </button>
        </div>

        <div class="bidang" style="margin-bottom:1rem;">
          <label class="label-bidang" for="input-hook-terpilih">Hook Terpilih</label>
          <input id="input-hook-terpilih" class="input" type="text" value="${(t.ide.hookTerpilih||``).replace(/"/g,``)}" placeholder="Klik kartu di bawah atau ketik hook langsung..." />
        </div>

        <div id="wadah-kandidat-hook" class="grid-2" style="gap:0.85rem;" aria-live="polite"></div>
      </section>

      <section class="kartu" style="margin-top:1.25rem; background:var(--warna-permukaan-2);">
        <h3>Ringkasan Langkah 1</h3>
        <div class="meta-teks" style="margin-top:0.5rem; font-size:0.9rem;">
          <span><strong>Topik:</strong> ${t.ide.topik||`Belum diisi`}</span>
          <span>·</span>
          <span><strong>Hook:</strong> ${t.ide.hookTerpilih||`Belum dipilih`}</span>
          <span>·</span>
          <span><strong>Format:</strong> ${t.pengaturan.durasi}s · ${t.pengaturan.rasio}</span>
        </div>
      </section>
    `;let h=e.querySelector(`#panel-sumber-ide`);c===`topik`?(h.innerHTML=`
        <div class="bidang">
          <label class="label-bidang" for="ide-topik-input">Topik Video Utama *</label>
          <input id="ide-topik-input" class="input" type="text" value="${(t.ide.topik||``).replace(/"/g,``)}" placeholder="Contoh: 3 kesalahan anak kos saat mengatur gaji bulanan" />
        </div>
      `,h.querySelector(`#ide-topik-input`).addEventListener(`input`,e=>{t.ide.topik=e.target.value,f()})):c===`artikel`?(h.innerHTML=`
        <div class="bidang">
          <label class="label-bidang" for="ide-sumber-teks">Tempel Teks Artikel atau Catatan Panjang</label>
          <textarea id="ide-sumber-teks" class="textarea" placeholder="Tempel isi artikel di sini...">${t.ide.sumberTeks||``}</textarea>
          <button type="button" class="btn btn-kecil btn-sekunder" id="btn-ambil-topik-artikel" style="align-self:flex-start; margin-top:0.4rem;">Ekstrak Topik dari Teks Ini</button>
        </div>
      `,h.querySelector(`#ide-sumber-teks`).addEventListener(`input`,e=>{t.ide.sumberTeks=e.target.value,n()}),h.querySelector(`#btn-ambil-topik-artikel`).addEventListener(`click`,async()=>{let e=h.querySelector(`#ide-sumber-teks`).value.trim();if(!e){y(`Tempel teks artikel terlebih dahulu.`,`galat`);return}let n=e.split(/[.!?\n]/)[0].trim().slice(0,90);t.ide.topik=n||`Ringkasan artikel pilihan`,t.ide.sumberTeks=e,f(),c=`topik`,p(),y(`Topik utama diekstrak dari artikel!`,`sukses`)})):(h.innerHTML=`
        <div class="bidang">
          <label class="label-bidang" for="pilih-niche-bank">Pilih Niche</label>
          <select id="pilih-niche-bank" class="select">
            ${s.map(e=>`<option value="${e}" ${e===l?`selected`:``}>${e}</option>`).join(``)}
          </select>
        </div>
        <div style="display:flex; flex-direction:column; gap:0.45rem; max-height:220px; overflow-y:auto; margin-top:0.5rem;">
          ${(i[l]||[]).map(e=>`<button type="button" class="cari-item" data-pilih-ide="${e.replace(/"/g,``)}"><span>${e}</span><span>Pakai →</span></button>`).join(``)}
        </div>
      `,h.querySelector(`#pilih-niche-bank`).addEventListener(`change`,e=>{l=e.target.value,p()}),h.querySelectorAll(`[data-pilih-ide]`).forEach(e=>{e.addEventListener(`click`,()=>{t.ide.topik=e.dataset.pilihIde,f(),c=`topik`,p(),y(`Ide dimasukkan ke topik proyek!`,`sukses`)})})),e.querySelectorAll(`[data-tab]`).forEach(e=>{e.addEventListener(`click`,()=>{c=e.dataset.tab,p()})});let g=(i,a)=>{e.querySelector(i).addEventListener(`change`,e=>{t.pengaturan[a]=a===`durasi`?Number(e.target.value):e.target.value,n(),r()})};g(`#set-durasi`,`durasi`),g(`#set-rasio`,`rasio`),g(`#set-bahasa`,`bahasa`),g(`#set-tujuan`,`tujuan`),g(`#set-nada`,`nada`),e.querySelector(`#ide-catatan`).addEventListener(`input`,e=>{t.ide.catatan=e.target.value,n()}),e.querySelector(`#input-hook-terpilih`).addEventListener(`input`,e=>{t.ide.hookTerpilih=e.target.value,n(),r()});let _=e.querySelector(`#wadah-kandidat-hook`);u?_.innerHTML=`<div class="skeleton"></div><div class="skeleton"></div>`:m.length===0?_.innerHTML=`<p class="teks-sekunder">Belum ada variasi hook. Klik "Buatkan 5 variasi hook" di atas.</p>`:m.forEach((e,r)=>{let i=t.ide.hookTerpilih===e.teks,a=document.createElement(`div`);a.className=`kartu`,a.style.padding=`0.85rem`,a.style.background=i?`var(--warna-sorot)`:`var(--warna-permukaan-2)`,a.style.color=i?`var(--warna-sorot-teks)`:`var(--warna-teks)`,a.innerHTML=`
          <p style="font-weight:700; margin-bottom:0.65rem;">"${e.teks}"</p>
          <div style="display:flex; flex-wrap:wrap; gap:0.4rem;">
            <button type="button" class="btn btn-kecil btn-utama" data-h-aksi="pilih">${i?`✓ Dipilih`:`Pilih Hook`}</button>
            <button type="button" class="btn btn-kecil" data-h-aksi="kunci">${e.terkunci?`🔒 Terkunci`:`🔓 Kunci`}</button>
            <button type="button" class="btn btn-kecil" data-h-aksi="salin">📋 Salin</button>
            <button type="button" class="btn btn-kecil" data-h-aksi="ulang">↻ Ulang</button>
          </div>
        `,a.querySelector(`[data-h-aksi="pilih"]`).addEventListener(`click`,()=>{t.ide.hookTerpilih=e.teks,t.scenes[0]&&(t.scenes[0].narasi=e.teks),f(),p()}),a.querySelector(`[data-h-aksi="kunci"]`).addEventListener(`click`,()=>{e.terkunci=!e.terkunci,n(),p()}),a.querySelector(`[data-h-aksi="salin"]`).addEventListener(`click`,()=>{navigator.clipboard?.writeText(e.teks),y(`Hook disalin ke papan klip.`)}),a.querySelector(`[data-h-aksi="ulang"]`).addEventListener(`click`,async()=>{if(e.terkunci){y(`Hook ini dikunci. Buka kunci terlebih dahulu.`);return}let n=await U({sistem:`Buat 1 hook video pendek 3 detik berbahasa Indonesia dalam JSON { "hooks": [{"teks": "..."}] }`,pengguna:`Topik: ${t.ide.topik}. Nada: ${t.pengaturan.nada}.`,format:`hooks`,konteks:{topik:t.ide.topik}}),i=n.data?.hooks?.[r%(n.data?.hooks?.length||1)]?.teks;i&&(e.teks=i,f(),p())}),_.appendChild(a)}),e.querySelector(`#btn-buat-5-hook`).addEventListener(`click`,async()=>{if(!(t.ide.topik||``).trim())y(`Isi topik terlebih dahulu sebelum membuat hook.`,`galat`);else{u=!0,p();try{let e=await U({sistem:`Buat tepat 5 hook pembuka video pendek 3 detik berbahasa Indonesia. Keluarkan JSON { "hooks": [{"teks": "..."}] }`,pengguna:`Topik: ${t.ide.topik}. Bahasa: ${t.pengaturan.bahasa}. Tujuan: ${t.pengaturan.tujuan}. Nada: ${t.pengaturan.nada}.`,format:`hooks`,konteks:{topik:t.ide.topik}}),n=e.data?.hooks||[],r=t.ide.hookKandidat||[];t.ide.hookKandidat=n.map((e,t)=>r[t]?.terkunci?r[t]:{id:`hk_${t+1}`,teks:e.teks||String(e),terkunci:!1}),!t.ide.hookTerpilih&&t.ide.hookKandidat[0]&&(t.ide.hookTerpilih=t.ide.hookKandidat[0].teks),f(),y(e.modeDemo?`5 hook contoh (Mode Demo) siap dipilih.`:`5 variasi hook berhasil dibuat!`,`sukses`)}catch(e){y(e.message,`galat`)}finally{u=!1,p()}}}),e.querySelector(`#btn-undo-ide`).addEventListener(`click`,()=>{let e=d.undo();e&&(t.ide=e,n(),p())}),e.querySelector(`#btn-redo-ide`).addEventListener(`click`,()=>{let e=d.redo();e&&(t.ide=e,n(),p())})};p()}function ve(e,t,{tandaiUbah:n,perbaruiFooter:r}){let i=!1,o=e=>{let n=j(t,e),r=new Blob([n],{type:`text/plain;charset=utf-8`}),i=document.createElement(`a`);i.href=URL.createObjectURL(r),i.download=`${R(t.judul)}_naskah.${e}`,i.click(),URL.revokeObjectURL(i.href)},s=()=>{e.innerHTML=`
      <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:0.75rem; margin-bottom:1.25rem;">
        <div>
          <h2>Langkah 2: Naskah & Papan Cerita</h2>
          <p class="teks-sekunder" style="font-size:0.9rem;">
            Total durasi saat ini: <strong class="tabular">${(t.scenes||[]).reduce((e,t)=>e+Number(t.durasi||0),0)} detik</strong> (target ${t.pengaturan.durasi} detik) · ${t.scenes.length} adegan.
          </p>
        </div>
        <div style="display:flex; gap:0.5rem; flex-wrap:wrap; align-items:center;">
          ${W()?`<span class="penanda-demo">Mode Demo</span>`:``}
          <button type="button" class="btn btn-utama" id="btn-susun-naskah-ai" ${i?`disabled`:``}>
            ${i?`Menyusun adegan...`:`✨ Susun Naskah Otomatis`}
          </button>
          <button type="button" class="btn" id="btn-tambah-scene">+ Tambah Adegan</button>
          <button type="button" class="btn btn-kecil" id="btn-ekspor-txt">Ekspor .TXT</button>
          <button type="button" class="btn btn-kecil" id="btn-ekspor-md">Ekspor .MD</button>
        </div>
      </div>

      <div id="daftar-kartu-scene" style="display:flex; flex-direction:column; gap:1rem;"></div>
    `;let c=e.querySelector(`#daftar-kartu-scene`);i?c.innerHTML=`<div class="skeleton"></div><div class="skeleton"></div>`:(t.scenes.forEach((e,i)=>{let a=document.createElement(`article`);a.className=`kartu`,a.innerHTML=`
        <div style="display:flex; justify-content:space-between; align-items:center; gap:0.5rem; flex-wrap:wrap; margin-bottom:0.75rem;">
          <strong style="font-family:var(--font-judul); font-size:1.05rem;">Adegan ${i+1}: ${e.judul||`Tanpa Judul`}</strong>
          <div style="display:flex; gap:0.35rem;">
            <button type="button" class="btn btn-kecil" data-s-aksi="naik" ${i===0?`disabled`:``} aria-label="Geser adegan naik">↑</button>
            <button type="button" class="btn btn-kecil" data-s-aksi="turun" ${i===t.scenes.length-1?`disabled`:``} aria-label="Geser adegan turun">↓</button>
            <button type="button" class="btn btn-kecil btn-bahaya" data-s-aksi="hapus" ${t.scenes.length<=1?`disabled`:``}>Hapus</button>
          </div>
        </div>

        <div class="grid-2" style="gap:0.85rem;">
          <div class="bidang">
            <label class="label-bidang">Judul Adegan</label>
            <input class="input" data-field="judul" value="${(e.judul||``).replace(/"/g,``)}" />
          </div>
          <div class="grid-2" style="gap:0.5rem;">
            <div class="bidang">
              <label class="label-bidang">Durasi (detik)</label>
              <input class="input tabular" type="number" min="2" max="45" data-field="durasi" value="${e.durasi||5}" />
            </div>
            <div class="bidang">
              <label class="label-bidang">Transisi</label>
              <select class="select" data-field="transisi">
                ${[`potong`,`pudar`,`geser`,`zoom`,`tirai`].map(t=>`<option value="${t}" ${e.transisi===t?`selected`:``}>${t}</option>`).join(``)}
              </select>
            </div>
          </div>

          <div class="bidang">
            <label class="label-bidang">Narasi Suara</label>
            <textarea class="textarea" style="min-height:80px;" data-field="narasi">${e.narasi||``}</textarea>
          </div>

          <div class="bidang">
            <label class="label-bidang">Deskripsi Visual & Teks Layar</label>
            <textarea class="textarea" style="min-height:54px;" data-field="deskripsiVisual" placeholder="Apa yang terlihat di layar...">${e.deskripsiVisual||``}</textarea>
            <input class="input" style="margin-top:0.35rem;" data-field="teksLayar" placeholder="Teks layar singkat (opsional)" value="${(e.teksLayar||``).replace(/"/g,``)}" />
          </div>
        </div>
      `,a.querySelectorAll(`[data-field]`).forEach(t=>{t.addEventListener(`input`,i=>{let a=t.dataset.field;e[a]=a===`durasi`?Math.max(1,Number(i.target.value)||5):i.target.value,a===`narasi`&&(e.audio=e.audio||{},e.audio.durasiNarasi=V(e.narasi)),n(),r()})}),a.querySelector(`[data-s-aksi="naik"]`).addEventListener(`click`,()=>{i!==0&&([t.scenes[i-1],t.scenes[i]]=[t.scenes[i],t.scenes[i-1]],n(),s())}),a.querySelector(`[data-s-aksi="turun"]`).addEventListener(`click`,()=>{i>=t.scenes.length-1||([t.scenes[i+1],t.scenes[i]]=[t.scenes[i],t.scenes[i+1]],n(),s())}),a.querySelector(`[data-s-aksi="hapus"]`).addEventListener(`click`,()=>{t.scenes.length<=1||(t.scenes.splice(i,1),n(),s())}),c.appendChild(a)}),e.querySelector(`#btn-tambah-scene`).addEventListener(`click`,()=>{t.scenes.push(a(t.scenes.length+1,`Isi narasi adegan tambahan di sini.`)),n(),s()}),e.querySelector(`#btn-ekspor-txt`).addEventListener(`click`,()=>o(`txt`)),e.querySelector(`#btn-ekspor-md`).addEventListener(`click`,()=>o(`md`)),e.querySelector(`#btn-susun-naskah-ai`).addEventListener(`click`,async()=>{i=!0,s();try{let e=(await U({sistem:`Buat 5 adegan naskah video pendek dalam JSON { "scenes": [{"judul","durasi","narasi","deskripsiVisual","teksLayar","pose","ekspresi","latar","kamera"}] }`,pengguna:`Topik: ${t.ide.topik}. Hook: ${t.ide.hookTerpilih}. Durasi: ${t.pengaturan.durasi}s.`,format:`naskah`,konteks:{topik:t.ide.topik,hook:t.ide.hookTerpilih,durasi:t.pengaturan.durasi}})).data?.scenes||[];e.length>0&&(t.scenes=e.map((e,n)=>({...a(n+1,e.narasi),judul:e.judul||`Adegan ${n+1}`,durasi:Number(e.durasi||6),narasi:e.narasi||``,deskripsiVisual:e.deskripsiVisual||``,teksLayar:e.teksLayar||``,efekKamera:e.kamera||`diam`,latar:{preset:e.latar||`rumah`,warnaUtama:t.gaya?.palet?.latar||`#FBF6EC`,warnaAksen:t.gaya?.palet?.sorot||`#F6C85F`,pola:`halus`},audio:{sumber:`tts`,rekamanId:null,presetId:`narator-hangat`,durasiNarasi:V(e.narasi)}})),n(),y(`Naskah & papan cerita disusun!`,`sukses`))}catch(e){y(e.message,`galat`)}finally{i=!1,s()}}))};s()}function Z(e,t,{tandaiUbah:n,perbaruiFooter:r}){let i=h(`katalog-tokoh`)||[],a=h(`tokoh-bagian`)||{ekspresi:[]},o=0,c=0,u=()=>{if(t.tokoh.length!==0)for(let e of t.scenes)e.penempatan&&e.penempatan.length!==0||(e.penempatan=[{tokohId:t.tokoh[0].id,x:50,y:64,skala:1.4,hadap:`kanan`,pose:`bicara`,ekspresi:t.tokoh[0].ekspresiDefault||`senang`,aksi:`bicara`,masuk:`pudar`,keluar:`pudar`}])},d=e=>{let i={id:f(`tkh`),katalogId:e.id||null,nama:e.nama,peran:e.peran,kategori:e.kategori,rakitan:structuredClone(e.rakitan),warna:structuredClone(e.warna),ekspresiDefault:e.ekspresiDefault||`senang`,kecepatanGerak:1};t.tokoh.push(i),t.audio.suara.push({tokohId:i.id,presetId:S(i),rate:1,pitch:1,volume:1,jeda:150}),u(),n(),r()},p=()=>{let e=t.scenes.map(e=>`${e.narasi} ${e.deskripsiVisual}`).join(` `).toLowerCase(),n=i.map(n=>{let r=0;for(let t of(n.kataKunci||``).split(/\s+/))t.length>3&&e.includes(t)&&(r+=3);return e.includes((t.pengaturan?.tujuan||``).toLowerCase())&&(r+=1),{t:n,s:r}});return n.sort((e,t)=>t.s-e.s),n.slice(0,6).map(e=>e.t)},_=()=>{let e=``,t=document.createElement(`div`),n=p();t.innerHTML=`
      <div style="margin-bottom:0.75rem;">
        <strong>Saran Tokoh Sesuai Naskah</strong>
        <div style="display:flex; gap:0.5rem; overflow-x:auto; padding:0.4rem 0;" id="baris-saran-tokoh"></div>
      </div>
      <div class="bidang" style="margin-bottom:0.75rem;">
        <label class="label-bidang" for="cari-tokoh-modal">Cari dari 500 Tokoh Katalog</label>
        <input id="cari-tokoh-modal" class="input" type="search" placeholder="Ketik nama, peran (Dokter, Kucing, Pelajar, Dalang)..." />
      </div>
      <div id="hasil-tokoh-modal" style="display:grid; grid-template-columns:repeat(auto-fill, minmax(150px, 1fr)); gap:0.65rem; max-height:330px; overflow-y:auto;"></div>
    `;let r=b({judul:`Pilih Tokoh untuk Proyek`,isiNode:t,lebarMaks:720}),a=t.querySelector(`#baris-saran-tokoh`);for(let e of n.slice(0,4)){let t=document.createElement(`button`);t.type=`button`,t.className=`btn btn-kecil btn-sorot`,t.textContent=`+ ${e.nama} (${e.peran})`,t.addEventListener(`click`,()=>{d(e),r(),x(),y(`${e.nama} ditambahkan ke proyek!`,`sukses`)}),a.appendChild(t)}let o=t.querySelector(`#hasil-tokoh-modal`),s=()=>{let t=e.trim().toLowerCase(),n=i.filter(e=>!t||e.nama.toLowerCase().includes(t)||e.peran.toLowerCase().includes(t)||e.kategori.toLowerCase().includes(t)).slice(0,36);o.innerHTML=``;for(let e of n){let t=document.createElement(`button`);t.type=`button`,t.className=`kartu`,t.style.padding=`0.6rem`,t.style.textAlign=`center`,t.innerHTML=`
          <div style="display:flex; justify-content:center;">${l(e,{lebar:76,tinggi:92})}</div>
          <strong style="font-size:0.85rem;">${e.nama}</strong>
          <div class="teks-sekunder" style="font-size:0.74rem;">${e.peran}</div>
        `,t.addEventListener(`click`,()=>{d(e),r(),x(),y(`${e.nama} ditambahkan ke tokoh tetap proyek!`,`sukses`)}),o.appendChild(t)}};t.querySelector(`#cari-tokoh-modal`).addEventListener(`input`,t=>{e=t.target.value,s()}),s()},rerenderFn=()=>{},x=()=>{rerenderFn();};const cleanup=renderLangkah3Studio(e,t,n,r,{ambilTokohKatalog:p,bukaPemilihTokoh:_,renderTokohMini:l,POSE_DAFTAR:m,AKSI_DAFTAR:g,katalogTokoh:i});rerenderFn=()=>{Z(e,t,{tandaiUbah:n,perbaruiFooter:r});};return cleanup;}function Q(e,t={}){let n=document.createElement(`div`);n.className=`kanvas-bungkus`;let r=e?.pengaturan?.rasio||`9:16`,i=F(e),a=A(e);n.innerHTML=`
    <div style="display:flex; width:100%; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:0.5rem;">
      <strong id="label-scene-pemutar" style="font-size:0.9rem;">Adegan 1</strong>
      <div style="display:flex; gap:0.5rem; align-items:center;">
        <label style="font-size:0.78rem; display:inline-flex; align-items:center; gap:0.3rem;">
          <input type="checkbox" id="cek-zona-aman" /> Zona aman platform
        </label>
        <span class="mono" id="info-fps-pemutar" style="font-size:0.75rem; opacity:0.75;">-- fps</span>
      </div>
    </div>

    <div class="panggung-svg-bingkai" data-rasio="${r}" style="aspect-ratio:${r.replace(`:`,`/`)};">
      <div id="panggung-svg-isi" style="width:100%; height:100%;"></div>
      <div id="lapisan-subtitle-live" style="position:absolute; left:8%; right:8%; text-align:center; pointer-events:none; bottom:18%;"></div>
      <div id="lapisan-zona-aman" class="zona-aman-overlay" hidden></div>
    </div>

    <div style="width:100%; display:flex; align-items:center; gap:0.5rem; flex-wrap:wrap;">
      <button type="button" class="btn btn-utama btn-kecil" id="btn-putar-jeda" aria-label="Putar pratinjau">▶ Putar</button>
      <button type="button" class="btn btn-kecil" id="btn-ulang-putar" aria-label="Ulang dari awal">↺ Ulang</button>
      <input type="range" id="slider-waktu-putar" min="0" max="${i}" step="0.05" value="0" aria-label="Posisi waktu pratinjau" style="flex:1; min-width:120px;" />
      <span class="mono" id="teks-waktu-putar" style="font-size:0.8rem;">0.0 / ${i.toFixed(1)}s</span>
    </div>
  `;let o=n.querySelector(`#panggung-svg-isi`),s=n.querySelector(`#lapisan-subtitle-live`),l=n.querySelector(`#lapisan-zona-aman`),u=n.querySelector(`#cek-zona-aman`),d=n.querySelector(`#btn-putar-jeda`),f=n.querySelector(`#btn-ulang-putar`),p=n.querySelector(`#slider-waktu-putar`),m=n.querySelector(`#teks-waktu-putar`),h=n.querySelector(`#label-scene-pemutar`),g=n.querySelector(`#info-fps-pemutar`),_=!1,v=Number(t.waktuAwal||0),y=null,b=0,x=null,S=null,E=0,D=0;u.addEventListener(`change`,()=>{l.hidden=!u.checked});let O=t=>{let n=e?.scenes||[],r=0;for(let e=0;e<n.length;e++){let i=Math.max(1,Number(n[e].durasi||5));if(t<r+i||e===n.length-1)return{scene:n[e],indeks:e,lokal:Math.max(0,t-r)};r+=i}return{scene:n[0],indeks:0,lokal:0}},k=n=>{let{scene:r,indeks:c,lokal:l}=O(n);if(!r)return;h.textContent=`Adegan ${c+1}: ${r.judul||`Tanpa Judul`}`,G(r,e,o,{waktu:l,idSuffix:`pemutar`});let u=a.find(e=>n>=e.mulai&&n<=e.selesai);if(u){let t=T(u.gayaId||e?.subtitle?.gayaDefault),n=e?.subtitle?.posisi||`bawah`;s.style.bottom=n===`bawah`?`18%`:n===`tengah`?`45%`:`auto`,s.style.top=n===`atas`?`16%`:`auto`,s.innerHTML=`<span style="display:inline-block; padding:4px 10px; border-radius:8px; font-family:'${t.font}',sans-serif; font-weight:${t.tebal}; font-size:0.95rem; color:${t.warnaTeks}; background:${t.warnaLatar}; text-shadow:1px 1px 0 ${t.warnaGaris};">${u.teks}</span>`}else s.innerHTML=``;p.value=String(Math.min(i,n)),m.textContent=`${n.toFixed(1)} / ${i.toFixed(1)}s`,t.onWaktuBerubah&&t.onWaktuBerubah(n)},j=()=>{if(ee(),S){try{S.stop()}catch{}S=null}},M=()=>{let t=e?.audio?.musik;if(!t||t.trackId===`senyap`)return;let n=z();if(!n)return;let r=C(n,t.trackId,Math.max(8,i)),a=n.createBufferSource();a.buffer=r,a.loop=!0;let o=n.createGain();o.gain.value=Number(t.volume??.35)*Number(e?.audio?.mixer?.musik??.4),a.connect(o),o.connect(n.destination),a.start(0),S=a},N=()=>{_=!1,d.textContent=`▶ Putar`,cancelAnimationFrame(y),j()},P=()=>{if(_){N();return}v>=i-.05&&(v=0),_=!0,d.textContent=`⏸ Jeda`,b=performance.now(),D=b,E=0,x=null,M();let t=n=>{if(!_)return;let r=Math.min(.1,(n-b)/1e3);if(b=n,v+=r,E++,n-D>=800){let e=Math.round(E*1e3/(n-D));g.textContent=`${e} fps`,c(`diag-fps-terakhir`,{fps:e,diukur:new Date().toISOString()}),D=n,E=0}if(v>=i){v=i,k(v),N();return}let{scene:a}=O(v);if(a&&a.id!==x){x=a.id,a.audio?.sumber===`tts`&&(a.narasi||``).trim()&&H(a.narasi,{presetId:a.audio.presetId}).catch(()=>{});let t=z();if(t){for(let n of e?.audio?.efek||[])if(Math.abs((n.waktu||0)-v)<.3){let e=w(t,n.sfxId,{durasi:n.durasi,pitch:n.pitch}),r=t.createBufferSource();r.buffer=e,r.connect(t.destination),r.start()}}}k(v),y=requestAnimationFrame(t)};y=requestAnimationFrame(t)};return d.addEventListener(`click`,P),f.addEventListener(`click`,()=>{N(),v=0,k(0)}),p.addEventListener(`input`,()=>{N(),v=Number(p.value),k(v)}),k(v),{elemen:n,setWaktu(e){v=Math.max(0,Math.min(i,Number(e)||0)),k(v)},putarAtauJeda:P,hancurkan(){N()}}}var ye={visual:`#F6C85F`,teks:`#A8DADC`,narasi:`#E4572E`,musik:`#1F7A8C`,efek:`#80ED99`,subtitle:`#CDB4DB`};function be(e,{onUbah:t,onScrub:n,onPutarJeda:r}){e.timeline=fe(e);let i=document.createElement(`div`);i.className=`timeline-wadah`,i.tabIndex=0,i.setAttribute(`aria-label`,`Timeline multi-track video`);let a=null,o=()=>{let r=e.timeline,u=r.zoom||36,d=Math.max(12,F(e)+4),f=Math.round(d*u);i.innerHTML=`
      <div class="timeline-toolbar">
        <div style="display:flex; align-items:center; gap:0.5rem; flex-wrap:wrap;">
          <button type="button" class="btn btn-kecil" id="tl-split" title="Pisah klip di posisi playhead (S)">✂ Pisah (S)</button>
          <button type="button" class="btn btn-kecil" id="tl-duplikat" title="Duplikat klip terpilih">⧉ Duplikat</button>
          <button type="button" class="btn btn-kecil" id="tl-hapus" title="Hapus klip terpilih (Del)">🗑 Hapus</button>
          <button type="button" class="btn btn-kecil" id="tl-tambah-penanda" title="Tambah penanda berwarna">⚑ Penanda</button>
        </div>
        <div style="display:flex; align-items:center; gap:0.6rem;">
          <label for="tl-zoom" style="font-size:0.78rem; font-weight:700;">Zoom</label>
          <input id="tl-zoom" type="range" min="18" max="90" value="${u}" style="width:110px;" />
          <span class="mono" style="font-size:0.78rem;" id="tl-playhead-label">${Number(r.playhead||0).toFixed(2)}s</span>
        </div>
      </div>

      <div class="timeline-badan">
        <div class="timeline-sidebar">
          <div style="height:28px; border-bottom:2px solid var(--warna-garis); font-size:0.72rem; font-weight:700; padding:4px 8px;">TRACK</div>
          ${r.track.map(e=>`
            <div class="timeline-track-label">
              <span style="overflow:hidden; text-overflow:ellipsis; white-space:nowrap;">${e.nama}</span>
              <span style="display:flex; gap:2px;">
                <button type="button" class="btn-polos" data-tr-aksi="bisu" data-tr-id="${e.id}" title="Bisu track" aria-pressed="${e.bisu}" style="padding:2px 4px; font-size:0.7rem; opacity:${e.bisu?1:.5};">🔇</button>
                <button type="button" class="btn-polos" data-tr-aksi="kunci" data-tr-id="${e.id}" title="Kunci track" aria-pressed="${e.kunci}" style="padding:2px 4px; font-size:0.7rem; opacity:${e.kunci?1:.5};">🔒</button>
              </span>
            </div>
          `).join(``)}
        </div>

        <div class="timeline-scroll" id="tl-scroll">
          <div style="position:relative; width:${f}px;">
            <div id="tl-penggaris" style="height:28px; border-bottom:2px solid var(--warna-garis); position:relative; cursor:pointer; background:var(--warna-permukaan-2);">
              ${Array.from({length:Math.ceil(d)+1},(e,t)=>`<span class="mono" style="position:absolute; left:${t*u}px; top:4px; font-size:0.68rem; border-left:1px solid var(--warna-garis-halus); padding-left:3px;">${t}s</span>`).join(``)}
              ${(r.penanda||[]).map(e=>`<span title="Penanda ${e.waktu.toFixed(1)}s" style="position:absolute; left:${e.waktu*u}px; top:0; bottom:0; width:6px; background:${e.warna||`#E4572E`};"></span>`).join(``)}
            </div>

            ${r.track.map(e=>`
              <div class="timeline-track-baris" data-track-id="${e.id}">
                ${e.klip.map(t=>{let n=t.mulai*u,r=Math.max(24,t.durasi*u),i=a?.klipId===t.id,o=ye[e.jenis]||`#F6C85F`;return`
                      <div class="timeline-klip" data-track-id="${e.id}" data-klip-id="${t.id}" data-terpilih="${i}"
                           style="left:${n}px; width:${r}px; background:${o}; color:#1B1815;"
                           title="${t.properti?.label||e.nama} (${t.durasi.toFixed(1)}s)">
                        <span style="overflow:hidden; text-overflow:ellipsis;">${t.properti?.label||e.nama}</span>
                        <span data-resize="kanan" title="Ubah durasi" style="position:absolute; right:0; top:0; bottom:0; width:8px; cursor:ew-resize; background:rgba(0,0,0,0.18);"></span>
                      </div>
                    `}).join(``)}
              </div>
            `).join(``)}

            <div class="timeline-playhead" id="tl-playhead" style="left:${(r.playhead||0)*u}px;"></div>
          </div>
        </div>
      </div>
    `;let p=i.querySelector(`#tl-penggaris`);p.addEventListener(`mousedown`,e=>{let t=p.getBoundingClientRect(),a=Math.max(0,(e.clientX-t.left)/u);r.playhead=Number(a.toFixed(2)),i.querySelector(`#tl-playhead`).style.left=`${r.playhead*u}px`,i.querySelector(`#tl-playhead-label`).textContent=`${r.playhead.toFixed(2)}s`,n&&n(r.playhead)}),i.querySelector(`#tl-zoom`).addEventListener(`input`,e=>{r.zoom=Number(e.target.value),o()}),i.querySelectorAll(`[data-tr-aksi]`).forEach(e=>{e.addEventListener(`click`,()=>{let n=r.track.find(t=>t.id===e.dataset.trId);n&&(e.dataset.trAksi===`bisu`&&(n.bisu=!n.bisu),e.dataset.trAksi===`kunci`&&(n.kunci=!n.kunci),o(),t&&t())})}),i.querySelectorAll(`.timeline-klip`).forEach(n=>{n.addEventListener(`mousedown`,i=>{i.stopPropagation();let s=n.dataset.trackId,c=n.dataset.klipId;a={trackId:s,klipId:c};let l=r.track.find(e=>e.id===s),d=l?.klip.find(e=>e.id===c);if(!d||l.kunci){o();return}let f=i.target.dataset?.resize===`kanan`,p=i.clientX,m=d.mulai,h=d.durasi,g=e=>{let t=(e.clientX-p)/u;if(f){let e=q(r,Math.max(m+.5,m+h+t),d.id);d.durasi=Number(Math.max(.5,e-m).toFixed(2)),n.style.width=`${Math.max(24,d.durasi*u)}px`}else d.mulai=q(r,Math.max(0,m+t),d.id),n.style.left=`${d.mulai*u}px`},_=()=>{window.removeEventListener(`mousemove`,g),window.removeEventListener(`mouseup`,_),ue(e),o(),t&&t()};window.addEventListener(`mousemove`,g),window.addEventListener(`mouseup`,_)})}),i.querySelector(`#tl-split`).addEventListener(`click`,()=>s()),i.querySelector(`#tl-duplikat`).addEventListener(`click`,()=>c()),i.querySelector(`#tl-hapus`).addEventListener(`click`,()=>l()),i.querySelector(`#tl-tambah-penanda`).addEventListener(`click`,()=>{r.penanda=r.penanda||[],r.penanda.push({waktu:Number(r.playhead||0),warna:`#E4572E`}),o(),t&&t()})},s=()=>{if(!a){y(`Pilih satu klip di timeline terlebih dahulu.`);return}let n=e.timeline.track.find(e=>e.id===a.trackId);n&&!n.kunci&&(de(n,a.klipId,e.timeline.playhead||0)?(o(),t&&t(),y(`Klip dipisah di posisi playhead.`,`sukses`)):y(`Geser playhead ke tengah klip untuk memisah.`))},c=()=>{if(!a)return;let n=e.timeline.track.find(e=>e.id===a.trackId),r=n?.klip.find(e=>e.id===a.klipId);r&&!n.kunci&&(n.klip.push({...structuredClone(r),id:`${r.id}_dup_${Date.now().toString(36).slice(-3)}`,mulai:Number((r.mulai+r.durasi).toFixed(2))}),o(),t&&t())},l=()=>{if(!a)return;let n=e.timeline.track.find(e=>e.id===a.trackId);n&&!n.kunci&&(n.klip=n.klip.filter(e=>e.id!==a.klipId),a=null,o(),t&&t())};return i.addEventListener(`keydown`,t=>{if(t.target.tagName===`INPUT`)return;let i=e.timeline;t.code===`Space`?(t.preventDefault(),r&&r()):t.key===`s`||t.key===`S`?(t.preventDefault(),s()):t.key===`Delete`||t.key===`Backspace`?(t.preventDefault(),l()):t.key===`ArrowRight`||t.key===`l`||t.key===`L`?(t.preventDefault(),i.playhead=Number(((i.playhead||0)+(t.key===`ArrowRight`?.04:.5)).toFixed(2)),n&&n(i.playhead),o()):(t.key===`ArrowLeft`||t.key===`j`||t.key===`J`)&&(t.preventDefault(),i.playhead=Number(Math.max(0,(i.playhead||0)-(t.key===`ArrowLeft`?.04:.5)).toFixed(2)),n&&n(i.playhead),o())}),o(),{elemen:i,perbaruiPlayhead(t){e.timeline.playhead=Number(t||0);let n=i.querySelector(`#tl-playhead`),r=i.querySelector(`#tl-playhead-label`);n&&(n.style.left=`${e.timeline.playhead*(e.timeline.zoom||36)}px`),r&&(r.textContent=`${e.timeline.playhead.toFixed(2)}s`)},muatUlang:o}}function xe(e,t,{tandaiUbah:n,perbaruiFooter:r}){let i=`suara`,a=`Semua`,o=null,s=null,c=null,l=()=>{if(c){try{c.stop()}catch{}c=null}},u=e=>{if(i===`suara`){e.innerHTML=`
        <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:0.5rem; margin-bottom:0.85rem;">
          <div>
            <strong>Suara Narasi per Adegan (84 Preset)</strong>
            <p class="teks-sekunder" style="font-size:0.82rem;">
              ${te().adaIndonesia?`Suara bahasa Indonesia (id-ID) terdeteksi di perangkat.`:`Perangkat tidak memiliki suara id-ID bawaan; aplikasi memakai fallback suara sistem & sintesis lokal.`}
            </p>
          </div>
          <button type="button" class="btn btn-utama btn-kecil" id="btn-buat-semua-narasi">🗣️ Hitung & Siapkan Semua Narasi</button>
        </div>
        <div id="daftar-suara-scene" style="display:flex; flex-direction:column; gap:0.75rem;"></div>
      `;let i=e.querySelector(`#daftar-suara-scene`);t.scenes.forEach((t,a)=>{let o=V(t.narasi),s=o>Number(t.durasi||5),c=document.createElement(`div`);c.className=`kartu`,c.style.padding=`0.85rem`,c.innerHTML=`
          <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:0.5rem;">
            <div>
              <strong>${a+1}. ${t.judul}</strong>
              <span class="teks-sekunder tabular" style="font-size:0.8rem; margin-left:0.5rem;">
                Narasi ~${o}s / Scene ${t.durasi}s ${s?`⚠️ (Narasi lebih panjang)`:``}
              </span>
            </div>
            <div style="display:flex; gap:0.4rem; flex-wrap:wrap;">
              <select class="select" style="width:auto; min-width:190px; padding:0.3rem 0.6rem;" data-pilih-suara="${t.id}">
                ${M.map(e=>`<option value="${e.id}" ${t.audio?.presetId===e.id?`selected`:``}>${e.kelompok}: ${e.nama}</option>`).join(``)}
              </select>
              <button type="button" class="btn btn-kecil" data-suara-aksi="dengar">▶ Dengar</button>
              <button type="button" class="btn btn-kecil" data-suara-aksi="rekam">🎙️ Rekam</button>
              <button type="button" class="btn btn-kecil ${t.audio?.sumber===`senyap`?`btn-sorot`:``}" data-suara-aksi="senyap">🔇 Senyap</button>
            </div>
          </div>
          <p class="teks-sekunder" style="font-size:0.84rem; margin-top:0.4rem;">"${t.narasi||`Tidak ada teks narasi.`}"</p>
        `,c.querySelector(`[data-pilih-suara="${t.id}"]`).addEventListener(`change`,e=>{t.audio={...t.audio||{},sumber:`tts`,presetId:e.target.value},n(),r()}),c.querySelector(`[data-suara-aksi="dengar"]`).addEventListener(`click`,()=>{H(t.narasi||`Halo, ini contoh suara.`,{presetId:t.audio?.presetId})}),c.querySelector(`[data-suara-aksi="senyap"]`).addEventListener(`click`,()=>{t.audio={...t.audio||{},sumber:t.audio?.sumber===`senyap`?`tts`:`senyap`},n(),r(),u(e)});let l=c.querySelector(`[data-suara-aksi="rekam"]`),f=null;l.addEventListener(`click`,async()=>{if(f){let r=await f.hentikan();f=null;let i=`rek_${Date.now().toString(36)}`;await d(`aset`,{id:i,jenis:`audio`,nama:`Rekaman ${t.judul}`,data:await r.arrayBuffer(),ukuran:r.size}),t.audio={...t.audio||{},sumber:`rekaman`,rekamanId:i},n(),y(`Rekaman suara tersimpan ke adegan!`,`sukses`),u(e)}else try{l.textContent=`⏹ Selesai Rekam`,l.classList.add(`btn-bahaya`),f=await le()}catch(e){l.textContent=`🎙️ Rekam`,l.classList.remove(`btn-bahaya`),y(e.message,`galat`)}}),i.appendChild(c)}),e.querySelector(`#btn-buat-semua-narasi`).addEventListener(`click`,()=>{for(let e of t.scenes)if(e.audio?.sumber!==`senyap`){let t=V(e.narasi);e.audio={...e.audio||{},sumber:e.audio?.rekamanId?`rekaman`:`tts`,durasiNarasi:t},t>e.durasi&&(e.durasi=Math.ceil(t+.5))}t.timeline=J(t),n(),r(),s?.muatUlang(),y(`Durasi narasi semua scene diperbarui dan disinkronkan ke timeline!`,`sukses`),u(e)})}else if(i===`musik`){let r=t.audio.musik,i=re(t),o=I.filter(e=>a===`Semua`||e.mood===a).slice(0,24);e.innerHTML=`
        <div class="grid-2" style="gap:1rem;">
          <div style="display:flex; flex-direction:column; gap:0.75rem;">
            <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:0.4rem;">
              <strong>Pustaka Musik Prosedural (${I.length} Track)</strong>
              <button type="button" class="btn btn-kecil btn-sorot" id="btn-rekomen-musik">✨ Saran Musik</button>
            </div>
            <select id="filter-mood-musik" class="select">
              ${x.map(e=>`<option value="${e}" ${a===e?`selected`:``}>${e}</option>`).join(``)}
            </select>
            <div style="display:flex; flex-direction:column; gap:0.4rem; max-height:240px; overflow-y:auto;">
              ${o.map(e=>`
                <div style="display:flex; justify-content:space-between; align-items:center; padding:0.45rem 0.6rem; border:2px solid var(--warna-garis); border-radius:8px; background:${r.trackId===e.id?`var(--warna-sorot)`:`var(--warna-permukaan-2)`};">
                  <div>
                    <strong style="font-size:0.85rem;">${e.nama}</strong>
                    <div class="teks-sekunder mono" style="font-size:0.74rem;">${e.mood} · ${e.bpm} BPM · ${e.skala}</div>
                  </div>
                  <div style="display:flex; gap:0.35rem;">
                    <button type="button" class="btn btn-kecil" data-musik-putar="${e.id}">▶</button>
                    <button type="button" class="btn btn-kecil btn-utama" data-musik-pilih="${e.id}">${r.trackId===e.id?`Aktif`:`Pilih`}</button>
                  </div>
                </div>
              `).join(``)}
            </div>
          </div>

          <div style="display:flex; flex-direction:column; gap:0.75rem;">
            <strong>Pengaturan Musik & Efek Suara (${B.length} Efek)</strong>
            <div class="bidang">
              <label class="label-bidang">Volume Musik (${Math.round((r.volume??.35)*100)}%)</label>
              <input id="musik-vol" type="range" min="0" max="1" step="0.05" value="${r.volume??.35}" />
            </div>
            <label style="display:flex; align-items:center; gap:0.5rem; font-size:0.875rem; font-weight:700;">
              <input type="checkbox" id="musik-ducking" ${r.ducking?.aktif===!1?``:`checked`} />
              Aktifkan Auto-Ducking (musik mengecil saat narasi bicara)
            </label>
            <div class="bidang">
              <label class="label-bidang">Sisipkan Efek Suara di Playhead</label>
              <div style="display:flex; gap:0.4rem;">
                <select id="pilih-sfx-cepat" class="select">
                  ${B.map(e=>`<option value="${e.id}">${e.kelompok}: ${e.nama}</option>`).join(``)}
                </select>
                <button type="button" class="btn btn-kecil" id="btn-uji-sfx">▶</button>
                <button type="button" class="btn btn-kecil btn-sekunder" id="btn-pasang-sfx">+ Pasang</button>
              </div>
            </div>
            <p class="teks-sekunder" style="font-size:0.78rem;">Musik bawaan dihasilkan secara prosedural di browser sehingga 100% bebas hak cipta.</p>
          </div>
        </div>
      `,e.querySelector(`#filter-mood-musik`).addEventListener(`change`,t=>{a=t.target.value,u(e)}),e.querySelector(`#btn-rekomen-musik`).addEventListener(`click`,()=>{r.trackId=i,t.timeline=J(t),n(),s?.muatUlang(),u(e),y(`Musik "${i}" direkomendasikan dan dipasang.`,`sukses`)}),e.querySelectorAll(`[data-musik-putar]`).forEach(e=>{e.addEventListener(`click`,()=>{l();let t=z();if(!t)return;let n=C(t,e.dataset.musikPutar,8),r=t.createBufferSource();r.buffer=n,r.connect(t.destination),r.start(),c=r})}),e.querySelectorAll(`[data-musik-pilih]`).forEach(i=>{i.addEventListener(`click`,()=>{r.trackId=i.dataset.musikPilih,t.timeline=J(t),n(),s?.muatUlang(),u(e)})}),e.querySelector(`#musik-vol`).addEventListener(`input`,e=>{r.volume=Number(e.target.value),n()}),e.querySelector(`#musik-ducking`).addEventListener(`change`,e=>{r.ducking={...r.ducking||{},aktif:e.target.checked},n()}),e.querySelector(`#btn-uji-sfx`).addEventListener(`click`,()=>{let t=z();if(!t)return;let n=e.querySelector(`#pilih-sfx-cepat`).value,r=t.createBufferSource();r.buffer=w(t,n),r.connect(t.destination),r.start()}),e.querySelector(`#btn-pasang-sfx`).addEventListener(`click`,()=>{let r=e.querySelector(`#pilih-sfx-cepat`).value,i=Number(t.timeline?.playhead||0);t.audio.efek.push({id:`ef_${Date.now().toString(36)}`,sfxId:r,waktu:i,volume:.8}),t.timeline=J(t),n(),s?.muatUlang(),y(`Efek suara dipasang pada detik ${i.toFixed(1)}s!`,`sukses`)})}else if(i===`subtitle`){let r=t.subtitle,i=T(r.gayaDefault);e.innerHTML=`
        <div class="grid-2" style="gap:1rem;">
          <div style="display:flex; flex-direction:column; gap:0.75rem;">
            <strong>Gaya Subtitle (${k.length} Pilihan)</strong>
            <div class="bidang">
              <label class="label-bidang">Pilih Preset Gaya</label>
              <select id="sub-gaya-select" class="select">
                ${k.map(e=>`<option value="${e.id}" ${r.gayaDefault===e.id?`selected`:``}>${e.kelompok}: ${e.nama}</option>`).join(``)}
              </select>
            </div>
            <div class="grid-2" style="gap:0.5rem;">
              <div class="bidang">
                <label class="label-bidang">Font</label>
                <select id="sub-font" class="select">
                  ${O.map(e=>`<option value="${e}" ${r.font===e?`selected`:``}>${e}</option>`).join(``)}
                </select>
              </div>
              <div class="bidang">
                <label class="label-bidang">Posisi</label>
                <select id="sub-posisi" class="select">
                  <option value="bawah" ${r.posisi===`bawah`?`selected`:``}>Bawah (Aman)</option>
                  <option value="tengah" ${r.posisi===`tengah`?`selected`:``}>Tengah</option>
                  <option value="atas" ${r.posisi===`atas`?`selected`:``}>Atas</option>
                </select>
              </div>
            </div>
            <button type="button" class="btn btn-kecil btn-sekunder" id="btn-terapkan-sub-semua">Terapkan Gaya ke Semua Scene</button>
          </div>

          <div style="display:flex; flex-direction:column; justify-content:center; align-items:center; padding:1.5rem; border-radius:12px; border:2px solid var(--warna-garis); background:#1B1815;">
            <span style="display:inline-block; padding:6px 14px; border-radius:10px; font-family:'${r.font||i.font}',sans-serif; font-weight:${i.tebal}; font-size:1.35rem; color:${i.warnaTeks}; background:${i.warnaLatar}; text-shadow:2px 2px 0 ${i.warnaGaris};">
              Contoh <span style="color:${i.warnaKunci};">Kata Kunci</span> Subtitle
            </span>
          </div>
        </div>
      `,e.querySelector(`#sub-gaya-select`).addEventListener(`change`,i=>{r.gayaDefault=i.target.value;let a=T(i.target.value);r.font=a.font;for(let e of t.scenes)e.subtitle.gayaId=i.target.value;n(),u(e)}),e.querySelector(`#sub-font`).addEventListener(`change`,t=>{r.font=t.target.value,n(),u(e)}),e.querySelector(`#sub-posisi`).addEventListener(`change`,e=>{r.posisi=e.target.value,n()}),e.querySelector(`#btn-terapkan-sub-semua`).addEventListener(`click`,()=>{for(let e of t.scenes)e.subtitle={aktif:!0,gayaId:r.gayaDefault,override:{}};n(),y(`Gaya subtitle diterapkan ke semua scene!`,`sukses`)})}else{let r=t.audio.mixer;e.innerHTML=`
        <strong>Pencampur Audio (Mixer)</strong>
        <div class="grid-2" style="gap:0.85rem; margin-top:0.75rem;">
          ${[`narasi`,`musik`,`efek`,`master`].map(e=>`
            <div class="bidang">
              <label class="label-bidang">Volume ${e.toUpperCase()} (<span class="mono" id="lbl-mx-${e}">${Math.round((r[e]??.8)*100)}%</span>)</label>
              <input type="range" min="0" max="1" step="0.05" value="${r[e]??.8}" data-mx="${e}" />
            </div>
          `).join(``)}
        </div>
        <button type="button" class="btn btn-sekunder" id="btn-uji-render-mixer" style="margin-top:0.85rem;">🎛️ Uji Render Campuran Audio Offline</button>
      `,e.querySelectorAll(`[data-mx]`).forEach(t=>{t.addEventListener(`input`,i=>{let a=t.dataset.mx;r[a]=Number(i.target.value),e.querySelector(`#lbl-mx-${a}`).textContent=`${Math.round(r[a]*100)}%`,n()})}),e.querySelector(`#btn-uji-render-mixer`).addEventListener(`click`,async()=>{try{let e=await L(t);y(`Campuran audio berhasil dirender (${e.duration.toFixed(1)} detik)!`,`sukses`)}catch(e){y(e.message,`galat`)}})}};e.innerHTML=`
    <div style="margin-bottom:1.25rem;">
      <h2>Langkah 4: Suara, Musik, Subtitle & Timeline</h2>
      <p class="teks-sekunder" style="font-size:0.9rem;">Atur narasi, musik prosedural, efek suara, subtitle, lalu selaraskan di timeline multi-track.</p>
    </div>

    <div class="grid-2" style="align-items:start; margin-bottom:1.25rem;">
      <section class="kartu">
        <div class="tab-bar" role="tablist" aria-label="Pengaturan audio dan subtitle">
          <button type="button" class="tab-btn" data-l4-tab="suara" aria-selected="true">Suara</button>
          <button type="button" class="tab-btn" data-l4-tab="musik" aria-selected="false">Musik & Efek</button>
          <button type="button" class="tab-btn" data-l4-tab="subtitle" aria-selected="false">Subtitle</button>
          <button type="button" class="tab-btn" data-l4-tab="mixer" aria-selected="false">Mixer</button>
        </div>
        <div id="wadah-tab-l4"></div>
      </section>

      <section id="wadah-pemutar-l4"></section>
    </div>

    <section id="wadah-timeline-l4"></section>
  `;let f=e.querySelector(`#wadah-tab-l4`);return e.querySelectorAll(`[data-l4-tab]`).forEach(t=>{t.addEventListener(`click`,()=>{e.querySelectorAll(`[data-l4-tab]`).forEach(e=>e.setAttribute(`aria-selected`,`false`)),t.setAttribute(`aria-selected`,`true`),i=t.dataset.l4Tab,u(f)})}),o=Q(t,{onWaktuBerubah:e=>s?.perbaruiPlayhead(e)}),e.querySelector(`#wadah-pemutar-l4`).appendChild(o.elemen),s=be(t,{onUbah:()=>{n(),r()},onScrub:e=>o?.setWaktu(e),onPutarJeda:()=>o?.putarAtauJeda()}),e.querySelector(`#wadah-timeline-l4`).appendChild(s.elemen),u(f),()=>{l(),o?.hancurkan()}}function $(e,t){let n=URL.createObjectURL(e),r=document.createElement(`a`);r.href=n,r.download=t,r.click(),setTimeout(()=>URL.revokeObjectURL(n),1e3)}async function Se(e,t,{tandaiUbah:n}){let r=ce(t),i=await ie(),a=null,o=`ekspor`;e.innerHTML=`
    <div style="margin-bottom:1.25rem;">
      <h2>Langkah 5: Pratinjau Akhir & Ekspor</h2>
      <p class="teks-sekunder" style="font-size:0.9rem;">Periksa kelengkapan proyek, ekspor video, unduh aset, buat thumbnail, dan siapkan prompt serta checklist unggah.</p>
    </div>

    <section class="kartu" style="margin-bottom:1.5rem;">
      <h3 style="margin-bottom:0.75rem;">Pemeriksa Siap Ekspor</h3>
      <div class="grid-2" style="gap:0.65rem;">
        ${r.map(e=>`
          <div style="display:flex; justify-content:space-between; align-items:center; gap:0.5rem; padding:0.55rem 0.75rem; border:2px solid var(--warna-garis); border-radius:10px; background:var(--warna-permukaan-2);">
            <div>
              <strong style="font-size:0.86rem;">${e.lolos?`✅`:`⚠️`} ${e.label}</strong>
              <div class="teks-sekunder" style="font-size:0.78rem;">${e.pesan}</div>
            </div>
            ${e.lolos?``:`<button type="button" class="btn btn-kecil btn-sorot" data-lompat-langkah="${e.langkah}">Perbaiki</button>`}
          </div>
        `).join(``)}
      </div>
    </section>

    <div class="grid-2" style="align-items:start; margin-bottom:1.5rem;">
      <section id="wadah-pemutar-l5"></section>

      <section class="kartu" style="display:flex; flex-direction:column; gap:0.85rem;">
        <div class="tab-bar">
          <button type="button" class="tab-btn" data-l5-tab="ekspor" aria-selected="true">Ekspor Video</button>
          <button type="button" class="tab-btn" data-l5-tab="aset" aria-selected="false">Aset & ZIP</button>
          <button type="button" class="tab-btn" data-l5-tab="prompt" aria-selected="false">Pabrik Prompt</button>
          <button type="button" class="tab-btn" data-l5-tab="thumb" aria-selected="false">Thumbnail</button>
          <button type="button" class="tab-btn" data-l5-tab="unggah" aria-selected="false">Checklist Unggah</button>
        </div>
        <div id="wadah-panel-l5"></div>
      </section>
    </div>
  `,e.querySelectorAll(`[data-lompat-langkah]`).forEach(e=>{e.addEventListener(`click`,()=>{u(`#/proyek/${t.id}/langkah/${e.dataset.lompatLangkah}`)})});let s=Q(t);e.querySelector(`#wadah-pemutar-l5`).appendChild(s.elemen);let c=e.querySelector(`#wadah-panel-l5`),l=()=>{if(o===`ekspor`){c.innerHTML=`
        <div class="bidang">
          <label class="label-bidang" for="ekspor-preset">Preset Resolusi & FPS</label>
          <select id="ekspor-preset" class="select">
            ${se.map(e=>`<option value="${e.id}" ${t.ekspor.preset===e.id?`selected`:``}>${e.nama}</option>`).join(``)}
          </select>
        </div>
        <div class="bidang">
          <label class="label-bidang" for="ekspor-rentang">Rentang Adegan</label>
          <select id="ekspor-rentang" class="select">
            <option value="semua">Seluruh Video (${t.scenes.length} adegan)</option>
            ${t.scenes.map((e,t)=>`<option value="${e.id}">Hanya Adegan ${t+1}: ${e.judul}</option>`).join(``)}
          </select>
        </div>
        <p class="teks-sekunder" style="font-size:0.8rem;">${i.catatanMp4}</p>

        <div style="display:flex; gap:0.5rem; flex-wrap:wrap;">
          <button type="button" class="btn btn-utama" id="btn-mulai-ekspor">🎬 Mulai Ekspor Video</button>
          <button type="button" class="btn btn-bahaya" id="btn-batal-ekspor" disabled>Batal</button>
        </div>

        <div id="area-progres-ekspor" aria-live="polite" style="display:none;">
          <div style="height:12px; border:2px solid var(--warna-garis); border-radius:99px; overflow:hidden; background:var(--warna-permukaan-2);">
            <div id="bar-progres-ekspor" style="height:100%; width:0%; background:var(--warna-aksen-2); transition:width 150ms;"></div>
          </div>
          <p id="teks-progres-ekspor" class="teks-sekunder" style="font-size:0.82rem; margin-top:0.35rem;">Menyiapkan...</p>
          <p class="teks-sekunder" style="font-size:0.78rem;">Biarkan tab tetap terbuka selama proses penyandian berlangsung.</p>
        </div>

        <div id="hasil-video-ekspor"></div>

        ${t.ekspor.riwayat?.length?`<div style="border-top:1px solid var(--warna-garis-halus); padding-top:0.6rem;">
                <strong style="font-size:0.84rem;">Riwayat Ekspor Terakhir</strong>
                <ul style="margin:0.35rem 0 0 1.1rem; font-size:0.78rem;">
                  ${t.ekspor.riwayat.slice(0,5).map(e=>`<li>${e.namaFile} · ${e.durasi}s · ${Math.round(e.ukuran/1024)} KB</li>`).join(``)}
                </ul>
              </div>`:``}
      `;let e=c.querySelector(`#btn-mulai-ekspor`),r=c.querySelector(`#btn-batal-ekspor`),o=c.querySelector(`#area-progres-ekspor`),s=c.querySelector(`#bar-progres-ekspor`),l=c.querySelector(`#teks-progres-ekspor`),u=c.querySelector(`#hasil-video-ekspor`);e.addEventListener(`click`,async()=>{a=new AbortController,e.disabled=!0,r.disabled=!1,o.style.display=`block`,u.innerHTML=``;try{let e=c.querySelector(`#ekspor-preset`).value,r=c.querySelector(`#ekspor-rentang`).value,i=await N(t,{presetId:e,sceneId:r},(e,t)=>{s.style.width=`${Math.round(e*100)}%`,l.textContent=t},a.signal),o=URL.createObjectURL(i.blob);u.innerHTML=`
            <div class="kartu" style="background:var(--warna-sorot); color:var(--warna-sorot-teks); padding:0.85rem;">
              <strong>🎉 Video siap diunduh!</strong>
              <p class="tabular" style="font-size:0.82rem; margin:0.25rem 0 0.6rem;">${i.namaFile} · ${i.durasi}s · ${Math.round(i.ukuran/1024)} KB (diproses dalam ${i.waktuProsesDetik}s)</p>
              <video controls src="${o}" style="width:100%; max-height:240px; border-radius:8px; border:2px solid var(--warna-garis); background:#000;"></video>
              <div style="margin-top:0.6rem;">
                <a href="${o}" download="${i.namaFile}" class="btn btn-utama btn-kecil">⬇ Unduh Video</a>
              </div>
            </div>
          `,t.status=`selesai`,t.ekspor.preset=e,t.ekspor.riwayat=[{namaFile:i.namaFile,durasi:i.durasi,ukuran:i.ukuran,waktu:new Date().toISOString()},...t.ekspor.riwayat||[]].slice(0,5),n(),y(`Ekspor video selesai!`,`sukses`)}catch(e){y(e.message,`galat`)}finally{e.disabled=!1,r.disabled=!0,a=null}}),r.addEventListener(`click`,()=>{a?.abort()})}else if(o===`aset`){c.innerHTML=`
        <strong>Ekspor Berkas Pendukung & Paket Proyek</strong>
        <div class="grid-2" style="gap:0.6rem; margin-top:0.5rem;">
          <button type="button" class="btn btn-kecil" id="exp-zip">📦 Paket Lengkap (.ZIP)</button>
          <button type="button" class="btn btn-kecil" id="exp-srt">💬 Subtitle (.SRT)</button>
          <button type="button" class="btn btn-kecil" id="exp-vtt">💬 Subtitle (.VTT)</button>
          <button type="button" class="btn btn-kecil" id="exp-wav">🔊 Audio Campuran (.WAV)</button>
          <button type="button" class="btn btn-kecil" id="exp-kontak">🖼️ Lembar Kontak Scene (.PNG)</button>
          <button type="button" class="btn btn-kecil" id="exp-karakter">🧑 Lembar Karakter (.PNG)</button>
          <button type="button" class="btn btn-kecil" id="exp-naskah-txt">📝 Naskah (.TXT)</button>
          <button type="button" class="btn btn-kecil" id="exp-json">📄 Proyek (.JSON)</button>
        </div>
      `;let e=R(t.judul);c.querySelector(`#exp-zip`).addEventListener(`click`,async()=>{$(await oe(t),`${e}_paket.zip`),y(`Paket ZIP siap diimpor ulang kapan saja!`,`sukses`)}),c.querySelector(`#exp-srt`).addEventListener(`click`,()=>{let n=E(A(t));$(new Blob([n],{type:`text/plain;charset=utf-8`}),`${e}.srt`)}),c.querySelector(`#exp-vtt`).addEventListener(`click`,()=>{let n=D(A(t));$(new Blob([n],{type:`text/vtt;charset=utf-8`}),`${e}.vtt`)}),c.querySelector(`#exp-wav`).addEventListener(`click`,async()=>{let n=await L(t);$(P(n),`${e}_audio.wav`)}),c.querySelector(`#exp-kontak`).addEventListener(`click`,async()=>{$(await ne(t),`${e}_lembar-kontak.png`)}),c.querySelector(`#exp-karakter`).addEventListener(`click`,async()=>{let n=t.tokoh?.[0];n?$(await ae(n,t.gaya),`${e}_karakter.png`):y(`Proyek belum memiliki tokoh tetap.`,`galat`)}),c.querySelector(`#exp-naskah-txt`).addEventListener(`click`,()=>{$(new Blob([j(t,`txt`)],{type:`text/plain;charset=utf-8`}),`${e}_naskah.txt`)}),c.querySelector(`#exp-json`).addEventListener(`click`,()=>{$(new Blob([j(t,`json`)],{type:`application/json`}),`${e}.json`)})}else if(o===`prompt`){let e=he(t,{target:t.prompt.target,gayaPanjang:t.prompt.gayaPanjang});c.innerHTML=`
        <div style="display:flex; gap:0.5rem; flex-wrap:wrap;">
          <select id="prm-target" class="select" style="flex:1;">
            <option value="veo" ${t.prompt.target===`veo`?`selected`:``}>Google Flow / Veo</option>
            <option value="krea" ${t.prompt.target===`krea`?`selected`:``}>Krea</option>
            <option value="midjourney" ${t.prompt.target===`midjourney`?`selected`:``}>Midjourney</option>
            <option value="umum" ${t.prompt.target===`umum`?`selected`:``}>Umum (Netral)</option>
          </select>
          <select id="prm-panjang" class="select" style="flex:1;">
            <option value="sederhana" ${t.prompt.gayaPanjang===`sederhana`?`selected`:``}>Sederhana</option>
            <option value="detail" ${t.prompt.gayaPanjang===`detail`?`selected`:``}>Detail</option>
            <option value="sinematik" ${t.prompt.gayaPanjang===`sinematik`?`selected`:``}>Sinematik</option>
          </select>
        </div>
        <div style="font-size:0.8rem; background:var(--warna-permukaan-2); padding:0.6rem; border-radius:8px; border:1px solid var(--warna-garis);">
          <strong>Blok Konsistensi:</strong> ${e.blokKonsistensi}
        </div>
        <div style="max-height:240px; overflow-y:auto; display:flex; flex-direction:column; gap:0.5rem;">
          ${e.scenePrompts.map(e=>`
            <div style="padding:0.6rem; border:1px solid var(--warna-garis); border-radius:8px;">
              <div style="display:flex; justify-content:space-between; align-items:center;">
                <strong>Adegan ${e.urutan}: ${e.judul}</strong>
                <button type="button" class="btn btn-kecil" data-salin-prm="${e.urutan}">Salin</button>
              </div>
              <p style="font-size:0.78rem; margin-top:0.35rem;">${e.positif}</p>
            </div>
          `).join(``)}
        </div>
        <div style="display:flex; gap:0.4rem; flex-wrap:wrap;">
          <button type="button" class="btn btn-kecil btn-utama" id="prm-salin-semua">Salin Semua</button>
          <button type="button" class="btn btn-kecil" id="prm-dl-md">Unduh .MD</button>
          <button type="button" class="btn btn-kecil" id="prm-dl-csv">Unduh .CSV</button>
        </div>
      `,c.querySelector(`#prm-target`).addEventListener(`change`,e=>{t.prompt.target=e.target.value,n(),l()}),c.querySelector(`#prm-panjang`).addEventListener(`change`,e=>{t.prompt.gayaPanjang=e.target.value,n(),l()}),c.querySelectorAll(`[data-salin-prm]`).forEach(t=>{t.addEventListener(`click`,()=>{let n=e.scenePrompts.find(e=>e.urutan===Number(t.dataset.salinPrm));n&&(navigator.clipboard?.writeText(n.positif),y(`Prompt Adegan ${n.urutan} disalin.`))})}),c.querySelector(`#prm-salin-semua`).addEventListener(`click`,()=>{navigator.clipboard?.writeText(Y(e,`txt`)),y(`Semua prompt disalin!`)}),c.querySelector(`#prm-dl-md`).addEventListener(`click`,()=>{$(new Blob([Y(e,`md`)],{type:`text/markdown`}),`${R(t.judul)}_prompt.md`)}),c.querySelector(`#prm-dl-csv`).addEventListener(`click`,()=>{$(new Blob([Y(e,`csv`)],{type:`text/csv`}),`${R(t.judul)}_prompt.csv`)})}else if(o===`thumb`){let e=t.thumbnail,r=pe(e.latar||`#F6C85F`,e.warnaTeks||`#2B2622`);c.innerHTML=`
        <div class="bidang">
          <label class="label-bidang">Template Thumbnail (30 Pilihan)</label>
          <select id="thm-tpl" class="select">
            ${X.map(t=>`<option value="${t.id}" ${e.templateId===t.id?`selected`:``}>${t.nama}</option>`).join(``)}
          </select>
        </div>
        <div class="bidang">
          <label class="label-bidang">Judul Thumbnail (saran maks 6 kata)</label>
          <input id="thm-teks" class="input" value="${(e.teks||``).replace(/"/g,``)}" />
        </div>
        <div style="font-size:0.8rem;">
          Kontras warna: <strong>${r.rasio}:1</strong> (${r.lolosAA?`✅ Lolos AA`:`⚠️ Kurang kontras`})
        </div>
        <div style="max-width:210px; border:2px solid var(--warna-garis); border-radius:10px; overflow:hidden; margin:0 auto;">
          ${me(t,e)}
        </div>
        <a href="#/tool/pembuat-thumbnail" class="btn btn-kecil btn-sekunder">Buka Editor Thumbnail Penuh →</a>
      `,c.querySelector(`#thm-tpl`).addEventListener(`change`,t=>{let r=X.find(e=>e.id===t.target.value);e.templateId=t.target.value,r&&(e.latar=r.latar,e.warnaTeks=r.teks),n(),l()}),c.querySelector(`#thm-teks`).addEventListener(`input`,t=>{e.teks=t.target.value,n()})}else{let e=ge(t);c.innerHTML=`
        <strong>Judul Alternatif Siap Pakai</strong>
        <ul style="margin:0.4rem 0 0.8rem 1.1rem; font-size:0.82rem;">
          ${e.judul.map(e=>`<li><strong>${e.tipe}:</strong> ${e.teks}</li>`).join(``)}
        </ul>
        <strong>Hashtag Saran</strong>
        <p style="font-size:0.8rem; margin:0.35rem 0 0.75rem;">${[...e.hashtag.luas,...e.hashtag.niche,...e.hashtag.tren].join(` `)}</p>
        <strong>Saran Jam Posting Umum</strong>
        <ul style="margin:0.35rem 0 0.75rem 1.1rem; font-size:0.8rem;">
          ${e.jamPosting.map(e=>`<li><strong>${e.platform}:</strong> ${e.saran}</li>`).join(``)}
        </ul>
        <button type="button" class="btn btn-kecil btn-utama" id="btn-salin-unggah">📋 Salin Semua Metadata Unggah</button>
      `,c.querySelector(`#btn-salin-unggah`).addEventListener(`click`,()=>{let t=`${e.judul[0].teks}\n\n${e.deskripsiPanjang}\n\n${[...e.hashtag.luas,...e.hashtag.niche].join(` `)}`;navigator.clipboard?.writeText(t),y(`Paket judul, deskripsi, dan hashtag disalin!`,`sukses`)})}};return e.querySelectorAll(`[data-l5-tab]`).forEach(t=>{t.addEventListener(`click`,()=>{e.querySelectorAll(`[data-l5-tab]`).forEach(e=>e.setAttribute(`aria-selected`,`false`)),t.setAttribute(`aria-selected`,`true`),o=t.dataset.l5Tab,l()})}),l(),()=>s.hancurkan()}var Ce=[{no:1,nama:`1. Ide`},{no:2,nama:`2. Naskah & Papan Cerita`},{no:3,nama:`3. Gaya & Tokoh`},{no:4,nama:`4. Suara, Musik & Subtitle`},{no:5,nama:`5. Pratinjau & Ekspor`}];async function we(a,{id:o,langkah:s=1}){let c=await p(o);if(!c){a.innerHTML=`
      <div class="keadaan-kosong">
        <h2>Proyek tidak ditemukan</h2>
        <p class="teks-sekunder">Proyek mungkin sudah dihapus atau tautan tidak sesuai.</p>
        <a href="#/proyek" class="btn btn-utama">Kembali ke Proyek Saya</a>
      </div>
    `;return}let l=Math.min(5,Math.max(1,Number(s)||1));l>c.langkahTerakhir&&(c.langkahTerakhir=l,await n(c));let d=null,f=e(e=>n(e),3e3),m=e=>{if(e===1)return!0;let t=!!((c.ide?.topik||``).trim()&&(c.ide?.hookTerpilih||``).trim());if(e===2)return t||c.langkahTerakhir>=2;let n=(c.scenes||[]).some(e=>(e.narasi||``).trim());if(e===3)return t&&n||c.langkahTerakhir>=3;let r=!!c.gaya&&(c.tokoh||[]).length>0;return e===4?r||c.langkahTerakhir>=4:e!==5||r||c.langkahTerakhir>=5},h=e=>e===l?`aktif`:e<l?`selesai`:m(e)?`terbuka`:`terkunci`;a.innerHTML=`
    <div class="wizard-topbar">
      <div class="wizard-judul-baris">
        <div style="display:flex; align-items:center; gap:0.75rem; flex-wrap:wrap;">
          <input id="wizard-judul-edit" class="input" style="font-family:var(--font-judul); font-weight:800; font-size:1.2rem; width:auto; min-width:220px; padding:0.25rem 0.6rem;" value="${c.judul.replace(/"/g,``)}" aria-label="Edit judul proyek" />
          <span id="status-autosave" class="teks-sekunder" style="font-size:0.82rem;">Tersimpan • baru saja</span>
        </div>

        <div style="display:flex; gap:0.4rem; flex-wrap:wrap;">
          <button type="button" class="btn btn-kecil" id="wz-duplikat">Duplikat</button>
          <button type="button" class="btn btn-kecil" id="wz-ekspor-json">Ekspor JSON</button>
          <button type="button" class="btn btn-kecil btn-bahaya" id="wz-hapus">Hapus</button>
        </div>
      </div>

      <nav class="wizard-stepper" aria-label="Tahapan pembuatan video">
        ${Ce.map(e=>{let t=h(e.no);return`
            <button type="button" class="langkah-item" data-step="${e.no}" data-status="${t}"
              ${e.no===l?`aria-current="step"`:``}
              ${t===`terkunci`?`disabled`:``}>
              <span>${e.nama}</span>
            </button>
          `}).join(``)}
      </nav>
    </div>

    <div id="wadah-isi-langkah"></div>

    <div class="wizard-footer">
      <button type="button" class="btn" id="wz-kembali" ${l===1?`disabled`:``}>← Kembali</button>
      <button type="button" class="btn btn-utama" id="wz-lanjut" ${l===5?`hidden`:``}>Lanjut →</button>
    </div>
  `;let g=a.querySelector(`#status-autosave`),v=()=>{f.jadwalkan(c,e=>{g&&(g.textContent=e)})},b=a.querySelector(`#wz-lanjut`),x=()=>{b.textContent={1:`Lanjut ke Naskah →`,2:`Lanjut ke Gaya & Tokoh →`,3:`Lanjut ke Suara →`,4:`Lanjut ke Pratinjau & Ekspor →`}[l]||`Lanjut →`,l===1?b.disabled=!((c.ide?.topik||``).trim()&&(c.ide?.hookTerpilih||``).trim()):l===3?b.disabled=!(c.gaya&&c.tokoh.length>0&&c.scenes.every(e=>e.latar)):b.disabled=!1};a.querySelector(`#wizard-judul-edit`).addEventListener(`input`,e=>{c.judul=e.target.value.trim()||`Proyek Tanpa Judul`,v()}),a.querySelectorAll(`[data-step]`).forEach(e=>{e.addEventListener(`click`,async()=>{f.batal(),await n(c),u(`#/proyek/${c.id}/langkah/${e.dataset.step}`)})}),a.querySelector(`#wz-kembali`).addEventListener(`click`,async()=>{l>1&&(f.batal(),await n(c),u(`#/proyek/${c.id}/langkah/${l-1}`))}),b.addEventListener(`click`,async()=>{l<5&&(c.langkahTerakhir=Math.max(c.langkahTerakhir,l+1),f.batal(),await n(c),u(`#/proyek/${c.id}/langkah/${l+1}`))}),a.querySelector(`#wz-duplikat`).addEventListener(`click`,async()=>{let e=await t(c.id);e&&(y(`Proyek diduplikat: "${e.judul}"`,`sukses`),u(`#/proyek/${e.id}/langkah/${e.langkahTerakhir}`))}),a.querySelector(`#wz-ekspor-json`).addEventListener(`click`,()=>{let e=r(c),t=new Blob([e],{type:`application/json`}),n=document.createElement(`a`);n.href=URL.createObjectURL(t),n.download=`${R(c.judul)}.json`,n.click(),URL.revokeObjectURL(n.href)}),a.querySelector(`#wz-hapus`).addEventListener(`click`,async()=>{await _({judul:`Hapus Proyek`,pesan:`Yakin ingin menghapus "${c.judul}"?`,labelYa:`Hapus`,bahaya:!0})&&(f.batal(),await i(c.id),y(`Proyek dihapus.`),u(`#/proyek`))});let S=a.querySelector(`#wadah-isi-langkah`),C={tandaiUbah:v,perbaruiFooter:x};return l===1?_e(S,c,C):l===2?ve(S,c,C):l===3?d=Z(S,c,C):l===4?d=xe(S,c,C):l===5&&(d=await Se(S,c,C)),x(),()=>{f.batal(),typeof d==`function`&&d()}}export{we as renderWizard};