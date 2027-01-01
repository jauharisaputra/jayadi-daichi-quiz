// Mesin Bahan Ajar JNLC. Tiap bab cukup mengisi BAB: no, level, hero, words, lessons, yomi, gambar, pola, adegan.
// Urutan slide sama dengan versi lama, sehingga tautan #2, #15, #16 dan seterusnya tetap tepat.
const {words,lessons,hero}=BAB;
const $=id=>document.getElementById(id);
const slides=[],ke='第'+BAB.no+'課';
const yomi=BAB.yomi;
const yomiPattern=new RegExp(Object.keys(yomi).sort((a,b)=>b.length-a.length).join('|'),'gu');
function annotateLesson(html){
 return html.split(/(<[^>]*>)/g).map((text,i)=>i%2?text:text.replace(yomiPattern,(word,index)=>{
   const next=text[index+1];
   const reading=BAB.baca&&word==='何'&&/[でとの]/.test(next)?'なん':BAB.baca?BAB.baca(text,word,index):word==='分'&&next==='か'?'わ':word==='二'&&next==='つ'?'ふた':word==='三'&&next==='つ'?'みっ':word==='六'&&next==='つ'?'むっ':word==='来'?(next==='る'?'く':/[らな]/.test(next)?'こ':'き'):word==='何'&&/[でとの]/.test(next)?'なん':word==='外'&&next==='し'?'はず':word==='着'&&next==='い'?'つ':word==='方'&&text.slice(0,index).endsWith('あの')?'かた':word==='人'&&text.slice(0,index).endsWith('シア')?'じん':word==='行'&&next==='き'?'い':word==='降'&&next==='り'?'お':word==='開'&&next==='い'?'ひら':word==='後'&&next==='で'?'あと':word==='日'&&text.slice(0,index).endsWith('の')?'ひ':yomi[word];
   return '<ruby lang="ja">'+word+'<rt>'+reading+'</rt></ruby>';
 })).join('');
}

