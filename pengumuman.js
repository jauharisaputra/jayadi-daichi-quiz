(() => {
'use strict';
const $ = id => document.getElementById('jn-'+id);
const editor = $('editor'), open = $('open');
const menus = {
 'daftar-ujian.html':'Daftar Ujian JFT & SSW','lapor-jft.html':'Lapor Hasil JFT',
 'rapor-siswa.html':'Rapor Siswa','progres-saya.html':'Progres Saya',
 'pengajuan-cuti.html':'Ajukan Cuti','daftar-cuti.html':'Daftar Cuti',
 'kaiwa-kelas.html':'Kaiwa Kelas','#to-paket':'Try Out J.TEST','#to-jft':'Try Out JFT'
};
for(let n=1;n<=42;n++){
 menus['belajar_bab'+n+'.html']='Materi Bab '+n;
 menus['bab'+n+'.html']='Kuis Bab '+n;
 if(n>=29&&n<=31) menus['worksheet-'+n+'.html']='Worksheet Bab '+n;
}
for(const range of ['1-4','5-8','9-12','13-16','17-20','21-22','23-26','27-30','31-34','35-38','39-42']){
 const n5=parseInt(range)<23;
 menus[(n5?'fukushuu-':'fukushuubab')+range+'.html']='Fukushuu '+range;
 if(['1-4','5-8','27-30','31-34'].includes(range)) menus['minichoukain'+(n5?5:4)+'bab'+range+'.html']='Mini Choukai '+range;
}
function external(s){
 try { const u=new URL(s); if(u.protocol==='https:' && !u.username && !u.password && u.hostname.includes('.')) return u; } catch{}
}
const today=()=>new Date(Date.now()+7*3600000).toISOString().slice(0,10);
const modal=document.createElement('dialog');
modal.id='jn-dialog';
modal.setAttribute('aria-labelledby','jn-title');
modal.innerHTML=`<style>
#jn-dialog,.jn-bar,#jn-editor{font:16px/1.55 system-ui,sans-serif;color:#172944;text-align:left}
#jn-dialog{margin:auto;padding:0;border:0;border-radius:20px;width:min(94vw,570px);max-width:96vw;max-height:90vh;max-height:90dvh;box-shadow:0 20px 90px #09182e50;background:white}
#jn-dialog[open]{display:flex;flex-direction:column}
#jn-dialog::backdrop{background:#0c1b33aa}
body:has(#jn-dialog[open]){overflow:hidden}
#jn-dialog header{padding:16px 20px;background:#142844;color:white;border-top:5px solid #ffab32}
#jn-dialog small{color:#ffc467;letter-spacing:2px;font-size:11px;font-weight:800}
#jn-title{font:700 21px/1.3 system-ui;margin:4px 0 0;color:white;overflow-wrap:anywhere}
#jn-close{float:right;background:#ffffff22;color:white;border:0;border-radius:50%;font-size:24px;width:40px;height:40px;cursor:pointer}
#jn-copy{padding:18px 20px;overflow:auto;overscroll-behavior:contain;white-space:pre-line;overflow-wrap:anywhere}
#jn-copy p{margin:0 0 16px;color:#243952;font:inherit}
#jn-copy p:first-child{background:#fff5df;padding:12px;border-radius:10px}
#jn-actions{padding:12px 18px;display:grid;gap:8px;border-top:1px solid #dde4ed;overflow:auto;flex-shrink:0;max-height:32dvh}
#jn-actions a,#jn-actions button,#jn-editor button,#jn-edit{background:#116750;color:white;font:700 15px/1.4 system-ui;text-decoration:none;text-align:center;padding:11px;border-radius:10px;border:none;cursor:pointer;overflow-wrap:anywhere}
#jn-actions a[target]{background:#edf3fa;color:#214472;font-size:14px}
#jn-actions #jn-next{background:#fff5df;color:#663b00;border:1px solid #f5c778}
.jn-bar:not([hidden]){display:block;margin:16px auto;width:min(92%,900px);background:#fff5df;border:1px solid #f5c778;padding:14px;border-radius:12px;cursor:pointer;font-weight:bold}
.jn-bar:not([hidden])+.jn-bar:not([hidden]){margin-top:-6px}
#jn-editor label{display:block;margin:12px 0;font-weight:bold}
#jn-editor :is(textarea,select,input){box-sizing:border-box;display:block;width:100%;font:16px/1.45 system-ui;padding:9px;border:1px solid #a9b8ca;border-radius:8px;background:white;color:#172944}
#jn-editor button{margin:5px 3px 5px 0}
#jn-editor p{margin:10px 0;font-size:14px}
</style><header><button id="jn-close" aria-label="Tutup pengumuman" autofocus>×</button><small>JNLC　/　PENGUMUMAN</small><h2 id="jn-title"></h2></header><div id="jn-copy" tabindex="0"></div><div id="jn-actions"></div>`;
document.body.append(modal);
$('close').onclick=()=>modal.close();
function show(d,rest=[]){
 $('title').textContent=d.title;
 $('copy').replaceChildren();
 for(const block of d.body.split(/\n\s*\n/)){
   const p=document.createElement('p'), lines=block.split('\n');
   if(lines.length>1 && lines[0].length<50 && !/^\d|^•/.test(lines[0])){
     const b=document.createElement('strong');b.textContent=lines.shift();p.append(b,'\n');
   }
   p.append(lines.join('\n'));$('copy').append(p);
 }
 const actions=$('actions'); actions.replaceChildren();
 function link(href,label,out){
   const a=document.createElement('a');a.textContent=label;a.href=href;
   if(out||editor){a.target='_blank';a.rel='noopener noreferrer';}
   a.onclick=()=>{modal.close();if(!out&&href.startsWith('#')&&!editor)document.querySelector(href).parentElement.open=true;};
   actions.append(a);
 }
 if(Object.hasOwn(menus,d.target))link(editor&&d.target.startsWith('#')?'index.html'+d.target:d.target,menus[d.target]+' →');
 const u=external(d.url);
 if(u)link(u.href,(d.label||'Buka tautan')+' ↗ '+u.hostname,true);
 if(rest.length){
   const b=document.createElement('button');b.type='button';b.id='jn-next';
   b.textContent='Pengumuman berikutnya: '+rest[0].title+' →';
   b.onclick=()=>show(rest[0],rest.slice(1));
   actions.append(b);
 }
 if(!modal.open)modal.showModal();$('copy').scrollTop=0;
}
const read=()=>fetch('pengumuman.json',{cache:'no-store'}).then(r=>{if(!r.ok)throw Error();return r.json()});
// pengumuman.json may hold one announcement (old form) or a list; the first one shown first.
const list=d=>(Array.isArray(d)?d:[d]).filter(x=>x&&typeof x==='object'&&!Array.isArray(x));
const live=x=>x.title&&x.body&&!(x.until&&today()>x.until);
if(open){
 const section=Object.keys(menus).includes(location.hash)&&location.hash?document.querySelector(location.hash):null;
 if(section)section.parentElement.open=true;
 open.classList.add('jn-bar');
 const bars=[open];
 async function refresh(){
  try{
   const all=list(await read()).filter(live);
   for(const b of bars.splice(1))b.remove();
   open.hidden=true;
   if(!all.length)return;
   let prev=open;
   all.forEach((d,i)=>{
    const b=i?document.createElement('button'):open;
    if(i){b.type='button';b.className='jn-bar';prev.after(b);bars.push(b);prev=b;}
    b.hidden=false;b.textContent='📢  '+d.title+'  ·  Baca kembali';
    b.onclick=()=>show(d);
   });
   show(all[0],all.slice(1));
  }catch{ /* The rest of the homepage works offline. */ }
 }
 refresh();window.addEventListener('pageshow',e=>{if(e.persisted){modal.close();refresh()}});
 return;
}
if(!editor)return;
editor.insertAdjacentHTML('beforeend',`
<p>Tempel pesan untuk membuat draf secara otomatis di perangkat ini. Periksa tanggal, isi dan tujuan sebelum membagikan. Jangan sertakan data pribadi.</p>
<label>Pesan asli<textarea id="jn-source" rows="5" autocomplete="off" placeholder="Tempel pesan akademik di sini…"></textarea></label>
<label>Pengumuman yang diedit<select id="jn-pick"><option value="-1">➕ Pengumuman baru (tampil paling atas)</option></select></label>
<button id="jn-load">Muat versi terbit</button>
<label>Judul siswa<input id="jn-heading" maxlength="100"></label>
<label>Isi untuk siswa<textarea id="jn-body" rows="10"></textarea></label>
<label>Menu JNLC<select id="jn-target"><option value="">Tanpa menu</option></select></label>
<label>Tautan tambahan (HTTPS)<input type="url" id="jn-url" placeholder="https://…"></label>
<label>Nama tautan<input id="jn-label" maxlength="60"></label>
<label>Tampil sampai akhir hari (WIB, opsional)<input type="date" id="jn-until"></label>
<button id="jn-preview">Pratinjau siswa</button>
<button id="jn-share">Salin untuk terbit</button>
<button id="jn-off" style="background:#87312a">Siapkan penonaktifan</button>
<p role="status" id="jn-status"></p>
<div hidden id="jn-publish"><p>Hasil salinan sudah memuat semua pengumuman yang masih aktif. Ganti seluruh isi pengumuman.json di GitHub dengan hasil salinan, lalu pilih Commit changes ke main. Hanya pengelola repositori yang bisa menyimpan. Tunggu situs diperbarui.</p>
<textarea id="jn-data" readonly rows="3" aria-label="Data untuk GitHub"></textarea><br>
<a href="https://github.com/jauharisaputra/jayadi-daichi-quiz/edit/main/pengumuman.json" target="_blank" rel="noopener" id="jn-edit">Buka editor GitHub ↗</a></div>`);
for(const [v,k] of Object.entries(menus))$('target').add(new Option(k,v));
const status=s=>$('status').textContent=s;
function fill(d){
 $('heading').value=d.title||'';
 for(const key of ['body','target','url','label','until'])$(key).value=d[key]||'';
 $('publish').hidden=true;
}
function suggest(s){
 const n=(s.match(/bab\s*(\d+)/i)||[])[1];
 if(/lapor.*hasil.*jft|hasil.*jft.*lapor/i.test(s))return 'lapor-jft.html';
 if(/jft|ssw|prometric/i.test(s)&&/daftar|registrasi|reservasi/i.test(s))return 'daftar-ujian.html';
 if(/cuti/i.test(s))return /daftar cuti|status cuti/i.test(s)?'daftar-cuti.html':'pengajuan-cuti.html';
 if(/rapor/i.test(s))return 'rapor-siswa.html';
 if(/progres/i.test(s))return 'progres-saya.html';
 if(/kaiwa/i.test(s))return 'kaiwa-kelas.html';
 if(/choukai|fukush[u]+/i.test(s)&&n)return Object.keys(menus).find(k=>k.startsWith(/choukai/i.test(s)?'minichoukai':'fukushuu')&&new RegExp('(?:bab|-)'+n+'-').test(k))||'';
 if(n)return (/worksheet/i.test(s)?'worksheet-':/kuis|quiz/i.test(s)?'bab':'belajar_bab')+n+'.html';
 if(/\bto\b|try out/i.test(s))return /jft/i.test(s)?'#to-jft':'#to-paket';
 return '';
}
function draft(raw){
 const s=raw.replace(/[*_~]/g,' ').replace(/[ \t]+/g,' ').trim();
 const suggestion=suggest(s);
 const target=Object.hasOwn(menus,suggestion)?suggestion:'';
 const url=(raw.match(/https:\/\/[^\s*<>]+/i)||[''])[0].replace(/[.,)]+$/,'');
 if(target==='daftar-ujian.html'&&/terakhir data dari sensei/i.test(s)&&/dana bantuan/i.test(s)&&/setelah to n4/i.test(s)){
  const date='(\\d{1,2} [A-Za-z]+ \\d{4})';
  const deadline=(s.match(new RegExp('terakhir data dari sensei[^\\d]*'+date,'i'))||[])[1];
  const start=(s.match(new RegExp('pendaftaran jft[^\\d]*'+date,'i'))||[])[1];
  const period=(s.match(/periode ujian ([a-z]+\s*[-–]\s*[a-z]+ \d{4})/i)||[])[1];
  const locations=s.split('\n').filter(x=>/ssw (manufaktu|konstruksi).*->/i.test(x)).map(x=>x.replace(/manufaktu r/i,'Manufaktur').replace('->','—')).join('\n');
  return {title:'Pendaftaran JFT dan SSW',target,url:url||'https://www.prometric-jp.com/id/ssw/',label:url?'Informasi tambahan':'Portal Prometric',body:[
   'Konnichiwa, teman-teman! Segera serahkan data ke sensei.'+(deadline?' Batas pengiriman data oleh sensei adalah '+deadline+'.':'')+(start?' Reservasi JFT dibuka '+start+(period?' untuk periode '+period:'')+'.':''),
   'JFT — Lulus N4 atau mendapat izin sensei berdasarkan penilaian selama kelas. Pilih tanggal ujian setelah TO N4.',
   /ssw/i.test(s)&&'SSW — Wajib lulus N4 dan sudah mengikuti kelas SSW. Jika sedang menyelesaikan kelas SSW, minta rekomendasi sensei.',
   /nunggak|tunggakan/i.test(s)&&'Pastikan tidak ada tunggakan cicilan agar bisa didaftarkan.',
   'Dana Bantuan — Hubungi sensei sebelum mengisi formulir. Jika belum punya akun, jangan buat sendiri. Minta sensei mengosongkan bagian akun dan mencatat “Dana Bantuan”. Jika sudah punya akun, beri tahu sensei.',
   'Peserta reguler, buat akun Prometric sendiri dengan bimbingan sensei jika belum punya. Registrasikan KTP dan cocokkan nama hingga spasi, titik, dan tanda petik. Siapkan foto KTP, lokasi dan tanggal ujian. Isi formulir JNLC.',
   /batch sebelumnya/i.test(s)&&'Jika belum terdaftar pada batch lalu, ajukan kembali dengan catatan “Pendaftaran dari batch sebelumnya”.',
   locations&&'Lokasi SSW\n'+locations,
   'Setelah reservasi, cek akun Prometric dan email. Perhatikan batas perubahan jadwal di Prometric. Segera laporkan perubahan jadwal JFT ke sensei untuk penyesuaian kelas pemantapan.'
  ].filter(Boolean).join('\n\n')};
 }
 const body=s.replace(/(?:mohon |tolong |harap )?(?:di)?(?:himbau|imbau)(?: kepada)? (?:semua )?siswa agar/gi,'Silakan').split(/\n+|(?<=[.!?])\s+/).map(t=>t.trim()).filter(t=>t&&!/admin|pengajuan dana|khusus sensei|googlesite|rekap|input data|^konnichiwa[!,. ]*$/i.test(t)).map(t=>t
 .replace(/https:\/\/\S+|(?:\+?62|0)\d[\d .-]{7,}\d/g,'')
 .replace(/^(?:mohon |tolong |harap )?(?:kepada )?(?:(?:para|semua|setiap) )?sensei[,: ]*(?:untuk )?(?:mohon |tolong |harap )?(?:mengarahkan|arahkan|mengingatkan|ingatkan|mengimbau|menghimbau|himbau|sampaikan|informasikan|memberitahu|meminta|minta)(?: kepada)?\s*/i,'')
 .replace(/^(?:mohon |tolong |harap )?(?:arahkan|ingatkan|sampaikan|informasikan)(?: kepada)? /i,'')
 .replace(/^(?:(?:semua|para|setiap) )?siswa(?:-siswi)?(?: agar| untuk| diminta| diharapkan)?\s+/i,'Silakan ')
 .replace(/Silakan (?:untuk |agar |silakan )/i,'Silakan ').replace(/\bsiswa\b/gi,'kalian').trim()).filter(t=>t&&!/^(mohon |harap |tolong )?(para |setiap )?sensei\b/i.test(t)).join('\n');
 return {title:menus[target]||'Informasi untuk siswa',body:body?'Konnichiwa, teman-teman!\n\n'+body:'',target,url};
}
editor.oninput=e=>{
 $('publish').hidden=true;status('');
 if(e.target===$('source')){
  fill(e.target.value.trim()?draft(e.target.value):{});
  status('Draf berdasarkan pola bahasa. Cek instruksi yang terlewat, data internal dan tujuan tautan.');
 }
};
// Published announcements; the editor changes one of them and keeps the rest.
let published=null;
const pickIndex=()=>Number($('pick').value);
async function load(show){
 const keep=pickIndex();
 published=list(await read()).filter(x=>x.title||x.body);
 const pick=$('pick');
 while(pick.options.length>1)pick.remove(1);
 published.forEach((x,i)=>pick.add(new Option((i+1)+'. '+(x.title||'(tanpa judul)')+(x.until?' · sampai '+x.until:'')+(live(x)?'':' · sudah berakhir'),i)));
 // A pasted message starts a new announcement unless an existing one is picked.
 pick.value=show&&keep<0&&published.length?0:keep<published.length?keep:-1;
 if(show)fill(published[pickIndex()]||{});
}
$('pick').onchange=()=>{fill(published&&published[pickIndex()]||{});$('source').value='';status('')};
$('load').onclick=async()=>{try{await load(true);$('source').value='';status('Versi situs dimuat: '+published.length+' pengumuman.')}catch{status('Gagal memuat versi situs.')}};
load().catch(()=>{});
function current(){
 const d={title:$('heading').value.trim()};
 for(const k of ['body','target','url','label','until'])d[k]=$(k).value.trim();
 if(/(?:\+62|08)\d[\d .-]{7,}\d|[\w.+-]+@[\w.-]+\.[a-z]{2,}/i.test(d.title+' '+d.body))status('Hapus kontak pribadi sebelum menerbitkan.');
 else if(!d.title||!d.body)status('Lengkapi judul dan isi.');
 else if(d.url&&!external(d.url))status('Gunakan tautan HTTPS yang valid.');
 else if(d.until&&d.until<today())status('Tanggal akhir sudah lewat.');
 else return d;
}
$('preview').onclick=()=>{const d=current();if(d)show(d)};
async function prepare(items,ask){
 if(!items)return;
 if(ask&&!confirm('Sudah memeriksa isi dan tujuan tautan? Hanya versi siswa ini yang akan disalin untuk situs publik.'))return;
 $('data').value=JSON.stringify(items,null,2);$('publish').hidden=false;
 try{await navigator.clipboard.writeText($('data').value);status('Disalin. Selesaikan di GitHub agar perubahan tampil untuk semua siswa.')}
 catch{$('data').select();status('Salin teks yang dipilih lalu buka GitHub.')}
}
function others(){
 if(!published){status('Muat versi terbit dulu agar pengumuman lain tidak terhapus.');return}
 const i=pickIndex();
 return {i,rest:published.filter((x,j)=>j!==i)};
}
$('share').onclick=()=>{
 const d=current(),o=d&&others();if(!o)return;
 const items=(o.i<0?[d,...o.rest]:published.map((x,j)=>j===o.i?d:x)).filter(live);
 prepare(items,true);
};
$('off').onclick=()=>{
 const o=others();if(!o)return;
 if(o.i<0){status('Pilih pengumuman terbit yang akan dinonaktifkan.');return}
 prepare(o.rest.filter(live),false);
};
})();
