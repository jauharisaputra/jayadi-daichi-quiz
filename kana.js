'use strict';
const $=id=>document.getElementById(id), app=$('app'), exam=location.pathname.endsWith('kana-quiz.html'), student=$('nama-siswa');
let k=0, group=0, chosen=0, clock, next, epoch=0, strokes=[], pointer=null, session, level=0, audioToken=0;
const names=['Hiragana','Katakana'], cache=new Map();
function read(key){try{return JSON.parse(localStorage.getItem(key))||cache.get(key)||{}}catch{return cache.get(key)||{}}}
function save(key,obj){cache.set(key,obj);try{localStorage.setItem(key,JSON.stringify(obj))}catch{alert('Penyimpanan browser tidak tersedia. Progres hanya berlaku selama halaman ini terbuka.')}}
const learned=read('jnlc.kana.learn');
function clearRun(){
 epoch++;clearInterval(clock);clearTimeout(next);pointer=null;strokes=[];audioToken++;
 window.speechSynthesis?.cancel()
}
function page(html){clearRun();app.innerHTML=html;window.scrollTo(0,0)}
function hero(title,subtitle,c='あ'){return '<div class="hero" data-char="'+c+'"><small>JNLC · '+subtitle+'</small><h1>'+title+'</h1></div>'}
function select(id,label,items,value){return '<label>'+label+'<select id="'+id+'">'+items.map((v,i)=>'<option value="'+i+'" '+(value==i?'selected':'')+'>'+v+'</option>').join('')+'</select></label>'}
function speak(s){
 const t=++audioToken, synth=window.speechSynthesis;
 function fail(){if(t===audioToken)alert('Suara Jepang tidak tersedia. Aktifkan suara Jepang di pengaturan teks ke ucapan perangkat.')}
 if(!synth)return fail();
 synth.cancel();let u=new SpeechSynthesisUtterance(s);u.lang='ja-JP';u.rate=.8;
 const v=synth.getVoices().find(v=>v.lang.startsWith('ja'));if(v)u.voice=v;else if(synth.getVoices().length)return fail();
 u.onerror=fail;synth.speak(u)
}
function route(){
 session=null;group=chosen=0;k=location.hash==='#katakana'?1:0;
 const tab=exam?3:location.hash==='#latihan'?2:k;
 document.querySelectorAll('nav a').forEach((el,i)=>el.classList.toggle('active',i===tab));
 if(exam)setup();else if(tab===2)setup();else study()
}
const tips=[
'Mulai dari a, i, u, e, o. Baca setiap huruf satu ketukan. Bunyi e seperti pada “sate”. Ucapkan shi dengan bunyi sy, chi seperti ci, dan tsu dengan t diikuti s.',
'Bunyikan r dengan satu sentuhan ringan lidah. Huruf ん atau ン mendapat satu ketukan sendiri. Partikel を ditulis wo dan dibaca o.',
'Dua garis pendek ゛ mengubah k → g, s → z, t → d, h → b. Lingkaran ゜ mengubah h → p. Tulis tanda terakhir di kanan atas. じ dan ぢ berbunyi ji, ず dan づ berbunyi zu.',
'Huruf kecil ya, yu, yo digabung dengan huruf berakhir i selain i sendiri. Tulis lebih kecil di kanan bawah kotak berikutnya. きゃ (kya) satu ketukan, きや (kiya) dua.',
'Vokal kecil mengubah bunyi kata serapan. Bandingkan ティ (ti) dengan チ (chi) dan ファ (fa) dengan フア (fua).'
];
function study(){
 const set=all[k].filter(x=>x.g===group), x=set[chosen], count=all[k].filter(z=>learned[z.c]).length;
 page(hero(names[k],count+' / '+all[k].length+' ditandai bisa',k?'ア':'あ')+
 '<details><summary>Panduan mulai & aturan membaca</summary><p>Hiragana dipakai untuk kata Jepang, partikel dan akhiran. Katakana sering dipakai untuk nama asing, kata serapan, bunyi dan penekanan.</p><p>1. Pilih kelompok dan huruf. Baca romaji, dengarkan, lalu tirukan contoh kata.</p><p>2. Putar urutan goresan. Ikuti dari titik merah, angkat jari tiap berganti nomor. Coba lagi tanpa pola.</p><p>3. Tandai huruf yang sudah bisa, lalu buka Latihan. Tanda belajar disimpan bersama di browser ini.</p><p>Partikel は, へ, を dibaca wa, e, o. Contoh わたしはほんをよむ (watashi wa hon o yomu) berarti saya membaca buku.</p><p>Huruf kecil っ atau ッ menahan bunyi satu ketukan. Bandingkan きて (kite, datanglah) dan きって (kitte, perangko). Tulis seperti つ atau ツ kecil di kanan bawah. Dalam バス (basu) tidak ada penahanan, dalam バッグ (baggu) ada.</p><p>Panjangkan vokal satu ketukan pada おばあさん (obaasan, nenek), せんせい (sensei, guru) dan がっこう (gakkou, sekolah). Dalam katakana tarik ー dari kiri ke kanan. コーヒー (koohii) empat ketukan.</p><p>Perhatikan シ dan ン yang goresan panjangnya naik dari kiri bawah, serta ツ dan ソ yang turun dari kanan atas. Bandingkan juga ぬ dan め pada simpul akhirnya.</p></details>'+
 '<section>'+select('group','Kelompok huruf',groups.slice(0,k?5:4),group)+'<div class="note">'+tips[group]+'</div><div class="grid" style="grid-template-columns:repeat('+(group===3?3:5)+',1fr)">'+set.map((z,i)=>'<button lang="ja" data-i="'+i+'" class="'+(chosen===i?'active':learned[z.c]?'done':'')+'">'+z.c+'<small>'+z.r+'</small></button>').join('')+'</div></section>'+
 '<section class="center" id="card"><div class="row"><button id="prev" aria-label="Sebelumnya">‹</button><h2 lang="ja">'+x.c+' · '+x.r+'</h2><button id="forward" aria-label="Berikutnya">›</button></div><div class="word" lang="ja">'+x.word+'</div>'+(x.c==='を'?'hon o yomu':roman(x.word))+' · '+x.meaning+'<div class="row"><button id="sound">Dengar huruf</button><button id="say">Dengar kata</button></div><h2 style="margin-top:22px">Cara menulis</h2><div id="pad"></div><div id="feedback" role="status"></div><button class="wide primary" id="mark">'+(learned[x.c]?'✓ Sudah bisa · batalkan':'Tandai sudah bisa')+'</button><a href="kana.html#latihan">Buka latihan →</a></section>');
 $('group').onchange=e=>{group=+e.target.value;chosen=0;study()};
 function go(i){chosen=(i+set.length)%set.length;study();$('card').scrollIntoView()}
 document.querySelectorAll('[data-i]').forEach(b=>b.onclick=()=>go(+b.dataset.i));
 $('prev').onclick=()=>go(chosen-1);$('forward').onclick=()=>go(chosen+1);
 $('sound').onclick=()=>speak(x.c==='を'?'お':x.c);$('say').onclick=()=>speak(x.word);
 $('mark').onclick=()=>{learned[x.c]=!learned[x.c];save('jnlc.kana.learn',learned);go(chosen)};
 pad(x.c,true)
}
// Each kana occupies its own 109-unit square. Marks follow the base strokes.
function diagram(s){
 return [...s].map((c,i)=>{
 let [b,m]=c.normalize('NFD'),small='ゃゅょっぁぃぅぇぉャュョッァィゥェォ'.includes(b);
 if(small)b=String.fromCharCode(b.charCodeAt(0)+1);
 let ds=b==='ー'?['M15 54 L94 54']:[...paths[b]];
 let tr=small?'translate(32 32) scale(.68)':m?'translate(1 14) scale(.84)':'';
 return '<g transform="translate('+109*i+' 0)"><g transform="'+tr+'">'+ds.map(d=>'<path d="'+d+'"/>').join('')+'</g>'+
 (m==='゙'?'<path d="M76 15l9 10"/><path d="M87 9l9 10"/>':m?'<path d="M86 11a8 8 0 1 1 -.1 0"/>':'')+'</g>'
 }).join('')
}
function pad(s,demo){
 let width=109*s.length;
 $('pad').innerHTML='<div class="pad"><svg viewBox="0 0 '+width+' 109" fill="none" stroke="#d7d2ca" stroke-linecap="round" stroke-linejoin="round" stroke-width="5">'+diagram(s)+'</svg><canvas aria-label="Kotak tulis" width="'+width*4+'" height="436"></canvas></div><p id="strokeCount" class="note"></p><div class="row">'+(demo?'<button id="play">▶ Urutan</button><button id="hide">Tanpa pola</button>':'')+'<button id="undo">Urungkan</button><button id="reset">Hapus</button></div>'+(demo?'<button class="wide" id="check">Periksa tulisan</button>':'');
 const svg=$('pad').querySelector('svg'),cv=$('pad').querySelector('canvas'),ctx=cv.getContext('2d'),lines=[...svg.querySelectorAll('path')];
 let anim=0;
 function redraw(){
 ctx.clearRect(0,0,cv.width,cv.height);ctx.lineCap=ctx.lineJoin='round';ctx.lineWidth=17;ctx.strokeStyle='#174c68';
 for(const line of strokes){ctx.beginPath();for(const p of line)ctx.lineTo(4*p.x,4*p.y);ctx.stroke()}
 $('strokeCount').textContent=strokes.length+' / '+lines.length+' goresan · '+(demo?'Ikuti urutan dengan jari atau mouse.':'Jiplak sesuai arah dan urutan.')
 }
 function stop(){anim++;svg.querySelector('circle')?.remove();for(const line of lines){line.getAnimations().forEach(a=>a.cancel());line.removeAttribute('stroke')}}
 cv.onpointerdown=e=>{
 if(pointer!==null||e.button!==0)return;$('feedback').textContent='';stop();pointer=e.pointerId;cv.setPointerCapture(pointer);strokes.push([]);cv.onpointermove(e)
 };
 cv.onpointermove=e=>{if(pointer!==e.pointerId)return;let b=cv.getBoundingClientRect();strokes.at(-1).push({x:(e.clientX-b.left)*width/b.width,y:(e.clientY-b.top)*109/b.height});redraw()};
 cv.onpointerup=e=>{if(e.pointerId===pointer){cv.onpointermove(e);pointer=null}};
 cv.onpointercancel=e=>{if(pointer===e.pointerId){pointer=null;strokes.pop();redraw()}};
 $('undo').onclick=()=>{pointer=null;strokes.pop();redraw()};
 $('reset').onclick=()=>{stop();pointer=null;strokes=[];redraw();$('feedback').textContent=''};
 redraw();
 if(!demo)return;
 $('check').onclick=()=>{$('feedback').textContent=judge()||'Bagus, guratan sesuai pola.'};
 $('hide').onclick=e=>{stop();svg.style.opacity=svg.style.opacity==='0'?'1':'0';e.target.textContent=svg.style.opacity==='0'?'Tampilkan pola':'Tanpa pola'};
 $('play').onclick=async()=>{
 $('reset').click();svg.style.opacity=1;$('hide').textContent='Tanpa pola';const id=anim;
 for(const [i,line] of lines.entries()){
 if(id!==anim||!svg.isConnected)return;
 $('strokeCount').textContent='Goresan '+(i+1)+' dari '+lines.length;
 const dot=document.createElementNS(svg.namespaceURI,'circle'),p=line.getPointAtLength(0);
 dot.setAttribute('cx',p.x);dot.setAttribute('cy',p.y);dot.setAttribute('r',3);dot.setAttribute('stroke','none');dot.setAttribute('fill','#aa1832');line.parentNode.append(dot);
 let len=line.getTotalLength();line.setAttribute('stroke','#146956');
 try{await line.animate([{strokeDasharray:len,strokeDashoffset:len},{strokeDasharray:len,strokeDashoffset:0}],950).finished}catch{return}
 dot.remove()
 }redraw()
 }
}
// Compare points at equal arc-length intervals, in stroke order.
function judge(){
 const svg=$('pad').querySelector('svg'), lines=[...svg.querySelectorAll('path')];
 if(strokes.length!==lines.length)return 'Perlu '+lines.length+' goresan. Anda menulis '+strokes.length+'.';
 for(const [i,path] of lines.entries()){
 const p=document.createElementNS(svg.namespaceURI,'polyline');p.setAttribute('points',strokes[i].map(a=>a.x+','+a.y).join(' '));
 p.style.visibility="hidden";svg.append(p);
 const len=path.getTotalLength(),n=p.getTotalLength(),m=svg.getScreenCTM().inverse().multiply(path.getScreenCTM()),target=len*m.a;
 let error=0;
 for(let j=0;j<=20;j++){
 let a=path.getPointAtLength(len*j/20).matrixTransform(m),b=p.getPointAtLength(n*j/20);
 error+=Math.hypot(a.x-b.x,a.y-b.y)
 }
 p.remove();if(n<target*.48||n>target*1.95||error/21>Math.min(13,target*.32))return 'Cek bentuk, arah dan urutan goresan ke-'+(i+1)+'.'
 }return ''
}
const modes=['Baca kana','Tulis mengikuti pola','Pilih huruf dari romaji','Ketik romaji','Dikte · dengar dan pilih','Baca kosakata'];
let type=0, category=0, amount=10;
function key(){
 const cls=$('psKelas');
 return 'jnlc.kana.pass.'+JSON.stringify([cls&&cls.closest('.ps-wrap').style.display!=='none'?cls.value:'',student.value.trim().toLowerCase()])
}
function unlocked(){const record=read(key());let i=0;while(i<8&&record[i]===true)i++;return i}
function setup(){
 session=null;$('identity').hidden=!exam;
 if(exam){
 const up=unlocked();level=Math.min(level,up,7);
 page(hero('Uji Kana','15 soal · KKM 80','試')+
 '<section><h2>Pilih level</h2><p class="note">Lulus dengan 12 jawaban benar dalam salah satu mode. Progres baru tersimpan per kelas dan nama di browser ini. Progres lama tanpa nama tidak digunakan untuk sertifikat.</p>'+
 Array.from({length:8},(_,i)=>'<button class="wide '+(level===i?'active':'')+'" data-level="'+i+'" '+(i>up?'disabled':'')+'>'+(i>up?'🔒 ':i<up?'✓ ':'')+names[+(i>=4)]+' '+(i%4+1)+' · '+(i%4===3?'Yōon & kata':groups[i%4])+'</button>').join('')+
 select('type','Mode ujian',modes.slice(0,2),type)+'<p class="note">Baca 10 detik per soal. Tulis 30 detik per soal. Penilaian tulisan otomatis memperkirakan kecocokan dengan pola.</p><button class="primary wide" id="start">Mulai ujian</button>'+(up===8?'<button id="show" class="wide">Lihat sertifikat</button>':'')+'</section>');
 document.querySelectorAll('[data-level]').forEach(b=>b.onclick=()=>{level=+b.dataset.level;setup();$('start').scrollIntoView({block:'center'})});
 if($('show'))$('show').onclick=()=>{certificate(student.value.trim());$('cert').scrollIntoView()}
 }else{
 page(hero('Latihan mandiri','Tanpa batas waktu','練')+'<section>'+
 select('script','Aksara',[...names,'Campuran'],k)+select('cat','Materi',['Semua',...groups.slice(0,k?5:4),'Huruf mirip'],category)+select('type','Latihan',modes,type)+select('amount','Jumlah soal maksimal',['5','10','15','20'],[5,10,15,20].indexOf(amount))+
 '<p class="note">Jumlah menyesuaikan materi. Hasil latihan tidak dikirim. Dikte memerlukan suara Jepang di perangkat.</p><button class="primary wide" id="start">Mulai latihan</button></section>');
 $('script').onchange=e=>{k=+e.target.value;category=0;setup()};
 $('cat').onchange=e=>category=+e.target.value;
 $('amount').onchange=e=>amount=+e.target.selectedOptions[0].text
 }
 $('type').onchange=e=>type=+e.target.value;
 $('start').onclick=()=>start()
}
function shuffle(items){
 let a=[...items];for(let i=a.length-1;i>0;i--){let j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a
}
function start(retry){
 if(exam&&session&&session.key!==key())return setup();
 if(exam&&!student.value.trim())return alert('Pilih kelas dan nama siswa terlebih dahulu.');
 if(exam&&level>unlocked())return setup();
 if(exam)k=+(level>=4);
 let pool=(k===2?all.flat():all[k]).filter(x=>{
 if(exam)return x.g===level%4;
 if(!category)return true;
 if(category!==(k?6:5))return x.g===category-1;
 return [...'ぬめねれわはほるろさきちさらシツソンノクケコユワウフスヌマムアヤ'].includes(x.c)
 });
 function item(x,word=false){return {...x,q:word?x.word:x.c,a:word?(x.c==='を'?'hon o yomu':roman(x.word)):x.r,wordMode:word}}
 let list=shuffle(pool).map(x=>item(x,type===5));
 if(exam&&level%4===3){
 let words=shuffle(all[k].filter(x=>x.word.length<=3&&x.word.length>1&&/[っッーゃゅょャュョ]/.test(x.word)&&!/[ぁぃぅぇぉァィゥェォヴ]/.test(x.word)));
 list=shuffle([...list.slice(0,10),...Array.from(new Map(words.map(x=>[x.word,item(x,true)])).values()).slice(0,5)])
 }
 if(type===4)list=list.filter(x=>!['を','ヲ','ウォ'].includes(x.c));
 if(type===2||type===4)list=Array.from(new Map(list.map(x=>[x.a,x])).values());
 if(type===5)list=Array.from(new Map(list.map(x=>[x.q,x])).values());
 session={items:retry||list.slice(0,exam?15:amount),answers:[],name:student.value.trim(),key:key(),level,k,type};
 $('identity').hidden=true;question()
}
function question(){
 const s=session,i=s.answers.length,x=s.items[i];
 if(!x)return finish();
 const writing=type===1, reverse=type===2||type===4;
 page('<section class="center"><div class="row"><b>'+names[x.k]+' · '+(i+1)+' / '+s.items.length+'</b><span id="clock"></span><button id="quit">Keluar</button></div><progress value="'+i+'" max="'+s.items.length+'"></progress><p>'+modes[type]+'</p>'+
 (type===4?'<button id="listen">▶ Putar ulang</button>':'<div class="big" lang="ja">'+(reverse||writing?x.a:x.q)+'</div>')+
 '<div id="response">'+(writing?'<div id="pad"></div><button id="submit" class="primary wide">Periksa</button>':type===3?'<form><input id="answer" placeholder="Romaji" required autocomplete="off" autocapitalize="off"><button class="primary wide">Jawab</button></form>':'<div class="opts" id="opts"></div>')+'</div><div id="feedback" role="status"></div></section>');
 const current=epoch;let locked=false,deadline=performance.now()+(writing?30000:10000);
 $('quit').onclick=()=>{if(!exam||confirm('Akhiri ujian tanpa menyimpan nilai?'))setup()};
 function respond(value,timeout=false){
 if(locked||epoch!==current)return;
 if(exam&&performance.now()>=deadline)timeout=true;
 if(writing&&!timeout&&(!strokes.length||pointer!==null)){$('feedback').textContent='Selesaikan tulisan terlebih dahulu.';return}
 locked=true;clearInterval(clock);
 const error=timeout?'Waktu habis':writing?judge():value===(reverse?x.q:x.a)?'':'Jawaban kurang tepat';
 s.answers.push({x,error,value:timeout?'—':writing?'Tulisan':value});
 $('response').inert=true;
 $('feedback').innerHTML='<p class="'+(error?'bad':'ok')+'">'+(error||'Benar')+' · '+x.q+' = '+x.a+(x.wordMode?' · '+x.meaning:'')+'</p>';
 if(exam)next=setTimeout(()=>{if(epoch===current)question()},900);
 else{$('feedback').innerHTML+='<button class="primary wide" id="next">Lanjut</button>';$('next').onclick=question}
 }
 if(writing){pad(x.q,false);$('submit').onclick=()=>respond('')}
 else if(type===3){$('answer').form.onsubmit=e=>{e.preventDefault();respond($('answer').value.trim().toLowerCase())};$('answer').focus()}
 else{
 const correct=reverse?x.q:x.a;
 const others=shuffle([...new Set(all[x.k].filter(z=>z.r!==x.r&&(!reverse||z.g===x.g)&&(!x.wordMode||z.word!==x.word)&&!(type===4&&['を','ヲ','ウォ'].includes(z.c))).map(z=>reverse?z.c:x.wordMode?roman(z.word):z.r))].filter(v=>v!==correct));
 for(const v of shuffle([correct,...others.slice(0,3)])){
 const b=document.createElement('button');b.textContent=v;b.onclick=()=>respond(v);$('opts').append(b)
 }
 if(type===4){$('listen').onclick=()=>speak(x.q);$('listen').click()}
 }
 if(exam){
 function tick(){let t=Math.ceil((deadline-performance.now())/1000);$('clock').textContent=Math.max(0,t)+' dtk';if(t<=0)respond('',true)}
 clock=setInterval(tick,150);tick()
 }
}
function certificate(name){
 $('cert')?.remove();app.insertAdjacentHTML('beforeend','<section id="cert"><b>Jayadi Nihongo Learning Center</b><h1>Sertifikat Penyelesaian Uji Kana</h1>Diberikan kepada<h2 id="recipient"></h2>Telah lulus empat level Hiragana dan empat level Katakana dalam mode baca atau tulis dengan nilai minimal 80.<p>Dicetak '+new Date().toLocaleDateString('id-ID')+'</p><button onclick="window.print()">Cetak / PDF</button></section>');$('recipient').textContent=name
}
function finish(){
 const s=session,wrong=s.answers.filter(a=>a.error),total=s.items.length,score=Math.round(100*(total-wrong.length)/total),pass=score>=80;
 page(hero('Nilai '+score,(total-wrong.length)+' dari '+total+' benar','点')+'<section><h2 id="result"></h2><p id="sync" role="status"></p><div class="row"><button id="back">Kembali</button><button id="retry">Ulangi</button><button id="more" class="primary" hidden></button></div><h2 style="margin-top:18px">Pembahasan</h2><div id="review"></div></section>');
 $('result').textContent=exam?s.name+' · '+names[k]+' '+(level%4+1)+' · '+(pass?'LULUS':'BELUM LULUS'):'Latihan selesai';
 for(const {x,error,value} of s.answers){
 let p=document.createElement('p');p.className=error?'bad':'ok';p.textContent=x.q+' → '+x.a+' · '+x.word+' ('+(x.c==='を'?'hon o yomu':roman(x.word))+') = '+x.meaning+(error?' · '+error+' ('+value+')':' ✓');$('review').append(p)
 }
 $('back').onclick=setup;$('retry').onclick=()=>start();
 if(!exam&&wrong.length){$('more').hidden=false;$('more').textContent='Ulangi yang salah';$('more').onclick=()=>start(wrong.map(a=>a.x))}
 if(!exam)return;
 if(pass){
 const record=read(s.key);record[level]=true;save(s.key,record);
 if(level<7){$('more').hidden=false;$('more').textContent='Level berikutnya';$('more').onclick=()=>{level++;setup()}}
 if(Array.from({length:8},(_,i)=>record[i]===true).every(Boolean))certificate(s.name)
 }
 sendScore(s,score,pass,$('sync'))
}
async function sendScore(s,score,pass,el){
 el.textContent='Mengirim nilai…';
 try{
 const res=await fetch('https://script.google.com/macros/s/AKfycbzTJp4IDSI42akRf5W3wSjkhCJ06yG1rB9niZo3ziKIuzOFmd3qJv88kKwg4gzY8cZP/exec',{method:'POST',body:new URLSearchParams({nama:s.name,jenis:names[s.k].toLowerCase(),level:s.level%4+1,mode:s.type?'tulis':'baca',skor:score,status:pass?'LULUS':'BELUM LULUS'}),keepalive:true});
 const reply=(await res.text()).trim();let ok=/^(ok|success|berhasil|data berhasil disimpan)[.!]?$/i.test(reply);
 try{let j=JSON.parse(reply);ok=j.success===true||j.ok===true||j.status==='success'||j.result==='success'}catch{}
 if(!res.ok||!ok)throw Error();el.textContent='Nilai berhasil dikirim.'
 }catch{el.textContent='Pengiriman belum terkonfirmasi. Simpan tangkapan layar dan hubungi Sensei sebelum mengulang.'}
}
student.addEventListener('input',()=>{if(exam&&!session){level=0;const y=scrollY;setup();scrollTo(0,y)}});
window.addEventListener('hashchange',route);route();