function add(title,body,gaya=''){slides.push({title,gaya,body:annotateLesson(body).replace(/@@(\d+)@@/g,(_,i)=>{const [jp,k]=words[i];return k?'<ruby lang="ja">'+jp+'<rt>'+k+'</rt></ruby>':jp})})}
// Gambar dipasang saat slide dibuka: [[g:nama]] kartu, [[t:nama:lengan]] tokoh, [[l:nama]] tempat
const pasang=html=>html.replace(/\[\[([gtl]):([\w]+):?(\w*)\]\]/g,(_,j,n,l)=>j==='g'?gbr(n):j==='l'?latar(n):gTokoh(n,l));
const IKON={bunyi:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 9v6h4l6 5V4L7 9z"/><path class="g" d="M16.5 8.5a5 5 0 0 1 0 7M19 6a8.5 8.5 0 0 1 0 12"/></svg>'};
const aman=s=>s.replace(/&/g,'&amp;').replace(/"/g,'&quot;');
const ja=x=>'<span class="jp" lang="ja">'+x+'</span>';
const bunyi=(x,o='')=>'<button class="bunyi" type="button" data-say="'+aman(x)+'" data-o="'+o+'" aria-label="Dengarkan">'+IKON.bunyi+'</button>';
const kal=(x,o='',awal='')=>'<div class="kal">'+ja(awal+x)+bunyi(x,o)+'</div>';
const kep=(a,b,tag='h2')=>'<div class="kep"><small>'+a+'</small><'+tag+'>'+b+'</'+tag+'></div>';
const reveal=(q,a,k='')=>'<details class="question '+k+'"><summary><span>'+q+'</span></summary><div class="answer">'+a+'</div></details>';

// Suara bahasa Jepang dari perangkat
let suara=[],putaran=0;
const muatSuara=()=>{suara=('speechSynthesis' in window?speechSynthesis.getVoices():[]).filter(v=>/^ja/i.test(v.lang))};
muatSuara();if('speechSynthesis' in window)speechSynthesis.addEventListener?.('voiceschanged',muatSuara);
function pesan(t){const p=$('pesan');p.textContent=t;p.hidden=false;clearTimeout(pesan.t);pesan.t=setTimeout(()=>p.hidden=true,4200)}
function ucap(teks,o,btn){
 const t=teks.replace(/[～〜()（）]/g,' ').trim(),no=++putaran;
 const el=o!==''&&o!=null?document.querySelector('.pelaku[data-o="'+o+'"]'):null;
 document.querySelectorAll('.bicara').forEach(x=>x.classList.remove('bicara'));
 el?.classList.add('bicara');btn?.classList.add('bicara');
 return new Promise(r=>{
  let usai=false;const selesai=()=>{if(usai)return;usai=true;if(no===putaran){el?.classList.remove('bicara');btn?.classList.remove('bicara')}r()};
  const diam=()=>setTimeout(selesai,500+t.length*170);
  if(!('speechSynthesis' in window)){pesan('Perangkat ini belum punya suara bahasa Jepang.');return diam()}
  speechSynthesis.cancel();
  if(!suara.length)muatSuara();
  if(!suara.length&&speechSynthesis.getVoices().length){pesan('Pasang suara bahasa Jepang di pengaturan perangkat agar terdengar.');return diam()}
  const u=new SpeechSynthesisUtterance(t);u.lang='ja-JP';u.rate=.85;
  if(suara.length)u.voice=suara[(+o||0)%suara.length];u.pitch=o==='1'?.85:1.1;
  u.onend=selesai;u.onerror=()=>diam();speechSynthesis.speak(u);setTimeout(selesai,4000+t.length*400);
 });
}
let jeda=[];const nanti=(f,ms)=>jeda.push(setTimeout(f,ms));
function sorak(){
 const w=['#bf1e2e','#e19626','#8dc63f','#ffd45c','#fffdf9'],d=document.createElement('div');d.className='sorak';
 d.innerHTML=Array.from({length:28},(_,i)=>`<i style="left:${(i*37)%100}%;background:${w[i%5]};animation-delay:${(i%7)*.06}s;--x:${(i%9-4)*3}rem;--r:${i*67}deg"></i>`).join('');
 document.querySelector('article')?.append(d);nanti(()=>d.remove(),2600);
}
function teman(ok){const t=document.querySelector('.teman');if(!t)return;t.classList.remove('senang','bingung');void t.offsetWidth;t.classList.add(ok?'senang':'bingung')}

// Bab 23-42: isi tiap slide sudah terurai di BAB.slide, di sini hanya dipasangkan dengan tampilan
function slideN4([judul,jenis,o]){
 if(jenis==='tanya')return addQA(o,judul);
 const l=o.l||0,[tempat,A,B,diriku]=BAB.adegan[l],warna=['merah','oranye','hijau','tinta'],dasar=warna[l%4];
 const K=kep(o.s,o.h||judul.split(' · ').pop()),T=(o.teks||[]),buka=o.buka||[];
 const t=(j,f=x=>'<p>'+x+'</p>')=>T.filter(x=>x[0]===j).map(x=>f(x[1])).join('');
 const sebut=x=>x.replace(/^[AB✗][　 ]/,'');
 const jwb=(a,s='')=>a.map(([j,x])=>j==='j'?kal(sebut(x),s):'<p>'+x+'</p>').join('');
 const pasang=(gaya,isi)=>add(judul,isi,gaya);
 const orang=(n,k='teman',g='')=>`<div class="pelaku ${k}" data-o="0" style="--i:3">[[t:${n}${g}]]</div>`;
 const ragu=o.ulang!=null?'<button onclick="go('+o.ulang+')">Ulangi enam kartu</button>':'';
 const lembar=(isi,n,g)=>`<div class="lembar${g?' foto':''}" style="--i:${n}">${g?'<span class="foto-g">[[g:'+g+']]</span>':''}<div>${isi}</div></div>`;
 const lihat={baca:'Lihat arti',ucap:'Lihat contoh'};
 if(jenis==='pola'){const c=o.contoh;
  return pasang(dasar+' spola',`<div class="atas">${K}<p class="bentuk jp" lang="ja">${o.bentuk}</p></div><div class="pola" data-pola="${l}"><div><div class="keping-baris"></div><p class="arti"></p><div class="pilih"></div></div>${orang(diriku,'besar',':lambai')}</div><div class="dua"><div class="aturan">${t('t')}</div><div class="sample">${jwb(c,'0')}</div></div>`)}
 if(jenis==='baca'||jenis==='ucap'){
  const isi=buka.map(([j,q,a],n)=>lembar((j?kal(q):'<p class="maksud">'+q+'</p>')+reveal(a.length>1||a[0][1].length>90?'Buka penjelasan':lihat[jenis],jwb(a)),n,o.g?.[n]));
  const n=buka.length,atas=K+t('t'),g=jenis==='ucap'?'merah':['hijau','kertas','oranye'][(slides.length)%3];
  if(n===1)return pasang(g,atas+`<div class="soal sendiri">${isi[0]}${orang(B)}</div>`+t('h',x=>'<p class="hint">'+x+'</p>'));
  return pasang(g,atas+`<div class="berdua${n>2?' banyak':''}">${isi.join('')}</div>`+t('h',x=>'<p class="hint">'+x+'</p>'))}
 if(jenis==='kaiwa')return pasang('adegan',`[[l:${tempat}]]<div class="atas">${K}<p class="pandu">${T.map(x=>x[1]).join(' ')}</p></div><div class="obrolan"><div class="pelaku kiri" data-o="0"><em>A</em>[[t:${A}]]</div><div class="baris">${buka.map(([,q,a],n)=>{const b=q[0]==='B';return `<div class="balon ${b?'kanan':'kiri'}" style="--i:${n}">${kal(sebut(q),b?'1':'0')}${reveal('Arti',jwb(a))}</div>`}).join('')}</div><div class="pelaku kanan" data-o="1"><em>B</em>[[t:${B}]]</div><button class="utama main" onclick="putarBaris(this)">Putar percakapan</button></div>`);
 if(jenis==='pilih'){
  let j=T.find(x=>x[0]==='j')?.[1],m=t('t',x=>x);
  if(!j){const r=m.match(/[^a-zA-Z]*（　）[^a-zA-Z]*/);j=r?r[0].replace(/^[\s.,!?”"]+/,'').trim():'';m=r?m.replace(j,' ').trim():m}
  return pasang('kertas',K+`<div class="soal"><div><div class="kalimat">${ja(j.replace('（　）','<span class="lubang">　</span>'))}</div>${m?'<p class="maksud">'+m+'</p>':''}<div class="choices"${o.petunjuk?' data-hint="'+aman(o.petunjuk)+'"':''}>${o.pilih.map(([x,b])=>'<button lang="ja" onclick="checkChoice(this,'+b+')">'+x+'</button>').join('')}</div><p role="status"></p><div class="sample" hidden>${jwb(o.sebab)}</div></div>${orang('yamada')}</div>`)}
 if(jenis==='salah')return pasang('oranye',K+`<div class="soal"><div>${t('t')}<div class="catatan silang">${ja(sebut(o.contoh.map(x=>x[1]).join(' ')))}</div>${buka.map(([,q,a])=>reveal(q,jwb(a))).join('')}</div>${orang('mika')}</div>`);
 if(jenis==='drill')return pasang(dasar,`<div class="atas">${K}<div class="pandu">${t('t')}${o.bentuk?'<p><mark>'+o.bentuk+'</mark></p>':''}${t('h')}</div></div><div class="drill">${o.drill.map(([x,y],n)=>'<button class="balik" style="--i:'+n+'" aria-expanded="false" onclick="this.setAttribute(\'aria-expanded\',this.getAttribute(\'aria-expanded\')===\'false\')"><span class="muka"><i>'+(n+1)+'</i>'+ja(x)+'</span><span class="punggung">'+ja(y)+'</span></button>').join('')}</div>`);
 if(jenis==='cakap'){
  const a=T.find(x=>x[0]==='j')?.[1]||o.contoh[0][1],[b,tukar]=buka;
  return pasang('adegan',`[[l:${tempat}]]<div class="atas">${K}<div class="pandu">${t('t')}${tukar?reveal(tukar[1],jwb(tukar[2])):''}</div></div><div class="panggung"><div class="kendali"><button class="utama" onclick="putarSemua()">Putar percakapan</button><button onclick="tukarPeran()">Tukar peran</button></div><div class="balon kiri">${kal(sebut(a),'0')}</div><div class="balon kanan">${reveal(b[1],jwb(b[2],'1'))}</div><div class="pelaku kiri" data-o="0" style="--i:1"><em>A</em>[[t:${A}]]</div><div class="pelaku kanan" data-o="1" style="--i:2"><em>B</em>[[t:${B}]]</div></div>`)}
 if(jenis==='situasi')return pasang('adegan',`[[l:${tempat}]]${K}<div class="panggung satu"><div class="balon tugas">${t('t')}${buka.map(([,q,a])=>reveal(q,jwb(a,'0'))).join('')}</div><div class="pelaku tengah" data-o="0" style="--i:1">[[t:${diriku}:tunjuk]]</div></div>`);
 if(jenis==='coba')return pasang('tinta',K+`<div class="soal"><div><p class="maksud">${T[0][1]}</p>${o.contoh.map(x=>'<p>'+x[1]+'</p>').join('')}${buka.map(([,q,a])=>reveal(q,jwb(a))).join('')}${T.slice(1).map(x=>'<p class="hint">'+x[1]+'</p>').join('')}${ragu}</div><div class="waktu"><svg viewBox="0 0 120 120" aria-hidden="true"><circle cx="60" cy="60" r="52"/><circle class="sisa" cx="60" cy="60" r="52" pathLength="100"/></svg><b role="timer">20</b><button class="utama" onclick="mulaiWaktu(this)">Mulai 20 detik</button></div></div>`);
 if(jenis==='tutup')return pasang('pembuka tutupan',`[[l:judul]]<div class="judul"><small>${o.s}</small><h2>${o.h}</h2>${t('t',x=>'<p class="ket">'+x+'</p>')}${o.contoh?'<p class="jp" lang="ja">'+o.contoh[0][1]+'</p>':''}${buka.map(([,q,a])=>reveal(q,jwb(a))).join('')}<nav>${o.nav}</nav></div><div class="barisan">${BAB.pembuka.map((t,i)=>`<div class="pelaku" style="--i:${i+2}">[[t:${t.split(':')[0]}:lambai]]</div>`).join('')}</div>`);
}
async function putarBaris(btn){
 const p=pos;btn.disabled=true;
 for(const b of document.querySelectorAll('.obrolan .baris .bunyi')){await ucap(b.dataset.say,b.dataset.o,b);if(p!==pos)return}
 btn.disabled=false;
}

// 1 Pembuka
add('Pembuka',`[[l:judul]]<div class="judul"><small>Daichi ${BAB.no<=22?1:2}　/　${BAB.level}　/　${ke}</small><h1>${hero[0]}</h1><p class="jp" lang="ja">${hero[1]}</p><p class="ket">${hero[2]}</p><nav><button class="utama" onclick="go(1)">Kotoba</button><button onclick="go(first)">Bunpou</button></nav></div><div class="barisan">${BAB.pembuka.map((t,i)=>`<div class="pelaku" style="--i:${i+2}">[[t:${t}]]</div>`).join('')}</div>`,'pembuka');

// Kotoba, empat kartu bergambar per slide
const WARNA=['hijau','oranye','merah','tinta'];
for(let i=0;i<words.length;i+=4){
 const title='Kotoba '+(i+1)+'–'+Math.min(i+4,words.length);
 add(title,`<div class="atas">${kep(ke+'　/　'+title,'Apa artinya?')}<div class="aksi"><button id="toggle" onclick="showAll()">Buka semua arti</button><button class="utama" onclick="tebak(${i},0)">Tebak gambar</button></div></div><div class="words">${words.slice(i,i+4).map(([jp,kana,id],j)=>`<div class="kartu" style="--i:${j}"><button class="word ${jp.length>9?'pjg':jp.length>5?'sdg':''}" aria-expanded="false" onclick="flip(this)"><span class="g">[[g:${BAB.gambar[i+j]}]]</span><b lang="ja">@@${i+j}@@</b><span class="hint" data-id="${aman(id)}">Ketuk untuk arti</span></button>${bunyi(kana||jp)}</div>`).join('')}</div>`,WARNA[i/4%4]);
}
function flip(el){const s=el.lastElementChild,open=el.getAttribute('aria-expanded')==='false';el.setAttribute('aria-expanded',open);s.className=open?'answer':'hint';s.textContent=open?s.dataset.id:'Ketuk untuk arti';$('toggle').textContent=document.querySelector('.word[aria-expanded=false]')?'Buka semua arti':'Tutup semua arti'}
function showAll(){let open=!!document.querySelector('.word[aria-expanded=false]');document.querySelectorAll('.word').forEach(el=>{if(el.getAttribute('aria-expanded')===String(!open))flip(el)})}
// Tebak gambar: hitung mundur, lalu kata dan artinya muncul
function tebak(awal,n){
 jeda.forEach(clearTimeout);jeda=[];
 document.querySelector('.tebak')?.remove();
 const k=awal+n,[jp,kana,id]=words[k],akhir=n===3||k===words.length-1,d=document.createElement('div');
 d.className='tebak';
 d.innerHTML=`<div class="g">${gbr(BAB.gambar[k])}</div><div class="jwb" aria-live="polite"><p>Bahasa Jepangnya apa?</p><div class="angka">3</div></div><button class="tutup" aria-label="Kembali ke kartu" onclick="this.parentElement.remove();jeda.forEach(clearTimeout)">✕</button>`;
 document.querySelector('article').append(d);d.querySelector('.tutup').focus({preventScroll:true});
 const kotakJ=d.querySelector('.jwb');
 const buka=()=>{kotakJ.innerHTML=`<div class="kal"><b class="jp" lang="ja">${kana?`<ruby>${jp}<rt>${kana}</rt></ruby>`:jp}</b>${bunyi(kana||jp)}</div><p>${id}</p><button class="utama">${akhir?'Selesai':'Gambar berikutnya'}</button>`;kotakJ.querySelector('.utama').onclick=()=>akhir?d.remove():tebak(awal,n+1)};
 [2,1].forEach((x,i)=>nanti(()=>{kotakJ.querySelector('.angka').outerHTML=`<div class="angka">${x}</div>`},(i+1)*1000));nanti(buka,3000);
}
// Catatan tiap bab disimpan per kelas pada perangkat Sensei.
async function notebook(group,pin,work){
 const enc=new TextEncoder(), hash=async x=>Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',enc.encode(x)))).map(v=>v.toString(16).padStart(2,'0')).join('');
 const id='jnlc-'+BAB.no+'-'+await hash(group);
 const run=async()=>{
   const raw=localStorage.getItem(id),saved=raw?JSON.parse(raw):null;
   const salt=saved?new Uint8Array(saved.salt):crypto.getRandomValues(new Uint8Array(16));
   const base=await crypto.subtle.importKey('raw',enc.encode(pin),'PBKDF2',false,['deriveKey']);
   const key=await crypto.subtle.deriveKey({name:'PBKDF2',salt,iterations:600000,hash:'SHA-256'},base,{name:'AES-GCM',length:256},false,['encrypt','decrypt']);
   let rows=[];
   if(saved){
     try{rows=JSON.parse(new TextDecoder().decode(await crypto.subtle.decrypt({name:'AES-GCM',iv:new Uint8Array(saved.iv),additionalData:enc.encode(id)},key,new Uint8Array(saved.data))))}
     catch{throw Error('Catatan lokal kelas ini dikunci dengan PIN berbeda. Gunakan PIN semula pada perangkat ini.')}
   }
   if(work){
     work(rows);
     const iv=crypto.getRandomValues(new Uint8Array(12));
     const data=await crypto.subtle.encrypt({name:'AES-GCM',iv,additionalData:enc.encode(id)},key,enc.encode(JSON.stringify(rows)));
     if(localStorage.getItem(id)!==raw)throw Error('Catatan berubah di tab lain. Muat ulang.');
     localStorage.setItem(id,JSON.stringify({salt:[...salt],iv:[...iv],data:[...new Uint8Array(data)]}));
   }
   return rows;
 };
 return navigator.locks?navigator.locks.request(id,run):run();
}
function saveLocal(rows,b,part){
 const norm=s=>s.normalize('NFKC').toLowerCase().trim().replace(/\s+/g,' ').replace(/[?!.。 ]+$/g,'');
 if(!norm(b.q))throw Error('Isi pertanyaan terlebih dahulu.');
 const old=rows.find(r=>r.uid===b.uid);
 if(b.uid&&(!old||old.version!==b.version||old.id!==b.id||old.part!==part))throw Error('Riwayat sudah berubah. Buka kembali bagian ini.');
 if(rows.some(r=>r.uid!==b.uid&&r.id===b.id&&norm(r.q)===norm(b.q)))throw Error('Pertanyaan ini sudah tercatat. Poin tidak bertambah.');
 const rec={...b,part,uid:b.uid||crypto.randomUUID(),version:crypto.randomUUID(),time:old?.time||new Date().toISOString()};
 if(old)Object.assign(old,rec);else rows.push(rec);
}
const qa={pin:'',group:'',students:[],busy:false,dirty:false};
function addQA(part,title){
 add('Tanya jawab · '+title,`<div class="atas">${kep(ke+'　 /　 '+title+'　 /　 Tanya jawab','質問はありますか。')}<div class="pelaku kecil">[[t:${part%2?'mika':'ari'}:angkat]]</div></div>
 <p>Ada yang ingin bertanya? <span class="hint">Jika tidak, pilih Lanjut.</span></p>
 <div id="qa" data-part="${part}"></div>`,'kertas tanya');
}
function qaStart(){
 const el=$('qa'); if(!el)return;
 el.innerHTML=`<form id="loginQ"><label>PIN Rapor Sensei <input id="secret" type="password" autocomplete="off" required maxlength="80"></label> <button class="accent">Masuk</button></form>
 ${BAB.qa?.server?'':'<p class="hint">Catatan dan poin tersimpan di browser ini dengan PIN yang sama. Belum terhubung ke rapor. Unduh rekap sebelum menghapus data browser atau mengganti PIN.</p>'}<section id="desk" hidden>
 <div class="qline"><select id="groupQ" aria-label="Kelas aktif ${BAB.level}"></select><select id="historyQ" aria-label="Riwayat pertanyaan"></select><button id="exitQ">Keluar</button></div>
 <form id="entry" hidden>
 <div class="qline"><select required id="studentQ" aria-label="Nama siswa"></select><span>+1 per pertanyaan berbeda · maks. 100</span></div>
 <div class="hint">Untuk menambahkan furigana, ketik 日本語[にほんご] di kolom mana pun. Hasilnya tampil di bawah kolom.</div>
 <div class="qfields">${['Pertanyaan siswa','Jawaban Sensei','Contoh','Penjelasan'].map((x,i)=>`<label>${x}<textarea id="f${i}" rows="2" maxlength="2500" ${i?'':'required'}></textarea><span class="readingPreview" style="display:block" id="preview${i}"></span></label>`).join('')}</div>
 <div class="qline"><button class="accent" id="saveQ">Simpan pertanyaan</button><button type="button" id="newQ">Pertanyaan baru</button><button type="button" id="exportQ" ${BAB.qa?.server?'hidden':''}>Unduh rekap kelas</button></div>
 </form></section><div id="msgQ" role="status"></div>`;
 const part=+el.dataset.part, fields=[0,1,2,3].map(i=>$('f'+i));
 let items=[],selected=null;
 const msg=x=>$('msgQ').textContent=x;
 const setOptions=(id,title,list)=>$(id).replaceChildren(new Option(title,''),...list.map(([v,t])=>new Option(t,v)));
 const studentName=id=>qa.students.find(s=>s.group===qa.group&&s.id===id)?.name||'Siswa';
 function previewQ(){
   fields.forEach((field,i)=>{
     const wrap=$('preview'+i),text=field.value;
     wrap.replaceChildren();
     let last=0;
     for(const m of text.matchAll(/([\p{Script=Han}々]+)\[([ぁ-ゖァ-ヺー]+)\]/gu)){
       const ruby=document.createElement('ruby'),rt=document.createElement('rt');
       ruby.lang='ja';rt.textContent=m[2];ruby.append(m[1],rt);
       wrap.append(text.slice(last,m.index),ruby);last=m.index+m[0].length;
     }
     if(last)wrap.append(text.slice(last));
   });
 }
 function reset(item=null){
   selected=item;qa.dirty=false;
   $('historyQ').value=item?.uid||'';
   $('studentQ').value=item?.id||'';
   $('studentQ').disabled=!!item;
   fields.forEach((f,i)=>f.value=item?.[['q','a','example','note'][i]]||'');
   previewQ();
   $('saveQ').textContent=item?'Simpan perubahan':'Simpan pertanyaan';
 }
 function fillHistory(data){
   items=data;
   setOptions('historyQ','Riwayat bagian ini ('+items.length+')',items.map(x=>[x.uid,studentName(x.id)+' · '+x.q.slice(0,46)]));
 }
 async function request(action,body,done){
   if(qa.busy)return;
   qa.busy=true;el.inert=true;msg(action==='localSave'?'Menyimpan…':'Memuat data kelas…');
   try{
     const server=BAB.qa?.server;
     if(!server&&/^local/.test(action)){
     const rows=await notebook(qa.group,qa.pin,action==='localSave'?r=>saveLocal(r,body,part):null);
     msg('');done({items:rows.filter(x=>x.part===part).reverse(),points:rows.filter(x=>x.id===body.id).length});return;
   }
   const res=await fetch('https://script.google.com/macros/s/AKfycbzeCPj_cxKQuxZnZKV-r9MuaSobS7zHb5ypyLpB56WLS2V9_VWpebROziZ2ik48-zJH/exec',{method:'POST',body:JSON.stringify(BAB.qa?{pin:qa.pin,group:qa.group,part,action:server?action.replace('local',server):action,...body}:{pin:qa.pin,group:qa.group,action:'kaiwaWeb',level:BAB.level,unit:1+4*Math.floor((BAB.no-1)/4),mode:action,...body}),signal:AbortSignal.timeout(60000)});
     const data=await res.json();
     if(!data.ok)throw Error(data.error||'Data belum tersedia.');
     msg('');qa.busy=false;done(data);
   }catch(e){msg(e.message+' Silakan coba lagi.')}
   finally{qa.busy=false;el.inert=false}
 }
 function read(){
   $('entry').hidden=true;fillHistory([]);reset();
   if(!qa.group)return;
   const group=qa.group;
   if(BAB.qa)return request('localRead',{},d=>{setOptions('studentQ','Pilih nama siswa',qa.students.filter(s=>s.group===group).sort((a,b)=>a.name.localeCompare(b.name)).map(s=>[s.id,s.name]));fillHistory(d.items);$('entry').hidden=false});
   request('list',{},d=>{
    if(group!==qa.group||!el.isConnected)return;
    qa.students=d.students.filter(s=>s.nis!=null&&s.name).map(s=>({id:String(s.nis),name:s.name,group})).sort((a,b)=>a.name.localeCompare(b.name));
    if(!qa.students.length){msg('Tidak ada siswa aktif di kelas ini.');return}
    setOptions('studentQ','Pilih nama siswa',qa.students.map(s=>[s.id,s.name]));
    request('localRead',{},d=>{fillHistory(d.items);$('entry').hidden=false});
   });
 }
 function show(){
   $('loginQ').hidden=true;$('desk').hidden=false;
   setOptions('groupQ','Pilih kelas '+BAB.level,BAB.qa?qa.classes:qa.classes.map(x=>{const [t,k,s]=JSON.parse(x);return [x,[k,t,s].filter(Boolean).join(' · ')]}));
   $('groupQ').value=qa.group;
   if(qa.group)read();
 }
 $('loginQ').onsubmit=e=>{
   e.preventDefault();const pin=$('secret').value.trim();$('secret').value='';
   if(BAB.qa)return request(BAB.qa.daftar,{pin},d=>{if(!d.students.length)return msg('Tidak ada siswa N4 aktif untuk akun ini.');qa.pin=pin;qa.students=d.students;qa.classes=[...new Map(d.students.map(s=>[s.group,s.label]))];show()});
   request('classes',{pin},d=>{if(!d.classes?.length)return msg('Tidak ada kelas '+BAB.level+' aktif untuk akun ini.');qa.pin=pin;qa.classes=d.classes;show()});
 };

 $('exitQ').onclick=()=>{if(leaveQA()){Object.assign(qa,{pin:'',classes:[],students:[],group:'',dirty:false});qaStart()}};
 $('groupQ').onchange=e=>{if(!leaveQA()){e.target.value=qa.group;return}qa.group=e.target.value;read()};
 $('historyQ').onchange=e=>{if(!leaveQA()){e.target.value=selected?.uid||'';return}reset(items.find(x=>x.uid===e.target.value)||null);msg('')};
 $('newQ').onclick=()=>{if(leaveQA()){reset();msg('')}};
 $('exportQ').onclick=async()=>{
   if(!confirm('Unduh catatan kelas termasuk nama dan pertanyaan dalam berkas pribadi tanpa enkripsi?'))return;
   try{
     const group=qa.group,rows=await notebook(group,qa.pin);
     const data=rows.map(r=>({kelas:JSON.parse(group),nama:studentName(r.id),nis:r.id,waktu:r.time,bagian:(BAB.qa?.bagian||['Kotoba',...lessons.map(x=>x[0])])[r.part],pertanyaan:r.q,jawaban:r.a,contoh:r.example,penjelasan:r.note,poin:1}));
     const link=document.createElement('a');link.href=URL.createObjectURL(new Blob([JSON.stringify(data,null,2)],{type:'application/json'}));link.download='Rekap-Bab-'+BAB.no+'.json';link.click();setTimeout(()=>URL.revokeObjectURL(link.href),10000);
   }catch(e){msg(e.message)}
 };
 $('entry').oninput=()=>{qa.dirty=true;previewQ()};
 $('entry').onsubmit=e=>{
   e.preventDefault();
   const [q,a,example,note]=fields.map(f=>f.value.trim());
   if(!q)return msg('Isi pertanyaan terlebih dahulu.');
   const id=$('studentQ').value,editing=!!selected;
   request('localSave',{id,q,a,example,note,uid:selected?.uid,version:selected?.version},d=>{
     fillHistory(d.items);reset(d.items.find(x=>x.id===id&&x.q===q));
     msg(studentName(id)+(editing?' · Perubahan tersimpan':' · Tersimpan (+1)')+' · Total '+(BAB.qa?.server?'':'lokal ')+'Bab '+BAB.no+': '+d.points+' poin');
   });
 };
 if(qa.pin)show();
}
function leaveQA(){return !qa.busy&&(!qa.dirty||confirm('Tinggalkan catatan yang belum disimpan?'))}
window.addEventListener('beforeunload',e=>{if(qa.dirty||qa.busy){e.preventDefault();e.returnValue=''}});
addQA(0,'Kotoba');
const first=slides.length;
function checkChoice(btn,ok){
 const row=btn.parentElement,status=row.nextElementSibling;
 for(const b of row.children)b.classList.remove('yes','retry');
 btn.classList.add(ok?'yes':'retry');
 status.textContent=ok?'Benar. Jelaskan alasanmu.':'Belum tepat. Coba lagi. ';
 if(!ok)status.textContent+=row.dataset.hint||'Periksa bentuk sebelum dan sesudah bagian kosong.';
 status.nextElementSibling.hidden=!ok;if(ok)status.nextElementSibling.scrollIntoView?.({block:'nearest'});
 const l=document.querySelector('.lubang');if(l){l.innerHTML=ok?btn.innerHTML:'　';l.classList.toggle('isi',ok)}
 teman(ok);if(ok)sorak();
}
function cekBentuk(btn,ok){
 const row=btn.parentElement;for(const b of row.children)b.classList.remove('yes','retry');
 btn.classList.add(ok?'yes':'retry');teman(ok);if(ok)sorak();
 row.nextElementSibling.textContent=ok?'Betul, bentuknya belum sesuai. Apa yang harus diganti?':'Lihat lagi bentuknya, lalu bandingkan.';
}
// Pola: keping bisa diganti, kalimat dan artinya ikut berubah
function pasangPola(){
 const el=document.querySelector('[data-pola]');if(!el)return;
 const p=BAB.pola[el.dataset.pola],kata=(p.bentuk||lessons[el.dataset.pola][1]).trim().split(/\s+/),pilih={};
 const teks=k=>p[k]?p[k][pilih[k]||0][0]:k;
 const gambar=()=>{
  const utuh=pilih.ada;
  el.querySelector('.keping-baris').classList.toggle('panjang',kata.map(k=>p[k]?p[k].reduce((a,[x])=>x.length>a.length?x:a,''):k).join('').length>13);
  el.querySelector('.keping-baris').innerHTML=kata.map((k,i)=>`<span class="keping ${p[k]?'slot s'+k:'tetap'}" style="--i:${i}" lang="ja">${utuh?annotateLesson(teks(k)):k}</span>`).join('');
  el.querySelector('.arti').innerHTML=utuh?p.arti.replace(/\{(\w)\}/g,(_,k)=>p[k][pilih[k]||0][1]).replace(/ +/g,' ').replace(/^./,c=>c.toUpperCase())+bunyi(kata.map(teks).join('')+'。','0'):'<span class="hint">Pilih kata untuk mengisi pola.</span>';
  el.querySelectorAll('.pilih button').forEach(b=>b.setAttribute('aria-pressed',String(!!utuh&&(pilih[b.dataset.k]||0)===+b.dataset.n)));
 };
 el.querySelector('.pilih').innerHTML=Object.keys(p).filter(k=>k.length===1).map(k=>`<div><i class="s${k}">${k}</i>${p[k].map(([x],n)=>`<button type="button" lang="ja" data-k="${k}" data-n="${n}">${annotateLesson(x)}</button>`).join('')}</div>`).join('');
 el.querySelector('.pilih').onclick=e=>{const b=e.target.closest('button');if(!b)return;pilih.ada=1;pilih[b.dataset.k]=+b.dataset.n;gambar()};
 gambar();
}
// Waktu bicara 20 detik
function mulaiWaktu(btn){
 const w=btn.closest('.waktu'),a=w.querySelector('b');jeda.forEach(clearTimeout);jeda=[];let s=20;
 w.classList.remove('jalan','habis');void w.offsetWidth;w.classList.add('jalan');a.textContent=s;btn.textContent='Ulang waktu';
 const d=()=>{a.textContent=--s;if(s)nanti(d,1000);else w.classList.add('habis')};nanti(d,1000);
}
async function putarSemua(){
 const d=document.querySelector('.adegan details'),b=[...document.querySelectorAll('.adegan .balon .bunyi')],p=pos;
 d.open=false;await ucap(b[0].dataset.say,b[0].dataset.o,b[0]);
 if(p!==pos||!b[1].isConnected)return;d.open=true;await ucap(b[1].dataset.say,b[1].dataset.o,b[1]);
}
function tukarPeran(){const p=document.querySelector('.panggung');p.classList.toggle('tukar');document.querySelectorAll('.pelaku[data-o]').forEach(x=>x.dataset.o=x.dataset.o==='0'?'1':'0')}

if(BAB.slide)BAB.slide.slice(1).forEach(slideN4);else{
lessons.forEach(([title,form,rule,one,two,question,reply,extra],i)=>{
 const label='Bunpou '+(i+1),[tempat,A,B,diriku]=BAB.adegan[i],dasar=['merah','oranye','hijau','tinta'][i%4];
 const page=(name,body,gaya)=>add(label+' · '+name,body.replace('{{kep}}',kep(label+'　/　'+title,name)),gaya);
 const [jp,id]=one,[stem,meaning]=two,[q,qi]=question,[a,ai]=reply,[model,task,note]=extra;
 const [token,key,bad,other]=stem.match(/\[([^/]+)\/([^/]+)\/([^\]]+)\]/);
 const fill=x=>stem.replace(token,x),choices=[bad,other],letak=(BAB.no+2*i)%3;
 choices.splice(letak,0,key);
 const berdua=(bA,bB,pandu,kendali='')=>`[[l:${tempat}]]<div class="atas">{{kep}}${pandu}</div><div class="panggung">${kendali?'<div class="kendali">'+kendali+'</div>':''}<div class="balon kiri">${bA}</div><div class="balon kanan">${bB}</div><div class="pelaku kiri" data-o="0" style="--i:1"><em>A</em>[[t:${A}]]</div><div class="pelaku kanan" data-o="1" style="--i:2"><em>B</em>[[t:${B}]]</div></div>`;
 page(title,`${BAB.pola[i].bentuk?'<div class="atas">{{kep}}<p class="bentuk jp" lang="ja">'+form+'</p></div>':'{{kep}}'}<div class="pola" data-pola="${i}"><div><div class="keping-baris" aria-label="${aman(form)}"></div><p class="arti"></p><div class="pilih"></div></div><div class="pelaku besar" data-o="0" style="--i:3">[[t:${diriku}:lambai]]</div></div><div class="dua"><p class="aturan">${rule}</p><div class="sample">${kal(jp,'0')}<p>${id}</p></div></div>`,dasar+' spola');
 page('Dengarkan dan pahami',berdua(kal(q,'0')+reveal('Lihat arti',qi),reveal('B menjawab',kal(a,'1')+'<p>'+ai+'</p>'),'<p class="pandu">Baca pertanyaan atau ucapan A dengan lantang. Tebak tanggapan B sebelum membukanya.</p>'),'adegan');
 page('Pilih bentuk yang tepat','{{kep}}<div class="soal"><div><div class="kalimat">'+ja(fill('<span class="lubang">　</span>'))+'</div><p class="maksud">'+meaning+'</p><div class="choices">'+choices.map((x,j)=>'<button lang="ja" onclick="checkChoice(this,'+(j===letak)+')">'+x+'</button>').join('')+'</div><p role="status"></p><div class="sample" hidden>'+kal(fill(key),'')+'<p>'+rule+'</p></div></div><div class="pelaku teman">[[t:yamada]]</div></div>','kertas');
 page('Periksa bentuk dan arti','{{kep}}<div class="soal"><div><p>Seorang teman memilih bentuk berikut. Apakah sesuai dengan maksudnya?</p><div class="catatan">'+ja(fill(bad))+'<p>'+meaning+'</p></div><div class="choices"><button onclick="cekBentuk(this,false)">Sesuai</button><button onclick="cekBentuk(this,true)">Belum sesuai</button></div><p role="status"></p>'+reveal('Bandingkan dengan bentuk yang tepat',kal(fill(key))+'<p>Untuk maksud ini, gunakan '+key+'. '+rule+'</p>')+'</div><div class="pelaku teman">[[t:mika]]</div></div>','oranye');
 page('Dari situasi ke kalimat',`[[l:${tempat}]]{{kep}}<div class="panggung satu"><div class="balon tugas"><p>${task}</p>${reveal('Lihat contoh',kal(model,'0')+'<p>'+note+'</p>')}</div><div class="pelaku tengah" data-o="0" style="--i:1">[[t:${diriku}:tunjuk]]</div></div>`,'adegan');
 const again=slides.length;
 page('Enam giliran cepat','<div class="atas">{{kep}}<p class="pandu">Bergantian menerjemahkan kartu. Ucapkan jawaban sebelum membuka kartu.</p></div><div class="drill">'+[[ja(jp),id],[meaning,ja(fill(key))],[ja(q),qi],[ai,ja(a)],[ja(model),task],[id,ja(jp)]].map(([x,y],n)=>'<button class="balik" style="--i:'+n+'" aria-expanded="false" onclick="this.setAttribute(\'aria-expanded\',this.getAttribute(\'aria-expanded\')===\'false\')"><span class="muka"><i>'+(n+1)+'</i>'+x+'</span><span class="punggung">'+y+'</span></button>').join('')+'</div>',dasar);
 page('Jepang → Indonesia','{{kep}}<p>Terjemahkan, lalu tunjukkan bagian yang menentukan maknanya.</p><div class="berdua">'+[[fill(key),meaning],[a,ai]].map(([x,y],n)=>'<div class="lembar" style="--i:'+n+'">'+kal(x)+reveal('Lihat terjemahan','<p>'+y+'</p>')+'</div>').join('')+'</div>','hijau');
 page('Indonesia → Jepang','{{kep}}<p>Ucapkan kalimat lengkap, lalu bandingkan dengan contoh.</p><div class="berdua">'+[[qi,q],[task,model]].map(([x,y],n)=>'<div class="lembar" style="--i:'+n+'"><p class="maksud">'+x+'</p>'+reveal('Lihat contoh',kal(y))+'</div>').join('')+'</div>','merah');
 page('Percakapan berpasangan',berdua(kal(q,'0'),reveal('Contoh untuk B',kal(a,'1')+'<p>'+ai+'</p>'),'<p class="pandu">A memulai percakapan. B menjawab tanpa melihat contoh. Tukar peran dan coba jawaban lain yang sesuai.</p>','<button class="utama" onclick="putarSemua()">Putar percakapan</button><button onclick="tukarPeran()">Tukar peran</button>'),'adegan');
 page('Coba tanpa petunjuk','{{kep}}<div class="soal"><div><p class="maksud">'+task+'</p><p>Kamu punya 20 detik. Ucapkan jawaban lalu buat satu contoh lain. Pasanganmu menjelaskan perbedaannya.</p>'+reveal('Periksa jawaban',kal(model)+'<p>'+note+'</p>')+'<button onclick="go('+again+')">Ulangi enam kartu</button></div><div class="waktu"><svg viewBox="0 0 120 120" aria-hidden="true"><circle cx="60" cy="60" r="52"/><circle class="sisa" cx="60" cy="60" r="52" pathLength="100"/></svg><b role="timer">20</b><button class="utama" onclick="mulaiWaktu(this)">Mulai 20 detik</button></div></div>','tinta');
 addQA(i+1,label+' · '+title);
});
add('Penutup',`[[l:judul]]<div class="judul"><small>${ke}　/　Tantangan akhir</small><h2>${hero[0]}</h2><p class="ket">${hero[2]}</p><p class="jp" lang="ja">${hero[1]}</p><p>Gunakan dua pola dan tiga kotoba. Tukar peran, lalu periksa jawaban bersama.</p><nav><button class="utama" onclick="go(0)">Ulangi</button><button onclick="go(first)">Bunpou</button><a href="index.html">Beranda</a></nav></div><div class="barisan">${BAB.pembuka.map((t,i)=>`<div class="pelaku" style="--i:${i+2}">[[t:${t.split(':')[0]}:lambai]]</div>`).join('')}</div>`,'pembuka tutupan');
}

// Navigasi
let pos=0;
// Kalau isi slide sedikit melebihi layar, kecilkan hurufnya (paling kecil 84%)
function paskan(){
 const r=document.documentElement,s=$('stage');r.style.fontSize='';
 const k=s.clientHeight/s.scrollHeight;
 if(k<.995&&k>0)r.style.fontSize=parseFloat(getComputedStyle(r).fontSize)*Math.max(.84,k)+'px';
}
slides.forEach(({title},i)=>$('toc').add(new Option((i+1)+' · '+title,i)));
function go(n){
 if(!leaveQA()){$('toc').value=pos;return}
 qa.dirty=false;jeda.forEach(clearTimeout);jeda=[];putaran++;if('speechSynthesis' in window)speechSynthesis.cancel();
 pos=Number.isInteger(n)?Math.max(0,Math.min(n,slides.length-1)):0;
 const s=slides[pos];
 $('stage').innerHTML='<article class="'+s.gaya+'">'+pasang(s.body)+'</article>';
 $('stage').scrollTop=0;pasangPola();qaStart();paskan();hapusPena();
 if(pos===slides.length-1)sorak();
 $('toc').value=pos;$('num').textContent=(pos+1)+' / '+slides.length;
 $('back').disabled=!pos;$('forward').textContent=pos===slides.length-1?'Awal ↺':'Lanjut →';
 $('bar').style.width=(pos+1)*100/slides.length+'%';
 history.replaceState(null,'','#'+(pos+1));
}
function setFuri(show){
 document.body.classList.toggle('noFuri',!show);
 $('furi').setAttribute('aria-pressed',String(show));
 $('furi').title=show?'Sembunyikan furigana':'Tampilkan furigana';
}
$('furi').onclick=()=>setFuri($('furi').getAttribute('aria-pressed')!=='true');
// Pena untuk mencoret di layar
const kanvas=$('kanvas');let garisan=null;
function hapusPena(){const r=kanvas.getBoundingClientRect(),d=window.devicePixelRatio||1;kanvas.width=r.width*d;kanvas.height=r.height*d}
function setPena(on){kanvas.hidden=!on;$('pena').setAttribute('aria-pressed',String(on));$('hapus').hidden=!on;if(on)hapusPena()}
$('pena').onclick=()=>setPena(kanvas.hidden);$('hapus').onclick=hapusPena;
kanvas.onpointerdown=e=>{const c=kanvas.getContext?.('2d');if(!c)return;const d=window.devicePixelRatio||1;kanvas.setPointerCapture(e.pointerId);c.strokeStyle='#bf1e2e';c.lineWidth=6*d;c.lineCap=c.lineJoin='round';c.beginPath();c.moveTo(e.offsetX*d,e.offsetY*d);garisan=[c,d]};
kanvas.onpointermove=e=>{if(!garisan)return;const [c,d]=garisan;c.lineTo(e.offsetX*d,e.offsetY*d);c.stroke()};
kanvas.onpointerup=kanvas.onpointercancel=()=>garisan=null;
$('stage').onclick=e=>{const b=e.target.closest('.bunyi');if(b)ucap(b.dataset.say,b.dataset.o,b)};
// Jawaban yang baru dibuka selalu terlihat
$('stage').addEventListener('toggle',e=>{if(e.target.open)e.target.scrollIntoView?.({block:'nearest'})},true);
// Geser kiri atau kanan di ponsel
let sentuh=null;
$('stage').addEventListener('touchstart',e=>{sentuh=e.touches.length===1&&!e.target.closest('input,textarea,select')?[e.touches[0].clientX,e.touches[0].clientY]:null},{passive:true});
$('stage').addEventListener('touchend',e=>{if(!sentuh)return;const t=e.changedTouches[0],x=t.clientX-sentuh[0],y=t.clientY-sentuh[1];sentuh=null;if(Math.abs(x)>70&&Math.abs(x)>2*Math.abs(y)&&!document.querySelector('.tebak'))go(pos+(x<0?1:-1))},{passive:true});
window.addEventListener('resize',()=>{paskan();if(!kanvas.hidden)hapusPena()});
document.fonts?.ready.then(paskan);
$('toc').onchange=e=>{go(+e.target.value);e.target.blur()};
$('back').onclick=()=>go(pos-1);
$('forward').onclick=()=>go((pos+1)%slides.length);
$('full').onclick=async()=>{try{if(document.fullscreenElement)await document.exitFullscreen();else await document.documentElement.requestFullscreen()}catch{pesan('Layar penuh tidak tersedia. Coba F11 pada komputer.')}};
document.onfullscreenchange=()=>$('full').querySelector('span').textContent=document.fullscreenElement?'Keluar':'Layar penuh';
document.onkeydown=e=>{
 if(e.isComposing||e.target.closest('input,textarea,select')||qa.busy||e.altKey||e.ctrlKey||e.metaKey)return;
 const key=e.key;
 if(key==='f'||key==='F')return $('full').click();
 if(key===' '&&e.target.closest('summary,button,a'))return;
 const dest={ArrowRight:pos+1,PageDown:pos+1,' ':pos+1,ArrowLeft:pos-1,PageUp:pos-1,Home:0,End:slides.length-1};
 if(Object.hasOwn(dest,key)){e.preventDefault();go(dest[key])}
};
setFuri(true);
go(Number(location.hash.slice(1))-1);
window.addEventListener('hashchange',()=>{const n=Number(location.hash.slice(1))-1;if(n!==pos)go(n)});
