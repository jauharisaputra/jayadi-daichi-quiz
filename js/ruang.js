(()=>{
'use strict';
const api='https://script.google.com/macros/s/AKfycbzeCPj_cxKQuxZnZKV-r9MuaSobS7zHb5ypyLpB56WLS2V9_VWpebROziZ2ik48-zJH/exec', el=id=>document.getElementById(id), msg=el('msg'),
  id=location.pathname.split('/').pop().replace(/\.html$/,''), key='jnlc.ujian.v1';
const wib=n=>new Date(n+25200000).toISOString().slice(0,16);
const format=n=>new Date(n).toLocaleString('id-ID',{dateStyle:'medium',timeStyle:'short',timeZone:'Asia/Jakarta'});
const show=(state,j)=>{el('state').textContent=state;el('range').textContent=j?format(j.start)+' – '+format(j.end)+' WIB':'Belum ada jadwal dari Sensei.'};
let user={},busy=false,handle;
async function call(op,args={}){
 const r=await fetch(api,{method:'POST',body:JSON.stringify({action:'ruangJNLC',op,id,handle,...user,...args}),signal:AbortSignal.timeout(50000),cache:'no-store'});
 if(!r.ok)throw Error('Server tidak tersedia.');
 const d=await r.json();
 if(d.expired){clear();if(el('login')){el('login').hidden=false;el('student').hidden=true}}
 if(!d.ok)throw Error(d.error||'Periksa akses Anda.');
 return d;
}
function run(f){return async e=>{
 e?.preventDefault();if(busy)return;busy=true;msg.textContent='Memproses…';
 const nodes=[...document.querySelectorAll('button,select,input')];nodes.forEach(n=>n.disabled=true);
 try{await f();msg.textContent=''}catch(x){msg.textContent=x.message||'Periksa koneksi lalu coba lagi.'}
 finally{nodes.forEach(n=>n.disabled=false);busy=false}
}}
function clear(){for(const store of [sessionStorage,localStorage])store.removeItem(key)}
if(el('teacher')){
 let pin='',rev='';
 const args=()=>({pin,key:el('kelas').value,id:el('paket').value});
 async function update(op='jadwal',extra={}){
  el('save').hidden=el('cancel').hidden=true;show('Memuat…',null);
  const {j}=await call(op,{...args(),...extra});rev=j?.rev||'';
  show(j?'Terjadwal':'Terkunci',j);el('start').value=j?wib(j.start):'';el('end').value=j?wib(j.end):'';
  el('baru').checked=false;el('save').hidden=false;el('cancel').hidden=!j;
 }
 el('teacher').onsubmit=run(async()=>{
  pin=el('pin').value.trim();el('pin').value='';
  const {kelas}=await call('kelas',args());
  if(!kelas.length)throw Error('Tidak ada kelas aktif untuk PIN ini.');
  el('kelas').replaceChildren(...kelas.map(k=>new Option(k.label,k.key)));
  el('teacher').hidden=true;el('manage').hidden=false;await update()
 });
 el('kelas').onchange=el('paket').onchange=run(()=>update());
 el('save').onclick=run(async()=>{
  const time=k=>Date.parse(el(k).value+':00+07:00'),start=time('start'),end=time('end'),baru=el('baru').checked;
  if(!(end>start))throw Error('Waktu tutup harus setelah waktu buka.');
  if(baru&&!confirm('Beri kesempatan baru kepada seluruh kelas?'))return;
  await update('atur',{rev,start,end,baru})
 });
 el('cancel').onclick=run(async()=>{if(confirm('Tutup akses kelas ini? Membuat jadwal kembali akan memberi kesempatan baru.'))await update('batal',{rev})});
 el('logout').onclick=()=>location.reload();msg.textContent='';return;
}
function launch(d){
 const safe=s=>String(s).replace(/[<>&"']/g,'');
 const prepared=d.html.replace(/<input[^>]+id="accessCode"[^>]*>/g,'')
 .replace(/KODE_AKSES:\s*"[^"]+",/g,'')
 .replace(/const code = [^\n]*accessCode[\s\S]*?(?=const saved = lsGet|studentName = name;)/,'')
 .replace('<script src="js/pilih-siswa.js"></script>','')
 .replace('id="studentName"','id="studentName" readonly autocomplete="off"')
 .replace('autocomplete="name"','')
 .replace('id="className"','id="className" readonly')
 .replace('id="loginBox">','id="loginBox">'+(d.html.includes('id="className"')?'':'<input id="className" readonly>'))
 .replace('examFinished = true;','examFinished = true; window.jnlcSelesai();')
 .replace('const STORE_STATE = ','const STORE_STATE = '+JSON.stringify(d.j.round+'_'+user.nis+'_')+' + ')
 .replace(/onclick="startExam\(\)"/g,'onclick="window.jnlcMulai(this)"')
 .replace(/nama: studentName,\s*attempt:/,'nama: studentName, kelas: document.getElementById("className").value, nis: window.jnlcNis, attempt:');
 if(/accessCode|PASSWORD_BENAR|KODE_AKSES/.test(prepared)||!prepared.includes('window.jnlcMulai(this)'))throw Error('Format paket berubah. Hubungi Sensei.');
 document.open();
 window.jnlcNis=user.nis;
 window.jnlcSelesai=()=>call('selesai').catch(()=>setTimeout(()=>call('selesai').catch(()=>{}),3000));
 window.jnlcMulai=async button=>{
  if(!el('agreeRule').checked)return alert('Setujui tata tertib terlebih dahulu.');
  if(button.disabled)return;
  if(button.classList.contains('pgw-kunci')||!el('pgw-btn'))return alert('Sambungkan kamera pengawas terlebih dahulu.');
  button.disabled=true;
  try{
    const v=await call('mulai',{round:d.j.round});
    el('studentName').value=safe(v.nama);el('className').value=safe(v.kelas);
    window.startExam();
  }catch(x){alert(x.message)}finally{button.disabled=false}
 };
 document.write(prepared);document.close();
 el('studentName').value=safe(d.nama);el('className').value=safe(d.kelas);
 function guide(){
  const item=el('pgw-btn')?.parentNode.querySelector('li');
  if(item)item.textContent='Pastikan nama dan kelas Anda sudah benar.';
 }
 guide();document.addEventListener('DOMContentLoaded',guide,{once:true});
}
async function check(op='status'){
 el('go').hidden=true;
 const k=key+'.'+user.nis+'.'+id;
 handle=sessionStorage.getItem(k)||crypto.randomUUID();sessionStorage.setItem(k,handle);
 const d=await call(op);el('login').hidden=true;el('student').hidden=false;
 el('name').textContent=d.nama+' · '+d.kelas;show(d.state,d.j);
 if(d.html)return launch(d);
 el('go').hidden=d.state!=='Terbuka';
}
el('login').onsubmit=run(async()=>{
 const nis=el('nis').value.trim(),kode=el('pin').value.trim();el('pin').value='';
 const d=await call('login',{nis,kode});user={nis,token:d.token};clear();
 (el('ingat').checked?localStorage:sessionStorage).setItem(key,JSON.stringify(user));await check();
});
el('refresh').onclick=run(()=>check());el('go').onclick=run(()=>check('buka'));
el('logout').onclick=run(async()=>{try{await call('keluar')}finally{clear();location.reload()}});
run(async()=>{
 el('login').hidden=false;
 user=JSON.parse(sessionStorage.getItem(key)||localStorage.getItem(key)||'{}');
 if(user.token)await check()
})();
})();
