import{$ as e,H as t,P as n,Q as r,X as i,ct as a,it as o,j as s,ot as c,x as l}from"./core.js";import{n as u}from"./ai.js";import{s as d}from"./ekspor-tool.js";var f=new Uint8Array(512),p=new Uint8Array(256);(()=>{let e=1;for(let t=0;t<255;t++)f[t]=e,p[e]=t,e<<=1,e&256&&(e^=285);for(let e=255;e<512;e++)f[e]=f[e-255]})();function m(e,t){return e===0||t===0?0:f[p[e]+p[t]]}function h(e){let t=[1];for(let n=0;n<e;n++){let e=Array(t.length+1).fill(0),r=f[n];for(let n=0;n<t.length;n++)e[n]^=t[n],e[n+1]^=m(t[n],r);t=e}return t}function g(e,t){let n=h(t),r=new Uint8Array(e.length+t);r.set(e);for(let t=0;t<e.length;t++){let e=r[t];if(e!==0)for(let i=0;i<n.length;i++)r[t+i]^=m(n[i],e)}return r.slice(e.length)}var _=[null,{ukuran:21,dataBytes:16,ecPerBlok:10,blok:1,align:[]},{ukuran:25,dataBytes:28,ecPerBlok:16,blok:1,align:[6,18]},{ukuran:29,dataBytes:44,ecPerBlok:26,blok:1,align:[6,22]},{ukuran:33,dataBytes:64,ecPerBlok:18,blok:2,align:[6,26]},{ukuran:37,dataBytes:86,ecPerBlok:24,blok:2,align:[6,30]},{ukuran:41,dataBytes:108,ecPerBlok:16,blok:4,align:[6,34]}];function v(e){for(let t=1;t<_.length;t++)if(e+2<=_[t].dataBytes)return t;return 6}function y(e,t,n,r){let i=e.length;for(let a=-1;a<=7;a++)for(let o=-1;o<=7;o++){let s=n+a,c=r+o;if(s<0||s>=i||c<0||c>=i)continue;let l=a>=0&&a<=6&&o>=0&&o<=6&&(a===0||a===6||o===0||o===6||a>=2&&a<=4&&o>=2&&o<=4);e[s][c]=+!!l,t[s][c]=1}}function b(e,t,n,r){for(let i=-2;i<=2;i++)for(let a=-2;a<=2;a++){let o=n+i,s=r+a;if(t[o][s])continue;let c=Math.abs(i)===2||Math.abs(a)===2||i===0&&a===0;e[o][s]=+!!c,t[o][s]=1}}function x(e){let t=e&7,n=t<<10;for(let e=14;e>=10;e--)n>>e&1&&(n^=1335<<e-10);return(t<<10|n)^21522}function S(e,t){let n=e.length,r=x(t);for(let t=0;t<15;t++){let i=r>>14-t&1;t<6?e[t][8]=i:t<8?e[t+1][8]=i:e[n-15+t][8]=i,t<8?e[8][n-1-t]=i:t===8?e[8][7]=i:e[8][14-t]=i}e[n-8][8]=1}function C(e){let t=new TextEncoder().encode(String(e||`https://kanvascerita.local`).slice(0,105)),n=_[v(t.length)],r=n.ukuran,i=[],a=(e,t)=>{for(let n=t-1;n>=0;n--)i.push(e>>n&1)};a(4,4),a(t.length,8);for(let e of t)a(e,8);for(a(0,4);i.length%8!=0;)i.push(0);let o=[];for(let e=0;e<i.length;e+=8){let t=0;for(let n=0;n<8;n++)t=t<<1|i[e+n];o.push(t)}let s=0;for(;o.length<n.dataBytes;)o.push(s%2==0?236:17),s++;let c=n.blok,l=Math.floor(o.length/c),u=[],d=[];for(let e=0;e<c;e++){let t=new Uint8Array(o.slice(e*l,(e+1)*l));u.push(t),d.push(g(t,n.ecPerBlok))}let f=[];for(let e=0;e<l;e++)for(let t=0;t<c;t++)f.push(u[t][e]);for(let e=0;e<n.ecPerBlok;e++)for(let t=0;t<c;t++)f.push(d[t][e]);let p=[];for(let e of f)for(let t=7;t>=0;t--)p.push(e>>t&1);let m=Array.from({length:r},()=>new Uint8Array(r)),h=Array.from({length:r},()=>new Uint8Array(r));y(m,h,0,0),y(m,h,0,r-7),y(m,h,r-7,0);for(let e=8;e<r-8;e++){let t=+(e%2==0);m[6][e]=t,m[e][6]=t,h[6][e]=1,h[e][6]=1}if(n.align.length>=2){let e=n.align[1];b(m,h,e,e)}for(let e=0;e<=8;e++)h[8][e]=1,h[e][8]=1;for(let e=0;e<8;e++)h[8][r-1-e]=1,h[r-1-e][8]=1;h[r-8][8]=1;let x=0,C=!0;for(let e=r-1;e>0;e-=2){e===6&&e--;for(let t=0;t<r;t++){let n=C?r-1-t:t;for(let t=0;t<2;t++){let r=e-t;if(!h[n][r]){let e=x<p.length?p[x++]:0;m[n][r]=(n+r)%2==0?e^1:e}}}C=!C}return S(m,0),m}function w(e,t={}){let n=C(e),r=n.length,i=Number(t.margin??2),a=r+i*2,o=t.warna||`#2B2622`,s=t.latar||`#FFFFFF`,c=Number(t.ukuran||180),l=``;for(let e=0;e<r;e++)for(let t=0;t<r;t++)n[e][t]&&(l+=`M${t+i},${e+i}h1v1h-1z`);return`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${a} ${a}" width="${c}" height="${c}" shape-rendering="crispEdges" role="img" aria-label="Kode QR untuk ${String(e||``).replace(/[<>&"]/g,``)}"><rect width="${a}" height="${a}" fill="${s}"/><path d="${l}" fill="${o}"/></svg>`}async function T(f,p){let m=await n();if(p===`caption-hashtag`){let e=c(`platform`)||[],n=m[0]||null,i=e[0]?.id||`tiktok`,a=n?.ide?.topik||n?.judul||`Tips cepat produksi konten`,o={variasi:[{gaya:`Ringkas`,teks:`Masih sering bingung soal ${a}? Simpan video 30 detik ini sebelum hilang!`},{gaya:`Cerita`,teks:`Awalnya aku kira ${a} butuh alat mahal. Ternyata trik sederhananya ada di detik ke-12!`},{gaya:`Diskusi`,teks:`Kamu lebih suka cara pertama atau kedua untuk ${a}? Tulis di komentar ya!`}],hashtag:{luas:[`#kontenkreatif`,`#edukasi`,`#tipsharian`],niche:[`#kanvascerita`,`#kreatorindonesia`,`#videopendek`],tren:[`#fypindonesia`,`#belajarcepat`]}},s=()=>{let c=e.find(e=>e.id===i)||e[0],d=`${o.variasi[0]?.teks||``}\n\n${[...o.hashtag.luas||[],...o.hashtag.niche||[],...o.hashtag.tren||[]].join(` `)}`,p=[...o.hashtag.luas||[],...o.hashtag.niche||[],...o.hashtag.tren||[]].length,h=c&&(d.length>c.captionMaks||p>c.hashtagMaks);f.innerHTML=`
        <div class="kartu" style="display:flex; flex-direction:column; gap:0.85rem;">
          <h3>Caption & Hashtag Sesuai Platform</h3>
          <div class="grid-3">
            <div class="bidang">
              <label class="label-bidang" for="ch-proyek">Proyek (Opsional)</label>
              <select id="ch-proyek" class="select">
                <option value="">-- Mode Mandiri --</option>
                ${m.map(e=>`<option value="${e.id}" ${n?.id===e.id?`selected`:``}>${r(e.judul)}</option>`).join(``)}
              </select>
            </div>
            <div class="bidang">
              <label class="label-bidang" for="ch-pf">Platform Target</label>
              <select id="ch-pf" class="select">
                ${e.map(e=>`<option value="${e.id}" ${i===e.id?`selected`:``}>${e.nama} (maks ${e.captionMaks} huruf, ${e.hashtagMaks} tag)</option>`).join(``)}
              </select>
            </div>
            <div class="bidang">
              <label class="label-bidang" for="ch-topik">Topik Video</label>
              <input id="ch-topik" class="input" value="${r(a)}" />
            </div>
          </div>

          <div style="display:flex; gap:0.5rem; flex-wrap:wrap; align-items:center;">
            <button type="button" class="btn btn-utama btn-kecil" id="ch-buat">✨ Buat 3 Variasi Caption + Tagar</button>
            <button type="button" class="btn btn-kecil" id="ch-salin-semua">📋 Salin Caption Utama + Hashtag</button>
            ${n?`<button type="button" class="btn btn-sekunder btn-kecil" id="ch-simpan-proyek">💾 Simpan ke Proyek</button>`:``}
          </div>

          ${c?`<div style="padding:0.55rem 0.75rem; border:1.5px solid var(--warna-garis); border-radius:10px; font-size:0.82rem; background:${h?`#FEE2E2`:`var(--warna-permukaan-2)`}; color:#2B2622;">
                  <strong>${c.nama}:</strong> ${d.length}/${c.captionMaks} karakter · ${p}/${c.hashtagMaks} tagar · Zona aman: ${c.zonaAman}. Jam ramai umum: ${c.jamRamaiUmum} <em>(catatan: saran umum)</em>.
                </div>`:``}

          <div class="grid-3">
            ${o.variasi.map((e,t)=>`
              <div style="border:1.5px solid var(--warna-garis); border-radius:10px; padding:0.65rem; display:flex; flex-direction:column; gap:0.4rem;">
                <strong>${r(e.gaya)}</strong>
                <textarea class="textarea" rows="4" data-ch-var="${t}">${r(e.teks)}</textarea>
                <button type="button" class="btn btn-kecil" data-ch-salin="${t}">Salin</button>
              </div>
            `).join(``)}
          </div>

          <div style="border:1.5px solid var(--warna-garis); border-radius:10px; padding:0.75rem;">
            <strong style="font-size:0.86rem;">Kelompok Tagar (Luas · Niche · Tren):</strong>
            <div style="display:flex; gap:0.35rem; flex-wrap:wrap; margin-top:0.45rem;">
              ${[...o.hashtag.luas||[],...o.hashtag.niche||[],...o.hashtag.tren||[]].map(e=>`<span class="tag-kategori">${r(e)}</span>`).join(``)}
            </div>
          </div>
        </div>
      `,f.querySelector(`#ch-proyek`).addEventListener(`change`,e=>{n=m.find(t=>t.id===e.target.value)||null,n&&(a=n.ide?.topik||n.judul),s()}),f.querySelector(`#ch-pf`).addEventListener(`change`,e=>{i=e.target.value,s()}),f.querySelector(`#ch-topik`).addEventListener(`input`,e=>{a=e.target.value}),f.querySelectorAll(`[data-ch-var]`).forEach(e=>{e.addEventListener(`input`,()=>{o.variasi[Number(e.dataset.chVar)].teks=e.value})}),f.querySelectorAll(`[data-ch-salin]`).forEach(e=>{e.addEventListener(`click`,()=>{navigator.clipboard?.writeText(o.variasi[Number(e.dataset.chSalin)].teks),l(`Caption disalin!`)})}),f.querySelector(`#ch-buat`).addEventListener(`click`,async()=>{let e=await u({sistem:`Buat 3 variasi caption + kelompok hashtag luas/niche/tren dalam JSON {"variasi":[{"gaya","teks"}],"hashtag":{"luas":[],"niche":[],"tren":[]}}.`,pengguna:`Platform ${c?.nama||i}, topik: ${a}`,format:`caption`,konteks:{topik:a,platform:c?.nama||i}});e.data?.variasi&&(o=e.data),s(),l(`Caption & hashtag siap!`,`sukses`)}),f.querySelector(`#ch-salin-semua`).addEventListener(`click`,()=>{navigator.clipboard?.writeText(d),l(`Caption + semua hashtag disalin!`,`sukses`)}),f.querySelector(`#ch-simpan-proyek`)?.addEventListener(`click`,async()=>{n&&(n.unggah={...n.unggah||{},deskripsiPendek:o.variasi[0]?.teks||``,deskripsiPanjang:o.variasi[1]?.teks||``,hashtag:[...o.hashtag.luas||[],...o.hashtag.niche||[],...o.hashtag.tren||[]],platform:c?.nama||i},await t(n),l(`Caption & hashtag disimpan ke "${n.judul}"!`,`sukses`))})};s();return}if(p===`jadwal-posting`){let n=`kanban`,a=async()=>(await i(`kalender`)).sort((e,t)=>`${e.tanggal}${e.jam}`.localeCompare(`${t.tanggal}${t.jam}`)),c=async()=>{let i=await a(),u=new Date().toISOString().slice(0,10),d=i.filter(e=>e.status===`Sudah Terbit`).length,p=i.filter(e=>e.tanggal===u&&e.status!==`Sudah Terbit`).length,h=new Map,g=new Set;for(let e of i){let t=`${e.tanggal} ${e.jam}`;h.has(t)&&g.add(t),h.set(t,!0)}f.innerHTML=`
        <div style="display:flex; flex-direction:column; gap:1rem;">
          <div class="kartu" style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:0.6rem;">
            <div>
              <h3>Jadwal Posting & Papan Status</h3>
              <p class="teks-sekunder" style="font-size:0.82rem;">Total rencana: <strong>${i.length}</strong> · Sudah terbit: <strong>${d}</strong> · Jatuh tempo hari ini: <strong>${p}</strong></p>
            </div>
            <div style="display:flex; gap:0.4rem; flex-wrap:wrap;">
              <button type="button" class="chip ${n===`kanban`?`aktif`:``}" data-jp-view="kanban">Papan Kanban</button>
              <button type="button" class="chip ${n===`bulan`?`aktif`:``}" data-jp-view="bulan">Kalender Bulan</button>
              <button type="button" class="chip ${n===`daftar`?`aktif`:``}" data-jp-view="daftar">Daftar</button>
              <button type="button" class="btn btn-kecil" id="jp-ics">📅 Ekspor .ICS</button>
              <button type="button" class="btn btn-kecil" id="jp-csv">⬇ .CSV</button>
              <button type="button" class="btn btn-kecil" id="jp-notif">🔔 Aktifkan Pengingat</button>
            </div>
          </div>

          ${g.size?`<div style="padding:0.5rem 0.75rem; border:2px solid var(--warna-aksen); border-radius:10px; background:#FEF3C7; color:#2B2622; font-size:0.82rem;">⚠️ Terdeteksi ${g.size} slot tanggal & jam yang sama (${[...g].join(`, `)}).</div>`:``}

          <form id="jp-form" class="kartu" style="display:flex; gap:0.5rem; flex-wrap:wrap; align-items:flex-end;">
            <div class="bidang" style="flex:2; min-width:160px;">
              <label class="label-bidang" for="jp-judul">Judul Konten / Tautkan Proyek</label>
              <input id="jp-judul" class="input" required placeholder="Contoh: Tips hemat waktu pagi" />
            </div>
            <div class="bidang" style="width:140px;">
              <label class="label-bidang" for="jp-proyek">Proyek</label>
              <select id="jp-proyek" class="select">
                <option value="">(Mandiri)</option>
                ${m.map(e=>`<option value="${e.id}">${r(e.judul)}</option>`).join(``)}
              </select>
            </div>
            <div class="bidang" style="width:130px;">
              <label class="label-bidang" for="jp-pf">Platform</label>
              <select id="jp-pf" class="select">
                <option value="TikTok">TikTok</option>
                <option value="Instagram Reels">Instagram Reels</option>
                <option value="YouTube Shorts">YouTube Shorts</option>
                <option value="LinkedIn">LinkedIn</option>
              </select>
            </div>
            <div class="bidang" style="width:145px;">
              <label class="label-bidang" for="jp-tgl">Tanggal</label>
              <input id="jp-tgl" type="date" class="input" value="${u}" required />
            </div>
            <div class="bidang" style="width:105px;">
              <label class="label-bidang" for="jp-jam">Jam</label>
              <input id="jp-jam" type="time" class="input" value="19:00" required />
            </div>
            <button type="submit" class="btn btn-utama btn-kecil">+ Jadwalkan</button>
          </form>

          <div id="jp-isi"></div>
        </div>
      `;let _=f.querySelector(`#jp-isi`),v=[`Draf`,`Siap`,`Terjadwal`,`Sudah Terbit`];if(n===`kanban`)_.innerHTML=`
          <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(210px, 1fr)); gap:0.75rem;">
            ${v.map(e=>`
              <div class="kartu" data-jp-drop="${e}" style="padding:0.7rem; background:var(--warna-permukaan-2); min-height:180px;">
                <h4 style="margin-bottom:0.5rem;">${e} (${i.filter(t=>t.status===e).length})</h4>
                <div style="display:flex; flex-direction:column; gap:0.45rem;">
                  ${i.filter(t=>t.status===e).map(e=>`
                    <div draggable="true" data-jp-drag="${e.id}" class="kartu" style="padding:0.55rem; cursor:grab;">
                      <strong style="font-size:0.84rem;">${r(e.judul)}</strong>
                      <div class="teks-sekunder" style="font-size:0.74rem; margin:0.2rem 0;">${e.platform} · ${e.tanggal} ${e.jam}</div>
                      <div style="display:flex; gap:0.25rem; flex-wrap:wrap;">
                        <select class="select" style="font-size:0.72rem; padding:0.15rem 0.3rem; width:auto;" data-jp-ubah-status="${e.id}">
                          ${v.map(t=>`<option value="${t}" ${e.status===t?`selected`:``}>${t}</option>`).join(``)}
                        </select>
                        <button type="button" class="btn btn-kecil btn-bahaya" style="padding:0.15rem 0.4rem;" data-jp-hapus="${e.id}">✕</button>
                      </div>
                    </div>
                  `).join(``)}
                </div>
              </div>
            `).join(``)}
          </div>
        `;else if(n===`bulan`){let e=new Date,t=e.getFullYear(),n=e.getMonth(),a=new Date(t,n+1,0).getDate();_.innerHTML=`
          <div class="kartu">
            <h4 style="margin-bottom:0.6rem;">${e.toLocaleDateString(`id-ID`,{month:`long`,year:`numeric`})}</h4>
            <div style="display:grid; grid-template-columns:repeat(7, 1fr); gap:0.35rem;">
              ${Array.from({length:a},(e,a)=>{let o=a+1,s=`${t}-${String(n+1).padStart(2,`0`)}-${String(o).padStart(2,`0`)}`,c=i.filter(e=>e.tanggal===s);return`
                  <div style="border:1.5px solid var(--warna-garis); border-radius:8px; padding:0.35rem; min-height:66px; background:${s===u?`var(--warna-sorot)`:`var(--warna-permukaan)`};">
                    <strong style="font-size:0.76rem;">${o}</strong>
                    ${c.map(e=>`<div style="font-size:0.68rem; margin-top:2px; padding:1px 3px; border-radius:4px; background:var(--warna-aksen); color:#fff; overflow:hidden; text-overflow:ellipsis; white-space:nowrap;">${r(e.judul)}</div>`).join(``)}
                  </div>
                `}).join(``)}
            </div>
          </div>
        `}else _.innerHTML=`
          <div class="kartu" style="display:flex; flex-direction:column; gap:0.45rem;">
            ${i.length?i.map(e=>`
                  <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:0.5rem; border-bottom:1px solid var(--warna-garis); padding:0.45rem 0;">
                    <div>
                      <strong>${r(e.judul)}</strong>
                      <span class="teks-sekunder" style="font-size:0.8rem;"> · ${e.platform} · ${e.tanggal} ${e.jam} (${e.status})</span>
                    </div>
                    <button type="button" class="btn btn-kecil btn-bahaya" data-jp-hapus="${e.id}">Hapus</button>
                  </div>
                `).join(``):`<p class="teks-sekunder">Belum ada jadwal posting.</p>`}
          </div>
        `;let y=async(e,n)=>{let r=i.find(t=>t.id===e);if(r){if(r.status=n,await o(`kalender`,r),r.proyekId){let e=m.find(e=>e.id===r.proyekId);e&&(e.status=n===`Sudah Terbit`?`terbit`:n===`Siap`?`siap`:`draf`,await t(e))}c()}};_.querySelectorAll(`[data-jp-ubah-status]`).forEach(e=>{e.addEventListener(`change`,()=>y(e.dataset.jpUbahStatus,e.value))}),_.querySelectorAll(`[data-jp-hapus]`).forEach(t=>{t.addEventListener(`click`,async()=>{await e(`kalender`,t.dataset.jpHapus),c()})}),_.querySelectorAll(`[data-jp-drag]`).forEach(e=>{e.addEventListener(`dragstart`,t=>t.dataTransfer?.setData(`text/plain`,e.dataset.jpDrag))}),_.querySelectorAll(`[data-jp-drop]`).forEach(e=>{e.addEventListener(`dragover`,e=>e.preventDefault()),e.addEventListener(`drop`,t=>{t.preventDefault();let n=t.dataTransfer?.getData(`text/plain`);n&&y(n,e.dataset.jpDrop)})}),f.querySelectorAll(`[data-jp-view]`).forEach(e=>{e.addEventListener(`click`,()=>{n=e.dataset.jpView,c()})}),f.querySelector(`#jp-form`).addEventListener(`submit`,async e=>{e.preventDefault();let t=f.querySelector(`#jp-judul`).value.trim(),n=f.querySelector(`#jp-proyek`).value,r=f.querySelector(`#jp-pf`).value,i=f.querySelector(`#jp-tgl`).value,a=f.querySelector(`#jp-jam`).value;await o(`kalender`,{id:s(`jdw`),judul:t,proyekId:n||null,platform:r,tanggal:i,jam:a,status:`Terjadwal`}),l(`Jadwal disimpan!`,`sukses`),c()}),f.querySelector(`#jp-ics`).addEventListener(`click`,()=>{let e=`BEGIN:VCALENDAR\nVERSION:2.0\nPRODID:-//Kanvas Cerita//ID\n${i.map(e=>{let t=`${e.tanggal.replace(/-/g,``)}T${e.jam.replace(/:/g,``)}00`;return`BEGIN:VEVENT\nUID:${e.id}@kanvascerita.local\nDTSTART:${t}\nSUMMARY:[${e.platform}] ${e.judul}\nEND:VEVENT`}).join(`
`)}\nEND:VCALENDAR`;unduhTeks(e,`jadwal-posting-kanvas-cerita.ics`,`text/calendar`)}),f.querySelector(`#jp-csv`).addEventListener(`click`,()=>{let e=[`Judul,Platform,Tanggal,Jam,Status`,...i.map(e=>`"${e.judul.replace(/"/g,`""`)}","${e.platform}",${e.tanggal},${e.jam},${e.status}`)].join(`
`);unduhTeks(e,`jadwal-posting.csv`,`text/csv`)}),f.querySelector(`#jp-notif`).addEventListener(`click`,async()=>{typeof Notification>`u`?l(`Notifikasi browser tidak tersedia di perangkat ini; gunakan pengingat dalam aplikasi.`,`info`):await Notification.requestPermission()===`granted`?(new Notification(`Pengingat Kanvas Cerita aktif`,{body:`Anda memiliki ${i.length} agenda konten tersimpan.`}),l(`Izin notifikasi diaktifkan!`,`sukses`)):l(`Notifikasi diblokir browser; pengingat tetap tampil di Beranda.`,`info`)})};await c();return}if(p===`pembuat-tautan-bio`){let e=(await a()).temaTautanBio||[],t=(await i(`tautanBio`))[0]||{id:`bio_utama`,nama:`Kreator Kanvas`,bio:`Berbagi tips produksi video pendek, desain, dan cerita Nusantara.`,urlHalaman:`https://kanvascerita.local/@kreasiku`,temaId:e[0]?.id||`bio-kertas`,tautan:[{label:`🎬 Tonton Seri Terbaru`,url:`https://youtube.com`},{label:`📦 Unduh Templat Gratis`,url:`https://instagram.com`},{label:`💬 Hubungi Kerja Sama`,url:`mailto:halo@contoh.id`}]},n=()=>{let n=e.find(e=>e.id===t.temaId)||{latar:`#FBF6EC`,aksen:`#E4572E`,teks:`#2B2622`,tombolBentuk:`12px`},i=n.tombol||n.aksen||`#E4572E`,a=n.tombolBentuk||`12px`;return`<!doctype html>
<html lang="id">
<head>
<meta charset="utf-8" />
<meta name="viewport" content="width=device-width,initial-scale=1" />
<title>${r(t.nama)} — Tautan Bio</title>
<style>
  body { margin:0; font-family:system-ui,-apple-system,sans-serif; background:${n.latar}; color:${n.teks}; min-height:100vh; display:flex; justify-content:center; padding:32px 16px; }
  main { width:100%; max-width:420px; text-align:center; }
  .avatar { width:84px; height:84px; border-radius:999px; background:${i}; color:#fff; font-weight:900; font-size:28px; display:inline-flex; align-items:center; justify-content:center; border:3px solid ${n.teks}; margin-bottom:12px; }
  h1 { margin:0 0 8px; font-size:1.5rem; }
  p { margin:0 0 22px; opacity:0.85; line-height:1.5; }
  a.btn { display:block; padding:14px 18px; margin-bottom:12px; background:${i}; color:#fff; text-decoration:none; font-weight:700; border-radius:${a}; border:2px solid ${n.teks}; box-shadow:4px 4px 0 ${n.teks}; }
</style>
</head>
<body>
  <main>
    <div class="avatar">${r(t.nama.slice(0,2).toUpperCase())}</div>
    <h1>${r(t.nama)}</h1>
    <p>${r(t.bio)}</p>
    ${t.tautan.map(e=>`<a class="btn" href="${r(e.url)}" target="_blank" rel="noopener noreferrer">${r(e.label)}</a>`).join(`
    `)}
  </main>
</body>
</html>`},s=()=>{let i=e.find(e=>e.id===t.temaId)||{latar:`#FBF6EC`,aksen:`#E4572E`,teks:`#2B2622`,tombolBentuk:`12px`},a=i.tombol||i.aksen||`#E4572E`,c=i.tombolBentuk||`12px`,u=w(t.urlHalaman,{ukuran:148,warna:`#2B2622`,latar:`#FFFFFF`});f.innerHTML=`
        <div class="grid-2" style="align-items:start;">
          <div class="kartu" style="display:flex; flex-direction:column; gap:0.75rem;">
            <h3>Editor Tautan Bio</h3>
            <div class="bidang">
              <label class="label-bidang" for="bio-nama">Nama Tampilan</label>
              <input id="bio-nama" class="input" value="${r(t.nama)}" />
            </div>
            <div class="bidang">
              <label class="label-bidang" for="bio-desc">Bio Singkat</label>
              <textarea id="bio-desc" class="textarea" rows="2">${r(t.bio)}</textarea>
            </div>
            <div class="grid-2">
              <div class="bidang">
                <label class="label-bidang" for="bio-tema">Tema (${e.length} pilihan)</label>
                <select id="bio-tema" class="select">
                  ${e.map(e=>`<option value="${e.id}" ${t.temaId===e.id?`selected`:``}>${e.nama}</option>`).join(``)}
                </select>
              </div>
              <div class="bidang">
                <label class="label-bidang" for="bio-url">URL Halaman (untuk QR)</label>
                <input id="bio-url" class="input" value="${r(t.urlHalaman)}" />
              </div>
            </div>

            <div style="display:flex; justify-content:space-between; align-items:center;">
              <strong>Daftar Tombol Tautan</strong>
              <button type="button" class="btn btn-kecil btn-sorot" id="bio-tambah">+ Tambah Tautan</button>
            </div>
            <div style="display:flex; flex-direction:column; gap:0.45rem;">
              ${t.tautan.map((e,t)=>`
                <div style="display:flex; gap:0.35rem; align-items:center;">
                  <input class="input" style="flex:1;" data-bio-lbl="${t}" value="${r(e.label)}" placeholder="Label tombol" />
                  <input class="input" style="flex:1;" data-bio-href="${t}" value="${r(e.url)}" placeholder="https://..." />
                  <button type="button" class="btn btn-kecil btn-bahaya" data-bio-del="${t}">✕</button>
                </div>
              `).join(``)}
            </div>

            <div style="display:flex; gap:0.45rem; flex-wrap:wrap; margin-top:0.4rem;">
              <button type="button" class="btn btn-utama btn-kecil" id="bio-simpan">💾 Simpan Lokal</button>
              <button type="button" class="btn btn-sekunder btn-kecil" id="bio-ekspor-html">⬇ Ekspor 1 File HTML</button>
              <button type="button" class="btn btn-kecil" id="bio-ekspor-qr">⬇ Unduh QR SVG</button>
            </div>
            <p class="teks-sekunder" style="font-size:0.76rem;">ℹ️ File HTML statis yang diekspor bebas pelacak & tanpa biaya langganan, sehingga belum menyertakan analitik klik otomatis.</p>
          </div>

          <div class="kartu" style="display:flex; flex-direction:column; gap:0.85rem; align-items:center;">
            <h3>Pratinjau Ponsel & Kode QR</h3>
            <div id="bio-hp" style="width:270px; border:3px solid var(--warna-garis); border-radius:24px; padding:1.1rem; background:${i.latar}; color:${i.teks}; text-align:center; box-shadow:6px 6px 0 var(--warna-garis);">
              <div style="width:56px; height:56px; border-radius:999px; background:${a}; color:#fff; font-weight:900; display:inline-flex; align-items:center; justify-content:center; border:2px solid ${i.teks}; margin-bottom:0.5rem;">
                ${r(t.nama.slice(0,2).toUpperCase())}
              </div>
              <h4 style="margin-bottom:0.25rem;">${r(t.nama)}</h4>
              <p style="font-size:0.76rem; opacity:0.85; margin-bottom:0.85rem;">${r(t.bio)}</p>
              <div style="display:flex; flex-direction:column; gap:0.45rem;">
                ${t.tautan.map(e=>`<div style="padding:0.5rem; border-radius:${c}; background:${a}; color:#fff; font-size:0.8rem; font-weight:700; border:2px solid ${i.teks};">${r(e.label)}</div>`).join(``)}
              </div>
            </div>
            <div style="padding:0.5rem; background:#fff; border:2px solid var(--warna-garis); border-radius:12px;">
              ${u}
            </div>
          </div>
        </div>
      `,f.querySelector(`#bio-nama`).addEventListener(`input`,e=>{t.nama=e.target.value}),f.querySelector(`#bio-desc`).addEventListener(`input`,e=>{t.bio=e.target.value}),f.querySelector(`#bio-url`).addEventListener(`input`,e=>{t.urlHalaman=e.target.value}),f.querySelector(`#bio-tema`).addEventListener(`change`,e=>{t.temaId=e.target.value,s()}),f.querySelectorAll(`[data-bio-lbl]`).forEach(e=>e.addEventListener(`input`,()=>{t.tautan[Number(e.dataset.bioLbl)].label=e.value})),f.querySelectorAll(`[data-bio-href]`).forEach(e=>e.addEventListener(`input`,()=>{t.tautan[Number(e.dataset.bioHref)].url=e.value})),f.querySelectorAll(`[data-bio-del]`).forEach(e=>e.addEventListener(`click`,()=>{t.tautan.splice(Number(e.dataset.bioDel),1),s()})),f.querySelector(`#bio-tambah`).addEventListener(`click`,()=>{t.tautan.push({label:`Tautan Baru`,url:`https://contoh.id`}),s()}),f.querySelector(`#bio-simpan`).addEventListener(`click`,async()=>{await o(`tautanBio`,t),s(),l(`Halaman tautan bio disimpan!`,`sukses`)}),f.querySelector(`#bio-ekspor-html`).addEventListener(`click`,()=>{d(new Blob([n()],{type:`text/html;charset=utf-8`}),`tautan-bio.html`),l(`File HTML mandiri diunduh!`,`sukses`)}),f.querySelector(`#bio-ekspor-qr`).addEventListener(`click`,()=>{d(new Blob([u],{type:`image/svg+xml`}),`qr-tautan-bio.svg`)})};s();return}let h=async()=>(await i(`performa`)).sort((e,t)=>new Date(t.tanggal)-new Date(e.tanggal)),g=async()=>{let e=await h(),t=e.reduce((e,t)=>e+Number(t.tayang||0),0),n=e.length?Math.round(e.reduce((e,t)=>e+Number(t.retensi||0),0)/e.length):0,r=Math.max(100,...e.map(e=>Number(e.tayang||0)));f.innerHTML=`
      <div style="display:flex; flex-direction:column; gap:1rem;">
        <div class="kartu" style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:0.5rem;">
          <div>
            <h3>Catatan Performa & Evaluasi Hook</h3>
            <p class="teks-sekunder" style="font-size:0.82rem;">Total tayang tercatat: <strong>${t.toLocaleString(`id-ID`)}</strong> · Rata-rata retensi: <strong>${n}%</strong> (${e.length} video)</p>
          </div>
          <div style="display:flex; gap:0.4rem; flex-wrap:wrap;">
            <button type="button" class="btn btn-kecil btn-sorot" id="pf-demo">✨ Muat Contoh Demo</button>
            <button type="button" class="btn btn-kecil" id="pf-csv">⬇ Ekspor CSV</button>
            <label class="btn btn-kecil" style="cursor:pointer;">📥 Impor CSV<input id="pf-impor" type="file" accept=".csv" hidden /></label>
          </div>
        </div>

        ${e.length>0&&e.length<5?`<div style="padding:0.5rem 0.75rem; border:1.5px solid var(--warna-garis); border-radius:10px; background:var(--warna-permukaan-2); font-size:0.8rem;">ℹ️ Data masih sedikit (${e.length} unggahan). Gunakan tren sebagai petunjuk awal sampai minimal 5–10 video tercatat.</div>`:``}

        <form id="pf-form" class="kartu" style="display:grid; grid-template-columns:repeat(auto-fit, minmax(130px, 1fr)); gap:0.5rem; align-items:end;">
          <div class="bidang" style="grid-column:span 2;">
            <label class="label-bidang" for="pf-judul">Judul / Hook Video</label>
            <input id="pf-judul" class="input" required placeholder="Contoh: Jangan langsung buka HP pagi hari" />
          </div>
          <div class="bidang">
            <label class="label-bidang" for="pf-platform">Platform</label>
            <select id="pf-platform" class="select"><option>TikTok</option><option>Reels</option><option>Shorts</option></select>
          </div>
          <div class="bidang">
            <label class="label-bidang" for="pf-tayang">Tayangan</label>
            <input id="pf-tayang" type="number" class="input" value="1500" min="0" />
          </div>
          <div class="bidang">
            <label class="label-bidang" for="pf-suka">Suka</label>
            <input id="pf-suka" type="number" class="input" value="120" min="0" />
          </div>
          <div class="bidang">
            <label class="label-bidang" for="pf-retensi">Retensi (%)</label>
            <input id="pf-retensi" type="number" class="input" value="48" min="0" max="100" />
          </div>
          <button type="submit" class="btn btn-utama btn-kecil">+ Catat Hasil</button>
        </form>

        <div class="kartu">
          <h4 style="margin-bottom:0.6rem;">Grafik Tayangan Per Video</h4>
          ${e.length?`<svg viewBox="0 0 600 180" width="100%" style="max-height:200px;">
                  ${e.slice(0,8).map((e,t)=>{let n=18+t*72,i=Math.max(8,Math.round(Number(e.tayang||0)/r*120)),a=140-i;return`
                      <rect x="${n}" y="${a}" width="54" height="${i}" rx="6" fill="${e.isDemo?`#1F7A8C`:`#E4572E`}" stroke="#2B2622" stroke-width="2"/>
                      <text x="${n+27}" y="${a-6}" text-anchor="middle" font-size="10" font-weight="700" fill="#2B2622">${Number(e.tayang).toLocaleString(`id-ID`)}</text>
                      <text x="${n+27}" y="160" text-anchor="middle" font-size="9" fill="#2B2622">#${t+1}${e.isDemo?` (Demo)`:``}</text>
                    `}).join(``)}
                </svg>`:`<p class="teks-sekunder">Belum ada catatan performa. Catat hasil unggahanmu di atas.</p>`}
        </div>
      </div>
    `,f.querySelector(`#pf-form`).addEventListener(`submit`,async e=>{e.preventDefault(),await o(`performa`,{id:s(`prf`),judul:f.querySelector(`#pf-judul`).value.trim(),platform:f.querySelector(`#pf-platform`).value,tayang:Number(f.querySelector(`#pf-tayang`).value||0),suka:Number(f.querySelector(`#pf-suka`).value||0),retensi:Number(f.querySelector(`#pf-retensi`).value||0),tanggal:new Date().toISOString().slice(0,10),isDemo:!1}),l(`Catatan performa disimpan!`,`sukses`),g()}),f.querySelector(`#pf-demo`).addEventListener(`click`,async()=>{for(let e of[{judul:`[Demo] Rahasia 3 Detik Pertama`,platform:`TikTok`,tayang:12400,suka:980,retensi:64},{judul:`[Demo] Kesalahan Editing Pemula`,platform:`Reels`,tayang:5300,suka:410,retensi:51},{judul:`[Demo] Tutorial Audio Jernih`,platform:`Shorts`,tayang:8900,suka:640,retensi:58}])await o(`performa`,{id:s(`prf`),...e,tanggal:new Date().toISOString().slice(0,10),isDemo:!0});l(`Data contoh (Demo) dimuat!`,`info`),g()}),f.querySelector(`#pf-csv`).addEventListener(`click`,()=>{let t=[`Judul,Platform,Tayang,Suka,Retensi,Tanggal`,...e.map(e=>`"${e.judul.replace(/"/g,`""`)}",${e.platform},${e.tayang},${e.suka},${e.retensi},${e.tanggal}`)].join(`
`);unduhTeks(t,`catatan-performa.csv`,`text/csv`)}),f.querySelector(`#pf-impor`).addEventListener(`change`,async e=>{let t=e.target.files?.[0];if(!t)return;let n=(await t.text()).split(/\r?\n/).slice(1).filter(Boolean);for(let e of n){let t=e.split(`,`);t.length>=4&&await o(`performa`,{id:s(`prf`),judul:t[0].replace(/^"|"$/g,``),platform:t[1]||`TikTok`,tayang:Number(t[2]||0),suka:Number(t[3]||0),retensi:Number(t[4]||40),tanggal:t[5]||new Date().toISOString().slice(0,10),isDemo:!1})}l(`${n.length} baris CSV diimpor!`,`sukses`),g()})};await g()}export{T as renderToolPenerbitan8};