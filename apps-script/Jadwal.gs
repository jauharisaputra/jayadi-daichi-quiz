// JNLC | Jadwal ujian. Dipanggil melalui doPost Rapor.
function ruangUjian_(p) {
  const ids = ["fukushuu-1-4","fukushuu-5-8","fukushuu-9-12","fukushuu-13-16","fukushuu-17-20","fukushuu-21-22","fukushuubab23-26","fukushuubab27-30","fukushuubab31-34","fukushuubab35-38","fukushuubab39-42","ton5v1","ton5v2","ton5v3","ton5v4","ton5v5","ton5v6","ton5v7","ton5v8","ton5v9","ton5v10","ton5v11","ton4_v1","ton4_v2","ton4_v3","ton4_v4","ton4_v6","ton4_v7","ton4_v8","ton4_v9","ton4_v10","ton4_v11","tojft_v1","tojft_v2","tojft_v3","tojft_v4","tojft_v5","tojft_v6","tojft_v7","tojft_v8"];
  const db=PropertiesService.getScriptProperties(), get=k=>JSON.parse(db.getProperty(k)||'null'),
    put=(k,v)=>db.setProperty(k,JSON.stringify(v)), fail=m=>{throw Error(m)},
    hash=s=>Utilities.base64EncodeWebSafe(Utilities.computeDigest(Utilities.DigestAlgorithm.SHA_256,s,Utilities.Charset.UTF_8)),
    uuid=()=>Utilities.getUuid(), op=p.op, id=p.id;
  const atomic=f=>{const l=LockService.getScriptLock(); l.waitLock(8000); try{return f()}finally{l.releaseLock()}};
  const roster=()=>{
    const rows=[];
    tabSiswa_(CONFIG.ABSENSI_ID).forEach(t=>{
      const sh=t.sh, data=sh.getRange(t.first-1,1,sh.getLastRow()-t.first+2,Math.min(12,sh.getLastColumn())).getDisplayValues();
      const h=data.shift(), i=h.findIndex(x=>/sensei\s*utama/i.test(x)), j=h.findIndex(x=>/pendamping/i.test(x));
      let last='',a='',b='';
      data.forEach(r=>{
        const [nis,nama,kelas]=r.slice(0,3).map(x=>x.trim());
        if(!kelas||!nama)return;
        if(last!==kelas){last=kelas;a=b=''}
        a=norm_(r[i])||a;b=norm_(r[j])||b;
        if(nis)rows.push({nis:norm_(nis),nama,kelas,key:JSON.stringify([t.tab,kelas]),tab:t.tab,teachers:[a,b].filter(Boolean)});
      });
    });
    return rows;
  };
  const paket=()=>{
    const url='https://raw.githubusercontent.com/jauharisaputra/jayadi-daichi-quiz/PAKET_COMMIT/'+id+'.html';
    const r=UrlFetchApp.fetch(url,{muteHttpExceptions:true,followRedirects:false});
    if(r.getResponseCode()!==200)fail('Paket belum dapat dimuat. Coba lagi.');
    return r.getContentText('UTF-8');
  };
  const sk=k=>'ju:s:'+hash(k+'|'+id);
  if(!ids.includes(id))fail('Paket tidak tersedia.');
  if(['kelas','jadwal','atur','batal','bahas'].includes(op)){
    const who=checkPin_(p.pin), rows=roster().filter(r=>who.admin||r.teachers.some(x=>who.nama.includes(x)));
    if(op==='kelas')return {ok:true,kelas:Array.from(new Map(rows.map(r=>[r.key,{key:r.key,label:r.kelas+' · '+r.tab}])).values())};
    if(op==='bahas'){
      if(!who.admin&&!rows.some(r=>r.kelas===p.room))fail('Kelas tidak diampu.');
      return {ok:true,html:paket()};
    }
    if(!rows.some(r=>r.key===p.key))fail('Kelas tidak diampu.');
    const key=sk(p.key);
    return atomic(()=>{
      const old=get(key);
      if(op==='jadwal')return {ok:true,j:old};
      if((old?.rev||'')!==p.rev)fail('Jadwal berubah. Muat ulang.');
      if(op==='batal'){db.deleteProperty(key);return {ok:true,j:null}}
      if(!Number.isSafeInteger(p.start)||!Number.isSafeInteger(p.end)||p.end<=p.start||p.end<=Date.now()||p.end>4102444800000||p.start<0)fail('Periksa waktu mulai dan selesai.');
      const j={start:p.start,end:p.end,rev:uuid(),round:old&&!p.baru?old.round:uuid()};
      put(key,j);return {ok:true,j};
    });
  }
  const nis=norm_(p.nis);
  if(!nis||nis.length>60)fail('Periksa NIS.');
  const key='ju:u:'+hash(nis);
  if(op==='login'){
    const limit=batasGagal_(),codes=readKode_(),code=String(p.kode||'').trim().toUpperCase();
    if(!code||![codes['N4|'+nis],codes['N5|'+nis]].includes(code)){limit.catat();fail('NIS atau PIN rapor salah.')}
    const token=uuid()+uuid(), row=student();
    put(key,{h:hash(token),until:Date.now()+30*86400000,group:row.key});
    return {ok:true,token};
  }
  function student(){
    const matches=roster().filter(r=>r.nis===nis);
    if(matches.length!==1)fail('NIS tidak ditemukan atau ganda di absensi. Hubungi Sensei.');
    return matches[0];
  }
  const sess=get(key);
  if(!sess||sess.until<=Date.now()||typeof p.token!=='string'||sess.h!==hash(p.token))return {ok:false,expired:true,error:'Silakan verifikasi ulang.'};
  if(op==='keluar'){db.deleteProperty(key);return {ok:true}}
  const row=student();
  if(row.key!==sess.group)return {ok:false,expired:true,error:'Kelas berubah. Verifikasi ulang.'};
  function check(){
    const j=get(sk(row.key)),now=Date.now(), ak='ju:a:'+hash(nis+'|'+id);
    if(!j&&op==='mulai')fail('Jadwal sudah ditutup.');
    if(!j)return {ok:true,state:'Terkunci',nama:row.nama,kelas:row.kelas,j:null,now};
    const ss=aksesSS_(),title='Sesi Fukushuu TO';
    let sheet=ss.getSheetByName(title);
    const found=sheet&&sheet.createTextFinder(ak).matchEntireCell(true).findNext();
    const a=found&&JSON.parse(found.offset(0,1).getValue()),same=a&&j.round===a.round;
    function record(v){
      if(!sheet){sheet=ss.insertSheet(title);sheet.appendRow(['ID sesi','Status'])}
      if(found)found.offset(0,1).setValue(JSON.stringify(v));else sheet.appendRow([ak,JSON.stringify(v)]);
      SpreadsheetApp.flush();
    }
    let state=!j?'Terkunci':same&&a.done?'Selesai':now<j.start?'Menunggu':now>=j.end?'Berakhir':same&&a.handle!==p.handle?'Sudah dimulai':'Terbuka';
    if(op==='selesai'&&same&&a.handle===p.handle&&a.handle){a.done=true;record(a);return {ok:true}}
    if(op==='mulai'){
      if(state!=='Terbuka'||p.round!==j.round||!/^[a-f0-9-]{36}$/.test(p.handle||''))fail('Sesi berubah atau akses ditutup. Periksa jadwal.');
      if(!same)record({round:j.round,handle:p.handle,done:false});
    }
    return {ok:true,state,nama:row.nama,kelas:row.kelas,j,now};
  }
  if(op==='mulai'||op==='selesai')return atomic(check);
  const data=check();
  if(op==='buka'&&data.state==='Terbuka'){
    const html=paket(),latest=check();
    if(latest.state==='Terbuka')latest.html=html;
    return latest;
  }
  return data;
}
function ujiRuangJNLC(){
  const x=UrlFetchApp.fetch('https://raw.githubusercontent.com/jauharisaputra/jayadi-daichi-quiz/PAKET_COMMIT/fukushuu-1-4.html');
  if(!x.getContentText().includes('function startExam'))throw Error('Paket gagal dimuat');
  console.log('Paket tersedia');
}
