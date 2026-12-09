import { DAFTAR_GAYA_VIRAL, KELOMPOK_GAYA_VIRAL, buatDefsGayaViral, hiasTokohUntukGayaViral } from "../engine/gaya-viral.js";
import { normalisasiLatar } from "../engine/latar-engine.js";

var e=Object.defineProperty,t=(t,n)=>{let r=Object.setPrototypeOf({},null);for(var i in t)e(r,i,{get:t[i],enumerable:!0});return n&1||e(r,Symbol.toStringTag,{value:`Module`}),n&2?r:Object.preventExtensions(r)};(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();var n=new Map,r=[`kategori`,`tools`,`template`,`demo`,`bank-ide`,`tokoh-bagian`,`katalog-tokoh`,`format-prompt`,`platform`,`katalog-visual`];async function i(e){if(n.has(e))return n.get(e);let t=`/src/data/${e}.json`,r=await fetch(t);if(!r.ok)throw Error(`Gagal memuat data ${e} (${r.status})`);let i=await r.json();return n.set(e,i),i}async function a(){await Promise.all(r.map(e=>i(e)))}async function o(){return i(`katalog-visual`)}function s(e){return n.get(e)||null}var c=`kanvas-cerita`,l=3,u=[`proyek`,`kutipan`,`aset`,`cacheAudio`,`brand`,`seri`,`kalender`,`performa`,`tautanBio`,`presetPengguna`,`cadangan`],d=`kanvas-cerita:`,f=null,p=!1;function m(){return p||typeof indexedDB>`u`?(p=!0,Promise.resolve(null)):f||=new Promise(e=>{try{let t=indexedDB.open(c,l);t.onupgradeneeded=()=>{let e=t.result;for(let t of u)e.objectStoreNames.contains(t)||e.createObjectStore(t,{keyPath:`id`})},t.onsuccess=()=>e(t.result),t.onerror=()=>{p=!0,e(null)}}catch{p=!0,e(null)}})}function h(e){try{let t=localStorage.getItem(`${d}store:${e}`);return t?JSON.parse(t):[]}catch{return[]}}function g(e,t){try{localStorage.setItem(`${d}store:${e}`,JSON.stringify(t))}catch(e){console.warn(`Penyimpanan lokal penuh:`,e)}}async function _(e){let t=await m();return t?new Promise(n=>{try{let r=t.transaction(e,`readonly`).objectStore(e).getAll();r.onsuccess=()=>n(r.result||[]),r.onerror=()=>n(h(e))}catch{n(h(e))}}):h(e)}async function v(e,t){let n=await m();return n?new Promise(r=>{try{let i=n.transaction(e,`readonly`).objectStore(e).get(t);i.onsuccess=()=>r(i.result||null),i.onerror=()=>r(null)}catch{r(null)}}):h(e).find(e=>e.id===t)||null}async function y(e,t){let n=await m();if(!n){let n=h(e),r=n.findIndex(e=>e.id===t.id);return r>=0?n[r]=t:n.push(t),g(e,n),t}return new Promise((r,i)=>{try{let a=n.transaction(e,`readwrite`);a.objectStore(e).put(t),a.oncomplete=()=>r(t),a.onerror=()=>i(a.error)}catch(e){i(e)}})}async function b(e,t){let n=await m();return n?new Promise(r=>{try{let i=n.transaction(e,`readwrite`);i.objectStore(e).delete(t),i.oncomplete=()=>r(!0),i.onerror=()=>r(!1)}catch{r(!1)}}):(g(e,h(e).filter(e=>e.id!==t)),!0)}async function x(e){let t=await m();return t?new Promise(n=>{try{let r=t.transaction(e,`readwrite`);r.objectStore(e).clear(),r.oncomplete=()=>n(!0),r.onerror=()=>n(!1)}catch{n(!1)}}):(g(e,[]),!0)}async function S(){for(let e of u)await x(e);try{let e=[];for(let t=0;t<localStorage.length;t++){let n=localStorage.key(t);n&&n.startsWith(d)&&e.push(n)}e.forEach(e=>localStorage.removeItem(e))}catch{}}async function C(){if(typeof navigator<`u`&&navigator.storage?.estimate)try{let e=await navigator.storage.estimate(),t=e.usage||0,n=e.quota||0;return{tersedia:!0,dipakai:t,kuota:n,persen:n>0?Math.min(100,Math.round(t/n*1e3)/10):0}}catch{}return{tersedia:!1,dipakai:0,kuota:0,persen:0}}async function w(e=`Otomatis`){try{let[t,n,r,i,a,o,s,c]=await Promise.all([_(`proyek`),_(`aset`),_(`brand`),_(`seri`),_(`kalender`),_(`performa`),_(`tautanBio`),_(`kutipan`)]),l={id:`cad_${Date.now().toString(36)}`,dibuat:new Date().toISOString(),label:e,ringkasan:`${t.length} proyek, ${n.length} aset`,data:{proyek:t,aset:n,brand:r,seri:i,kalender:a,performa:o,tautanBio:s,kutipan:c}};await y(`cadangan`,l);let u=(await _(`cadangan`)).sort((e,t)=>new Date(t.dibuat)-new Date(e.dibuat));if(u.length>5)for(let e of u.slice(5))await b(`cadangan`,e.id);return l}catch{return null}}function T(e){return String(e||``).replace(/Bearer\s+[A-Za-z0-9\-._~+/]+=*/gi,`Bearer [DISAMARKAN]`).replace(/([?&]key=)[^&\s]+/gi,`$1[DISAMARKAN]`).replace(/AIza[0-9A-Za-z\-_]{20,}/g,`[API_KEY_DISAMARKAN]`).replace(/sk-[0-9A-Za-z\-_]{16,}/g,`[API_KEY_DISAMARKAN]`)}function E(e,t){try{let n=T(t?.message||String(t||`Kesalahan tidak diketahui`)),r=O(`log-error`,[]);k(`log-error`,[{waktu:new Date().toISOString(),sumber:String(e||`umum`),pesan:n},...Array.isArray(r)?r:[]].slice(0,40))}catch{}}function ee(){let e=O(`log-error`,[]);return Array.isArray(e)?e:[]}function te(){k(`log-error`,[])}function ne(e){let t=String(e||``);return t.trim()?t.replace(/<script[\s\S]*?>[\s\S]*?<\/script>/gi,``).replace(/<foreignObject[\s\S]*?>[\s\S]*?<\/foreignObject>/gi,``).replace(/\son[a-z]+\s*=\s*(?:"[^"]*"|'[^']*'|[^\s>]+)/gi,``).replace(/javascript\s*:/gi,``):``}function D(e){return String(e||``).replace(/&/g,`&amp;`).replace(/</g,`&lt;`).replace(/>/g,`&gt;`).replace(/"/g,`&quot;`).replace(/'/g,`&#39;`)}function O(e,t=``){try{let n=localStorage.getItem(`${d}${e}`);if(n===null)return t;try{return JSON.parse(n)}catch{return n}}catch{return t}}function k(e,t){try{t==null?localStorage.removeItem(`${d}${e}`):typeof t==`string`?localStorage.setItem(`${d}${e}`,t):localStorage.setItem(`${d}${e}`,JSON.stringify(t))}catch{}}function re(){return{apiKey:O(`api-key`,``),endpoint:O(`ai-endpoint`,`https://generativelanguage.googleapis.com/v1beta/models/{model}:generateContent`),model:O(`ai-model`,`gemini-2.5-flash`),modeDemo:O(`mode-demo`,!0)!==!1,ttsEndpoint:O(`tts-endpoint`,``),ttsApiKey:O(`tts-api-key`,``),modeRingan:O(`mode-ringan`,!1)===!0}}function A(){return s(`tools`)||[]}function ie(){return s(`kategori`)||{tujuan:[],tahap:[]}}function ae(e){return A().find(t=>t.id===e)||null}function oe({kata:e=``,tujuan:t=`Semua`,tahap:n=`Semua`}={}){let r=e.trim().toLowerCase();return A().filter(e=>{let i=!r||e.nama.toLowerCase().includes(r)||e.deskripsi.toLowerCase().includes(r)||e.tahap.toLowerCase().includes(r),a=t===`Semua`||(e.kategori||[]).includes(t),o=n===`Semua`||e.tahap===n;return i&&a&&o})}function se(e){let{tahap:t}=ie(),n=t.filter(e=>e.id!==`Semua`).map(e=>e.id),r=new Map;for(let e of n)r.set(e,[]);for(let t of e)r.has(t.tahap)||r.set(t.tahap,[]),r.get(t.tahap).push(t);let i=[];for(let[e,t]of r.entries())t.length>0&&i.push({tahap:e,tools:t});return i}function ce(e=6){let t=[`ruang-ide`,`penguji-hook`,`bengkel-tokoh`,`panggung-gaya`,`meja-subtitle`,`pabrik-prompt`],n=A();return t.map(e=>n.find(t=>t.id===e)).filter(Boolean).slice(0,e)}function j(e=`pry`){return`${e}_${Date.now().toString(36)}_${Math.random().toString(36).slice(2,7)}`}function M(e=1,t=`Pembuka cerita yang menarik perhatian.`){return{id:j(`scn`),urutan:e,judul:`Adegan ${e}`,durasi:5,narasi:t,deskripsiVisual:`Tokoh utama menyapa penonton di latar yang hangat.`,teksLayar:e===1?`Tahukah kamu?`:``,transisi:`potong`,catatan:``,latar:{preset:`rumah`,warnaUtama:`#FBF6EC`,warnaAksen:`#F6C85F`,pola:`halus`},penempatan:[],efekKamera:`diam`,sumberMedia:null,audio:{sumber:`tts`,rekamanId:null,presetId:`narator-hangat`,durasiNarasi:4.2},subtitle:{aktif:!0,gayaId:`shorts-tebal-kuning`,override:{}}}}function le(e){return!e||typeof e!=`object`?null:{id:e.id||j(`ast`),jenis:e.jenis||`gambar`,nama:e.nama||`Aset Tanpa Nama`,koleksi:e.koleksi||`Umum`,tag:Array.isArray(e.tag)?e.tag:[],favorit:!!e.favorit,dibuat:e.dibuat||new Date().toISOString(),ukuran:Number(e.ukuran||0),blobRef:e.blobRef||null,dataUrl:e.dataUrl||null,svg:e.svg||null,tokoh:e.tokoh||null,dibuatDariTool:e.dibuatDariTool||null,meta:e.meta||{}}}function N(e){if(!e||typeof e!=`object`)return null;let t=new Date().toISOString();return{id:e.id||j(`pry`),judul:e.judul||`Proyek Tanpa Judul`,dibuat:e.dibuat||t,diubah:e.diubah||t,status:e.status||`draf`,langkahTerakhir:Math.min(5,Math.max(1,Number(e.langkahTerakhir)||1)),brandId:e.brandId||null,seriId:e.seriId||null,episodeKe:e.episodeKe||null,pengaturan:{durasi:30,rasio:`9:16`,bahasa:`Indonesia santai`,tujuan:`Ngajarin`,nada:`hangat`,...e.pengaturan||{}},ide:{topik:``,sumberTeks:``,hookTerpilih:``,hookKandidat:[],catatan:``,...e.ide||{}},tokoh:Array.isArray(e.tokoh)?e.tokoh:[],scenes:Array.isArray(e.scenes)&&e.scenes.length>0?e.scenes.map((e,t)=>({...M(t+1,e.narasi||``),...e,gayaId:e.gayaId||null,latar:normalisasiLatar(e.latar),penempatan:Array.isArray(e.penempatan)?e.penempatan:[],sumberMedia:e.sumberMedia||null,audio:{sumber:`tts`,rekamanId:null,presetId:`narator-hangat`,durasiNarasi:Math.max(2,(e.narasi||``).split(/\s+/).filter(Boolean).length/2.5),...e.audio||{}},subtitle:{aktif:!0,gayaId:`shorts-tebal-kuning`,override:{},...e.subtitle||{}}})):[M(1,`Hook pembuka 3 detik pertama agar penonton berhenti menggulir.`),M(2,`Penjelasan inti yang padat dan mudah dipahami.`),M(3,`Contoh nyata dalam keseharian yang langsung terasa manfaatnya.`),M(4,`Kesimpulan singkat dan ajakan bertindak di kolom komentar.`)],media:{slideshow:Array.isArray(e.media?.slideshow)?e.media.slideshow:[],komik:Array.isArray(e.media?.komik)?e.media.komik:[],logoAnim:Array.isArray(e.media?.logoAnim)?e.media.logoAnim:[],karusel:Array.isArray(e.media?.karusel)?e.media.karusel:[],potongan:Array.isArray(e.media?.potongan)?e.media.potongan:[]},gaya:e.gaya||{id:`kertas-hangat-tinta`,nama:`Kertas Hangat & Tinta`,kelompok:`Gambar Tangan`,palet:{latar:`#FBF6EC`,permukaan:`#FFFFFF`,utama:`#E4572E`,sekunder:`#1F7A8C`,sorot:`#F6C85F`,garis:`#2B2622`},font:`Bricolage Grotesque`,tipeGaris:`tegas`,tebalGaris:3,getaranGaris:0,teksturGrain:.08,latarJenis:`kertas`,gerak:`halus`,transisiDefault:`geser`,musikRekomendasi:`ceria-pagi-1`},audio:{suara:[],musik:{trackId:`ceria-pagi-01`,uploadId:null,volume:.35,mulai:0,ulang:!0,fadeIn:.8,fadeOut:1.2,ducking:{aktif:!0,kedalaman:.65,serang:.15,lepas:.45}},efek:[],mixer:{narasi:1,musik:.4,efek:.75,master:.95},...e.audio||{}},subtitle:{gayaDefault:`shorts-tebal-kuning`,mode:`kelompok`,posisi:`bawah`,ukuran:42,font:`Plus Jakarta Sans`,warnaKunci:[`#F6C85F`,`#E4572E`],bahasa:`id`,kataPerKelompok:3,...e.subtitle||{}},timeline:e.timeline||null,brand:e.brand||null,ekspor:{preset:`shorts-1080`,resolusi:`1080x1920`,fps:30,bitrate:45e5,format:`webm`,riwayat:[],terakhir:null,...e.ekspor||{}},thumbnail:{templateId:`thm-01`,teks:e.judul||`Tips Cepat Hari Ini`,subteks:`Wajib tahu dalam 30 detik`,lencana:`BARU`,tokohId:null,pose:`tunjuk`,ekspresi:`kaget`,latar:`#F6C85F`,warnaTeks:`#2B2622`,font:`Bricolage Grotesque`,hasilId:null,...e.thumbnail||{}},prompt:{target:`veo`,gayaPanjang:`detail`,konsistensi:{terkunci:!1,catatanGaya:``},scenePrompt:[],...e.prompt||{}},unggah:{judul:[],deskripsiPendek:``,deskripsiPanjang:``,hashtag:[],jamPosting:`19.00 – 21.00 WIB`,platform:`TikTok & Reels`,...e.unggah||{}},versi:8}}async function P(e={}){let t=new Date().toISOString(),n=N({id:j(`pry`),judul:(e.judul||``).trim()||`Proyek Baru`,dibuat:t,diubah:t,status:`draf`,langkahTerakhir:1,pengaturan:e.pengaturan||{},ide:e.ide||{}});return await y(`proyek`,n),n}async function F(e){let t=await v(`proyek`,e);return t?N(t):null}async function I(){return(await _(`proyek`)).map(N).filter(Boolean).sort((e,t)=>new Date(t.diubah)-new Date(e.diubah))}async function L(e){let t=N({...e,diubah:new Date().toISOString()});return await y(`proyek`,t),t}async function ue(e){let t=await F(e);if(!t)return null;let n=N({...structuredClone(t),id:j(`pry`),judul:`${t.judul} (Salinan)`,dibuat:new Date().toISOString(),diubah:new Date().toISOString(),status:`draf`});return await y(`proyek`,n),n}async function de(e){return b(`proyek`,e)}async function fe(e,t){let n=await F(e);return n?(n.judul=(t||``).trim()||n.judul,L(n)):null}function pe(e){let t=structuredClone(e);return delete t.apiKey,t}function me(e){return JSON.stringify(pe(e),null,2)}function he(e){return!e||typeof e!=`object`?{sah:!1,alasan:`Berkas bukan objek JSON yang valid.`}:typeof e.judul!=`string`||!e.judul.trim()?{sah:!1,alasan:`Proyek wajib memiliki judul.`}:!e.pengaturan||typeof e.pengaturan!=`object`?{sah:!1,alasan:`Bagian pengaturan proyek tidak ditemukan.`}:{sah:!0}}async function ge(e){let t;try{t=JSON.parse(e)}catch{throw Error(`Format JSON tidak valid atau rusak.`)}let n=he(t);if(!n.sah)throw Error(n.alasan);let r=N({...t,id:j(`pry`),judul:`${t.judul} (Impor)`,dibuat:new Date().toISOString(),diubah:new Date().toISOString()});return await y(`proyek`,r),r}var _e=class{constructor(e=50){this.maks=e,this.tumpukan=[],this.indeks=-1}catat(e){let t=JSON.stringify(e);this.indeks>=0&&this.tumpukan[this.indeks]===t||(this.tumpukan=this.tumpukan.slice(0,this.indeks+1),this.tumpukan.push(t),this.tumpukan.length>this.maks&&this.tumpukan.shift(),this.indeks=this.tumpukan.length-1)}bisaUndo(){return this.indeks>0}bisaRedo(){return this.indeks>=0&&this.indeks<this.tumpukan.length-1}undo(){return this.bisaUndo()?(this.indeks--,JSON.parse(this.tumpukan[this.indeks])):null}redo(){return this.bisaRedo()?(this.indeks++,JSON.parse(this.tumpukan[this.indeks])):null}};function ve(e,t=3e3){let n=null;return{jadwalkan(r,i){i&&i(`Menyimpan...`),clearTimeout(n),n=setTimeout(async()=>{try{await e(r),i&&i(`Tersimpan • baru saja`)}catch{i&&i(`Gagal menyimpan`)}},t)},batal(){clearTimeout(n)}}}var ye=[{kelompok:`Gambar Tangan`,latarJenis:`kertas`,tipeGaris:`sketsa`,tebalGaris:3,getaranGaris:1.8,teksturGrain:.1,font:`Caveat`,item:[[`Kertas Hangat & Tinta`,`#FBF6EC`,`#FFFFFF`,`#E4572E`,`#1F7A8C`,`#F6C85F`,`#2B2622`],[`Spidol Buku Catatan`,`#FFFDF5`,`#F3F4F6`,`#2563EB`,`#EF4444`,`#FACC15`,`#1E293B`],[`Sketsa Pensil Arang`,`#F5F2EB`,`#EAE6DC`,`#52525B`,`#71717A`,`#D4D4D8`,`#18181B`],[`Pena Biru Klasik`,`#F8FAFC`,`#E2E8F0`,`#1D4ED8`,`#0284C7`,`#BAE6FD`,`#0F172A`],[`Cat Air Senja`,`#FFF7ED`,`#FFEDD5`,`#EA580C`,`#DB2777`,`#FDE047`,`#431407`],[`Krayon Warna Ceria`,`#FEFCE8`,`#FEF9C3`,`#DC2626`,`#16A34A`,`#3B82F6`,`#1C1917`],[`Tinta Bak Hitam Putih`,`#FAFAFA`,`#F4F4F5`,`#18181B`,`#52525B`,`#E4E4E7`,`#09090B`],[`Kapur Papan Tulis`,`#1E3A2F`,`#274C3E`,`#FDE047`,`#F87171`,`#93C5FD`,`#F8FAFC`],[`Buku Gambar Anak`,`#FFFBEB`,`#FEF3C7`,`#F97316`,`#10B981`,`#EC4899`,`#292524`],[`Arsitek Garis Halus`,`#F1F5F9`,`#FFFFFF`,`#0F766E`,`#E11D48`,`#F59E0B`,`#0F172A`],[`Komik Strip Mingguan`,`#FFFDF7`,`#FEF9C3`,`#E11D48`,`#0284C7`,`#FBBF24`,`#111827`],[`Komik Koran Tebal`,`#F5EFE6`,`#EAE0D5`,`#D62828`,`#003049`,`#F77F00`,`#14110F`],[`Sketsa Kopi Pagi`,`#F7EFE5`,`#EADBC8`,`#78350F`,`#B45309`,`#FCD34D`,`#29170B`]]},{kelompok:`Potongan Kertas`,latarJenis:`lapisan`,tipeGaris:`potong`,tebalGaris:2.5,getaranGaris:0,teksturGrain:.14,font:`Bricolage Grotesque`,item:[[`Potongan Kertas Lapis`,`#F4EDE4`,`#FFFFFF`,`#1F7A8C`,`#E4572E`,`#F6C85F`,`#2B2622`],[`Origami Terakota`,`#FAF3EB`,`#F2E5D5`,`#C84B31`,`#2D4263`,`#ECDBBA`,`#191919`],[`Kolase Majalah Pop`,`#FEF2F2`,`#FFFFFF`,`#E11D48`,`#7C3AED`,`#FACC15`,`#18181B`],[`Karton Daur Ulang`,`#E8DFD1`,`#F5EFE6`,`#3A5A40`,`#BC6C25`,`#DDA15E`,`#283618`],[`Stiker Pop Cerah`,`#FFFFFF`,`#FFF7D6`,`#FF595E`,`#1982C4`,`#FFCA3A`,`#1B1B1B`],[`Diorama Kotak Kertas`,`#EDF2F4`,`#FFFFFF`,`#EF233C`,`#2B2D42`,`#8D99AE`,`#1A1B25`],[`Kertas Lipat Pelangi`,`#F8FAFC`,`#F1F5F9`,`#EC4899`,`#06B6D4`,`#FBBF24`,`#0F172A`],[`Buletin Dinding Sekolah`,`#FDFBF7`,`#FEF3C7`,`#059669`,`#D97706`,`#2563EB`,`#1F2937`],[`Kartu Pos Tropis`,`#ECFDF5`,`#D1FAE5`,`#0D9488`,`#F43F5E`,`#FBBF24`,`#064E3B`],[`Sampul Buku Cerita`,`#FFF1F2`,`#FFE4E6`,`#BE123C`,`#0369A1`,`#F59E0B`,`#1E1B4B`],[`Kertas Sobek Editorial`,`#FAF9F6`,`#EFECE6`,`#B91C1C`,`#1E3A8A`,`#EAB308`,`#111827`],[`Scrapbook Kenangan`,`#FDF4FF`,`#FAE8FF`,`#A21CAF`,`#0E7490`,`#FDE047`,`#3B0764`]]},{kelompok:`Bentuk Geometris`,latarJenis:`geometri`,tipeGaris:`tegas`,tebalGaris:3.5,getaranGaris:0,teksturGrain:0,font:`Outfit`,item:[[`Geometri Tegas Modern`,`#F8FAFC`,`#FFFFFF`,`#264653`,`#2A9D8F`,`#E9C46A`,`#0F172A`],[`Bauhaus Primer`,`#F4F1EA`,`#FFFFFF`,`#D90429`,`#00509D`,`#FFD100`,`#111111`],[`Minimalis Dua Warna`,`#FFFFFF`,`#F3F4F6`,`#111827`,`#4B5563`,`#D1D5DB`,`#030712`],[`Blok Konstruksi`,`#EFF6FF`,`#DBEAFE`,`#1D4ED8`,`#F97316`,`#FACC15`,`#1E293B`],[`Infografis Korporat`,`#F8FAFC`,`#E2E8F0`,`#0F172A`,`#0284C7`,`#10B981`,`#0F172A`],[`Neon Gelap Futuristik`,`#12151F`,`#1C2233`,`#38BDF8`,`#F472B6`,`#FDE047`,`#F8FAFC`],[`Vektor Datar Bersih`,`#FAFAFA`,`#F4F4F5`,`#6366F1`,`#14B8A6`,`#F59E0B`,`#18181B`],[`Isometrik Studio`,`#EEF2FF`,`#E0E7FF`,`#4338CA`,`#06B6D4`,`#F43F5E`,`#1E1B4B`],[`Monokrom Kuning Terik`,`#18181B`,`#27272A`,`#FACC15`,`#EAB308`,`#FEF08A`,`#FAFAFA`],[`Kartu Aplikasi Cerah`,`#F0FDF4`,`#DCFCE7`,`#15803D`,`#0EA5E9`,`#F59E0B`,`#14532D`],[`Kapsul Ruang Angkasa`,`#0B132B`,`#1C2541`,`#5BC0BE`,`#FF6B6B`,`#FFE66D`,`#F8FAFC`],[`Grid Swiss Klasik`,`#F5F5F4`,`#FFFFFF`,`#DC2626`,`#1C1917`,`#F59E0B`,`#0C0A09`]]},{kelompok:`Tradisional`,latarJenis:`nusantara`,tipeGaris:`ukir`,tebalGaris:3,getaranGaris:.6,teksturGrain:.08,font:`Fraunces`,item:[[`Wayang Siluet Emas`,`#2B1B12`,`#3E271A`,`#F6C85F`,`#E4572E`,`#FDE68A`,`#FBF6EC`],[`Batik Sogan Klasik`,`#F5E9D4`,`#EBD7B7`,`#8C4A27`,`#3E2723`,`#D97706`,`#2B1D12`],[`Batik Pesisir Cerah`,`#FFF8F0`,`#FDE8D7`,`#C81E4E`,`#0E7490`,`#F59E0B`,`#271A17`],[`Tenun Sumba Hangat`,`#F7EFE5`,`#E6D5C3`,`#991B1B`,`#1E3A8A`,`#D97706`,`#1C1917`],[`Ukiran Kayu Jepara`,`#EFE6DD`,`#DFCEBD`,`#6D4C41`,`#8D6E63`,`#FFB300`,`#2E1F14`],[`Songket Emas Palembang`,`#3B0A18`,`#581226`,`#F6C85F`,`#FB7185`,`#FDE047`,`#FFF1F2`],[`Terakota Majapahit`,`#FAF0E6`,`#F0D9C5`,`#B44323`,`#2F5249`,`#E09F3E`,`#2B1D16`],[`Lontar Bali Klasik`,`#F3E8D2`,`#E5D3B3`,`#7C2D12`,`#115E59`,`#CA8A04`,`#291D10`],[`Pasar Pagi Nusantara`,`#FEFCE8`,`#FEF08A`,`#15803D`,`#EA580C`,`#0284C7`,`#1C1917`],[`Pendopo Malam Tenang`,`#1C2526`,`#273436`,`#E9C46A`,`#E76F51`,`#2A9D8F`,`#F4F1DE`],[`Keramik Cirebon Biru`,`#F0F9FF`,`#E0F2FE`,`#1E40AF`,`#0369A1`,`#F59E0B`,`#0F172A`],[`Anyaman Bambu Desa`,`#F9F5EB`,`#EAE2CE`,`#606C38`,`#BC6C25`,`#DDA15E`,`#283618`]]},{kelompok:`Tekstur Nostalgia`,latarJenis:`retro`,tipeGaris:`tegas`,tebalGaris:3,getaranGaris:.4,teksturGrain:.22,font:`Space Mono`,item:[[`Pastel Senja Tenang`,`#FDF2F8`,`#FCE7F3`,`#DB2777`,`#7C3AED`,`#FBBF24`,`#3B0764`],[`Retro Tahun 90-an`,`#FAF0CA`,`#FFFFFF`,`#F95738`,`#0D3B66`,`#EE964B`,`#141414`],[`Kaset Pita VHS`,`#181826`,`#26263B`,`#FF4D6D`,`#00BBF9`,`#FEE440`,`#F8F9FA`],[`Piksel Gim 8-Bit`,`#1D2B53`,`#29366F`,`#FF004D`,`#00E436`,`#FFEC27`,`#FFF1E8`],[`Poster Bioskop Lawas`,`#F2E8CF`,`#E7D8B1`,`#BC4749`,`#386641`,`#F2CC8F`,`#2B2D42`],[`Majalah Anak 2000-an`,`#FFF7ED`,`#FFEDD5`,`#F97316`,`#06B6D4`,`#84CC16`,`#1E293B`],[`Kopi & Piringan Hitam`,`#261C15`,`#3B2D22`,`#D4A373`,`#E76F51`,`#FAEDCD`,`#F5EBE0`],[`TV Tabung Sore`,`#E5E7EB`,`#D1D5DB`,`#EF4444`,`#2563EB`,`#F59E0B`,`#111827`],[`Stempel Pos Lama`,`#F4EFE6`,`#E9E0D2`,`#9E2A2B`,`#335C67`,`#E09F3E`,`#241E1B`],[`Film Seluloid Hangat`,`#1E1B18`,`#2C2723`,`#D8572A`,`#F7B538`,`#C32F27`,`#F4EDE4`],[`Kalender Dinding Jadul`,`#FFFFFF`,`#F3F4F6`,`#DC2626`,`#16A34A`,`#2563EB`,`#18181B`],[`Kamar Kos Lampu Kuning`,`#2B231D`,`#3B3027`,`#F6C85F`,`#E07A5F`,`#81B29A`,`#FAF0E6`],[`Siaran Berita Pagi`,`#EFF6FF`,`#FFFFFF`,`#1E3A8A`,`#DC2626`,`#FACC15`,`#0F172A`]]}];function be(e){return e.toLowerCase().replace(/[^a-z0-9]+/g,`-`).replace(/^-|-$/g,``)}var R=[...ye.flatMap(e=>e.item.map(([t,n,r,i,a,o,s])=>({id:be(t),nama:t,kelompok:e.kelompok,palet:{latar:n,permukaan:r,utama:i,sekunder:a,sorot:o,garis:s},font:e.font,tipeGaris:e.tipeGaris,tebalGaris:e.tebalGaris,getaranGaris:e.getaranGaris,teksturGrain:e.teksturGrain,latarJenis:e.latarJenis,gerak:e.kelompok===`Bentuk Geometris`?`cepat`:`halus`,transisiDefault:e.kelompok===`Potongan Kertas`?`geser`:`pudar`,musikRekomendasi:e.kelompok===`Tradisional`?`nusantara-pagi-01`:`ceria-pagi-01`}))),...DAFTAR_GAYA_VIRAL],xe=[`Semua`,...ye.map(e=>e.kelompok),KELOMPOK_GAYA_VIRAL];function Se(e){return R.find(t=>t.id===e)||R[0]}function Ce(){let e=O(`gaya-favorit`,[]);return Array.isArray(e)?e:[]}function we(e){let t=new Set(Ce());t.has(e)?t.delete(e):t.add(e);let n=Array.from(t);return k(`gaya-favorit`,n),n}function Te(e,t=!1,n=`utama`,w=360,h=640){if(!e)return``;let vDefs=buatDefsGayaViral(e,n,w,h);if(t)return vDefs;let r=Number(e.getaranGaris||0),i=Number(e.teksturGrain||0),a=``;return r>0&&(a+=`
      <filter id="gaya-getar-${n}" x="-5%" y="-5%" width="110%" height="110%">
        <feTurbulence type="fractalNoise" baseFrequency="0.03" numOctaves="2" result="noise"/>
        <feDisplacementMap in="SourceGraphic" in2="noise" scale="${r*1.4}" xChannelSelector="R" yChannelSelector="G"/>
      </filter>
    `),i>0&&(a+=`
      <filter id="gaya-grain-${n}">
        <feTurbulence type="fractalNoise" baseFrequency="0.75" numOctaves="2" stitchTiles="stitch" result="noise"/>
        <feColorMatrix type="saturate" values="0" in="noise" result="mono"/>
        <feComponentTransfer in="mono" result="halus">
          <feFuncA type="linear" slope="${i}"/>
        </feComponentTransfer>
      </filter>
    `),vDefs+a}function z(e,t=`info`,n=3400){let r=document.getElementById(`toast-root`);if(!r)return;let i=document.createElement(`div`);i.className=`toast-item`,i.dataset.jenis=t,i.setAttribute(`role`,`status`);let a=document.createElement(`span`);a.textContent=e;let o=document.createElement(`button`);o.type=`button`,o.className=`btn-polos`,o.setAttribute(`aria-label`,`Tutup notifikasi`),o.textContent=`✕`,o.style.padding=`2px 6px`;let s=()=>{i.remove()};o.addEventListener(`click`,s),i.append(a,o),r.appendChild(i),n>0&&setTimeout(s,n)}function B({judul:e,isiNode:t,lebarMaks:n=620,onTutup:r}){let i=document.getElementById(`modal-root`);if(!i)return()=>{};let a=document.activeElement;i.innerHTML=``;let o=document.createElement(`div`);o.className=`modal-backdrop`;let s=document.createElement(`div`);s.className=`modal-kotak`,s.style.maxWidth=`${n}px`,s.setAttribute(`role`,`dialog`),s.setAttribute(`aria-modal`,`true`),s.setAttribute(`aria-labelledby`,`modal-judul-utama`);let c=document.createElement(`div`);c.className=`modal-kepala`;let l=document.createElement(`h2`);l.id=`modal-judul-utama`,l.style.fontSize=`1.25rem`,l.textContent=e;let u=document.createElement(`button`);u.type=`button`,u.className=`btn btn-kecil btn-ikon`,u.setAttribute(`aria-label`,`Tutup dialog`),u.textContent=`✕`,c.append(l,u),s.append(c,t),o.appendChild(s),i.appendChild(o);let d=()=>{document.removeEventListener(`keydown`,f),i.innerHTML=``,a&&typeof a.focus==`function`&&a.focus(),r&&r()},f=e=>{if(e.key===`Escape`)e.preventDefault(),d();else if(e.key===`Tab`){let t=s.querySelectorAll(`button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), a[href], [tabindex]:not([tabindex="-1"])`);if(t.length===0)return;let n=t[0],r=t[t.length-1];e.shiftKey&&document.activeElement===n?(e.preventDefault(),r.focus()):!e.shiftKey&&document.activeElement===r&&(e.preventDefault(),n.focus())}};return u.addEventListener(`click`,d),o.addEventListener(`click`,e=>{e.target===o&&d()}),document.addEventListener(`keydown`,f),setTimeout(()=>{(s.querySelector(`input, select, textarea, button:not([aria-label="Tutup dialog"])`)||u).focus()},10),d}function Ee({judul:e=`Konfirmasi`,pesan:t,labelYa:n=`Ya, Lanjutkan`,bahaya:r=!1}){return new Promise(i=>{let a=document.createElement(`div`);a.style.display=`flex`,a.style.flexDirection=`column`,a.style.gap=`1rem`;let o=document.createElement(`p`);o.textContent=t;let s=document.createElement(`div`);s.style.display=`flex`,s.style.justifyContent=`flex-end`,s.style.gap=`0.75rem`;let c=document.createElement(`button`);c.type=`button`,c.className=`btn`,c.textContent=`Batal`;let l=document.createElement(`button`);l.type=`button`,l.className=r?`btn btn-bahaya`:`btn btn-utama`,l.textContent=n,s.append(c,l),a.append(o,s);let u=!1,d=B({judul:e,isiNode:a,lebarMaks:440,onTutup:()=>{u||i(!1)}});c.addEventListener(`click`,()=>{u=!0,d(),i(!1)}),l.addEventListener(`click`,()=>{u=!0,d(),i(!0)})})}function V(e={}){let t=document.createElement(`form`);t.style.display=`flex`,t.style.flexDirection=`column`,t.style.gap=`1rem`,t.innerHTML=`
    <div class="bidang">
      <label class="label-bidang" for="input-judul-proyek-baru">Judul Proyek (opsional)</label>
      <input id="input-judul-proyek-baru" class="input" type="text" placeholder="Contoh: Tips Hemat Anak Kos" value="${(e.judul||``).replace(/"/g,``)}" />
    </div>
    <div class="grid-2" style="gap: 0.75rem;">
      <div class="bidang">
        <label class="label-bidang" for="select-rasio-baru">Rasio Video</label>
        <select id="select-rasio-baru" class="select">
          <option value="9:16" ${e.rasio===`9:16`||!e.rasio?`selected`:``}>Vertikal 9:16 (Shorts/Reels/TikTok)</option>
          <option value="1:1" ${e.rasio===`1:1`?`selected`:``}>Persegi 1:1</option>
          <option value="16:9" ${e.rasio===`16:9`?`selected`:``}>Lanskap 16:9</option>
        </select>
      </div>
      <div class="bidang">
        <label class="label-bidang" for="select-durasi-baru">Target Durasi</label>
        <select id="select-durasi-baru" class="select">
          <option value="15">15 detik</option>
          <option value="30" selected>30 detik</option>
          <option value="60">60 detik</option>
          <option value="90">90 detik</option>
        </select>
      </div>
    </div>
    <div style="display:flex; justify-content:flex-end; gap:0.75rem; margin-top:0.25rem;">
      <button type="button" class="btn" id="btn-batal-proyek-baru">Batal</button>
      <button type="submit" class="btn btn-utama">Buat & Masuk ke Ide</button>
    </div>
  `;let n=B({judul:`Buat Proyek Video Baru`,isiNode:t,lebarMaks:500});t.querySelector(`#btn-batal-proyek-baru`).addEventListener(`click`,n),t.addEventListener(`submit`,async r=>{r.preventDefault();let i=t.querySelector(`#input-judul-proyek-baru`).value.trim(),a=t.querySelector(`#select-rasio-baru`).value,o=Number(t.querySelector(`#select-durasi-baru`).value),s=await P({judul:i||`Proyek Baru`,pengaturan:{rasio:a,durasi:o},ide:e.ide||{}});n(),z(`Proyek "${s.judul}" dibuat!`,`sukses`),J(`#/proyek/${s.id}/langkah/1`)})}async function De(){let e=document.createElement(`div`);e.innerHTML=`
    <div class="bidang">
      <label class="label-bidang" for="input-cari-global">Cari Tool, Proyek, Aset, Tokoh, Gaya, Template, atau Pengaturan</label>
      <input id="input-cari-global" class="input" type="search" placeholder="Ketik kata kunci: komik, brand, tokoh, aset, kontras..." autocomplete="off" />
    </div>
    <p class="teks-sekunder" style="font-size:0.78rem; margin-top:0.5rem;">Gunakan panah atas/bawah untuk memilih, Enter untuk membuka, Esc untuk tutup.</p>
    <div id="daftar-hasil-global" class="cari-hasil" role="listbox" aria-label="Hasil pencarian global"></div>
  `;let t=B({judul:`Pencarian Global Studio (Ctrl+K)`,isiNode:e,lebarMaks:640}),n=e.querySelector(`#input-cari-global`),r=e.querySelector(`#daftar-hasil-global`),i=[],a=0,[o,c]=await Promise.all([I(),_(`aset`)]),l=s(`katalog-tokoh`)||[],u=s(`template`)||[],d=[{nama:`Pengaturan Tema, Font & Kontras Tinggi`,ket:`Tampilan & Aksesibilitas`,rute:`#/pengaturan`},{nama:`Konfigurasi AI, API Key & Mode Demo`,ket:`Layanan AI`,rute:`#/pengaturan`},{nama:`Pusat Bantuan, Pintasan Keyboard & Privasi`,ket:`Bantuan & Keamanan`,rute:`#/pengaturan`}],f=e=>{let t=(e||``).trim().toLowerCase(),n=[],r=oe({kata:t}).slice(0,t?6:5).map(e=>({grup:`Tool Studio`,ikon:e.ikon,judul:e.nama,ket:`${e.tahap} · Aktif`,rute:`#/tool/${e.id}`}));r.length&&n.push(...r);let i=o.filter(e=>!t||e.judul.toLowerCase().includes(t)||(e.ide?.topik||``).toLowerCase().includes(t)).slice(0,4).map(e=>({grup:`Proyek Saya`,ikon:`🎬`,judul:e.judul,ket:`Langkah ${e.langkahTerakhir}/5 · ${e.status}`,rute:`#/proyek/${e.id}/langkah/${e.langkahTerakhir}`}));if(i.length&&n.push(...i),t){let e=c.filter(e=>(e.nama||``).toLowerCase().includes(t)||(e.jenis||``).toLowerCase().includes(t)).slice(0,3).map(e=>({grup:`Gudang Aset`,ikon:`🗄️`,judul:e.nama,ket:`Aset ${(e.jenis||``).toUpperCase()}`,rute:`#/aset`}));n.push(...e);let r=l.filter(e=>(e.nama||``).toLowerCase().includes(t)||(e.peran||``).toLowerCase().includes(t)).slice(0,3).map(e=>({grup:`Katalog Tokoh`,ikon:`🧑`,judul:e.nama,ket:e.peran||`Tokoh Nusantara`,rute:`#/tool/bengkel-tokoh`}));n.push(...r);let i=R.filter(e=>e.nama.toLowerCase().includes(t)||e.kelompok.toLowerCase().includes(t)).slice(0,3).map(e=>({grup:`Galeri Gaya`,ikon:`🎨`,judul:e.nama,ket:e.kelompok,rute:`#/galeri-gaya`}));n.push(...i);let a=u.filter(e=>e.judul.toLowerCase().includes(t)||e.kategori.toLowerCase().includes(t)).slice(0,3).map(e=>({grup:`Template Populer`,ikon:e.ikon||`🎞️`,judul:e.judul,ket:`${e.kategori} · ${e.durasi}s`,rute:`#/beranda`}));n.push(...a);let o=d.filter(e=>e.nama.toLowerCase().includes(t)||e.ket.toLowerCase().includes(t)).map(e=>({grup:`Pengaturan & Bantuan`,ikon:`⚙️`,judul:e.nama,ket:e.ket,rute:e.rute}));n.push(...o)}return n.slice(0,16)},p=()=>{if(i=f(n.value),a>=i.length&&(a=Math.max(0,i.length-1)),r.innerHTML=``,!i.length){r.innerHTML=`<p class="teks-sekunder" style="padding:0.75rem 0;">Tidak ada item yang cocok dengan kata kunci tersebut.</p>`;return}let e=``;i.forEach((n,i)=>{if(n.grup!==e){e=n.grup;let t=document.createElement(`div`);t.className=`teks-sekunder`,t.style.cssText=`font-size:0.72rem; font-weight:800; text-transform:uppercase; letter-spacing:0.04em; margin:0.45rem 0 0.2rem;`,t.textContent=e,r.appendChild(t)}let o=document.createElement(`button`);o.type=`button`,o.className=`cari-item`,o.setAttribute(`role`,`option`),o.setAttribute(`aria-selected`,String(i===a)),o.innerHTML=`
        <span style="display:flex; align-items:center; gap:0.65rem;">
          <span aria-hidden="true">${n.ikon}</span>
          <span>
            <strong>${D(n.judul)}</strong><br/>
            <span class="teks-sekunder" style="font-size:0.76rem;">${D(n.ket)}</span>
          </span>
        </span>
        <span aria-hidden="true">→</span>
      `,o.addEventListener(`click`,()=>{t(),J(n.rute)}),r.appendChild(o)})};n.addEventListener(`input`,()=>{a=0,p()}),n.addEventListener(`keydown`,e=>{if(e.key===`ArrowDown`)e.preventDefault(),i.length&&(a=(a+1)%i.length),p();else if(e.key===`ArrowUp`)e.preventDefault(),i.length&&(a=(a-1+i.length)%i.length),p();else if(e.key===`Enter`&&i[a]){e.preventDefault();let n=i[a];t(),J(n.rute)}}),p()}var Oe=[{rute:`#/beranda`,label:`Beranda`},{rute:`#/proyek`,label:`Proyek Saya`},{rute:`#/galeri-gaya`,label:`Galeri Gaya`},{rute:`#/semua-tool`,label:`Semua Tool`},{rute:`#/aset`,label:`Gudang Aset`},{rute:`#/pengaturan`,label:`Pengaturan`}];function H(e){document.documentElement.setAttribute(`data-tema`,e),k(`tema`,e)}function U(){return document.documentElement.getAttribute(`data-tema`)||O(`tema`,`terang`)}function W(e=`#/beranda`){let t=document.getElementById(`topbar-root`);if(!t)return;let n=U();t.innerHTML=`
    <div class="topbar-inner">
      <a href="#/beranda" class="topbar-brand" aria-label="Kanvas Cerita Beranda">
        <span class="topbar-logo-kotak" aria-hidden="true">KC</span>
        <span>Kanvas Cerita</span>
      </a>

      <nav class="topbar-nav" aria-label="Navigasi utama">
        ${Oe.map(t=>{let n=e===t.rute||t.rute===`#/proyek`&&e.startsWith(`#/proyek/`);return`<a href="${t.rute}" class="topbar-link" ${n?`aria-current="page"`:``}>${t.label}</a>`}).join(``)}
      </nav>

      <div class="topbar-aksi">
        <button type="button" class="btn btn-kecil" id="btn-cari-global" aria-label="Cari tool (Ctrl+K)">
          <span aria-hidden="true">🔍</span>
          <span class="topbar-cari-teks">Cari</span>
          <kbd class="topbar-cari-kbd">Ctrl+K</kbd>
        </button>

        <button type="button" class="btn btn-kecil btn-ikon" id="btn-toggle-tema" aria-label="Ubah tema terang atau gelap" title="Ubah tema">
          <span aria-hidden="true">${n===`gelap`?`☀️`:`🌙`}</span>
        </button>

        <button type="button" class="btn btn-utama btn-kecil" id="btn-proyek-baru-topbar">
          + <span class="btn-proyek-teks-panjang">Proyek Baru</span>
        </button>

        <button type="button" class="btn btn-kecil btn-ikon topbar-menu-btn" id="btn-menu-hp" aria-label="Buka menu navigasi" aria-expanded="false">
          ☰
        </button>
      </div>
    </div>
  `,t.querySelector(`#btn-cari-global`).addEventListener(`click`,De),t.querySelector(`#btn-proyek-baru-topbar`).addEventListener(`click`,()=>V()),t.querySelector(`#btn-toggle-tema`).addEventListener(`click`,()=>{H(U()===`gelap`?`terang`:`gelap`),W(window.location.hash||`#/beranda`)}),t.querySelector(`#btn-menu-hp`).addEventListener(`click`,()=>ke(e))}function ke(e){let t=document.getElementById(`modal-root`);if(!t)return;t.innerHTML=``;let n=document.createElement(`div`);n.className=`drawer-backdrop`;let r=document.createElement(`nav`);r.className=`drawer-panel`,r.setAttribute(`aria-label`,`Menu navigasi ponsel`);let i=document.createElement(`div`);i.style.display=`flex`,i.style.justifyContent=`space-between`,i.style.alignItems=`center`,i.innerHTML=`<strong>Menu Studio</strong>`;let a=document.createElement(`button`);a.type=`button`,a.className=`btn btn-kecil btn-ikon`,a.setAttribute(`aria-label`,`Tutup menu`),a.textContent=`✕`,i.appendChild(a),r.appendChild(i);for(let n of Oe){let i=document.createElement(`a`);i.href=n.rute,i.className=`btn`,i.style.justifyContent=`flex-start`,e===n.rute&&i.classList.add(`btn-sorot`),i.textContent=n.label,i.addEventListener(`click`,()=>{t.innerHTML=``}),r.appendChild(i)}let o=()=>{t.innerHTML=``};a.addEventListener(`click`,o),n.addEventListener(`click`,e=>{e.target===n&&o()}),n.appendChild(r),t.appendChild(n),a.focus()}var Ae=`modulepreload`,je=function(e){return`/`+e},Me={},G={},Ne=function(e){return e.pathname.endsWith(`.css`)},Pe=function(e,t,n){if(t in e)return e[t];let r=n();if(!r){e[t]=void 0;return}let i=r.then(()=>{e[t]=void 0},n=>{throw delete e[t],n});return e[t]=i,i},K=function(e,t,n){let r=Promise.resolve();if(t&&t.length>0){let e,i=document.querySelector(`meta[property=csp-nonce]`),a=i?.nonce||i?.getAttribute(`nonce`);function o(e){return Promise.all(e.map(e=>Promise.resolve(e).then(e=>({status:`fulfilled`,value:e}),e=>({status:`rejected`,reason:e}))))}function s(e){return import.meta.resolve?new URL(import.meta.resolve(e)):new URL(e,import.meta.url)}r=o(t.map(t=>{t=je(t,n);let r=s(t),i=Ne(r);return Pe(Me,r.href,()=>{if(e===void 0){e={all:new Set,styles:new Set};let t=document.getElementsByTagName(`link`);for(let n=t.length-1;n>=0;n--){let r=t[n];e.all.add(r.href),r.rel===`stylesheet`&&e.styles.add(r.href)}}let t=i?e.styles:e.all,n=i?G[r.href]:void 0;if(!n&&t.has(r.href))return;let o=document.createElement(`link`);if(o.rel=i?`stylesheet`:Ae,i||(o.as=`script`),o.crossOrigin=``,o.href=r.href,a&&o.setAttribute(`nonce`,a),n&&delete G[r.href],n?.isConnected?n.replaceWith(o):document.head.appendChild(o),i)return new Promise((e,t)=>{let n=i=>{o.removeEventListener(`load`,n),o.removeEventListener(`error`,n),i.type===`error`?(G[r.href]=o,t(Error(`Unable to preload CSS for ${r}`))):e(i)};o.addEventListener(`load`,n),o.addEventListener(`error`,n)})})}).filter(e=>e!==void 0))}function i(e){let t=new Event(`vite:preloadError`,{cancelable:!0});if(t.payload=e,window.dispatchEvent(t),!t.defaultPrevented)throw e}return r.then(t=>{for(let e of t||[])e.status===`rejected`&&i(e.reason);return e().catch(i)})},q=null;function J(e){let t=e.startsWith(`#`)?e:`#${e}`;window.location.hash===t?Y():window.location.hash=t}async function Y(){if(typeof q==`function`){try{q()}catch{}q=null}let e=window.location.hash||`#/beranda`,t=e.startsWith(`#/`)?e:`#/beranda`;W(t);let n=document.getElementById(`konten-utama`);if(n){n.innerHTML=`<div class="grid-3"><div class="skeleton"></div><div class="skeleton"></div><div class="skeleton"></div></div>`;try{if(t===`#/beranda`||t===`#/`){let{renderBeranda:e}=await Promise.resolve().then(()=>nt);q=await e(n)}else if(t===`#/semua-tool`){let{renderSemuaTool:e}=await import(`./semua-tool.js`);q=e(n)}else if(t===`#/proyek`){let{renderProyekSaya:e}=await import(`./proyek-saya.js`);q=await e(n)}else if(t.startsWith(`#/proyek/`)){let e=t.match(/^#\/proyek\/([^/]+)(?:\/langkah\/(\d+))?/);if(e){let{renderWizard:t}=await import(`./wizard.js`);q=await t(n,{id:e[1],langkah:Number(e[2]||1)})}else{let{renderProyekSaya:e}=await import(`./proyek-saya.js`);q=await e(n)}}else if(t===`#/galeri-gaya`){let{renderGaleriGaya:e}=await import(`./galeri-gaya.js`);q=e(n)}else if(t===`#/aset`){let{renderGudangAset:e}=await import(`./gudang-aset.js`);q=await e(n)}else if(t===`#/pengaturan`){let{renderPengaturan:e}=await Promise.resolve().then(()=>ot);q=e(n)}else if(t.startsWith(`#/tool/`)){let e=decodeURIComponent(t.slice(7).split(`?`)[0]),{renderToolDetail:r}=await import(`./tool-detail.js`);q=await r(n,e)}else{window.location.hash=`#/beranda`;return}}catch(e){console.error(`Kesalahan saat merender halaman:`,e),E(`rute:${t}`,e),n.innerHTML=`
      <div class="keadaan-kosong">
        <div style="font-size:2rem;" aria-hidden="true">⚠️</div>
        <h2>Terjadi kendala saat membuka halaman</h2>
        <p class="teks-sekunder">${D(e?.message||`Kesalahan tidak diketahui.`)}</p>
        <div style="display:flex; gap:0.5rem; justify-content:center;">
          <a href="#/beranda" class="btn btn-utama">Kembali ke Beranda</a>
          <a href="#/pengaturan" class="btn">Lihat Log Error</a>
        </div>
      </div>
    `}n.focus({preventScroll:!0}),window.scrollTo({top:0,behavior:`auto`})}}function Fe(){window.addEventListener(`hashchange`,Y),!window.location.hash||!window.location.hash.startsWith(`#/`)?window.location.hash=`#/beranda`:Y()}var Ie={id:{namaAplikasi:`Kanvas Cerita`,tagline:`Studio produksi video pendek lokal di browser`,beranda:`Beranda`,proyekSaya:`Proyek Saya`,galeriGaya:`Galeri Gaya`,semuaTool:`Semua Tool`,gudangAset:`Gudang Aset`,pengaturan:`Pengaturan`,proyekBaru:`+ Proyek Baru`,cariShortcut:`Cari (Ctrl+K)`,simpan:`Simpan`,ekspor:`Ekspor`,tutup:`Tutup`,batal:`Batal`,privasiLokal:`Diproses 100% lokal di browser Anda — file tidak pernah diunggah ke server.`},en:{namaAplikasi:`Kanvas Cerita`,tagline:`Local browser-first short video studio`,beranda:`Home`,proyekSaya:`My Projects`,galeriGaya:`Style Gallery`,semuaTool:`All Tools`,gudangAset:`Asset Vault`,pengaturan:`Settings`,proyekBaru:`+ New Project`,cariShortcut:`Search (Ctrl+K)`,simpan:`Save`,ekspor:`Export`,tutup:`Close`,batal:`Cancel`,privasiLokal:`Processed 100% locally in your browser — files never leave your device.`}};function Le(){let e=O(`bahasa-antarmuka`,`id`);return Ie[e]?e:`id`}function Re(e){k(`bahasa-antarmuka`,Ie[e]?e:`id`)}function ze(e){let t=document.createElement(`button`);t.type=`button`,t.className=`kartu-tool`,t.setAttribute(`aria-label`,`Buka tool ${e.nama}`);let n=document.createElement(`div`);n.className=`kartu-tool-kepala`;let r=document.createElement(`span`);r.className=`kartu-tool-ikon`,r.setAttribute(`aria-hidden`,`true`),r.textContent=e.ikon||`🛠️`;let i=document.createElement(`span`);i.className=e.status===`aktif`?`label-status label-aktif`:`label-status`,i.textContent=e.status===`aktif`?`Aktif`:`Segera hadir`,n.append(r,i);let a=document.createElement(`h3`);a.className=`kartu-tool-judul`,a.textContent=e.nama;let o=document.createElement(`p`);o.className=`kartu-tool-deskripsi`,o.textContent=e.deskripsi;let s=document.createElement(`div`);return s.className=`meta-teks`,s.textContent=(e.kategori||[]).join(` · `),t.append(n,a,o,s),t.addEventListener(`click`,()=>{J(`#/tool/${e.id}`)}),t}var Be=[{id:`berdiri`,nama:`Berdiri Santai`,kategori:`Dasar`,sendi:{leher:0,bahuKiri:18,sikuKiri:12,bahuKanan:-18,sikuKanan:-12,pinggulKiri:4,lututKiri:0,pinggulKanan:-4,lututKanan:0,badanY:0,badanRot:0}},{id:`siap`,nama:`Siap Tegas`,kategori:`Dasar`,sendi:{leher:0,bahuKiri:10,sikuKiri:8,bahuKanan:-10,sikuKanan:-8,pinggulKiri:6,lututKiri:0,pinggulKanan:-6,lututKanan:0,badanY:0,badanRot:0}},{id:`jalan`,nama:`Berjalan`,kategori:`Gerak`,siklus:!0,sendi:{leher:2,bahuKiri:32,sikuKiri:25,bahuKanan:-32,sikuKanan:-20,pinggulKiri:-26,lututKiri:18,pinggulKanan:26,lututKanan:10,badanY:-2,badanRot:3}},{id:`lari`,nama:`Berlari Cepat`,kategori:`Gerak`,siklus:!0,sendi:{leher:8,bahuKiri:58,sikuKiri:70,bahuKanan:-58,sikuKanan:-65,pinggulKiri:-48,lututKiri:48,pinggulKanan:45,lututKanan:30,badanY:-5,badanRot:12}},{id:`loncat`,nama:`Meloncat Girang`,kategori:`Gerak`,siklus:!0,sendi:{leher:-6,bahuKiri:135,sikuKiri:20,bahuKanan:-135,sikuKanan:-20,pinggulKiri:-25,lututKiri:55,pinggulKanan:25,lututKanan:55,badanY:-18,badanRot:0}},{id:`duduk`,nama:`Duduk Santai`,kategori:`Dasar`,sendi:{leher:2,bahuKiri:22,sikuKiri:35,bahuKanan:-22,sikuKanan:-35,pinggulKiri:-82,lututKiri:82,pinggulKanan:-78,lututKanan:78,badanY:16,badanRot:-2}},{id:`duduk-kerja`,nama:`Duduk Mengetik`,kategori:`Aktivitas`,sendi:{leher:10,bahuKiri:55,sikuKiri:65,bahuKanan:-55,sikuKanan:-65,pinggulKiri:-85,lututKiri:85,pinggulKanan:-85,lututKanan:85,badanY:16,badanRot:5}},{id:`tunjuk`,nama:`Menunjuk`,kategori:`Ekspresi`,sendi:{leher:-4,bahuKiri:20,sikuKiri:15,bahuKanan:-95,sikuKanan:0,pinggulKiri:6,lututKiri:0,pinggulKanan:-8,lututKanan:0,badanY:0,badanRot:4}},{id:`tunjuk-atas`,nama:`Tunjuk Ke Atas`,kategori:`Ekspresi`,sendi:{leher:-12,bahuKiri:18,sikuKiri:15,bahuKanan:-155,sikuKanan:-5,pinggulKiri:5,lututKiri:0,pinggulKanan:-5,lututKanan:0,badanY:-2,badanRot:-3}},{id:`melambai`,nama:`Melambai Sapa`,kategori:`Sosial`,siklus:!0,sendi:{leher:-5,bahuKiri:20,sikuKiri:12,bahuKanan:-145,sikuKanan:-35,pinggulKiri:5,lututKiri:0,pinggulKanan:-5,lututKanan:0,badanY:0,badanRot:-3}},{id:`angkat-tangan`,nama:`Angkat Kedua Tangan`,kategori:`Ekspresi`,sendi:{leher:-8,bahuKiri:150,sikuKiri:15,bahuKanan:-150,sikuKanan:-15,pinggulKiri:8,lututKiri:0,pinggulKanan:-8,lututKanan:0,badanY:-3,badanRot:0}},{id:`berpikir`,nama:`Berpikir Mendalam`,kategori:`Ekspresi`,sendi:{leher:8,bahuKiri:24,sikuKiri:45,bahuKanan:-72,sikuKanan:-110,pinggulKiri:4,lututKiri:0,pinggulKanan:-6,lututKanan:5,badanY:0,badanRot:-2}},{id:`bingung`,nama:`Bingung Menggaruk`,kategori:`Ekspresi`,sendi:{leher:12,bahuKiri:48,sikuKiri:35,bahuKanan:-125,sikuKanan:-105,pinggulKiri:6,lututKiri:4,pinggulKanan:-6,lututKanan:4,badanY:0,badanRot:4}},{id:`tertawa`,nama:`Tertawa Lepas`,kategori:`Ekspresi`,siklus:!0,sendi:{leher:-14,bahuKiri:45,sikuKiri:85,bahuKanan:-45,sikuKanan:-85,pinggulKiri:8,lututKiri:8,pinggulKanan:-8,lututKanan:8,badanY:2,badanRot:-6}},{id:`menangis`,nama:`Menangis Sedih`,kategori:`Ekspresi`,siklus:!0,sendi:{leher:16,bahuKiri:85,sikuKiri:105,bahuKanan:-85,sikuKanan:-105,pinggulKiri:4,lututKiri:6,pinggulKanan:-4,lututKanan:6,badanY:4,badanRot:8}},{id:`tepuk-tangan`,nama:`Bertepuk Tangan`,kategori:`Sosial`,siklus:!0,sendi:{leher:-4,bahuKiri:68,sikuKiri:88,bahuKanan:-68,sikuKanan:-88,pinggulKiri:5,lututKiri:0,pinggulKanan:-5,lututKanan:0,badanY:-1,badanRot:0}},{id:`mengetik`,nama:`Mengetik Cepat`,kategori:`Aktivitas`,siklus:!0,sendi:{leher:12,bahuKiri:50,sikuKiri:82,bahuKanan:-50,sikuKanan:-82,pinggulKiri:5,lututKiri:0,pinggulKanan:-5,lututKanan:0,badanY:2,badanRot:5}},{id:`membaca`,nama:`Membaca Buku`,kategori:`Aktivitas`,sendi:{leher:15,bahuKiri:46,sikuKiri:75,bahuKanan:-46,sikuKanan:-75,pinggulKiri:4,lututKiri:0,pinggulKanan:-4,lututKanan:0,badanY:0,badanRot:4}},{id:`bicara`,nama:`Berbicara Aktif`,kategori:`Sosial`,siklus:!0,sendi:{leher:2,bahuKiri:38,sikuKiri:55,bahuKanan:-58,sikuKanan:-45,pinggulKiri:5,lututKiri:0,pinggulKanan:-5,lututKanan:0,badanY:0,badanRot:2}},{id:`presentasi`,nama:`Presentasi Meyakinkan`,kategori:`Sosial`,siklus:!0,sendi:{leher:-2,bahuKiri:75,sikuKiri:30,bahuKanan:-75,sikuKanan:-30,pinggulKiri:6,lututKiri:0,pinggulKanan:-6,lututKanan:0,badanY:0,badanRot:0}},{id:`serahkan`,nama:`Menyerahkan Sesuatu`,kategori:`Sosial`,sendi:{leher:4,bahuKiri:22,sikuKiri:20,bahuKanan:-82,sikuKanan:-18,pinggulKiri:10,lututKiri:8,pinggulKanan:-8,lututKanan:0,badanY:2,badanRot:8}},{id:`terbang`,nama:`Terbang / Melayang`,kategori:`Gerak`,siklus:!0,sendi:{leher:-10,bahuKiri:118,sikuKiri:18,bahuKanan:-118,sikuKanan:-18,pinggulKiri:-12,lututKiri:18,pinggulKanan:16,lututKanan:12,badanY:-20,badanRot:18}},{id:`jatuh`,nama:`Jatuh Terkejut`,kategori:`Gerak`,sendi:{leher:-15,bahuKiri:125,sikuKiri:35,bahuKanan:-125,sikuKanan:-35,pinggulKiri:-40,lututKiri:35,pinggulKanan:35,lututKanan:45,badanY:18,badanRot:-28}},{id:`hormat`,nama:`Menunduk Hormat`,kategori:`Sosial`,sendi:{leher:22,bahuKiri:18,sikuKiri:35,bahuKanan:-18,sikuKanan:-35,pinggulKiri:4,lututKiri:0,pinggulKanan:-4,lututKanan:0,badanY:4,badanRot:24}},{id:`salam-nusantara`,nama:`Salam Takzim`,kategori:`Budaya`,sendi:{leher:8,bahuKiri:44,sikuKiri:105,bahuKanan:-44,sikuKanan:-105,pinggulKiri:4,lututKiri:0,pinggulKanan:-4,lututKanan:0,badanY:0,badanRot:5}},{id:`bersalaman`,nama:`Mengulurkan Jabat Tangan`,kategori:`Sosial`,sendi:{leher:2,bahuKiri:16,sikuKiri:12,bahuKanan:-72,sikuKanan:-14,pinggulKiri:5,lututKiri:0,pinggulKanan:-5,lututKanan:0,badanY:0,badanRot:4}},{id:`debat`,nama:`Bertengkar Ringan`,kategori:`Ekspresi`,siklus:!0,sendi:{leher:-4,bahuKiri:65,sikuKiri:60,bahuKanan:-95,sikuKanan:-40,pinggulKiri:12,lututKiri:8,pinggulKanan:-12,lututKanan:0,badanY:0,badanRot:10}},{id:`berdansa`,nama:`Berdansa Riang`,kategori:`Gerak`,siklus:!0,sendi:{leher:-6,bahuKiri:112,sikuKiri:45,bahuKanan:-72,sikuKanan:-65,pinggulKiri:-18,lututKiri:26,pinggulKanan:18,lututKanan:18,badanY:-6,badanRot:-8}},{id:`silat-pasang`,nama:`Kuda-Kuda Silat`,kategori:`Budaya`,sendi:{leher:0,bahuKiri:85,sikuKiri:60,bahuKanan:-65,sikuKanan:-95,pinggulKiri:32,lututKiri:35,pinggulKanan:-32,lututKanan:35,badanY:10,badanRot:6}},{id:`tari-tradisional`,nama:`Gerak Tari Lentik`,kategori:`Budaya`,siklus:!0,sendi:{leher:-8,bahuKiri:98,sikuKiri:52,bahuKanan:-98,sikuKanan:-52,pinggulKiri:14,lututKiri:22,pinggulKanan:-14,lututKanan:22,badanY:6,badanRot:4}},{id:`kaget`,nama:`Kaget Melompat`,kategori:`Ekspresi`,sendi:{leher:-10,bahuKiri:115,sikuKiri:55,bahuKanan:-115,sikuKanan:-55,pinggulKiri:14,lututKiri:18,pinggulKanan:-14,lututKanan:18,badanY:-10,badanRot:-6}},{id:`jempol`,nama:`Acungkan Jempol`,kategori:`Ekspresi`,sendi:{leher:-4,bahuKiri:16,sikuKiri:14,bahuKanan:-88,sikuKanan:-75,pinggulKiri:5,lututKiri:0,pinggulKanan:-5,lututKanan:0,badanY:0,badanRot:-2}},{id:`tolak`,nama:`Menolak Tegas`,kategori:`Ekspresi`,sendi:{leher:-4,bahuKiri:68,sikuKiri:25,bahuKanan:-68,sikuKanan:-25,pinggulKiri:8,lututKiri:0,pinggulKanan:-8,lututKanan:0,badanY:0,badanRot:-8}},{id:`bisik`,nama:`Berbisik Rahasia`,kategori:`Sosial`,sendi:{leher:10,bahuKiri:20,sikuKiri:20,bahuKanan:-88,sikuKanan:-108,pinggulKiri:6,lututKiri:4,pinggulKanan:-6,lututKanan:0,badanY:2,badanRot:10}},{id:`masak`,nama:`Memasak di Dapur`,kategori:`Aktivitas`,siklus:!0,sendi:{leher:8,bahuKiri:52,sikuKiri:58,bahuKanan:-64,sikuKanan:-65,pinggulKiri:6,lututKiri:0,pinggulKanan:-6,lututKanan:0,badanY:0,badanRot:4}},{id:`rekam-hp`,nama:`Merekam Video HP`,kategori:`Aktivitas`,sendi:{leher:2,bahuKiri:18,sikuKiri:12,bahuKanan:-95,sikuKanan:-55,pinggulKiri:6,lututKiri:0,pinggulKanan:-6,lututKanan:0,badanY:0,badanRot:-3}},{id:`mendengarkan`,nama:`Pasang Telinga`,kategori:`Ekspresi`,sendi:{leher:-10,bahuKiri:22,sikuKiri:20,bahuKanan:-115,sikuKanan:-115,pinggulKiri:5,lututKiri:0,pinggulKanan:-5,lututKanan:0,badanY:0,badanRot:-6}},{id:`tidur-lelap`,nama:`Mengantuk Berat`,kategori:`Ekspresi`,siklus:!0,sendi:{leher:26,bahuKiri:12,sikuKiri:14,bahuKanan:-12,sikuKanan:-14,pinggulKiri:4,lututKiri:8,pinggulKanan:-4,lututKanan:8,badanY:4,badanRot:12}},{id:`peregangan`,nama:`Peregangan Pagi`,kategori:`Aktivitas`,siklus:!0,sendi:{leher:-10,bahuKiri:165,sikuKiri:10,bahuKanan:-165,sikuKanan:-10,pinggulKiri:8,lututKiri:0,pinggulKanan:-8,lututKanan:0,badanY:-4,badanRot:0}},{id:`angkat-beban`,nama:`Mengangkat Barang`,kategori:`Aktivitas`,sendi:{leher:6,bahuKiri:68,sikuKiri:75,bahuKanan:-68,sikuKanan:-75,pinggulKiri:16,lututKiri:26,pinggulKanan:-16,lututKanan:26,badanY:8,badanRot:6}},{id:`rayakan`,nama:`Selebrasi Kemenangan`,kategori:`Sosial`,siklus:!0,sendi:{leher:-12,bahuKiri:142,sikuKiri:32,bahuKanan:-142,sikuKanan:-32,pinggulKiri:12,lututKiri:10,pinggulKanan:-12,lututKanan:10,badanY:-8,badanRot:0}},{id:`jongkok`,nama:`Jongkok Mengamati`,kategori:`Dasar`,sendi:{leher:-8,bahuKiri:40,sikuKiri:65,bahuKanan:-40,sikuKanan:-65,pinggulKiri:-58,lututKiri:112,pinggulKanan:-54,lututKanan:108,badanY:22,badanRot:10}}],Ve=[{id:`idle`,nama:`Diam Bernapas (Idle)`},{id:`jalan`,nama:`Siklus Jalan`},{id:`lari`,nama:`Siklus Lari`},{id:`melambai`,nama:`Melambai Berulang`},{id:`bicara`,nama:`Gerak Tangan Bicara`},{id:`loncat`,nama:`Loncat Berulang`},{id:`tepuk-tangan`,nama:`Tepuk Tangan`},{id:`berdansa`,nama:`Berdansa`},{id:`mengangguk`,nama:`Mengangguk Setuju`}];function He(e){return Be.find(t=>t.id===e)||Be[0]}function Ue(e,t=`idle`,n=0,r=1){let i={...He(e).sendi},a=n*(r||1),o=Math.sin(a*2.4);if(i.badanY+=o*1.4,t===`jalan`||e===`jalan`&&t===`idle`){let e=Math.sin(a*6.5);i.bahuKiri=e*34,i.bahuKanan=-e*34,i.pinggulKiri=-e*28,i.pinggulKanan=e*28,i.lututKiri=Math.max(0,Math.cos(a*6.5)*26),i.lututKanan=Math.max(0,-Math.cos(a*6.5)*26),i.badanY+=Math.abs(e)*-4}else if(t===`lari`||e===`lari`&&t===`idle`){let e=Math.sin(a*10);i.bahuKiri=e*55,i.bahuKanan=-e*55,i.pinggulKiri=-e*46,i.pinggulKanan=e*46,i.lututKiri=Math.max(0,Math.cos(a*10)*50),i.lututKanan=Math.max(0,-Math.cos(a*10)*50),i.badanY+=Math.abs(e)*-7}else if(t===`melambai`||e===`melambai`&&t===`idle`)i.sikuKanan=-35+Math.sin(a*8)*24;else if(t===`bicara`||e===`bicara`&&t===`idle`)i.bahuKanan+=Math.sin(a*5.2)*14,i.sikuKanan+=Math.cos(a*6.4)*16,i.leher+=Math.sin(a*3.1)*4;else if(t===`loncat`||e===`loncat`&&t===`idle`){let e=Math.abs(Math.sin(a*4.5));i.badanY=-e*24,i.bahuKiri=60+e*85,i.bahuKanan=-(60+e*85)}else if(t===`tepuk-tangan`||e===`tepuk-tangan`&&t===`idle`){let e=Math.sin(a*11);i.sikuKiri=82+e*18,i.sikuKanan=-(82+e*18)}else if(t===`berdansa`||e===`berdansa`&&t===`idle`){let e=Math.sin(a*5.5);i.badanRot=e*10,i.bahuKiri=90+e*30,i.bahuKanan=-90+e*30}else t===`mengangguk`?i.leher+=Math.sin(a*6)*12:(i.bahuKiri+=o*2.5,i.bahuKanan-=o*2.5);return i}var We=new Map;function Ge(e){let t=s(`tokoh-bagian`);if(t?.tubuh)for(let e of t.tubuh)We.set(e.id,e);return We.get(e)||{id:`bulat`,lebarBahu:40,tinggiBadan:46,tebalGaris:3,bentuk:`bulat`,kaki:2}}function Ke(e,t){let n=s(`tokoh-bagian`)?.ekspresi?.find(t=>t.id===e);return!n||e===`bawaan`?{mata:t.mata||`oval-cerah`,mulut:t.mulut||`senyum-lebar`,alis:t.alis||`lengkung-ramah`}:n}function qe(e,t,n,r){switch(e){case`kep-kotak`:case`kep-monitor`:case`kep-buku`:return`<rect x="-22" y="-22" width="44" height="42" rx="${e===`kep-monitor`?5:9}" fill="${t}" stroke="${n}" stroke-width="${r}"/>`;case`kep-oval`:case`kep-kapsul`:return`<ellipse cx="0" cy="-1" rx="19" ry="24" fill="${t}" stroke="${n}" stroke-width="${r}"/>`;case`kep-lebar`:return`<ellipse cx="0" cy="0" rx="25" ry="20" fill="${t}" stroke="${n}" stroke-width="${r}"/>`;case`kep-segitiga`:return`<path d="M-21,-16 Q0,-26 21,-16 L13,18 Q0,24 -13,18 Z" fill="${t}" stroke="${n}" stroke-width="${r}" stroke-linejoin="round"/>`;case`kep-berlian`:case`kep-heksagon`:return`<polygon points="0,-24 22,-8 16,18 0,24 -16,18 -22,-8" fill="${t}" stroke="${n}" stroke-width="${r}" stroke-linejoin="round"/>`;case`kep-bintang`:return`<polygon points="0,-27 7,-9 26,-9 11,3 17,22 0,11 -17,22 -11,3 -26,-9 -7,-9" fill="${t}" stroke="${n}" stroke-width="${r}" stroke-linejoin="round"/>`;case`kep-awan`:return`<path d="M-18,12 C-28,12 -28,-6 -16,-8 C-14,-22 10,-24 16,-10 C28,-8 28,12 18,12 Z" fill="${t}" stroke="${n}" stroke-width="${r}"/>`;case`kep-kucing`:return`
        <polygon points="-20,-8 -22,-28 -6,-18" fill="${t}" stroke="${n}" stroke-width="${r}" stroke-linejoin="round"/>
        <polygon points="20,-8 22,-28 6,-18" fill="${t}" stroke="${n}" stroke-width="${r}" stroke-linejoin="round"/>
        <ellipse cx="0" cy="0" rx="22" ry="20" fill="${t}" stroke="${n}" stroke-width="${r}"/>
      `;case`kep-beruang`:return`
        <circle cx="-18" cy="-16" r="8" fill="${t}" stroke="${n}" stroke-width="${r}"/>
        <circle cx="18" cy="-16" r="8" fill="${t}" stroke="${n}" stroke-width="${r}"/>
        <ellipse cx="0" cy="0" rx="22" ry="20" fill="${t}" stroke="${n}" stroke-width="${r}"/>
      `;default:return`<circle cx="0" cy="0" r="22" fill="${t}" stroke="${n}" stroke-width="${r}"/>`}}function Je(e,t,n){if(n)return`
      <line x1="-12" y1="-2" x2="-4" y2="-2" stroke="${t}" stroke-width="2.6" stroke-linecap="round"/>
      <line x1="4" y1="-2" x2="12" y2="-2" stroke="${t}" stroke-width="2.6" stroke-linecap="round"/>
    `;switch(e){case`garis-bahagia`:return`
        <path d="M-12,-1 Q-8,-6 -4,-1" fill="none" stroke="${t}" stroke-width="2.5" stroke-linecap="round"/>
        <path d="M4,-1 Q8,-6 12,-1" fill="none" stroke="${t}" stroke-width="2.5" stroke-linecap="round"/>
      `;case`bulat-kaget`:return`
        <circle cx="-8" cy="-2" r="5" fill="#FFFFFF" stroke="${t}" stroke-width="2"/>
        <circle cx="-8" cy="-2" r="2" fill="${t}"/>
        <circle cx="8" cy="-2" r="5" fill="#FFFFFF" stroke="${t}" stroke-width="2"/>
        <circle cx="8" cy="-2" r="2" fill="${t}"/>
      `;case`visor-sci-fi`:case`lensa-robot`:return`
        <rect x="-15" y="-6" width="30" height="9" rx="4" fill="#1F7A8C" stroke="${t}" stroke-width="2"/>
        <line x1="-10" y1="-2" x2="10" y2="-2" stroke="#F6C85F" stroke-width="2" stroke-linecap="round"/>
      `;case`mata-bintang`:return`
        <text x="-8" y="2" text-anchor="middle" font-size="11" fill="#F6C85F" stroke="${t}" stroke-width="0.6">★</text>
        <text x="8" y="2" text-anchor="middle" font-size="11" fill="#F6C85F" stroke="${t}" stroke-width="0.6">★</text>
      `;case`mata-tunggal-cyclops`:return`
        <circle cx="0" cy="-2" r="7" fill="#FFFFFF" stroke="${t}" stroke-width="2"/>
        <circle cx="0" cy="-2" r="3" fill="${t}"/>
      `;case`mata-spiral`:return`
        <circle cx="-8" cy="-2" r="4.5" fill="#FFFFFF" stroke="${t}" stroke-width="2"/>
        <circle cx="-8" cy="-2" r="1.5" fill="${t}"/>
        <circle cx="8" cy="-2" r="4.5" fill="#FFFFFF" stroke="${t}" stroke-width="2"/>
        <circle cx="8" cy="-2" r="1.5" fill="${t}"/>
      `;case`kedip-sebelah`:return`
        <circle cx="-8" cy="-2" r="3.2" fill="${t}"/>
        <path d="M4,-2 Q8,-6 12,-2" fill="none" stroke="${t}" stroke-width="2.5" stroke-linecap="round"/>
      `;case`mata-melirik-kanan`:return`
        <circle cx="-8" cy="-2" r="4.5" fill="#FFFFFF" stroke="${t}" stroke-width="1.8"/>
        <circle cx="-6.2" cy="-2" r="2" fill="${t}"/>
        <circle cx="8" cy="-2" r="4.5" fill="#FFFFFF" stroke="${t}" stroke-width="1.8"/>
        <circle cx="9.8" cy="-2" r="2" fill="${t}"/>
      `;case`mata-melirik-kiri`:return`
        <circle cx="-8" cy="-2" r="4.5" fill="#FFFFFF" stroke="${t}" stroke-width="1.8"/>
        <circle cx="-9.8" cy="-2" r="2" fill="${t}"/>
        <circle cx="8" cy="-2" r="4.5" fill="#FFFFFF" stroke="${t}" stroke-width="1.8"/>
        <circle cx="6.2" cy="-2" r="2" fill="${t}"/>
      `;case`mata-berair`:return`
        <circle cx="-8" cy="-2" r="3.5" fill="${t}"/>
        <circle cx="8" cy="-2" r="3.5" fill="${t}"/>
        <circle cx="-9" cy="4" r="2" fill="#60A5FA"/>
        <circle cx="9" cy="4" r="2" fill="#60A5FA"/>
      `;default:return`
        <ellipse cx="-8" cy="-2" rx="3.4" ry="4.2" fill="${t}"/>
        <circle cx="-7" cy="-3.5" r="1.1" fill="#FFFFFF"/>
        <ellipse cx="8" cy="-2" rx="3.4" ry="4.2" fill="${t}"/>
        <circle cx="9" cy="-3.5" r="1.1" fill="#FFFFFF"/>
      `}}function Ye(e,t,n=0){if(n>.25)return`<ellipse cx="0" cy="10" rx="5.5" ry="${(2+n*4.5).toFixed(1)}" fill="#7F1D1D" stroke="${t}" stroke-width="2"/>`;switch(e){case`senyum-lebar`:case`tawa-terbuka`:return`<path d="M-8,8 Q0,17 8,8 Z" fill="#FFFFFF" stroke="${t}" stroke-width="2" stroke-linejoin="round"/>`;case`cemberut`:return`<path d="M-7,13 Q0,7 7,13" fill="none" stroke="${t}" stroke-width="2.4" stroke-linecap="round"/>`;case`o-kaget`:case`menguap`:return`<ellipse cx="0" cy="11" rx="4.5" ry="5.5" fill="#7F1D1D" stroke="${t}" stroke-width="2"/>`;case`mulut-datar`:return`<line x1="-7" y1="10" x2="7" y2="10" stroke="${t}" stroke-width="2.4" stroke-linecap="round"/>`;case`seringai-jahil`:return`<path d="M-7,10 Q2,14 9,7" fill="none" stroke="${t}" stroke-width="2.4" stroke-linecap="round"/>`;case`mulut-kucing-w`:return`<path d="M-7,9 Q-3,13 0,9 Q3,13 7,9" fill="none" stroke="${t}" stroke-width="2.2" stroke-linecap="round"/>`;case`paruh-kecil`:return`<polygon points="-5,8 5,8 0,14" fill="#F59E0B" stroke="${t}" stroke-width="1.8" stroke-linejoin="round"/>`;default:return`<path d="M-7,9 Q0,15 7,9" fill="none" stroke="${t}" stroke-width="2.4" stroke-linecap="round"/>`}}function Xe(e,t){switch(e){case`miring-marah`:return`
        <line x1="-13" y1="-10" x2="-4" y2="-7" stroke="${t}" stroke-width="2.6" stroke-linecap="round"/>
        <line x1="4" y1="-7" x2="13" y2="-10" stroke="${t}" stroke-width="2.6" stroke-linecap="round"/>
      `;case`miring-sedih`:return`
        <line x1="-13" y1="-7" x2="-4" y2="-10" stroke="${t}" stroke-width="2.2" stroke-linecap="round"/>
        <line x1="4" y1="-10" x2="13" y2="-7" stroke="${t}" stroke-width="2.2" stroke-linecap="round"/>
      `;case`naik-sebelah`:return`
        <line x1="-13" y1="-9" x2="-4" y2="-9" stroke="${t}" stroke-width="2.2" stroke-linecap="round"/>
        <path d="M4,-11 Q8,-14 13,-10" fill="none" stroke="${t}" stroke-width="2.2" stroke-linecap="round"/>
      `;case`tanpa-alis`:return``;default:return`
        <path d="M-13,-9 Q-8,-12 -4,-9" fill="none" stroke="${t}" stroke-width="2.2" stroke-linecap="round"/>
        <path d="M4,-9 Q8,-12 13,-9" fill="none" stroke="${t}" stroke-width="2.2" stroke-linecap="round"/>
      `}}function Ze(e,t,n,r,i){return!e||e===`botak`?``:e.includes(`hijab`)||e.includes(`pashmina`)?`
      <path d="M-24,4 C-26,-26 26,-26 24,4 L26,24 Q0,30 -26,24 Z" fill="${n}" stroke="${r}" stroke-width="${i}" opacity="0.96"/>
      <ellipse cx="0" cy="-1" rx="18" ry="19" fill="none" stroke="${r}" stroke-width="${i*.7}"/>
    `:e===`peci-hitam`||e===`kopiah-putih`?`<path d="M-19,-13 L-16,-29 Q0,-32 16,-29 L19,-13 Z" fill="${e===`kopiah-putih`?`#F8FAFC`:`#1E1B18`}" stroke="${r}" stroke-width="${i}"/>`:e===`blangkon-jawa`||e===`udeng-bali`||e===`destar-melayu`?`
      <path d="M-22,-10 Q0,-32 22,-10 Q0,-16 -22,-10 Z" fill="${e===`udeng-bali`?`#F8FAFC`:`#8C4A27`}" stroke="${r}" stroke-width="${i}"/>
      <circle cx="15" cy="-16" r="5" fill="${n}" stroke="${r}" stroke-width="${i*.8}"/>
    `:e===`caping-petani`?`<polygon points="0,-36 -34,-12 34,-12" fill="#E9C46A" stroke="${r}" stroke-width="${i}" stroke-linejoin="round"/>`:e===`topi-koki`?`<path d="M-15,-14 L-18,-32 C-18,-40 18,-40 18,-32 L15,-14 Z" fill="#FFFFFF" stroke="${r}" stroke-width="${i}"/>`:e===`helm-ojol`||e===`helm-proyek`||e===`helm-astronot`?`<path d="M-24,-4 A24,24 0 1,1 24,-4 Z" fill="${e===`helm-ojol`?`#16A34A`:e===`helm-proyek`?`#FACC15`:`#E2E8F0`}" stroke="${r}" stroke-width="${i}" opacity="0.9"/>`:e===`mahkota-emas`?`<polygon points="-16,-16 -18,-32 -6,-23 0,-35 6,-23 18,-32 16,-16" fill="#F6C85F" stroke="${r}" stroke-width="${i}" stroke-linejoin="round"/>`:e===`topi-penyihir`?`
      <ellipse cx="0" cy="-14" rx="28" ry="6" fill="#4C1D95" stroke="${r}" stroke-width="${i}"/>
      <polygon points="-14,-15 2,-42 14,-15" fill="#5B21B6" stroke="${r}" stroke-width="${i}" stroke-linejoin="round"/>
    `:e===`topi-wisuda`?`
      <polygon points="0,-32 26,-22 0,-14 -26,-22" fill="#1E293B" stroke="${r}" stroke-width="${i}"/>
      <line x1="20" y1="-20" x2="20" y2="-6" stroke="#F6C85F" stroke-width="2.5"/>
    `:e===`antena-robot`?`
      <line x1="-8" y1="-20" x2="-12" y2="-34" stroke="${r}" stroke-width="${i}"/>
      <circle cx="-12" cy="-35" r="3.5" fill="${n}" stroke="${r}" stroke-width="2"/>
      <line x1="8" y1="-20" x2="12" y2="-34" stroke="${r}" stroke-width="${i}"/>
      <circle cx="12" cy="-35" r="3.5" fill="${n}" stroke="${r}" stroke-width="2"/>
    `:e===`keriting-kribo`?`<circle cx="0" cy="-14" r="24" fill="${t}" stroke="${r}" stroke-width="${i}"/>`:e.includes(`panjang`)?`
      <path d="M-23,-4 C-25,-28 25,-28 23,-4 L25,22 L16,22 L16,-8 L-16,-8 L-16,22 L-25,22 Z" fill="${t}" stroke="${r}" stroke-width="${i}"/>
    `:e.includes(`kuncir`)?`
      <circle cx="-22" cy="-14" r="9" fill="${t}" stroke="${r}" stroke-width="${i}"/>
      <path d="M-21,-8 C-20,-28 20,-28 21,-8 Q0,-16 -21,-8 Z" fill="${t}" stroke="${r}" stroke-width="${i}"/>
    `:e===`jambul-tinggi`||e===`rambut-duri`?`<path d="M-19,-10 L-12,-32 L0,-24 L10,-35 L19,-10 Q0,-16 -19,-10 Z" fill="${t}" stroke="${r}" stroke-width="${i}" stroke-linejoin="round"/>`:`<path d="M-21,-7 C-20,-27 20,-27 21,-7 Q0,-15 -21,-7 Z" fill="${t}" stroke="${r}" stroke-width="${i}"/>`}function Qe(e,t,n){if(!e||e===`tanpa-aksesori`)return``;if(e.includes(`kacamata`)){let t=e===`kacamata-hitam`?`#18181B`:`rgba(255,255,255,0.25)`;return`
      <g class="lapisan-kacamata">
        <rect x="-15" y="-7" width="12" height="9" rx="3" fill="${t}" stroke="${n}" stroke-width="2"/>
        <rect x="3" y="-7" width="12" height="9" rx="3" fill="${t}" stroke="${n}" stroke-width="2"/>
        <line x1="-3" y1="-3" x2="3" y2="-3" stroke="${n}" stroke-width="2"/>
      </g>
    `}return e.includes(`headset`)?`
      <path d="M-23,0 A23,23 0 0,1 23,0" fill="none" stroke="${t}" stroke-width="4"/>
      <rect x="-26" y="-5" width="7" height="12" rx="3" fill="${t}" stroke="${n}" stroke-width="2"/>
      <rect x="19" y="-5" width="7" height="12" rx="3" fill="${t}" stroke="${n}" stroke-width="2"/>
    `:``}function $e(e,t,n){return!e||e===`tanpa-aksesori`||e.includes(`kacamata`)||e.includes(`headset`)?``:e.includes(`mikrofon`)?`<line x1="0" y1="0" x2="4" y2="-16" stroke="${n}" stroke-width="3"/><circle cx="5" cy="-18" r="5" fill="${t}" stroke="${n}" stroke-width="2"/>`:e.includes(`buku`)||e.includes(`papan`)||e.includes(`laptop`)||e.includes(`tablet`)?`<rect x="-8" y="-12" width="18" height="14" rx="2" fill="${t}" stroke="${n}" stroke-width="2"/>`:e.includes(`cangkir`)||e.includes(`tumbler`)?`<rect x="-5" y="-12" width="10" height="13" rx="2" fill="#FFFFFF" stroke="${n}" stroke-width="2"/>`:e.includes(`tongkat`)||e.includes(`payung`)||e.includes(`cangkul`)||e.includes(`dayung`)?`<line x1="0" y1="16" x2="4" y2="-28" stroke="#8C4A27" stroke-width="3.5" stroke-linecap="round"/><circle cx="4" cy="-29" r="4" fill="${t}" stroke="${n}" stroke-width="2"/>`:e.includes(`balon`)?`<line x1="0" y1="0" x2="0" y2="-28" stroke="${n}" stroke-width="1.5"/><ellipse cx="0" cy="-38" rx="10" ry="12" fill="#E4572E" stroke="${n}" stroke-width="2"/>`:`<circle cx="3" cy="-5" r="6" fill="${t}" stroke="${n}" stroke-width="2"/>`}function et(e,t={}){let n=t.waktu||0,r=t.pose||`berdiri`,i=t.aksi||`idle`,a=t.ekspresi||e.ekspresiDefault||`senang`,o=t.bicara||0,s=t.hadap===`kiri`?-1:1,c=t.gaya||null,l=e.rakitan||{},u=e.warna||{},d=Ge(l.tubuh),f=Ke(a,l),p=u.kulit||`#C68B59`,m=u.baju||`#E4572E`,h=u.rambut||`#2B2622`,g=u.aksen||`#F6C85F`,_=c?.palet?.garis||u.garis||`#2B2622`,v=c?.tebalGaris!=null?c.tebalGaris:(d.tebalGaris||3),vAnggota=Math.max(2.6,v),y=Ue(r,i,n,e.kecepatanGerak||1),b=n%3.8>3.62,x=d.tinggiBadan,S=d.lebarBahu,C=d.kaki===0?0:28,w=d.bentuk===`garis`,T=``;T=w?`<line x1="0" y1="0" x2="0" y2="${x}" stroke="${_}" stroke-width="${vAnggota}" stroke-linecap="round"/>`:d.bentuk===`bulat`||d.bentuk===`gemuk`?`<ellipse cx="0" cy="${x*.5}" rx="${S*.56}" ry="${x*.52}" fill="${m}" stroke="${_}" stroke-width="${v}"/>`:d.bentuk===`robot`?`
      <rect x="${-S*.5}" y="0" width="${S}" height="${x}" rx="6" fill="${m}" stroke="${_}" stroke-width="${v}"/>
      <rect x="${-S*.28}" y="10" width="${S*.56}" height="14" rx="3" fill="${g}" stroke="${_}" stroke-width="1.8"/>
    `:d.bentuk===`melayang`?`<path d="M${-S*.45},0 L${S*.45},0 L${S*.52},${x} Q0,${x-10} ${-S*.52},${x} Z" fill="${m}" stroke="${_}" stroke-width="${v}" stroke-linejoin="round"/>`:d.bentuk===`hewan4`?`<ellipse cx="-8" cy="${x*.65}" rx="${S*.62}" ry="${x*.38}" fill="${m}" stroke="${_}" stroke-width="${v}"/>`:`<rect x="${-S*.44}" y="0" width="${S*.88}" height="${x}" rx="12" fill="${m}" stroke="${_}" stroke-width="${v}"/>`;let E=``;w||((l.pakaian||``).includes(`batik`)?E=`<circle cx="-5" cy="18" r="3" fill="${g}"/><circle cx="6" cy="28" r="3" fill="${g}"/>`:(l.pakaian||``).includes(`jas`)||(l.pakaian||``).includes(`setelan`)?E=`<line x1="0" y1="2" x2="0" y2="${x-4}" stroke="${_}" stroke-width="2"/>`:(l.pakaian||``).includes(`garis`)&&(E=`<line x1="${-S*.36}" y1="16" x2="${S*.36}" y2="16" stroke="#FFFFFF" stroke-width="3"/>`));let ee=C===0?``:`
      <g class="sendi-pinggul-kiri" transform="translate(${-S*.24}, ${x-2}) rotate(${y.pinggulKiri})">
        <line x1="0" y1="0" x2="0" y2="${C*.55}" stroke="${_}" stroke-width="${vAnggota+1}" stroke-linecap="round"/>
        <g class="sendi-lutut-kiri" transform="translate(0, ${C*.55}) rotate(${y.lututKiri})">
          <line x1="0" y1="0" x2="0" y2="${C*.48}" stroke="${_}" stroke-width="${vAnggota+1}" stroke-linecap="round"/>
          <ellipse cx="4" cy="${C*.48}" rx="6" ry="3.5" fill="${_}"/>
        </g>
      </g>
      <g class="sendi-pinggul-kanan" transform="translate(${S*.24}, ${x-2}) rotate(${y.pinggulKanan})">
        <line x1="0" y1="0" x2="0" y2="${C*.55}" stroke="${_}" stroke-width="${vAnggota+1}" stroke-linecap="round"/>
        <g class="sendi-lutut-kanan" transform="translate(0, ${C*.55}) rotate(${y.lututKanan})">
          <line x1="0" y1="0" x2="0" y2="${C*.48}" stroke="${_}" stroke-width="${vAnggota+1}" stroke-linecap="round"/>
          <ellipse cx="4" cy="${C*.48}" rx="6" ry="3.5" fill="${_}"/>
        </g>
      </g>
    `,te=`
    <g class="sendi-bahu-kiri" transform="translate(${-S*.44}, 8) rotate(${y.bahuKiri})">
      <line x1="0" y1="0" x2="0" y2="${24*.55}" stroke="${_}" stroke-width="${vAnggota}" stroke-linecap="round"/>
      <g class="sendi-siku-kiri" transform="translate(0, ${24*.55}) rotate(${y.sikuKiri})">
        <line x1="0" y1="0" x2="0" y2="12" stroke="${p}" stroke-width="${vAnggota+.5}" stroke-linecap="round"/>
        <circle cx="0" cy="12" r="4" fill="${p}" stroke="${_}" stroke-width="${v}"/>
      </g>
    </g>
    <g class="sendi-bahu-kanan" transform="translate(${S*.44}, 8) rotate(${y.bahuKanan})">
      <line x1="0" y1="0" x2="0" y2="${24*.55}" stroke="${_}" stroke-width="${vAnggota}" stroke-linecap="round"/>
      <g class="sendi-siku-kanan" transform="translate(0, ${24*.55}) rotate(${y.sikuKanan})">
        <line x1="0" y1="0" x2="0" y2="12" stroke="${p}" stroke-width="${vAnggota+.5}" stroke-linecap="round"/>
        <circle cx="0" cy="12" r="4" fill="${p}" stroke="${_}" stroke-width="${v}"/>
        <g transform="translate(0, 12)">${$e(l.aksesori,g,_)}</g>
      </g>
    </g>
  `,ne=`
    <g class="sendi-leher" transform="translate(0, -22) rotate(${y.leher})">
      ${qe(l.kepala,p,_,v)}
      ${Je(f.mata,_,b)}
      ${Xe(f.alis,_)}
      ${Ye(f.mulut,_,o)}
      ${l.hidung===`pipi-merah`?`<circle cx="-13" cy="5" r="3.5" fill="#F87171" opacity="0.5"/><circle cx="13" cy="5" r="3.5" fill="#F87171" opacity="0.5"/>`:``}
      ${Ze(l.rambut,h,g,_,v)}
      ${Qe(l.aksesori,g,_)}
    </g>
  `;let bodySvg=`
    <g transform="translate(0, ${y.badanY.toFixed(2)}) scale(${s}, 1) rotate(${y.badanRot.toFixed(2)})">
      ${ee}
      ${T}
      ${E}
      ${te}
      ${ne}
    </g>
  `;return hiasTokohUntukGayaViral(bodySvg,c,t.idSuffix||`utama`);}function tt(e,t={}){let n=t.lebar||140,r=t.tinggi||170,i=et(e,t),d=t.gaya?`<defs>${buatDefsGayaViral(t.gaya,t.idSuffix||`tokoh`)}</defs>`:``;return`<svg xmlns="http://www.w3.org/2000/svg" viewBox="-65 -72 130 165" width="${n}" height="${r}" role="img" aria-label="${(e.nama||`Tokoh`).replace(/"/g,``)}">${d}${i}</svg>`}var nt=t({renderBeranda:()=>at}),rt=[`Mulai 3 detik pertama dengan pertanyaan tajam atau angka spesifik agar penonton berhenti menggulir.`,`Gunakan Mode Komik atau Foto Jadi Gerak untuk menyegarkan adegan yang terlalu lama statis.`,`Aktifkan Auto-Ducking pada musik latar agar sulih suara tetap terdengar renyah di speaker ponsel.`,`Simpan profil Brand Kit satu kali supaya semua karusel dan video punya warna dan watermark konsisten.`,`Ekspor cadangan .zip berkala agar karya aman meski berganti perangkat atau membersihkan browser.`];function it(){let e=[{judul:`1. Mulai dari Ide atau Template`,isi:`Buat proyek baru di Beranda atau pilih salah satu template 9:16 siap pakai di bawah.`},{judul:`2. Rancang Visual, Tokoh & Tool`,isi:`Gunakan 41 tool aktif mulai dari Bengkel Tokoh (500 tokoh), Foto Jadi Gerak, Panel Komik, hingga Pembuat Karusel.`},{judul:`3. Isi Suara, Musik & Subtitle`,isi:`Rekam suaramu, pilih 104 musik prosedural tanpa hak cipta, lalu pasang gaya subtitle otomatis.`},{judul:`4. Ekspor 100% Lokal & Aman`,isi:`Unduh video WebM, PNG, PDF, atau paket .zip langsung di browser tanpa mengirim file ke server mana pun.`}],t=0,n=document.createElement(`div`),r=B({judul:`Selamat Datang di Kanvas Cerita`,isiNode:n,lebarMaks:500}),i=()=>{let a=e[t];n.innerHTML=`
      <div style="display:flex; flex-direction:column; gap:0.85rem;">
        <div class="tag-kategori" style="align-self:flex-start;">Langkah ${t+1} dari ${e.length}</div>
        <h3 style="font-size:1.15rem;">${a.judul}</h3>
        <p class="teks-sekunder">${a.isi}</p>
        <div style="display:flex; justify-content:space-between; align-items:center; margin-top:0.5rem;">
          <button type="button" class="btn btn-kecil" id="tur-lewati">Lewati Tur</button>
          <div style="display:flex; gap:0.4rem;">
            ${t>0?`<button type="button" class="btn btn-kecil" id="tur-kembali">← Sebelumnya</button>`:``}
            <button type="button" class="btn btn-utama btn-kecil" id="tur-lanjut">${t===e.length-1?`Mulai Berkarya ✓`:`Lanjut →`}</button>
          </div>
        </div>
      </div>
    `,n.querySelector(`#tur-lewati`).addEventListener(`click`,()=>{k(`tur-selesai`,!0),r()}),n.querySelector(`#tur-kembali`)?.addEventListener(`click`,()=>{t--,i()}),n.querySelector(`#tur-lanjut`).addEventListener(`click`,()=>{t<e.length-1?(t++,i()):(k(`tur-selesai`,!0),r())})};i()}async function at(e){let t=s(`template`)||[],n=s(`katalog-tokoh`)||[],r=n[12]||n[0],[i,a,o,c]=await Promise.all([I(),_(`kalender`),_(`performa`),_(`aset`)]),l=rt[new Date().getDate()%rt.length],u=a.filter(e=>e.status!==`Sudah Terbit`).length,d=o.reduce((e,t)=>e+Number(t.tayang||0),0),f=O(`frekuensi-tool`,{}),p=Object.entries(f).sort((e,t)=>t[1]-e[1]).slice(0,4).map(([e])=>ae(e)).filter(Boolean);e.innerHTML=`
    <section class="hero-beranda" aria-labelledby="hero-judul">
      <div>
        <h1 id="hero-judul">Studio produksi video pendek lokal di browser.</h1>
        <p class="teks-sekunder" style="margin-top:0.85rem; max-width:56ch;">
          Ubah ide, artikel, foto, atau templat menjadi cerita beranimasi lengkap dengan 500 tokoh Nusantara, musik prosedural, subtitle, komik, karusel, hingga ekspor video tanpa unggah ke server.
        </p>
        <div class="hero-aksi">
          <button type="button" class="btn btn-utama" id="hero-dari-ide">💡 Dari ide</button>
          <button type="button" class="btn btn-sekunder" id="hero-dari-artikel">📰 Dari teks artikel</button>
          <button type="button" class="btn" id="hero-dari-template">🎞️ Dari template</button>
          <button type="button" class="btn" id="hero-contoh-proyek">✨ Muat Proyek Contoh</button>
        </div>
      </div>

      <div class="kartu" style="background:var(--warna-sorot); color:var(--warna-sorot-teks); display:flex; flex-direction:column; align-items:center; gap:0.75rem; text-align:center;">
        <div style="width:150px; height:170px;">
          ${r?tt(r,{pose:`melambai`,ekspresi:`senang`,lebar:150,tinggi:170}):``}
        </div>
        <strong style="font-family:var(--font-judul); font-size:1.05rem;">41 Tool Aktif · 500 Tokoh · 104 Musik</strong>
        <span style="font-size:0.85rem;">Semua berjalan murni di browser dengan Mode Demo siap pakai.</span>
      </div>
    </section>

    <section class="bagian-beranda" aria-label="Ringkasan Aktivitas dan Tip Hari Ini">
      <div class="grid-3">
        <div class="kartu" style="padding:0.9rem;">
          <div class="meta-teks"><span>RINGKASAN STUDIO</span></div>
          <strong style="font-size:1.25rem; display:block; margin:0.25rem 0;">${i.length} Proyek · ${c.length} Aset</strong>
          <p class="teks-sekunder" style="font-size:0.82rem;">${u} agenda jadwal posting aktif · ${d.toLocaleString(`id-ID`)} tayangan tercatat.</p>
        </div>
        <div class="kartu" style="padding:0.9rem; background:var(--warna-permukaan-2);">
          <div class="meta-teks"><span>💡 TIP HARI INI</span></div>
          <p style="font-size:0.86rem; font-weight:600; margin-top:0.3rem;">${D(l)}</p>
        </div>
        <div class="kartu" style="padding:0.9rem;">
          <div class="meta-teks"><span>PINTASAN TOOL TERATAS</span></div>
          <div style="display:flex; gap:0.35rem; flex-wrap:wrap; margin-top:0.45rem;">
            ${p.length?p.map(e=>`<a href="#/tool/${e.id}" class="btn btn-kecil">${e.ikon} ${D(e.nama)}</a>`).join(``):`<a href="#/tool/foto-jadi-gerak" class="btn btn-kecil">🖼️ Foto Jadi Gerak</a>
                   <a href="#/tool/pembuat-karusel" class="btn btn-kecil">📑 Pembuat Karusel</a>
                   <a href="#/tool/brand-kit" class="btn btn-kecil">💼 Brand Kit</a>`}
          </div>
        </div>
      </div>
    </section>

    <section class="bagian-beranda" aria-labelledby="judul-proyek-terakhir">
      <div class="kepala-bagian">
        <h2 id="judul-proyek-terakhir">Proyek terakhir</h2>
        <a href="#/proyek" class="topbar-link">Lihat semua proyek →</a>
      </div>
      <div id="wadah-proyek-terakhir" class="grid-3"></div>
    </section>

    <section id="bagian-template-populer" class="bagian-beranda" aria-labelledby="judul-template-populer">
      <div class="kepala-bagian">
        <h2 id="judul-template-populer">Template populer</h2>
        <span class="teks-sekunder" style="font-size:0.875rem;">Format vertikal 9:16 siap pakai</span>
      </div>
      <div id="carousel-template" class="carousel-horizontal" role="region" aria-label="Daftar template populer"></div>
    </section>

    <section class="bagian-beranda" aria-labelledby="judul-tool-pilihan">
      <div class="kepala-bagian">
        <h2 id="judul-tool-pilihan">Tool pilihan</h2>
        <a href="#/semua-tool" class="topbar-link">Jelajahi 41 tool →</a>
      </div>
      <div id="grid-tool-pilihan" class="grid-kartu"></div>
    </section>
  `,e.querySelector(`#hero-dari-ide`).addEventListener(`click`,()=>V()),e.querySelector(`#hero-dari-artikel`).addEventListener(`click`,async()=>{J(`#/proyek/${(await P({judul:`Proyek dari Artikel`})).id}/langkah/1`),z(`Tempel teks artikelmu di tab kedua untuk diringkas jadi video.`)}),e.querySelector(`#hero-dari-template`).addEventListener(`click`,()=>{e.querySelector(`#bagian-template-populer`).scrollIntoView({behavior:`smooth`})}),e.querySelector(`#hero-contoh-proyek`).addEventListener(`click`,async()=>{let e=await P({judul:`3 Kebiasaan Pagi Bikin Fokus Kerja`,ide:{topik:`Kebiasaan pagi produktif dalam 30 detik`,hookTerpilih:`Stop langsung cek notifikasi HP begitu bangun tidur!`}});n[0]&&(e.tokoh=[n[0]],e.scenes[0]={...M(1,`Stop langsung cek notifikasi HP begitu bangun tidur!`),teksLayar:`Kebiasaan #1`,penempatan:[{tokohId:n[0].id,x:50,y:65,pose:`tunjuk`,ekspresi:`kaget`,hadap:`kanan`,masuk:`loncat`}]},e.scenes[1]={...M(2,`Minum segelas air putih dan tulis 1 prioritas utama hari ini.`),teksLayar:`Kebiasaan #2`,penempatan:[{tokohId:n[0].id,x:50,y:65,pose:`berdiri`,ekspresi:`senang`,hadap:`kanan`,masuk:`geser`}]}),await L(e),z(`Proyek contoh dimuat! Siap diputar & diekspor.`,`sukses`),J(`#/proyek/${e.id}/langkah/5`)});let m=e.querySelector(`#carousel-template`);for(let e of t){let t=document.createElement(`button`);t.type=`button`,t.className=`kartu-poster`,t.style.background=e.warnaKartu,t.style.color=e.warnaTeks,t.setAttribute(`aria-label`,`Pakai template ${e.judul}`),t.innerHTML=`
      <div style="display:flex; justify-content:space-between; align-items:center; width:100%;">
        <span style="font-size:1.8rem;" aria-hidden="true">${e.ikon}</span>
        <span class="mono" style="font-size:0.75rem; font-weight:700;">${e.durasi}s · ${e.rasio}</span>
      </div>
      <div>
        <div style="font-size:0.75rem; opacity:0.85; margin-bottom:0.25rem;">${e.kategori}</div>
        <h3 style="font-size:1rem; line-height:1.25;">${e.judul}</h3>
      </div>
    `,t.addEventListener(`click`,async()=>{let t=await P({judul:e.judul,pengaturan:{durasi:e.durasi,rasio:e.rasio,tujuan:e.kategori,nada:e.nada},ide:{topik:e.topik,hookTerpilih:e.hook}});z(`Template "${e.judul}" siap diedit!`,`sukses`),J(`#/proyek/${t.id}/langkah/1`)}),m.appendChild(t)}let h=e.querySelector(`#grid-tool-pilihan`);for(let e of ce(6))h.appendChild(ze(e));let g=e.querySelector(`#wadah-proyek-terakhir`),v=i.slice(0,3);if(v.length===0){let e=document.createElement(`div`);e.className=`keadaan-kosong`,e.style.gridColumn=`1 / -1`,e.innerHTML=`
      <div style="font-size:2.4rem;" aria-hidden="true">🎬</div>
      <h3>Belum ada proyek tersimpan</h3>
      <p class="teks-sekunder">Mulai proyek pertamamu atau muat proyek contoh untuk mencoba studio.</p>
      <button type="button" class="btn btn-utama" id="btn-mulai-pertama">+ Buat Proyek Pertama</button>
    `,e.querySelector(`#btn-mulai-pertama`).addEventListener(`click`,()=>V()),g.appendChild(e)}else for(let e of v){let t=document.createElement(`article`);t.className=`kartu`,t.style.display=`flex`,t.style.flexDirection=`column`,t.style.justifyContent=`space-between`,t.style.gap=`0.75rem`,t.innerHTML=`
        <div>
          <div class="meta-teks">
            <span>${e.status.toUpperCase()}</span>
            <span aria-hidden="true">·</span>
            <span class="tabular">Langkah ${e.langkahTerakhir}/5</span>
            <span aria-hidden="true">·</span>
            <span>${e.pengaturan?.rasio||`9:16`}</span>
          </div>
          <h3 style="margin-top:0.35rem; font-size:1.15rem;">${D(e.judul)}</h3>
          <p class="teks-sekunder" style="font-size:0.85rem; margin-top:0.35rem;">${D(e.ide?.topik||`Belum ada topik tertulis.`)}</p>
        </div>
        <div style="display:flex; justify-content:space-between; align-items:center; gap:0.5rem;">
          <span class="teks-sekunder tabular" style="font-size:0.75rem;">${new Date(e.diubah).toLocaleDateString(`id-ID`)}</span>
          <a href="#/proyek/${e.id}/langkah/${e.langkahTerakhir}" class="btn btn-kecil btn-utama">Lanjutkan →</a>
        </div>
      `,g.appendChild(t)}!O(`tur-selesai`,!1)&&i.length===0&&it()}var ot=t({renderPengaturan:()=>ct}),st=`1.0.0`;function X(){if(typeof document>`u`)return;let e=document.documentElement,t=O(`skala-font`,`normal`),n=O(`kontras-tinggi`,!1),r=O(`gerak-minim`,!1);e.setAttribute(`data-skala-font`,t),e.setAttribute(`data-kontras`,n?`tinggi`:`normal`),e.setAttribute(`data-gerak`,r?`minim`:`normal`)}function ct(e){let t=re(),n=O(`tema-mode`,U()),r=O(`skala-font`,`normal`),i=O(`kontras-tinggi`,!1),a=O(`gerak-minim`,!1),o=O(`pengingat-cadang`,!0)!==!1,s=O(`diag-fps-terakhir`,null),c=O(`diag-ekspor-terakhir`,null),l=ee();e.innerHTML=`
    <div style="display:flex; justify-content:space-between; align-items:flex-end; flex-wrap:wrap; gap:0.75rem; margin-bottom:1.5rem;">
      <div>
        <h1>Pengaturan, Bantuan & Privasi</h1>
        <p class="teks-sekunder">Semua konfigurasi disimpan lokal di browser ini dan tidak pernah ikut diekspor ke paket proyek.</p>
      </div>
      <span class="tag-kategori">Kanvas Cerita v${st}</span>
    </div>

    <div class="grid-2" style="align-items:start;">
      <section class="kartu" style="display:flex; flex-direction:column; gap:1rem;">
        <h2>Tampilan & Aksesibilitas</h2>

        <div class="grid-2">
          <div class="bidang">
            <label class="label-bidang" for="set-tema-mode">Mode Tema</label>
            <select id="set-tema-mode" class="select">
              <option value="terang" ${n===`terang`?`selected`:``}>☀️ Terang (Kertas Hangat)</option>
              <option value="gelap" ${n===`gelap`?`selected`:``}>🌙 Gelap (Arang Hangat)</option>
              <option value="otomatis" ${n===`otomatis`?`selected`:``}>🖥️ Ikuti Sistem</option>
            </select>
          </div>
          <div class="bidang">
            <label class="label-bidang" for="set-skala-font">Ukuran Teks Antarmuka</label>
            <select id="set-skala-font" class="select">
              <option value="kecil" ${r===`kecil`?`selected`:``}>Kecil (14px)</option>
              <option value="normal" ${r===`normal`?`selected`:``}>Standar (16px)</option>
              <option value="besar" ${r===`besar`?`selected`:``}>Besar (18px)</option>
            </select>
          </div>
        </div>

        <label style="display:flex; align-items:center; gap:0.65rem; cursor:pointer;">
          <input type="checkbox" id="cek-kontras-tinggi" ${i?`checked`:``} />
          <span><strong>Mode Kontras Tinggi</strong> <span class="teks-sekunder" style="font-size:0.82rem;">(Pertebal garis & maksimalkan keterbacaan)</span></span>
        </label>

        <label style="display:flex; align-items:center; gap:0.65rem; cursor:pointer;">
          <input type="checkbox" id="cek-gerak-minim" ${a?`checked`:``} />
          <span><strong>Kurangi Animasi UI</strong> <span class="teks-sekunder" style="font-size:0.82rem;">(Mengikuti prefers-reduced-motion)</span></span>
        </label>

        <label style="display:flex; align-items:center; gap:0.65rem; cursor:pointer;">
          <input type="checkbox" id="cek-mode-ringan" ${t.modeRingan?`checked`:``} />
          <span><strong>Mode Ringan SVG</strong> <span class="teks-sekunder" style="font-size:0.82rem;">(Matikan filter tekstur berat agar hemat daya)</span></span>
        </label>

        <div class="grid-2">
          <div class="bidang">
            <label class="label-bidang" for="set-bahasa">Bahasa Antarmuka</label>
            <select id="set-bahasa" class="select">
              <option value="id" ${Le()===`id`?`selected`:``}>Bahasa Indonesia (Utama)</option>
              <option value="en" ${Le()===`en`?`selected`:``}>English (Preview Kamus)</option>
            </select>
          </div>
          <div style="display:flex; align-items:flex-end;">
            <button type="button" class="btn btn-kecil btn-sorot" id="btn-ulang-tur">🧭 Putar Ulang Tur Pengenalan</button>
          </div>
        </div>
      </section>

      <section class="kartu" style="display:flex; flex-direction:column; gap:1rem;">
        <h2>Layanan AI, Mode Demo & Cadangan</h2>

        <label style="display:flex; align-items:center; gap:0.65rem; cursor:pointer;">
          <input type="checkbox" id="cek-mode-demo" ${t.modeDemo?`checked`:``} />
          <span>
            <strong>Aktifkan Mode Demo</strong><br/>
            <span class="teks-sekunder" style="font-size:0.82rem;">Gunakan generator lokal berbahasa Indonesia tanpa memerlukan API key.</span>
          </span>
        </label>

        <div class="bidang">
          <label class="label-bidang" for="input-api-key">API Key Layanan AI (Opsional)</label>
          <div style="display:flex; gap:0.4rem;">
            <input id="input-api-key" class="input" type="password" value="${D(t.apiKey)}" placeholder="Masukkan API key pribadimu" autocomplete="off" />
            <button type="button" class="btn btn-kecil" id="btn-tampil-key">Tampilkan</button>
            <button type="button" class="btn btn-kecil btn-bahaya" id="btn-hapus-key">Hapus</button>
          </div>
        </div>

        <div class="grid-2">
          <div class="bidang">
            <label class="label-bidang" for="input-ai-endpoint">Endpoint AI</label>
            <input id="input-ai-endpoint" class="input" type="url" value="${D(t.endpoint)}" />
          </div>
          <div class="bidang">
            <label class="label-bidang" for="input-ai-model">Nama Model</label>
            <input id="input-ai-model" class="input" type="text" value="${D(t.model)}" />
          </div>
        </div>

        <div class="bidang">
          <label class="label-bidang" for="input-tts-endpoint">Endpoint Cloud TTS Opsional</label>
          <input id="input-tts-endpoint" class="input" type="url" value="${D(t.ttsEndpoint)}" placeholder="Kosongkan untuk pakai Web Speech & suara browser" />
        </div>

        <label style="display:flex; align-items:center; gap:0.65rem; cursor:pointer;">
          <input type="checkbox" id="cek-pengingat-cadang" ${o?`checked`:``} />
          <span>Ingatkan ekspor cadangan .zip setiap 7 hari</span>
        </label>

        <div style="display:flex; gap:0.5rem; flex-wrap:wrap;">
          <button type="button" class="btn btn-utama" id="btn-simpan-pengaturan">Simpan Pengaturan AI</button>
          <a href="#/tool/impor-ekspor-proyek" class="btn">📦 Kelola Cadangan .zip</a>
        </div>
      </section>

      <section class="kartu" style="display:flex; flex-direction:column; gap:0.75rem;">
        <h2>Pusat Bantuan & Pintasan</h2>
        <div style="font-size:0.86rem; display:flex; flex-direction:column; gap:0.45rem;">
          <p><strong>Pintasan Keyboard:</strong> <kbd>Ctrl+K</kbd> Pencarian Cepat Global · <kbd>Esc</kbd> Tutup modal/dialog · <kbd>Spasi</kbd> Putar/Jeda pratinjau.</p>
          <p><strong>Cara kerja ekspor video:</strong> Rendering berjalan langsung di browser menggunakan SVG → Canvas 2D + Web Audio Offline + MediaRecorder (WebM).</p>
          <p><strong>Kejujuran batasan:</strong> Pemotongan latar berbasis browser optimal pada latar kontras/polos. Hasil analitik catatan performa & pemecah video bersumber dari teks/angka lokal.</p>
        </div>
      </section>

      <section class="kartu" style="display:flex; flex-direction:column; gap:0.75rem;">
        <h2>Privasi & Keamanan Data Lokal</h2>
        <div style="font-size:0.86rem; display:flex; flex-direction:column; gap:0.45rem;">
          <p>🔒 <strong>100% Tanpa Server Aplikasi:</strong> Proyek, foto unggahan, rekaman suara, dan aset disimpan eksklusif di IndexedDB & localStorage perangkat ini.</p>
          <p>🔑 <strong>Kerahasiaan Kunci:</strong> API key tidak pernah disertakan dalam ekspor proyek JSON, paket ZIP, atau log kesalahan.</p>
        </div>
      </section>

      <section class="kartu" style="grid-column:1 / -1; display:flex; flex-direction:column; gap:0.85rem;">
        <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:0.5rem;">
          <div>
            <h2>Diagnostik & Log Error Lokal</h2>
            <p class="teks-sekunder" style="font-size:0.84rem;">Pengukuran kinerja terakhir dan catatan error (tersanitasi, bebas kunci rahasia).</p>
          </div>
          <div style="display:flex; gap:0.4rem;">
            <button type="button" class="btn btn-kecil" id="btn-unduh-log">⬇ Unduh Log .txt</button>
            <button type="button" class="btn btn-kecil btn-bahaya" id="btn-hapus-log">Bersihkan Log</button>
          </div>
        </div>
        <div class="grid-3">
          <div style="padding:0.75rem; border:2px solid var(--warna-garis); border-radius:10px; background:var(--warna-permukaan-2);">
            <div class="teks-sekunder" style="font-size:0.8rem;">Kecepatan Pratinjau Terakhir</div>
            <strong class="mono" style="font-size:1.25rem;">${s?`${s.fps} fps`:`Belum diukur`}</strong>
          </div>
          <div style="padding:0.75rem; border:2px solid var(--warna-garis); border-radius:10px; background:var(--warna-permukaan-2);">
            <div class="teks-sekunder" style="font-size:0.8rem;">Waktu Ekspor Video Terakhir</div>
            <strong class="mono" style="font-size:1.25rem;">${c?`${c.waktuProsesDetik} detik`:`Belum ada ekspor`}</strong>
          </div>
          <div style="padding:0.75rem; border:2px solid var(--warna-garis); border-radius:10px; background:var(--warna-permukaan-2);">
            <div class="teks-sekunder" style="font-size:0.8rem;">Total Log Error Tersimpan</div>
            <strong class="mono" style="font-size:1.25rem;">${l.length} entri</strong>
          </div>
        </div>
        ${l.length?`<pre style="max-height:140px; overflow:auto; font-size:0.76rem; padding:0.65rem; border:1.5px solid var(--warna-garis); border-radius:8px; background:var(--warna-permukaan-2);">${l.map(e=>`[${e.waktu}] (${e.sumber}) ${D(e.pesan)}`).join(`
`)}</pre>`:`<p class="teks-sekunder" style="font-size:0.8rem;">Belum ada catatan kesalahan lokal. Semua berjalan lancar.</p>`}
      </section>
    </div>
  `,e.querySelector(`#set-tema-mode`).addEventListener(`change`,e=>{let t=e.target.value;k(`tema-mode`,t),H(t===`otomatis`?window.matchMedia?.(`(prefers-color-scheme: dark)`).matches?`gelap`:`terang`:t),W(window.location.hash||`#/pengaturan`),z(`Tema diatur ke ${t}.`)}),e.querySelector(`#set-skala-font`).addEventListener(`change`,e=>{k(`skala-font`,e.target.value),X(),z(`Ukuran teks diperbarui.`)}),e.querySelector(`#cek-kontras-tinggi`).addEventListener(`change`,e=>{k(`kontras-tinggi`,e.target.checked),X(),z(e.target.checked?`Mode kontras tinggi aktif.`:`Mode kontras tinggi nonaktif.`)}),e.querySelector(`#cek-gerak-minim`).addEventListener(`change`,e=>{k(`gerak-minim`,e.target.checked),X(),z(e.target.checked?`Animasi UI dikurangi.`:`Animasi UI normal.`)}),e.querySelector(`#cek-mode-ringan`).addEventListener(`change`,e=>{k(`mode-ringan`,e.target.checked),z(e.target.checked?`Mode Ringan diaktifkan.`:`Mode Ringan dimatikan.`)}),e.querySelector(`#set-bahasa`).addEventListener(`change`,e=>{Re(e.target.value),z(`Bahasa diperbarui.`)}),e.querySelector(`#btn-ulang-tur`).addEventListener(`click`,()=>it());let u=e.querySelector(`#input-api-key`),d=e.querySelector(`#btn-tampil-key`);d.addEventListener(`click`,()=>{let e=u.type===`password`;u.type=e?`text`:`password`,d.textContent=e?`Sembunyikan`:`Tampilkan`}),e.querySelector(`#btn-hapus-key`).addEventListener(`click`,()=>{u.value=``,k(`api-key`,``),z(`API key dihapus dari localStorage.`)}),e.querySelector(`#btn-simpan-pengaturan`).addEventListener(`click`,()=>{k(`mode-demo`,e.querySelector(`#cek-mode-demo`).checked),k(`api-key`,u.value.trim()),k(`ai-endpoint`,e.querySelector(`#input-ai-endpoint`).value.trim()),k(`ai-model`,e.querySelector(`#input-ai-model`).value.trim()),k(`tts-endpoint`,e.querySelector(`#input-tts-endpoint`).value.trim()),k(`pengingat-cadang`,e.querySelector(`#cek-pengingat-cadang`).checked),z(`Pengaturan studio berhasil disimpan!`,`sukses`)}),e.querySelector(`#btn-unduh-log`).addEventListener(`click`,()=>{let e=l.length?l.map(e=>`[${e.waktu}] (${e.sumber}) ${e.pesan}`).join(`
