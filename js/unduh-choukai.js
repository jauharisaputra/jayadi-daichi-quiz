/* Daftar bahan Mini Choukai (PDF soal + audio) untuk diunduh siswa.
   Halaman mana pun: <div data-unduh="n4-23-26"></div> (satu bab) atau
   <div data-unduh-daftar="n4"></div> (semua bab satu level), lalu muat berkas ini.
   Menambah audio: taruh mp3 di mini_choukai/<bab>/ lalu isi `audio` di DATA. */
(function(){
'use strict';
const pad=n=>String(n).padStart(2,'0');
const D='mini_choukai/';
/* rangkaian 01.mp3, 02.mp3, ... dengan judulnya */
const urut=(bab,judul)=>judul.map((t,i)=>({url:D+bab+'/'+pad(i+1)+'.mp3',judul:t,no:i+1}));
/* berkas tanpa judul di Drive: '' menjadi "Audio 3" */
const satu=(url)=>[{url,judul:'Semua soal dalam satu audio'}];
const DATA=[
{id:'n5-1-4',level:'n5',bab:'1-4',mb:9,kuis:'minichoukain5bab1-4.html',audio:satu(D+'Audio 1-4.mp3')},
{id:'n5-5-8',level:'n5',bab:'5-8',mb:28,kuis:'minichoukain5bab5-8.html',audio:satu(D+'Audio 5-8.mp3')},
{id:'n5-9-12',level:'n5',bab:'9-12',audio:[]},
{id:'n5-13-16',level:'n5',bab:'13-16',audio:[]},
{id:'n5-17-20',level:'n5',bab:'17-20',audio:[]},
{id:'n5-21-22',level:'n5',bab:'21-22',audio:[]},
{id:'n4-23-26',level:'n4',bab:'23-26',mb:12,audio:urut('23-26',['～なります','～と','','～てきます','可能形','','～ようになります','','～ので','～か','～かどうか','～とき','','～なければなりません'])},
{id:'n4-27-30',level:'n4',bab:'27-30',mb:43,kuis:'minichoukain4bab27-30.html',audio:urut('27-30',["Keadaan pegawai dan penyebabnya","Alasan kegiatan siswa","Masalah dan cara mengatasinya","Tempat belajar di Jepang","Nasihat guru","Kehidupan seorang kakek","Peringatan dari teman","Mengapa Santos segera pulang?","Menukar barang di toko","Kartu pos yang dibicarakan","Berita dan pengumuman","Informasi dari teman","Alasan perusahaan memilih","Rencana ke pameran","Rencana mulai bulan depan","Memilih judul berita"])},
{id:'n4-31-34',level:'n4',bab:'31-34',mb:59,kuis:'minichoukain4bab31-34.html',zip:D+'31-34/audio.zip',audio:urut('31-34',["Ruang upacara teh tempat Klara","Masalah di asrama dan caranya","Persiapan lomba pidato","Apa yang dilakukan robot Aimo","Keadaan Hayashi dan rencananya","Acara TV yang lebih baik","Wajah aktris setelah dirias","Persiapan menghadapi gempa","Yang dilakukan Chin","Kekhawatiran dan tindakannya","Saran untuk Schmidt di rumah sakit","Aturan baru di IMC","Arti peribahasa","Rumah yang disewa dan harganya","Kyoto bersama pemandu sukarela","Tempat yang dikunjungi Miller","Masa depan Jepang","Mengapa Thawaphon hebat?","Rencana Miller berikutnya","Kesalahan kecil Ed","Rencana masa depan Kawada","Tugas para pegawai jasa serba ada","Yang dilakukan Chin kemarin","Catatan tentang Jepang"])},
{id:'n4-35-38',level:'n4',bab:'35-38',mb:20,audio:urut('35-38',['～ように','～ようにしています','～のに（～ために）','','～やすいです、～にくいです','','受身形','','','','～そうです（予想）','','','～ところ','','～てみます','','命令形、禁止形、～という意味です、～と言っています','',''])},
{id:'n4-39-42',level:'n4',bab:'39-42',mb:16,audio:urut('39-42',['～ようです','～のに','','～たばかり','使役形','','','','尊敬語','','','','','謙譲語','','',''])}
];

const gaya=`.uc{margin:12px 0;border:1px solid #dedbec;border-radius:16px;background:#fff;color:#242039;font:16px/1.5 system-ui,sans-serif;text-align:left}
.uc>summary{cursor:pointer;padding:14px 16px;font-weight:700}
.uc-isi{padding:0 16px 16px}
.uc a.uc-b,.uc button.uc-b{display:block;width:100%;box-sizing:border-box;margin:8px 0;padding:12px;border:0;border-radius:11px;background:#5435ae;color:#fff;font:650 16px/1.4 system-ui,sans-serif;text-align:center;text-decoration:none;cursor:pointer}
.uc .uc-b.uc-2{background:#ede9fa;color:#442d86}.uc .uc-b:disabled{opacity:.6;cursor:default}
.uc-g{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:6px;margin-top:10px}
.uc-g a{padding:10px;border-radius:11px;background:#f4f2fb;color:#372965;font-size:14px;font-weight:650;text-decoration:none;overflow-wrap:anywhere}
.uc p{margin:8px 0;font-size:14px;color:#58526f}.uc p a{color:#5536a5;font-weight:650}
.uc a:focus-visible,.uc button:focus-visible,.uc summary:focus-visible{outline:3px solid #efaa3f}
@media(max-width:570px){.uc-g{grid-template-columns:1fr}}`;

function el(tag,kelas,teks){const e=document.createElement(tag);if(kelas)e.className=kelas;if(teks)e.textContent=teks;return e}
const bersih=s=>s.replace(/[\\/:*?"<>|]/g,'');
const namaBab=g=>'Mini Choukai '+g.level.toUpperCase()+' Bab '+g.bab;
const namaAudio=(g,a)=>a.no?pad(a.no)+(a.judul?' - '+bersih(a.judul):'')+'.mp3':namaBab(g)+'.mp3';

/* ZIP dirakit di HP siswa dari mp3 yang sama, jadi audio tidak disimpan dua kali di web. */
const TABEL=(()=>{const t=new Uint32Array(256);for(let n=0;n<256;n++){let c=n;for(let k=0;k<8;k++)c=c&1?0xEDB88320^(c>>>1):c>>>1;t[n]=c>>>0}return t})();
function crc32(b){let c=0xFFFFFFFF;for(let i=0;i<b.length;i++)c=TABEL[(c^b[i])&255]^(c>>>8);return(c^0xFFFFFFFF)>>>0}
function buatZip(berkas){
 const bagian=[],pusat=[];let posisi=0,ukuranPusat=0;
 for(const {nama,isi} of berkas){
  const n=new TextEncoder().encode(nama),crc=crc32(isi);
  const umum=v=>{ /* bagian kepala yang sama di kedua catatan */
   v.setUint16(0,20,true);v.setUint16(2,0x0800,true);v.setUint16(4,0,true);v.setUint16(6,0,true);v.setUint16(8,0x5C21,true);
   v.setUint32(10,crc,true);v.setUint32(14,isi.length,true);v.setUint32(18,isi.length,true);v.setUint16(22,n.length,true)};
  const a=new ArrayBuffer(30),va=new DataView(a);va.setUint32(0,0x04034b50,true);umum(new DataView(a,4));
  const c=new ArrayBuffer(46),vc=new DataView(c);vc.setUint32(0,0x02014b50,true);vc.setUint16(4,20,true);umum(new DataView(c,6));vc.setUint32(42,posisi,true);
  bagian.push(a,n,isi);pusat.push(c,n);posisi+=30+n.length+isi.length;ukuranPusat+=46+n.length;
 }
 const z=new ArrayBuffer(22),v=new DataView(z);v.setUint32(0,0x06054b50,true);v.setUint16(8,berkas.length,true);v.setUint16(10,berkas.length,true);v.setUint32(12,ukuranPusat,true);v.setUint32(16,posisi,true);
 return new Blob([...bagian,...pusat,z],{type:'application/zip'});
}
async function unduhZip(g,tombol,pesan){
 const label=tombol.textContent;tombol.disabled=true;pesan.textContent='';
 try{
  const berkas=[];
  for(const a of g.audio){
   tombol.textContent='Mengambil audio '+(berkas.length+1)+' dari '+g.audio.length+'…';
   const r=await fetch(a.url);if(!r.ok)throw Error(r.status);
   berkas.push({nama:namaAudio(g,a),isi:new Uint8Array(await r.arrayBuffer())});
  }
  const url=URL.createObjectURL(buatZip(berkas)),l=el('a');
  l.href=url;l.download=namaBab(g)+' - audio.zip';document.body.append(l);l.click();l.remove();
  setTimeout(()=>URL.revokeObjectURL(url),60000);
  pesan.textContent='ZIP siap. Lihat folder unduhan di HP-mu.';
 }catch{pesan.textContent='ZIP belum berhasil dibuat. Periksa koneksi lalu coba lagi, atau unduh audionya satu per satu.'}
 finally{tombol.disabled=false;tombol.textContent=label}
}

function kotak(g,judul,tautKuis){
 const d=el('details','uc');d.id=g.id;d.append(el('summary','',judul));
 const isi=el('div','uc-isi');d.append(isi);
 const pdf=el('a','uc-b','⬇ PDF soal');pdf.href=D+g.bab+'/soal.pdf';pdf.download=namaBab(g)+' - soal.pdf';isi.append(pdf);
 if(!g.audio.length)isi.append(el('p','','Audio menyusul.'));
 else if(g.audio.length===1){const a=el('a','uc-b uc-2','⬇ Audio ('+g.mb+' MB)');a.href=g.audio[0].url;a.download=namaAudio(g,g.audio[0]);isi.append(a)}
 else{
  const label='⬇ Semua audio dalam satu ZIP ('+g.mb+' MB)';
  if(g.zip){const z=el('a','uc-b uc-2',label);z.href=g.zip;z.download=namaBab(g)+' - audio.zip';isi.append(z)}
  else{const z=el('button','uc-b uc-2',label),p=el('p');z.type='button';p.setAttribute('role','status');z.onclick=()=>unduhZip(g,z,p);isi.append(z,p)}
  isi.append(el('p','','Atau unduh satu per satu:'));
  const grid=el('div','uc-g');isi.append(grid);
  for(const a of g.audio){const l=el('a','','⬇ '+pad(a.no)+' · '+(a.judul||'Audio '+a.no));l.href=a.url;l.download=namaAudio(g,a);grid.append(l)}
 }
 if(tautKuis&&g.kuis){const p=el('p'),l=el('a','','Kerjakan kuisnya →');l.href=g.kuis;p.append(l);isi.append(p)}
 return d;
}

const s=el('style');s.textContent=gaya;document.head.append(s);
document.querySelectorAll('[data-unduh]').forEach(w=>{const g=DATA.find(x=>x.id===w.dataset.unduh);if(g)w.append(kotak(g,'⬇ Unduh PDF soal & audio',false))});
document.querySelectorAll('[data-unduh-daftar]').forEach(w=>DATA.filter(x=>x.level===w.dataset.unduhDaftar).forEach(g=>w.append(kotak(g,'Bab '+g.bab,true))));
/* unduh-choukai.html#n4-23-26 langsung membuka babnya */
function buka(){const e=document.getElementById(location.hash.slice(1));if(e){if(e.classList.contains('uc'))e.open=true;e.scrollIntoView()}}
if(document.querySelector('[data-unduh-daftar]')){addEventListener('hashchange',buka);buka()}
})();
