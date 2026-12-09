const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/ide-riset-DYmNr4KJ.js","assets/index-Kf1pel9D.js","assets/index-xZTV_cAV.css","assets/ai-BKhQyiOC.js","assets/naskah-cerita-5ZGabF9D.js","assets/mesin-C1i71S9r.js","assets/renderer-BZM6tXPw.js","assets/visual-animasi-Bxp7OXrH.js","assets/resep-DXImXu3A.js","assets/galeri-gaya-C7UnB9rl.js","assets/chip-filter-rBrZ2FPQ.js","assets/foto-jadi-gerak-BRZJ3Nz0.js","assets/gambar-oNad40_g.js","assets/ekspor-tool-DmvtcbrJ.js","assets/panel-komik-jeDCIeDr.js","assets/animator-logo-Bu3U_LeH.js","assets/pembuat-karusel-BMFI3Cvw.js","assets/prompt-thumbnail-IiT8R5HE.js","assets/penghapus-latar-a-80ZT6r.js","assets/suara-subtitle-Cq_R3N6E.js","assets/model-7y8OVxcK.js","assets/terbit-skala-BUeIt70y.js","assets/penerbitan-8-W3x-KTsG.js","assets/skala-8-DWQAtPTN.js","assets/gudang-aset-nVroY6rw.js"])))=>i.map(i=>d[i]);
import{W as e,Z as t,_ as n,at as r}from"./core.js";var i={"penghapus-latar":`penghapus-latar-gambar`,"tautan-bio":`pembuat-tautan-bio`,"pemecah-video":`pemecah-video-panjang`,"impor-ekspor":`impor-ekspor-proyek`},a=new Set([`ruang-ide`,`pemburu-tren`,`penguji-hook`,`peringkas-artikel`,`bank-kutipan-fakta`]),o=new Set([`papan-cerita`,`penulis-naskah`,`pemoles-naskah`,`pembuat-dialog`,`pembuat-kuis-cepat`,`skor-retensi`]),s=new Set([`panggung-gaya`,`bengkel-tokoh`,`perpustakaan-pose`,`animasi-teks-kinetik`,`infografik-bergerak`,`pembuat-latar`]),c=new Set([`ruang-rekam-suara`,`pembersih-audio`,`gudang-efek-suara`,`pencampur-musik`,`penerjemah-dubbing`,`meja-subtitle`,`editor-srt`,`video-lirik`]),l=new Set([`pembuat-thumbnail`,`pabrik-prompt`]),u=new Set([`caption-hashtag`,`jadwal-posting`,`pembuat-tautan-bio`,`catatan-performa`]),d=new Set([`mode-seri`,`brand-kit`,`pemecah-video-panjang`,`impor-ekspor-proyek`]);function f(e){try{let n=t(`frekuensi-tool`,{});n[e]=(n[e]||0)+1,r(`frekuensi-tool`,n)}catch{}}async function p(t,r){let p=i[r]||r,m=e(p);if(!m){t.innerHTML=`
      <div class="keadaan-kosong">
        <div style="font-size:2.4rem;" aria-hidden="true">🧭</div>
        <h2>Tool tidak ditemukan</h2>
        <p class="teks-sekunder">Periksa kembali alamat atau jelajahi daftar lengkap tool di studio.</p>
        <a href="#/semua-tool" class="btn btn-utama">Kembali ke Semua Tool</a>
      </div>
    `;return}f(m.id),t.innerHTML=`
    <div style="margin-bottom:1.25rem; display:flex; justify-content:space-between; align-items:flex-start; flex-wrap:wrap; gap:0.75rem;">
      <div>
        <a href="#/semua-tool" class="topbar-link" style="display:inline-block; margin-bottom:0.5rem;">← Kembali ke Semua Tool</a>
        <div style="display:flex; align-items:center; gap:0.65rem; flex-wrap:wrap;">
          <span style="font-size:1.75rem;" aria-hidden="true">${m.ikon}</span>
          <h1>${m.nama}</h1>
          <span class="badge-aktif">Aktif</span>
        </div>
        <p class="teks-sekunder" style="margin-top:0.4rem; max-width:65ch;">${m.deskripsi}</p>
        <div class="kartu-tag-grup" style="margin-top:0.55rem;">
          <span class="tag-kategori" style="background:var(--warna-sorot); color:var(--warna-sorot-teks);">${m.tahap}</span>
          ${(m.kategori||[]).map(e=>`<span class="tag-kategori">${e}</span>`).join(``)}
        </div>
      </div>
    </div>

    <div id="wadah-isi-tool"><div class="skeleton"></div></div>
  `;let h=t.querySelector(`#wadah-isi-tool`);if(a.has(m.id)){let{renderToolIdeRiset:e}=await import(`./ide-riset.js`);return e(h,m.id)}if(o.has(m.id)){let{renderToolNaskahCerita:e}=await import(`./naskah-cerita.js`);return e(h,m.id)}if(s.has(m.id)){let{renderToolVisual:e}=await import(`./visual-animasi.js`);return e(h,m.id)}if(m.id===`foto-jadi-gerak`){let{renderFotoJadiGerak:e}=await import(`./foto-jadi-gerak.js`);return e(h)}if(m.id===`panel-komik`){let{renderPanelKomik:e}=await import(`./panel-komik.js`);return e(h)}if(m.id===`animator-logo`){let{renderAnimatorLogo:e}=await import(`./animator-logo.js`);return e(h)}if(m.id===`pembuat-karusel`){let{renderPembuatKarusel:e}=await import(`./pembuat-karusel.js`);return e(h)}if(m.id===`penghapus-latar-gambar`){let{renderPenghapusLatar:e}=await import(`./penghapus-latar.js`);return e(h)}if(c.has(m.id)){let{renderToolSuaraSubtitle:e}=await import(`./suara-subtitle.js`);return e(h,m.id)}if(l.has(m.id)){let{renderToolTerbitSkala:e}=await import(`./terbit-skala.js`);return e(h,m.id)}if(u.has(m.id)){let{renderToolPenerbitan8:e}=await import(`./penerbitan-8.js`);return e(h,m.id)}if(d.has(m.id)){let{renderToolSkala8:e}=await import(`./skala-8.js`);return e(h,m.id)}if(m.id===`gudang-aset`){let{renderGudangAset:e}=await import(`./gudang-aset.js`);return e(h)}}export{p as renderToolDetail};