`):`Tidak ada catatan error lokal.`,t=URL.createObjectURL(new Blob([e],{type:`text/plain;charset=utf-8`})),n=document.createElement(`a`);n.href=t,n.download=`kanvas-cerita-log-${new Date().toISOString().slice(0,10)}.txt`,n.click(),setTimeout(()=>URL.revokeObjectURL(t),1e3)}),e.querySelector(`#btn-hapus-log`).addEventListener(`click`,()=>{te(),ct(e),z(`Log error dibersihkan.`)})}var lt=new Map;function Z(e,t){e&&typeof t==`function`&&lt.set(e,t)}function ut(e){return lt.get(e)||null}function dt(e=`gb-ken-masuk`,t=0,n=360,r=640,i={x:50,y:50},a=null){let o=Math.max(0,Math.min(1,t)),s=(i?.x??50)/100,c=(i?.y??50)/100,l=1.04,u=0,d=0,f=0,p=0;if(a&&(a.skalaAwal!=null||a.dx!=null||a.dy!=null)){let e=a.skalaAwal??1;l=e+((a.skalaAkhir??e)-e)*o,u=((a.dx||0)*o+(.5-s)*.25*o)*n,d=((a.dy||0)*o+(.5-c)*.25*o)*r}return e.includes(`zoom-in`)||e.includes(`ken-masuk`)||e.includes(`fokus`)||e.includes(`mendekat`)?(l=1+o*.22,u=(.5-s)*n*o*.35,d=(.5-c)*r*o*.35):e.includes(`zoom-out`)||e.includes(`ken-keluar`)?l=1.24-o*.2:e.includes(`pan-kiri`)||e.includes(`geser-kiri`)||e.includes(`meluncur-kiri`)?(l=1.16,u=(.5-o)*n*.14):e.includes(`pan-kanan`)||e.includes(`geser-kanan`)||e.includes(`meluncur-kanan`)?(l=1.16,u=(o-.5)*n*.14):e.includes(`pan-atas`)||e.includes(`geser-atas`)||e.includes(`naik`)?(l=1.16,d=(.5-o)*r*.14):e.includes(`pan-bawah`)||e.includes(`geser-bawah`)||e.includes(`turun`)?(l=1.16,d=(o-.5)*r*.14):e.includes(`diag`)?(l=1.18,u=(o-.5)*n*.12,d=(o-.5)*r*.12):e.includes(`goyang`)||e.includes(`getar`)?(l=1.08,u=Math.sin(o*Math.PI*8)*6,d=Math.cos(o*Math.PI*6)*5):e.includes(`denyut`)||e.includes(`ketuk`)||e.includes(`napas`)?l=1.05+Math.abs(Math.sin(o*Math.PI*4))*.08:e.includes(`putar`)||e.includes(`miring`)||e.includes(`orbit`)?(l=1.15,f=(o-.5)*8):e.includes(`polaroid`)||e.includes(`kolase`)?(l=.88+Math.min(1,o*2)*.06,f=-4+o*4):e.includes(`parallax`)||e.includes(`mengambang`)?(l=1.12+o*.06,u=Math.sin(o*Math.PI)*14):e.includes(`tilt-shift`)?(l=1.1,p=0):(e.includes(`kartu-flip`)||e.includes(`flip`))&&(l=.85+Math.abs(Math.cos(o*Math.PI))*.2),{skala:l,tx:u,ty:d,rot:f,blur:p}}function ft(e,{w:t,h:n,waktu:r=0,durasi:i=5,gaya:a}){let o=Array.isArray(e?.foto)?e.foto:[];if(!o.length)return`<rect width="${t}" height="${n}" fill="#FBF6EC"/><text x="${t/2}" y="${n/2}" text-anchor="middle" fill="#2B2622" font-size="16">Slideshow Foto</text>`;let s=i/o.length,c=Math.min(o.length-1,Math.floor(Math.max(0,r)/Math.max(.5,s))),l=o[c],u=(r-c*s)/Math.max(.5,s),d=dt(l.efek||`gb-ken-masuk`,u,t,n,l.fokus,l.efekParam),f=l.warnaBingkai||a?.palet?.latar||`#1E1A17`,p=l.filterCss||``,m=(l.teks||``).trim();return`
    <rect width="${t}" height="${n}" fill="${f}"/>
    <g transform="translate(${t/2+d.tx}, ${n/2+d.ty}) rotate(${d.rot.toFixed(2)}) scale(${d.skala.toFixed(3)}) translate(${-t/2}, ${-n/2})" style="${p?`filter:${p}`:``}">
      <image href="${l.dataUrl}" x="0" y="0" width="${t}" height="${n}" preserveAspectRatio="xMidYMid slice"/>
    </g>
    ${l.polaroid?`<rect x="14" y="14" width="${t-28}" height="${n-28}" fill="none" stroke="#FFFFFF" stroke-width="14"/>`:``}
    ${m?`<g transform="translate(${t/2}, ${n*.84})">
            <rect x="${-t*.42}" y="-22" width="${t*.84}" height="44" rx="10" fill="#F6C85F" stroke="#2B2622" stroke-width="2.5"/>
            <text x="0" y="6" text-anchor="middle" font-size="16" font-weight="800" fill="#2B2622">${D(m.slice(0,42))}</text>
          </g>`:``}
  `}function pt(e,{w:t,h:n,waktu:r=0,durasi:i=5}){let a=Array.isArray(e?.panel)?e.panel:[],o=e?.latar||`#FFFDF7`,s=a.length<=2?1:2,c=Math.ceil(Math.max(1,a.length)/s),l=(t-10*(s+1))/s,u=(n-10*(c+1))/c,d=a.length?Math.min(a.length-1,Math.floor(r/Math.max(1,i)*a.length)):0;return`
    <rect width="${t}" height="${n}" fill="${o}"/>
    ${a.map((e,t)=>{let n=t%s,r=Math.floor(t/s),i=10+n*(l+10),a=10+r*(u+10),o=t===d,c=o?4:2.5,f=o?`#E4572E`:`#2B2622`;return`
          <g>
            <rect x="${i}" y="${a}" width="${l}" height="${u}" rx="6" fill="${e.latar||`#FBF6EC`}" stroke="${f}" stroke-width="${c}"/>
            ${e.gambarUrl?`<image href="${e.gambarUrl}" x="${i+2}" y="${a+2}" width="${l-4}" height="${u-4}" preserveAspectRatio="xMidYMid slice"/>`:``}
            ${e.dialog?`<g transform="translate(${i+l/2}, ${a+34})">
                    <rect x="${-l*.44}" y="-22" width="${l*.88}" height="38" rx="14" fill="#FFFFFF" stroke="#2B2622" stroke-width="2"/>
                    <text x="0" y="3" text-anchor="middle" font-size="11" font-weight="700" fill="#2B2622">${D(e.dialog.slice(0,32))}</text>
                  </g>`:``}
            ${e.onomatope?`<text x="${i+l-12}" y="${a+u-12}" text-anchor="end" font-size="16" font-weight="900" fill="#E4572E" stroke="#2B2622" stroke-width="0.8">${D(e.onomatope)}</text>`:``}
          </g>
        `}).join(``)}
  `}function mt(e,{w:t,h:n,waktu:r=0,durasi:i=3}){let a=Math.max(0,Math.min(1,r/Math.max(.5,i))),o=Math.min(1,a/.35),s=1-(1-o)**3,c=e?.animasiMasuk||`pantul`,l=1,u=0,d=1;c.includes(`pantul`)?l=.4+s*.6+(o<1?Math.sin(o*Math.PI*2)*.08:0):c.includes(`pudar`)?(d=s,l=.92+s*.08):c.includes(`geser`)||c.includes(`jatuh`)?u=(1-s)*-80:l=.5+s*.5;let f=e?.latarWarna||`#1E1A17`,p=e?.warnaTeks||`#FBF6EC`,m=e?.namaMerek||`Kanvas Cerita`,h=e?.tagline||``;return`
    <rect width="${t}" height="${n}" fill="${f}"/>
    <g opacity="${d.toFixed(2)}" transform="translate(${t/2}, ${n/2+u}) scale(${l.toFixed(3)})">
      ${e?.gambarUrl?`<image href="${e.gambarUrl}" x="-90" y="-110" width="180" height="180" preserveAspectRatio="xMidYMid meet"/>`:`<rect x="-64" y="-88" width="128" height="128" rx="24" fill="${e?.warnaAksen||`#E4572E`}" stroke="#F6C85F" stroke-width="4"/><text x="0" y="-12" text-anchor="middle" font-size="44" font-weight="900" fill="#FFFFFF">${D(m.slice(0,2).toUpperCase())}</text>`}
      <text x="0" y="76" text-anchor="middle" font-size="24" font-weight="800" fill="${p}">${D(m)}</text>
      ${h?`<text x="0" y="102" text-anchor="middle" font-size="13" font-weight="600" fill="${e?.warnaAksen||`#F6C85F`}">${D(h)}</text>`:``}
    </g>
  `}function ht(e,{w:t,h:n,waktu:r=0,durasi:i=5}){let a=Array.isArray(e?.slides)?e.slides:[];if(!a.length)return`<rect width="${t}" height="${n}" fill="#FBF6EC"/><text x="${t/2}" y="${n/2}" text-anchor="middle" fill="#2B2622">Karusel</text>`;let o=Math.min(a.length-1,Math.floor(r/Math.max(.5,i)*a.length)),s=a[o],c=s.latar||`#FBF6EC`,l=s.warnaTeks||`#2B2622`,u=s.warnaAksen||`#E4572E`;return`
    <rect width="${t}" height="${n}" fill="${c}"/>
    <rect x="18" y="18" width="${t-36}" height="${n-36}" rx="18" fill="none" stroke="${l}" stroke-width="3"/>
    <rect x="34" y="34" width="74" height="26" rx="8" fill="${u}" stroke="${l}" stroke-width="2"/>
    <text x="71" y="51" text-anchor="middle" font-size="12" font-weight="800" fill="#FFFFFF">${o+1} / ${a.length}</text>
    <text x="${t/2}" y="${n*.4}" text-anchor="middle" font-size="24" font-weight="900" fill="${l}">${D((s.judul||``).slice(0,32))}</text>
    <text x="${t/2}" y="${n*.52}" text-anchor="middle" font-size="14" font-weight="600" fill="${l}" opacity="0.88">${D((s.isi||``).slice(0,48))}</text>
    <text x="${t-34}" y="${n-34}" text-anchor="end" font-size="12" font-weight="800" fill="${u}">Geser →</text>
  `}function gt(e,{w:t,h:n,waktu:r=0}){let i=e?.latarWarna||`#1F7A8C`,a=Math.sin(r*2.5)*6;return`
    <rect width="${t}" height="${n}" fill="${i}"/>
    <circle cx="${t/2}" cy="${n*.48+a}" r="${Math.min(t,n)*.34}" fill="rgba(255,255,255,0.22)"/>
    ${e?.gambarUrl?`<image href="${e.gambarUrl}" x="${t*.14}" y="${n*.18+a}" width="${t*.72}" height="${n*.62}" preserveAspectRatio="xMidYMid meet"/>`:``}
  `}function _t(){Z(`slideshow`,ft),Z(`komik`,pt),Z(`logo`,mt),Z(`karusel`,ht),Z(`potongan`,gt)}var Q=new Set;function vt(e,t=null){if(!e||typeof document>`u`||Q.has(e))return;Q.add(e);let n=t?.keluarga||e;if(!n.startsWith(`CustomFont_`)){let e=`gf-${n.replace(/\s+/g,`-`)}`;if(!document.getElementById(e)){let t=document.createElement(`link`);t.id=e,t.rel=`stylesheet`,t.href=`https://fonts.googleapis.com/css2?family=${encodeURIComponent(n)}:wght@400;700;800&display=swap`,document.head.appendChild(t)}}}async function $(){if(typeof document>`u`||typeof FontFace>`u`)return[];let e=(await _(`aset`)).filter(e=>e.jenis===`font`&&e.dataUrl);for(let t of e)if(!Q.has(t.nama))try{let e=new FontFace(t.nama,`url(${t.dataUrl})`);await e.load(),document.fonts.add(e),Q.add(t.nama)}catch{}return e}async function yt(e){if(!e)throw Error(`File font tidak dipilih.`);let t=(e.name||``).split(`.`).pop()?.toLowerCase();if(![`woff2`,`woff`,`ttf`,`otf`].includes(t))throw Error(`Gunakan file font .woff2, .woff, .ttf, atau .otf.`);if(e.size>4194304)throw Error(`Ukuran font maksimal 4 MB.`);let n=await new Promise((t,n)=>{let r=new FileReader;r.onload=()=>t(r.result),r.onerror=n,r.readAsDataURL(e)}),r=e.name.replace(/\.[^.]+$/,``).replace(/[^a-zA-Z0-9\s_-]/g,``),i=le({id:j(`fnt`),jenis:`font`,nama:r||`Font Kustom`,koleksi:`Font Saya`,tag:[`font`,t],dataUrl:n,ukuran:e.size});return await y(`aset`,i),await $(),i}function bt(e){return new Set(O(`fav-pustaka-${e}`,[]))}function xt(e,t){let n=bt(e);return n.has(t)?n.delete(t):n.add(t),k(`fav-pustaka-${e}`,[...n]),n.has(t)}async function St(e=null){let t=await _(`brand`);if(!t.length)return null;if(e){let n=t.find(t=>t.id===e);if(n)return n}return t.find(e=>e.aktifBawaan)||t[0]}async function Ct({jenis:e,nama:t,konfigurasi:n}){let r={id:j(`pre`),jenis:e,nama:(t||`Preset Saya`).trim(),konfigurasi:n,dibuat:new Date().toISOString()};return await y(`presetPengguna`,r),r}async function wt(e=null){let t=await _(`presetPengguna`);return(e?t.filter(t=>t.jenis===e):t).sort((e,t)=>new Date(t.dibuat)-new Date(e.dibuat))}async function Tt(e){return b(`presetPengguna`,e)}function Et(e,t=48,n=`#E4572E`,r=`#2B2622`){return e?`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" width="${t}" height="${t}" style="color:${n}; stroke:${r};">${String(e.svg||``).replace(/^<svg[^>]*>/i,``).replace(/<\/svg>\s*$/i,``)}</svg>`:``}async function Dt({tabAwal:e=`ikon`,onPilihIkon:t,onPilihPola:n,onPilihPalet:r,onPilihFont:i}){let a=await o(),s=document.createElement(`div`);s.className=`modal-latar`;let c=e,l=``,u=`Semua`,d=()=>{let e=s.querySelector(`#pm-isi`);if(e){if(c===`ikon`){let n=(a.ikonStiker||[]).filter(e=>{let t=e.kategori||e.kelompok||`Umum`;return(!l||e.nama.toLowerCase().includes(l)||t.toLowerCase().includes(l))&&(u===`Semua`||t===u)});e.innerHTML=`
        <div style="display:flex; gap:0.4rem; flex-wrap:wrap; margin-bottom:0.6rem;">
          ${[`Semua`,...new Set((a.ikonStiker||[]).map(e=>e.kategori||e.kelompok||`Umum`))].map(e=>`<button type="button" class="chip ${u===e?`aktif`:``}" data-pm-grup="${e}">${e}</button>`).join(``)}
        </div>
        <div style="display:grid; grid-template-columns:repeat(auto-fill, minmax(76px, 1fr)); gap:0.4rem; max-height:310px; overflow-y:auto;">
          ${n.slice(0,120).map(e=>`
            <button type="button" class="btn btn-kecil" data-pm-ikon="${e.id}" style="flex-direction:column; padding:0.35rem; font-size:0.7rem;">
              ${Et(e,32,e.warnaDefault||`#E4572E`)}
              <span style="overflow:hidden; text-overflow:ellipsis; white-space:nowrap; max-width:68px;">${D(e.nama)}</span>
            </button>
          `).join(``)}
        </div>
      `,e.querySelectorAll(`[data-pm-grup]`).forEach(e=>{e.addEventListener(`click`,()=>{u=e.dataset.pmGrup,d()})}),e.querySelectorAll(`[data-pm-ikon]`).forEach(e=>{e.addEventListener(`click`,()=>{let n=(a.ikonStiker||[]).find(t=>t.id===e.dataset.pmIkon);n&&t&&t(n),f()})})}else c===`pola`?(e.innerHTML=`
        <div style="display:grid; grid-template-columns:repeat(auto-fill, minmax(120px, 1fr)); gap:0.5rem; max-height:330px; overflow-y:auto;">
          ${(a.polaLatar||[]).filter(e=>!l||e.nama.toLowerCase().includes(l)).map(e=>`
            <button type="button" class="btn btn-kecil" data-pm-pola="${e.id}" style="flex-direction:column; align-items:flex-start; text-align:left; font-size:0.75rem;">
              <div style="width:100%; height:40px; border-radius:6px; border:1px solid var(--warna-garis); background:linear-gradient(135deg, ${e.warnaDasar||e.warnaA||`#FBF6EC`}, ${e.warnaPola||e.warnaB||`#E4572E`});"></div>
              <span>${D(e.nama)}</span>
            </button>
          `).join(``)}
        </div>
      `,e.querySelectorAll(`[data-pm-pola]`).forEach(e=>{e.addEventListener(`click`,()=>{let t=(a.polaLatar||[]).find(t=>t.id===e.dataset.pmPola);t&&n&&n(t),f()})})):c===`palet`?(e.innerHTML=`
        <div style="display:grid; grid-template-columns:repeat(auto-fill, minmax(150px, 1fr)); gap:0.5rem; max-height:330px; overflow-y:auto;">
          ${(a.paletWarna||[]).filter(e=>!l||e.nama.toLowerCase().includes(l)).map(e=>{let t=Array.isArray(e.warna)?e.warna:Object.values(e.warna||{});return`
            <button type="button" class="btn btn-kecil" data-pm-palet="${e.id}" style="flex-direction:column; align-items:stretch; font-size:0.75rem;">
              <div style="display:flex; height:18px; border-radius:4px; overflow:hidden; border:1px solid var(--warna-garis);">
                ${t.map(e=>`<span style="flex:1; background:${e};"></span>`).join(``)}
              </div>
              <span>${D(e.nama)}</span>
            </button>
          `}).join(``)}
        </div>
      `,e.querySelectorAll(`[data-pm-palet]`).forEach(e=>{e.addEventListener(`click`,()=>{let t=(a.paletWarna||[]).find(t=>t.id===e.dataset.pmPalet);t&&r&&r(t),f()})})):(e.innerHTML=`
        <div style="display:grid; grid-template-columns:repeat(auto-fill, minmax(180px, 1fr)); gap:0.5rem; max-height:330px; overflow-y:auto;">
          ${(a.fontPustaka||[]).filter(e=>!l||e.nama.toLowerCase().includes(l)).map(e=>`
            <button type="button" class="btn btn-kecil" data-pm-font="${e.id}" style="flex-direction:column; align-items:flex-start; text-align:left;">
              <strong style="font-size:0.9rem;">${D(e.nama)}</strong>
              <span class="teks-sekunder" style="font-size:0.72rem;">${D(e.kategori||e.gaya||`Font`)}</span>
            </button>
          `).join(``)}
        </div>
      `,e.querySelectorAll(`[data-pm-font]`).forEach(e=>{e.addEventListener(`click`,()=>{let t=(a.fontPustaka||[]).find(t=>t.id===e.dataset.pmFont);t&&(vt(t.keluarga||t.nama,t),i&&i(t)),f()})}))}};s.innerHTML=`
    <div class="modal-kotak" style="max-width:740px;" role="dialog" aria-modal="true" aria-label="Pustaka Visual Bersama">
      <div class="modal-kepala">
        <h2>Pustaka Visual Bersama</h2>
        <button type="button" class="btn-ikon" data-tutup aria-label="Tutup">✕</button>
      </div>
      <div style="display:flex; gap:0.4rem; flex-wrap:wrap; margin-bottom:0.75rem;">
        <button type="button" class="chip ${c===`ikon`?`aktif`:``}" data-pm-tab="ikon">Ikon & Stiker (${a.ikonStiker?.length||0})</button>
        <button type="button" class="chip ${c===`pola`?`aktif`:``}" data-pm-tab="pola">Latar & Pola (${a.polaLatar?.length||0})</button>
        <button type="button" class="chip ${c===`palet`?`aktif`:``}" data-pm-tab="palet">Palet Warna (${a.paletWarna?.length||0})</button>
        <button type="button" class="chip ${c===`font`?`aktif`:``}" data-pm-tab="font">Font (${a.fontPustaka?.length||0})</button>
      </div>
      <input class="input" id="pm-cari" placeholder="Cari ikon, pola, palet, atau font..." style="margin-bottom:0.75rem;" />
      <div id="pm-isi"></div>
    </div>
  `;function f(){s.remove()}s.addEventListener(`click`,e=>{e.target===s&&f()}),s.querySelector(`[data-tutup]`).addEventListener(`click`,f),s.querySelector(`#pm-cari`).addEventListener(`input`,e=>{l=e.target.value.trim().toLowerCase(),d()}),s.querySelectorAll(`[data-pm-tab]`).forEach(e=>{e.addEventListener(`click`,()=>{c=e.dataset.pmTab,u=`Semua`,s.querySelectorAll(`[data-pm-tab]`).forEach(e=>e.classList.toggle(`aktif`,e.dataset.pmTab===c)),d()})}),document.body.appendChild(s),d()}function Ot(e,{jenis:t,ambilKonfig:n,terapkanKonfig:r}){e.innerHTML=`
    <div style="border-top:2px solid var(--warna-garis); padding-top:0.65rem; margin-top:0.5rem;">
      <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:0.4rem; margin-bottom:0.45rem;">
        <strong style="font-size:0.84rem;">⭐ Preset Saya (${D(t)})</strong>
        <div style="display:flex; gap:0.35rem; flex-wrap:wrap;">
          <button type="button" class="btn btn-kecil btn-sorot" data-pr-simpan>+ Simpan Preset</button>
          <label class="btn btn-kecil" style="cursor:pointer;">📥 Impor JSON<input type="file" accept=".json" hidden data-pr-impor /></label>
          <button type="button" class="btn btn-kecil" data-pr-ekspor>📤 Ekspor JSON</button>
        </div>
      </div>
      <div data-pr-daftar style="display:flex; gap:0.35rem; flex-wrap:wrap;"></div>
    </div>
  `;let i=async()=>{let n=await wt(t),a=e.querySelector(`[data-pr-daftar]`);n.length?(a.innerHTML=n.map(e=>`
      <span style="display:inline-flex; align-items:center; gap:0.2rem; border:1.5px solid var(--warna-garis); border-radius:8px; padding:0.15rem 0.4rem; background:var(--warna-permukaan-2); font-size:0.75rem;">
        <button type="button" class="btn-link" data-pr-pakai="${e.id}" style="background:none; border:none; cursor:pointer; font-weight:700; color:inherit;">${D(e.nama)}</button>
        <button type="button" data-pr-hapus="${e.id}" style="background:none; border:none; cursor:pointer; color:var(--warna-aksen);" aria-label="Hapus preset">✕</button>
      </span>
    `).join(``),a.querySelectorAll(`[data-pr-pakai]`).forEach(e=>{e.addEventListener(`click`,()=>{let t=n.find(t=>t.id===e.dataset.prPakai);t&&r&&(r(structuredClone(t.konfigurasi)),z(`Preset "${t.nama}" diterapkan.`))})}),a.querySelectorAll(`[data-pr-hapus]`).forEach(e=>{e.addEventListener(`click`,async()=>{await Tt(e.dataset.prHapus),i()})})):a.innerHTML=`<span class="teks-sekunder" style="font-size:0.76rem;">Belum ada preset tersimpan.</span>`};e.querySelector(`[data-pr-simpan]`).addEventListener(`click`,async()=>{await Ct({jenis:t,nama:`Preset ${t} ${new Date().toLocaleTimeString(`id-ID`,{hour:`2-digit`,minute:`2-digit`})}`,konfigurasi:n()}),z(`Preset disimpan ke IndexedDB!`,`sukses`),i()}),e.querySelector(`[data-pr-ekspor]`).addEventListener(`click`,async()=>{let e=await wt(t),n=new Blob([JSON.stringify(e,null,2)],{type:`application/json`}),r=URL.createObjectURL(n),i=document.createElement(`a`);i.href=r,i.download=`preset-${t}.json`,i.click(),setTimeout(()=>URL.revokeObjectURL(r),1e3)}),e.querySelector(`[data-pr-impor]`).addEventListener(`change`,async e=>{let n=e.target.files?.[0];if(n)try{let e=JSON.parse(await n.text()),r=Array.isArray(e)?e:[e];for(let e of r)e?.konfigurasi&&await Ct({jenis:t,nama:e.nama||`Preset Impor`,konfigurasi:e.konfigurasi});z(`Preset diimpor!`,`sukses`),i()}catch{z(`File preset JSON tidak sah.`,`galat`)}}),i()}async function kt(){_t();let e=O(`tema`,null);e&&H(e),X(),window.addEventListener(`error`,e=>{E(`window.error`,e.error||e.message)}),window.addEventListener(`unhandledrejection`,e=>{E(`promise.rejection`,e.reason)}),window.addEventListener(`keydown`,e=>{(e.ctrlKey||e.metaKey)&&e.key.toLowerCase()===`k`&&(e.preventDefault(),De())});let t=document.getElementById(`konten-utama`);t&&(t.innerHTML=`
      <div class="grid-3" aria-busy="true" aria-label="Memuat studio Kanvas Cerita">
        <div class="skeleton"></div>
        <div class="skeleton"></div>
        <div class="skeleton"></div>
      </div>
    `);try{await a(),$().catch(()=>{})}catch(e){console.error(`Gagal memuat data awal:`,e),E(`boot.data`,e),t&&(t.innerHTML=`
        <div class="keadaan-kosong">
          <h2>Gagal memuat data lokal</h2>
          <p class="teks-sekunder">Pastikan aplikasi dibuka lewat server HTTP (misalnya <code>npm run dev</code> atau <code>npx serve</code>).</p>
        </div>
      `);return}let n=O(`pengingat-cadang`,!0)!==!1,r=O(`terakhir-cadang`,null);n&&r&&(Date.now()-new Date(r).getTime())/864e5>7&&setTimeout(()=>{z(`Pengingat mingguan: Unduh cadangan proyek .zip di menu Impor/Ekspor Proyek.`,`info`)},2500),`serviceWorker`in navigator&&navigator.serviceWorker.register(`/sw.js`).catch(()=>{}),Fe()}export{kt as bootStudio,b as $,ve as A,le as B,xe as C,we as D,Te as E,ue as F,oe as G,L as H,me as I,re as J,se as K,de as L,P as M,M as N,_e as O,I as P,D as Q,ge as R,R as S,Ce as T,fe as U,pe as V,ae as W,_ as X,v as Y,O as Z,K as _,Ot as a,k as at,V as b,yt as c,o as ct,tt as d,S as et,et as f,J as g,ze as h,$ as i,y as it,j,F as k,ut as l,Be as m,bt as n,ne as nt,vt as o,s as ot,Ve as p,ie as q,Dt as r,w as rt,xt as s,i as st,St as t,C as tt,dt as u,Ee as v,Se as w,z as x,B as y,N as z};