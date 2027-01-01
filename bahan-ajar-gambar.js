// Gambar Bahan Ajar JNLC. Semua digambar sendiri dalam SVG, tanpa berkas gambar.
// orang({...}) membuat tokoh; GAMBAR berisi kartu kotoba (400×300); LATAR berisi tempat adegan (1280×560).
const P={m:'#bf1e2e',o:'#e19626',h:'#8dc63f',c:'#726659',t:'#2b2623',p:'#fffdf9',mt:'#8f1420',ht:'#4a7a18',hs:'#d9edbf',os:'#fbdfae',ms:'#f4c6c0',cs:'#d8cec3',l:'#bfe0e8',lt:'#4d8fa3',k:'#ffd45c'};
const KULIT=['#f4c8a0','#e0a878','#c68a5c'];
const lingkar=(x,y,r,f,a='')=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" ${a}/>`;
const kotak=(x,y,w,h,f,r=0,a='')=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${f}" ${a}/>`;
const alur=(d,f,a='')=>`<path d="${d}" fill="${f}" ${a}/>`;
const garis=(d,s,w=6,a='')=>`<path d="${d}" fill="none" stroke="${s}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${a}/>`;
const di=(x,y,s,isi,a='')=>`<g transform="translate(${x} ${y}) scale(${s})" ${a}>${isi}</g>`;
const huruf=(x,y,s,f,isi,a='')=>`<text x="${x}" y="${y}" font-size="${s}" fill="${f}" text-anchor="middle" font-weight="900" font-family="'Zen Maru Gothic','Hiragino Maru Gothic ProN','Noto Sans JP',sans-serif" ${a}>${isi}</text>`;

const RAMBUT={
 pendek:[ '', 'M-46 4C-58-44-30-66 2-66C38-66 56-42 46 4C42-8 38-18 30-26C10-18-16-18-32-28C-38-18-42-8-46 4Z'],
 belah:[ '', 'M-46 6C-58-42-34-68 4-66C40-66 56-40 46 6C44-10 40-22 32-32C18-34 0-36-10-46C-16-32-32-22-38-16C-42-10-44-2-46 6Z'],
 tegak:[ '', 'M-46 4C-56-24-50-44-44-52L-36-48L-28-68L-14-60L2-76L14-62L32-70L34-52L50-46C54-28 50-10 46 4C42-10 38-20 32-26C12-20-14-20-32-26C-38-18-42-8-46 4Z'],
 bob:[ 'M-58 44C-66-44-40-70 0-70C40-70 66-44 58 44C40 54-40 54-58 44Z', 'M-44 0C-52-44-28-62 0-62C28-62 52-44 44 0C36-8 28-20 24-32C6-18-22-12-44 0Z'],
 panjang:[ 'M-60 104C-66-40-44-70 0-70C44-70 66-40 60 104C44 112-44 112-60 104Z', 'M-44 4C-52-44-28-62 0-62C28-62 52-44 44 4C40-16 24-30 0-40C-24-30-40-16-44 4Z'],
 sanggul:[ lingkar(0,-70,24,'H')+'', 'M-46 4C-56-42-34-64 0-64C34-64 56-42 46 4C42-14 30-30 0-34C-30-30-42-14-46 4Z'],
 ekor:[ 'M30-46C76-52 84 6 66 60C58 36 54 6 30-8Z', 'M-46 4C-56-42-34-66 0-66C34-66 56-42 46 4C40-10 34-22 26-30C4-16-26-14-46 4Z']};

// o: r rambut, w warna rambut, k kulit 0-2, b warna baju, j jenis baju, l lengan, x topi, a aksesori, hijab warna, bawa svg di (0,152)
function orang(o={}){
 const k=KULIT[o.k||0],b=o.b||P.m,w=o.w||P.t,r=RAMBUT[o.r]||RAMBUT.pendek,be=r[0].startsWith?.('M')?alur(r[0],w):r[0].replace('"H"',`"${w}"`);
 const gelap='rgba(43,38,35,.14)',lengan=o.j==='dokter'?P.p:o.j==='lab'?P.p:b;
 const tangan=(x,y)=>lingkar(x,y,15,k);
 const bentuk='M-82 210C-82 108-60 72-22 64L22 64C60 72 82 108 82 210Z';
 let baju=alur(bentuk,b)+alur('M0 64L22 64C60 72 82 108 82 210L0 210Z',gelap);
 const J={
  kaos:garis('M-24 65Q0 90 24 65','rgba(255,255,255,.55)',6),
  jas:alur('M-24 62L0 124L24 62Z',P.p)+alur('M-7 78H7L11 128L0 142L-11 128Z',o.d||P.m)+garis('M-26 64L-2 150M26 64L2 150',gelap,7),
  blus:alur('M-26 62L0 98L26 62L34 78L2 116L-34 78Z',P.p),
  dokter:alur(bentuk,P.p)+alur('M-24 62L0 130L24 62Z',b)+alur('M0 64L22 64C60 72 82 108 82 210L0 210Z','rgba(43,38,35,.08)')+garis('M0 130V210',P.cs,4)+garis('M-26 70C-34 116-12 130-8 150M26 70C32 100 26 116 24 126',P.t,6)+lingkar(-8,158,10,P.c)+lingkar(24,132,6,P.t),
  lab:alur(bentuk,P.p)+alur('M-24 62L0 130L24 62Z',b)+alur('M0 64L22 64C60 72 82 108 82 210L0 210Z','rgba(43,38,35,.08)')+garis('M0 130V210',P.cs,4)+kotak(24,136,30,26,P.cs,4)+garis('M34 130V146M44 130V146',P.m,5),
  celemek:alur('M-40 112H40L54 210H-54Z',P.p)+garis('M-36 114L-24 66M36 114L24 66',P.p,8)+kotak(-22,156,44,34,P.os,6),
  seragam:alur('M-26 62L0 92L26 62L38 76L8 112L0 104L-8 112L-38 76Z',P.p)+alur('M-9 100H9L14 140L0 132L-14 140Z',o.d||P.o),
  polisi:alur('M-24 62L0 104L24 62Z',P.l)+alur('M-6 78H6L9 112L0 122L-9 112Z',P.t)+garis('M0 124V210',gelap,5)+alur('M-44 118L-38 128L-27 129L-35 137L-33 149L-44 143L-55 149L-53 137L-61 129L-50 128Z',P.k)+kotak(22,124,34,18,gelap,4),
  kerja:alur('M-46 92L-30 210H-54L-64 110ZM46 92L30 210H54L64 110Z',P.k)+kotak(-52,160,104,12,P.p),
  gi:alur('M-22 62L2 116L22 62Z',k)+garis('M-26 62L16 156M26 62L-4 122',P.cs,10)+kotak(-62,160,124,17,o.d||P.t,4)+garis('M0 168L-12 200M4 168L18 198',o.d||P.t,9),
  kimono:alur('M-20 62L0 100L20 62Z',k)+garis('M-26 62L14 140M26 62L-2 112',P.p,10)+kotak(-64,138,128,42,o.d||P.o,4)+garis('M-64 159H64',P.p,5),
  rompi:alur('M-30 66L-10 210H-72L-74 130Q-62 82-30 66ZM30 66L10 210H72L74 130Q62 82 30 66Z',o.d||P.ht)};
 baju+=J[o.j||'kaos']||'';
 const L={
  lambai:`<g class="lambai" style="transform-origin:60px 110px">${garis('M60 108Q112 112 110 58',lengan,34)}${garis('M104 28V10M116 28L122 11M93 34L84 19',k,9)}${tangan(108,38)}${lingkar(108,38,18,k)}</g>`,
  tunjuk:garis('M70 128Q66 176 20 158',lengan,32)+lingkar(8,150,17,k)+garis('M6 148L-4 138',k,10),
  angkat:`<g class="lambai" style="transform-origin:60px 110px">${garis('M60 108Q104 100 88 34',lengan,34)}${lingkar(84,12,17,k)}${garis('M84 8V-18',k,10)}</g>`,
  salam:garis('M70 126Q60 176 20 168M-70 126Q-60 176-20 168',lengan,30)+lingkar(-9,166,16,k)+lingkar(9,166,16,k),
  tolak:`<g class="geleng">${garis('M62 112Q98 150 52 150M-62 112Q-98 150-52 150',lengan,32)}${garis('M46 150L-22 118M-46 150L22 118',k,22)}</g>`,
  pegang:(o.bawa?di(0,152,1,o.bawa):'')+garis('M70 126Q72 178 40 176M-70 126Q-72 178-40 176',lengan,30)+lingkar(-34,172,15,k)+lingkar(34,172,15,k)};
 const X={
  helm:alur('M-54-12C-54-88 54-88 54-12Z',P.k)+kotak(-62,-18,124,13,P.o,6)+kotak(-9,-74,18,56,P.o,8),
  polisi:alur('M-62-34C-60-76 60-76 62-34L46-20H-46Z',P.t)+kotak(-46,-30,92,13,P.c)+alur('M-46-17H46Q40-2 0-2T-46-17Z',P.t)+lingkar(0,-46,9,P.k),
  caping:di(0,-8,1,alur('M-92-10Q-46-30 0-96Q46-30 92-10Q0 8-92-10Z',P.os)+alur('M0-96Q46-30 92-10Q46-2 0-1Z',P.o,'opacity=".45"')+garis('M-50-36Q0-18 50-36',P.o,4)),
  perawat:alur('M-32-46L-38-78Q0-90 38-78L32-46Q0-56-32-46Z',P.p)+garis('M0-76V-60M-8-68H8',P.ht,6),
  koki:lingkar(-26,-84,22,P.p)+lingkar(26,-84,22,P.p)+lingkar(0,-94,25,P.p)+kotak(-34,-80,68,34,P.p,4)+garis('M-30-52H30',P.cs,5),
  gunung:alur('M-50-26C-48-84 48-84 50-26Z',P.m)+alur('M-74-22Q0-46 74-22Q0-10-74-22Z',P.mt),
  renang:alur('M-48-8C-56-78 56-78 48-8Q0-30-48-8Z',P.m)+garis('M-40-34Q0-54 40-34',P.p,6)};
 const A={kacamata:garis('M-32 2a14 14 0 1 0 28 0a14 14 0 1 0-28 0M4 2a14 14 0 1 0 28 0a14 14 0 1 0-28 0M-4 0Q0-4 4 0',P.t,4),
  pelindung:kotak(-36,-12,72,28,'rgba(191,224,232,.75)',12,`stroke="${P.t}" stroke-width="4"`),
  headphone:garis('M-48 2C-54-82 54-82 48 2',P.t,10)+kotak(-60,-14,20,36,P.m,10)+kotak(40,-14,20,36,P.m,10)};
 const mata=o.m==='tutup'?garis('M-25 4Q-17-5-9 4M9 4Q17-5 25 4',P.t,4.5):`<g class="kedip">${alur('M-22 2a5.4 6.6 0 1 0 10.8 0a5.4 6.6 0 1 0-10.8 0M11.2 2a5.4 6.6 0 1 0 10.8 0a5.4 6.6 0 1 0-10.8 0',P.t)}</g>`;
 const mulut=`<g class="diam">${o.m==='kaget'?`<ellipse cx="0" cy="26" rx="6" ry="8" fill="${P.mt}"/>`:garis(o.m==='datar'?'M-8 26H8':'M-11 22Q0 34 11 22',P.mt,4.5)}</g><g class="ucap"><ellipse cx="0" cy="26" rx="10" ry="9" fill="${P.mt}"/><ellipse cx="0" cy="31" rx="6" ry="3.6" fill="#ef8d84"/></g>`;
 const wajah=o.hijab?`<ellipse cx="0" cy="2" rx="36" ry="42" fill="${k}"/>`:lingkar(-43,6,9,k)+lingkar(43,6,9,k)+alur('M-44-10C-44-46 44-46 44-10C46 26 24 50 0 50S-46 26-44-10Z',k);
 const rupa=alur(o.hijab?'M0-40C22-40 36-22 36 2S20 44 0 44Z':'M0-37C30-37 44-26 44-10C46 26 24 50 0 50Z','rgba(150,80,40,.09)')+lingkar(-27,17,7.5,'rgba(214,70,60,.28)')+lingkar(27,17,7.5,'rgba(214,70,60,.28)')+garis('M-23-13Q-17-17-10-14M10-14Q17-17 23-13',w==='#d9d3cb'?P.c:P.t,4)+mata+mulut;
 const jilbab=o.hijab?alur('M-54 14C-60-54-30-70 0-70C30-70 60-54 54 14C56 44 74 66 66 104C30 124-30 124-66 104C-74 66-56 44-54 14Z',o.hijab)+alur('M0-70C30-70 60-54 54 14C56 44 74 66 66 104C44 116 20 119 0 119Z',gelap)+garis('M-34 50Q6 78 48 92',gelap,5):'';
 const kpl=`<g class="kepala">${o.hijab?'':(/bob|panjang/.test(o.r)?'':be)+`<ellipse cx="0" cy="-16" rx="45" ry="46" fill="${w}"/>`}${jilbab}${wajah}${rupa}${o.hijab?'':alur(r[1],w)}${o.a?A[o.a]||'':''}${o.x?X[o.x]:''}</g>`;
 const leher=o.hijab?'':kotak(-15,34,30,38,k)+kotak(-15,44,30,12,'rgba(150,80,40,.18)');
 return `<g class="orang">${!o.hijab&&/bob|panjang/.test(o.r)?alur(r[0],w):''}${leher}${baju}${kpl}${L[o.l]||''}</g>`;
}
// Tokoh tetap JNLC untuk semua bab
const TOKOH={
 rina:{r:'bob',w:'#4a2f22',k:1,b:P.o,j:'blus'},
 ari:{r:'tegak',k:1,b:P.h,j:'kaos'},
 sari:{hijab:P.m,k:1,b:'#a34a52',j:'kaos'},
 yamada:{r:'belah',w:'#5c5048',k:0,b:P.c,j:'jas',a:'kacamata',d:P.h},
 budi:{r:'belah',k:2,b:P.t,j:'jas',d:P.o},
 mika:{r:'ekor',k:0,b:P.m,j:'seragam',d:P.k}};
const tokoh=(n,l,lain)=>orang({...TOKOH[n],l,...lain});
const gTokoh=(n,l,lain)=>`<svg class="tokoh" viewBox="-140 -106 280 316" aria-hidden="true">${tokoh(n,l,lain)}</svg>`;

// Benda yang dipakai berulang
const fuji=(x,y,s=1)=>di(x,y,s,alur('M-150 100Q-70 40-34-60H34Q70 40 150 100Z',P.c)+alur('M6-60H34Q70 40 150 100H30Z','rgba(43,38,35,.22)')+alur('M-34-60H34Q44-30 58-4L36-20L22 4L4-22L-16 2L-30-18L-56-4Q-43-32-34-60Z',P.p));
const awan=(x,y,s=1)=>di(x,y,s,`<g class="awan">${alur('M-44 14a18 18 0 0 1 4-35a26 26 0 0 1 48-6a21 21 0 0 1 34 41Z',P.p)}</g>`);
const pohon=(x,y,s=1,f=P.h)=>di(x,y,s,kotak(-6,0,12,48,P.c,3)+`<g class="goyang">${lingkar(0,-22,34,f)}${lingkar(-22,-4,22,f)}${lingkar(22,-4,22,f)}${alur('M0-56A34 34 0 0 1 32-12A22 22 0 0 1 22 18H0Z','rgba(43,38,35,.1)')}</g>`);
const jendela=(x,y,n,m,f=P.l,w=22,h=24,dx=34,dy=38)=>Array.from({length:n*m},(_,i)=>kotak(x+i%n*dx,y+Math.floor(i/n)*dy,w,h,f,3)).join('');
const gedung=(x,y,w,h,f,isi='')=>kotak(x,y,w,h,f,6)+kotak(x+w/2,y,w/2,h,'rgba(43,38,35,.1)',6)+isi;
const balon=(x,y,w,h,isi,arah=-1)=>`<g class="muncul">${kotak(x,y,w,h,P.p,22)}${alur(arah<0?`M${x+30} ${y+h-4}L${x+18} ${y+h+24}L${x+62} ${y+h-4}Z`:`M${x+w-30} ${y+h-4}L${x+w-18} ${y+h+24}L${x+w-62} ${y+h-4}Z`,P.p)}${isi}</g>`;
const not=(x,y,s,f)=>di(x,y,s,lingkar(0,0,11,f)+garis('M10 0V-44L34-52V-10',f,7)+lingkar(24,-9,11,f));
const koper=alur('M-20-46V-64H20V-46',"none",`stroke="${P.t}" stroke-width="9"`)+kotak(-52,-46,104,88,P.m,14)+kotak(0,-46,52,88,'rgba(43,38,35,.14)',14)+garis('M-28-46V42M28-46V42',P.mt,8)+kotak(-38,40,16,12,P.t,4)+kotak(22,40,16,12,P.t,4);
const bola=(r=52)=>`${lingkar(0,0,r,P.l)}${alur('M-30-40Q-4-52 6-30Q-6-22-4-6Q-20 2-26-12Q-44-10-48-20ZM8 2Q34-8 44 8Q34 38 14 42Q0 24 8 2ZM22-44Q40-32 47-18Q32-20 24-30Z',P.h)}${alur(`M0-${r}A${r} ${r} 0 0 1 0 ${r}A${r*1.1} ${r*1.3} 0 0 0 0-${r}Z`,'rgba(43,38,35,.08)')}`;
const buku=(f=P.m)=>alur('M0-20Q-30-40-74-30V34Q-30 24 0 44Q30 24 74 34V-30Q30-40 0-20Z',P.p)+garis('M-60-12Q-34-18-14-8M-60 6Q-34 0-14 10M60-12Q34-18 14-8M60 6Q34 0 14 10',P.cs,5)+garis('M0-20V44',P.cs,4)+garis('M-78-24V42Q-30 32 0 52Q30 32 78 42V-24',f,8);
const pesawat=alur('M-70 8Q-76-6-54-6H30Q62-4 72 8Q62 20 30 20H-50Q-66 20-70 8Z',P.p)+alur('M-64-4L-82-38H-62L-38-4Z',P.m)+alur('M-10 10L-36 50H-16L26 10Z',P.cs)+alur('M-4-6L-20-34H-6L22-6Z',P.cs)+lingkar(-20,4,4,P.lt)+lingkar(-4,4,4,P.lt)+lingkar(12,4,4,P.lt)+lingkar(28,4,4,P.lt);
const papanNama=(t)=>kotak(-58,-32,116,70,P.ms,10)+kotak(-58,-32,116,22,P.m,10)+kotak(-58,-20,116,10,P.m)+huruf(0,26,28,P.t,t);
const org=(x,y,s,o)=>di(x,y,s,orang(o));
const tanah=(f,y=236)=>alur(`M0 ${y+6}Q100 ${y-14} 210 ${y}T400 ${y-4}V300H0Z`,f);

const G={}; // kartu kotoba 400×300: [warna latar, isi]
const g=(nama,latar,isi)=>{G[nama]=[latar,isi]};
g('saya',P.os,lingkar(200,160,118,P.o)+org(200,121,0.9,{...TOKOH.ari,l:'tunjuk'}));
g('pelajar',P.hs,kotak(0,244,400,56,P.h)+org(200,121,0.9,{...TOKOH.mika,l:'pegang',bawa:kotak(-36,-36,72,56,P.h,6)+kotak(-36,-36,10,56,P.ht,4)+huruf(5,4,28,P.p,'本')})+alur('M132 196Q116 220 118 300H138V210Z',P.t)+alur('M268 196Q284 220 282 300H262V210Z',P.t));
g('insinyur',P.os,`<g class="putar" style="transform-origin:304px 92px">${Array.from({length:8},(_,i)=>`<rect x="294" y="34" width="20" height="24" rx="4" fill="${P.c}" transform="rotate(${i*45} 304 92)"/>`).join('')}${lingkar(304,92,44,P.c)}${lingkar(304,92,18,P.os)}</g>`+garis('M40 300V60H150M40 110L90 60M40 60L84 30L150 60',P.o,10)+garis('M130 60V110',P.t,4)+org(190,121,0.9,{r:'pendek',k:2,b:P.o,j:'kerja',x:'helm',l:'pegang',bawa:kotak(-46,-30,92,54,P.l,4)+garis('M-34-16H0V10M0-4H34',P.p,5)}));
g('anggota',P.ms,kotak(0,0,400,300,P.ms)+garis('M150 0L200 110L250 0',P.m,16)+kotak(112,96,176,172,P.p,18)+kotak(112,96,176,40,P.m,18)+kotak(112,118,176,18,P.m)+kotak(180,106,40,10,P.mt,5)+`<svg x="130" y="146" width="62" height="74" viewBox="-70 -76 140 170">${kotak(-70,-76,140,170,P.l)}${orang({r:'belah',b:P.t,j:'jas'})}</svg>`+huruf(236,196,46,P.t,'員')+garis('M134 240H266',P.cs,9));
g('pegawaibank',P.hs,alur('M40 112L200 34L360 112Z',P.c)+kotak(52,112,296,18,P.t)+[70,130,250,310].map(x=>kotak(x,130,26,124,P.p,4)+kotak(x+13,130,13,124,'rgba(43,38,35,.1)')).join('')+kotak(40,254,320,46,P.c)+lingkar(200,78,21,P.k)+huruf(200,89,28,P.t,'¥')+org(200,168,0.78,{r:'bob',b:P.ht,j:'jas',d:P.k,l:'salam'}));
g('pegawaikantor',P.l,gedung(36,70,92,230,P.cs,jendela(50,86,2,5,P.p,26,24,38,40))+gedung(272,36,96,264,P.c,jendela(286,52,2,6,P.k,26,22,40,40))+org(200,121,0.9,{...TOKOH.budi,l:'pegang',bawa:garis('M-14-22V-34H14V-22',P.t,7)+kotak(-44,-22,88,56,P.o,8)+kotak(-44,0,88,7,P.t)}));
g('guru',P.ht,kotak(24,24,352,190,'#2f5212',10)+kotak(24,206,352,12,P.o)+huruf(96,128,84,P.p,'あ')+garis('M300 70H350M300 100H336',P.p,6)+org(226,148,.96,{...TOKOH.yamada,l:'angkat'}));
g('peneliti',P.l,org(150,140,1,{r:'sanggul',k:0,b:P.h,j:'lab',a:'pelindung'})+kotak(232,246,168,54,P.c)+alur('M292 130H326V178L362 240Q366 250 352 250H266Q252 250 256 240L292 178Z','rgba(255,255,255,.8)')+alur('M276 206H342L362 240Q366 250 352 250H266Q252 250 256 240Z',P.m)+`<g class="uap">${lingkar(300,112,8,P.m)}${lingkar(320,88,11,P.m)}${lingkar(302,62,7,P.m)}</g>`);
g('sekolahjepang',P.ms,lingkar(310,76,44,P.m)+gedung(70,110,260,150,P.p,jendela(92,172,2,2,P.l,34,26,46,40)+jendela(240,172,2,2,P.l,34,26,46,40))+alur('M54 116L200 62L346 116Z',P.mt)+kotak(112,118,176,40,P.t,6)+huruf(200,148,29,P.p,'日本語')+kotak(182,196,36,64,P.c,4)+tanah(P.h,256)+pohon(40,214,.9)+pohon(366,220,.8));
g('universitas',P.l,awan(70,60)+gedung(50,140,300,120,P.os,jendela(70,162,3,2,P.p,24,30,36,46)+jendela(236,162,3,2,P.p,24,30,36,46))+gedung(160,62,80,198,P.o)+alur('M150 66L200 22L250 66Z',P.mt)+lingkar(200,104,24,P.p)+garis('M200 90V104L212 110',P.t,5)+alur('M180 260V216Q200 192 220 216V260Z',P.t)+tanah(P.h,256)+pohon(34,214,.9,P.ms)+pohon(372,216,.9,P.ms));
g('asrama','#3b4657',lingkar(330,62,28,P.k)+`<g class="kelip">${lingkar(60,50,3,P.p)}${lingkar(120,30,3,P.p)}${lingkar(250,40,3,P.p)}</g>`+gedung(80,84,240,176,P.c)+Array.from({length:8},(_,i)=>`<g class="${i%3==1?'kelip':''}">${kotak(100+i%4*52,106+Math.floor(i/4)*58,36,36,i%3?P.k:'#4f453c',4)}</g>${kotak(96+i%4*52,144+Math.floor(i/4)*58,44,6,P.cs,2)}`).join('')+kotak(180,218,40,42,P.t,4)+tanah(P.ht,256)+pohon(44,216,.9,P.ht));
g('penjaga',P.os,kotak(40,60,110,240,P.c,6)+kotak(54,78,82,222,P.o,4)+lingkar(122,192,7,P.k)+org(236,121,0.9,{r:'pendek',w:'#d9d3cb',k:1,b:P.p,j:'rompi',l:'pegang',bawa:`<g class="goyang">${lingkar(0,-16,20,'none',`stroke="${P.t}" stroke-width="6"`)}${garis('M-10 4L-20 36M4 6L8 42',P.k,9)}${garis('M-20 34H-10M8 40H18',P.k,7)}</g>`}));
g('nama',P.ms,`<g class="muncul">${kotak(62,72,276,166,P.p,20)}${kotak(62,72,276,46,P.m,20)}${kotak(62,98,276,20,P.m)}${huruf(200,106,28,P.p,'なまえ')}${huruf(200,196,58,P.t,'リナ')}</g>`+`<g class="ayun">${di(322,214,1,`<g transform="rotate(35)">${kotak(-9,-70,18,80,P.k,3)}${alur('M-9 10H9L0 32Z',P.os)}${kotak(-9,-82,18,14,P.m,4)}</g>`)}</g>`);
g('negara',P.os,awan(70,66)+awan(330,90,.8)+di(200,156,1.9,bola())+garis('M104 180Q190 60 290 130',P.p,5,'stroke-dasharray="4 14"')+di(290,128,1,'<g class="lompat">'+alur('M0 0C-26-30-24-58 0-60C24-58 26-30 0 0Z',P.m)+lingkar(0,-38,10,P.p)+'</g>')+di(106,182,.8,alur('M0 0C-26-30-24-58 0-60C24-58 26-30 0 0Z',P.o)+lingkar(0,-38,10,P.p)));
g('hobi',P.os,alur('M200 250C60 160 92 60 160 70Q190 76 200 104Q210 76 240 70C308 60 340 160 200 250Z',P.m,'class="denyut"')+not(190,162,1.1,P.p)+`<g class="goyang">${di(72,90,.8,lingkar(0,0,36,P.p)+alur('M0-14L13-4L8 12H-8L-13-4Z',P.t)+garis('M0-14V-34M13-4L33-10M8 12L20 30M-8 12L-20 30M-13-4L-33-10',P.t,4))}</g>`+di(330,86,.9,lingkar(0,0,38,P.p)+[[-14,-12,P.m],[10,-18,P.o],[18,4,P.h],[-16,12,P.lt]].map(([x,y,f])=>lingkar(x,y,8,f)).join('')+lingkar(4,20,8,P.os)));
g('renang',P.l,lingkar(330,66,34,P.k)+org(206,150,.86,{x:'renang',a:'pelindung',r:'pendek',k:1,b:KULIT[1],j:'-',l:'lambai'})+`<g class="ombak">${alur('M-80 204Q-40 180 0 204T80 204T160 204T240 204T320 204T400 204T480 204V300H-80Z',P.lt)}${garis('M-60 246Q-40 232-20 246T20 246M120 262Q140 248 160 262T200 262M280 242Q300 228 320 242T360 242',P.l,6)}</g>`);
g('sekolah',P.l,awan(80,58)+gedung(50,120,300,140,P.os,jendela(70,142,3,2,P.p,26,26,34,46)+jendela(232,142,3,2,P.p,26,26,34,46))+gedung(166,84,68,176,P.p)+alur('M156 88L200 52L244 88Z',P.m)+lingkar(200,116,18,P.os)+garis('M200 106V116H208',P.t,4)+kotak(182,206,36,54,P.c,4)+tanah(P.h,256)+kotak(20,222,8,60,P.c)+`<g class="kibar" style="transform-origin:28px 0">${kotak(28,150,54,18,P.m)}${kotak(28,168,54,18,P.p)}</g>`+kotak(20,148,8,90,P.c)+pohon(372,214,.8));
g('teman',P.hs,lingkar(200,170,130,P.h)+org(132,150,.86,{...TOKOH.sari})+org(268,150,.86,{...TOKOH.rina,l:'lambai'}));
g('pekerjaan',P.cs,[[0,0,P.ms,{x:'polisi',b:P.lt,j:'polisi',k:1}],[200,0,P.hs,{x:'koki',b:P.p,j:'celemek',r:'pendek'}],[0,150,P.os,{x:'helm',b:P.o,j:'kerja',k:2}],[200,150,P.l,{r:'bob',b:P.m,j:'dokter'}]].map(([x,y,f,o],i)=>`<svg x="${x}" y="${y}" width="200" height="150" viewBox="-133 -110 266 200">${kotak(-140,-120,280,220,f)}${orang(o)}</svg>`).join('')+garis('M200 0V300M0 150H400',P.p,8));
g('iya',P.hs,org(140,142,1,{...TOKOH.ari,m:'tutup',l:'angkat'})+`<g class="muncul">${lingkar(308,136,54,'none',`stroke="${P.m}" stroke-width="18"`)}</g>`);
g('tidak',P.ms,org(160,121,0.9,{...TOKOH.rina,m:'datar',l:'tolak'})+`<g class="muncul">${garis('M292 92L360 160M360 92L292 160',P.m,18)}</g>`);
g('san',P.os,org(128,150,1,{...TOKOH.mika,l:'lambai'})+balon(206,40,172,92,huruf(256,99,34,P.t,'リナ')+huruf(324,99,34,P.m,'さん')));
g('benar',P.hs,org(136,146,1,{...TOKOH.budi,m:'tutup'})+balon(222,44,150,116,garis('M262 104L288 130L336 74',P.ht,16)));
g('salamkenal',P.ms,lingkar(200,150,104,P.m)+org(104,148,.84,{...TOKOH.rina,l:'lambai'})+org(296,148,.84,{...TOKOH.budi,l:'salam'})+kotak(0,286,400,14,P.mt));
g('mohon',P.os,lingkar(200,170,130,P.o)+di(200,160,1,`<g class="angguk">${orang({...TOKOH.mika,m:'tutup',l:'salam'})}</g>`)+garis('M70 84L92 100M60 128H86M330 84L308 100M340 128H314',P.p,8));
g('samasama',P.hs,kotak(0,0,200,300,P.os)+org(78,120,.9,{...TOKOH.sari,m:'tutup'})+org(322,120,.9,{...TOKOH.yamada,m:'tutup'})+`<g class="angguk">${garis('M60 250L160 226','#a34a52',40)}${garis('M340 250L240 226',P.c,40)}${garis('M168 224L216 226',KULIT[1],30)}${garis('M232 224L196 222',KULIT[0],28)}${garis('M196 214L186 236M206 212L198 238',KULIT[0],9)}</g>`);
g('permisi',P.l,kotak(0,250,400,50,P.cs)+garis('M20 276H80M140 276H200M260 276H320',P.p,8)+org(290,146,.84,{...TOKOH.budi,m:'kaget'})+org(120,144,.96,{...TOKOH.ari,l:'angkat'}));
g('siapanama',P.ms,org(112,150,.96,{...TOKOH.yamada})+balon(188,34,186,128,di(280,98,1.05,papanNama('？')),-1));
g('asalmana',P.l,org(110,150,.96,{...TOKOH.sari})+balon(186,30,190,140,di(252,100,.9,bola())+huruf(336,122,64,P.m,'？'),-1));
g('dari',P.l,lingkar(330,210,62,P.p)+lingkar(330,210,34,P.m)+kotak(20,178,104,38,P.m,4)+kotak(20,216,104,38,P.p,4)+garis('M84 160Q180 30 316 130',P.p,6,'stroke-dasharray="6 16"')+di(196,82,1,`<g class="terbang"><g transform="rotate(-4)">${pesawat}</g></g>`));
g('bagaimana',P.os,org(92,129,0.86,{...TOKOH.rina,l:'tunjuk'})+org(312,160,.86,{...TOKOH.ari,m:'kaget'})+`<g class="muncul">${garis('M140 76Q200 30 258 66',P.m,10)}${alur('M248 42L282 74L238 84Z',P.m)}</g>`+huruf(200,122,58,P.t,'？'));
g('ohbegitu',P.hs,org(150,148,1,{...TOKOH.sari,m:'kaget'})+`<g class="muncul">${lingkar(306,96,44,P.k)}${kotak(290,136,32,20,P.c,5)}${garis('M296 92L306 104L316 92',P.o,6)}${garis('M306 30V16M360 96H374M344 58L356 46M268 58L256 46',P.o,8)}</g>`);
g('contoh',P.ms,kotak(92,30,216,250,P.p,14)+Array.from({length:6},(_,i)=>lingkar(92,62+i*38,8,P.c)).join('')+`<g class="muncul">${lingkar(150,84,30,P.m)}${huruf(150,97,34,P.p,'例')}</g>`+garis('M196 76H280M196 98H256',P.t,8)+garis('M126 150H280M126 186H280M126 222H230',P.cs,8)+kotak(118,136,172,30,P.k,8,'opacity=".55"'));
g('pegawainegeri',P.l,gedung(40,96,320,164,P.p,jendela(62,140,3,2,P.l,24,30,34,48)+jendela(244,140,3,2,P.l,24,30,34,48))+kotak(28,82,344,20,P.c,4)+kotak(132,106,136,28,P.ht,6)+huruf(200,128,21,P.p,'市役所')+kotak(0,260,400,40,P.hs)+org(330,158,0.74,{r:'belah',b:P.ht,j:'jas',d:P.p,l:'salam'}));
g('pengajar',P.ht,kotak(24,22,352,196,'#2f5212',10)+kotak(24,210,352,12,P.o)+huruf(92,92,40,P.p,'12+8')+huruf(92,146,40,P.k,'=20')+org(246,121,0.9,{r:'sanggul',k:1,b:P.m,j:'blus',a:'kacamata',l:'pegang',bawa:`<g transform="scale(.6)">${buku(P.o)}</g>`}));
g('iburumah',P.ms,kotak(0,236,400,64,P.c)+kotak(268,180,110,56,P.t,8)+alur('M276 148H370V166Q370 184 350 184H296Q276 184 276 166Z',P.cs)+kotak(270,140,106,12,P.m,6)+`<g class="uap">${garis('M304 124Q296 112 304 100T304 78M340 124Q332 112 340 100T340 78',P.p,7)}</g>`+org(146,146,1,{r:'panjang',w:'#4a2f22',k:0,b:P.h,j:'celemek',l:'angkat'}));
g('dokter',P.l,kotak(40,40,86,110,P.p,8)+garis('M83 66V122M55 94H111',P.ht,16)+org(226,146,1.02,{r:'belah',k:0,b:P.lt,j:'dokter',a:'kacamata'}));
g('pengacara',P.cs,kotak(0,0,400,300,P.cs)+di(302,140,1.1,`<g class="timbang">${garis('M-54-50H54',P.o,9)}${garis('M-54-50L-74 0M-54-50L-34 0M54-50L34 0M54-50L74 0',P.c,4)}${alur('M-78 0H-30Q-54 30-78 0ZM30 0H78Q54 30 30 0Z',P.o)}</g>`+garis('M0-66V74',P.o,10)+kotak(-34,70,68,14,P.o,5))+org(140,148,1,{r:'sanggul',k:1,b:P.t,j:'jas',d:P.m})+lingkar(104,266,9,P.k));
g('perawat',P.l,lingkar(200,160,120,P.lt)+org(200,121,0.9,{r:'bob',w:'#4a2f22',k:0,b:'#ef9d96',j:'blus',x:'perawat',l:'pegang',bawa:kotak(-32,-44,64,76,P.c,6)+kotak(-26,-34,52,60,P.p,3)+garis('M-16-16H16M-16 0H8',P.m,5)}));
g('petani',P.l,lingkar(324,64,30,P.k)+fuji(90,160,.7)+tanah(P.h,210)+`<g class="goyang">${Array.from({length:9},(_,i)=>garis(`M${16+i*46} 300Q${12+i*46} 262 ${26+i*46} 236`,P.ht,5)+`<ellipse cx="${28+i*46}" cy="232" rx="6" ry="13" fill="${P.k}" transform="rotate(20 ${28+i*46} 232)"/>`).join('')}</g>`+org(216,121,0.9,{k:2,b:P.lt,j:'kaos',x:'caping',l:'pegang',bawa:garis('M-10 20L-24-40M0 20V-46M10 20L24-40',P.ht,5)+[[-25,-44],[0,-50],[25,-44]].map(([x,y])=>`<ellipse cx="${x}" cy="${y}" rx="7" ry="14" fill="${P.k}"/>`).join('')+kotak(-14,6,28,9,P.m,4)}));
g('bulutangkis',P.hs,garis('M0 226H400',P.p,8)+`<g class="ayunraket" style="transform-origin:110px 270px"><g transform="rotate(24 160 150)">${kotak(152,186,16,108,P.t,6)}<ellipse cx="160" cy="118" rx="54" ry="70" fill="${P.p}" stroke="${P.m}" stroke-width="12"/>${garis('M124 84V152M142 64V172M160 54V182M178 64V172M196 84V152M112 100H208M112 122H208M116 144H204',P.cs,3)}</g></g>`+`<g class="lompat"><g transform="translate(306 96) rotate(38)">${alur('M-32-58H32L14 6H-14Z',P.p)}${garis('M-16-56L-8 4M0-56V4M16-56L8 4M-26-34H26',P.cs,4)}${alur('M-15 6H15V14Q0 34-15 14Z',P.m)}</g></g>`);
g('tenis','#c8703a',garis('M0 240H400M70 300L110 240M330 300L290 240',P.p,8)+`<g class="ayunraket" style="transform-origin:120px 280px"><g transform="rotate(-28 190 150)">${kotak(180,178,20,112,P.t,8)}<ellipse cx="190" cy="112" rx="60" ry="72" fill="${P.p}" stroke="${P.o}" stroke-width="14"/>${garis('M150 76V148M170 56V168M190 48V176M210 56V168M230 76V148M136 92H244M132 114H248M138 136H242',P.cs,3)}</g></g>`+`<g class="lompat">${lingkar(312,106,30,'#d6e23c')}${garis('M292 86Q312 106 294 128M332 86Q314 106 332 128',P.p,5)}</g>`);
g('mendaki',P.os,lingkar(312,74,40,P.m)+fuji(210,166,1.25)+awan(80,78,.9)+tanah(P.h,250)+garis('M60 290Q150 262 200 230T236 170',P.p,7,'stroke-dasharray="3 15"')+org(92,222,.62,{r:'pendek',k:1,b:P.o,j:'kaos',x:'gunung',l:'angkat'}));
g('membaca',P.os,lingkar(200,150,124,P.p)+org(200,121,0.9,{...TOKOH.sari,m:'tutup',l:'pegang',bawa:buku()}));
g('wisata',P.l,lingkar(70,66,30,P.k)+fuji(290,186,.9)+tanah(P.h,242)+`<g class="terbang">${di(250,70,.8,pesawat)}</g>`+di(128,212,1.15,koper)+alur('M140 236l24-8 8 22-24 8Z',P.k));
g('film','#2b2623',alur('M330 50L60 10V210Z','rgba(255,212,92,.16)')+kotak(36,30,328,170,P.p,8)+lingkar(200,115,62,P.ms)+`<g class="denyut">${alur('M182 84L232 115L182 146Z',P.m)}</g>`+di(92,232,1,alur('M-30-20H30L22 50H-22Z',P.m)+alur('M-12-20H-2L-4 50H-12ZM12-20H2L4 50H12Z',P.p)+[[-22,-26],[-6,-34],[10,-28],[24,-24],[2,-22]].map(([x,y])=>lingkar(x,y,12,P.os)).join(''))+Array.from({length:4},(_,i)=>lingkar(180+i*58,290,26,'#4f453c')).join(''));
g('musik',P.ms,org(190,146,1.04,{...TOKOH.ari,b:P.t,a:'headphone',m:'tutup'})+`<g class="lompat">${not(310,120,1.1,P.m)}</g><g class="lompat" style="animation-delay:-.7s">${not(50,150,.9,P.o)}</g>`);
g('belanja',P.hs,org(200,126,1,{r:'panjang',k:1,b:P.p,j:'kaos',w:'#4a2f22'})+`<g class="ayun">${di(92,214,1,garis('M-20-40Q0-78 20-40',P.t,6)+alur('M-44-42H44L50 50H-50Z',P.m)+lingkar(0,6,18,P.p))}</g>`+`<g class="ayun" style="animation-delay:-.6s">${di(312,214,1,garis('M-20-40Q0-78 20-40',P.t,6)+alur('M-44-42H44L50 50H-50Z',P.o)+alur('M0-14L8 2L26 4L12 16L16 34L0 24L-16 34L-12 16L-26 4L-8 2Z',P.p))}</g>`);
g('foto',P.cs,kotak(84,96,232,150,P.t,24)+alur('M154 98L170 66H230L246 98Z',P.t)+kotak(84,138,232,34,P.m)+lingkar(200,172,62,P.p)+lingkar(200,172,48,P.lt)+lingkar(200,172,26,P.t)+lingkar(186,156,10,P.p)+kotak(272,112,28,16,P.k,4)+kotak(104,84,36,14,P.m,5)+`<g class="kelip">${garis('M330 84L356 62M340 108H372M312 66L320 36',P.p,9)}</g>`);
g('memasak',P.os,kotak(0,240,400,60,P.c)+`<g class="uap">${garis('M252 110Q240 94 252 78T252 46M292 110Q280 94 292 78T292 46M332 110Q320 94 332 78T332 46',P.p,9)}</g>`+kotak(210,140,164,16,P.mt,8)+alur('M220 156H364V206Q364 240 332 240H252Q220 240 220 206Z',P.m)+alur('M292 156H364V206Q364 240 332 240H292Z','rgba(43,38,35,.14)')+kotak(194,166,30,14,P.t,7)+kotak(360,166,30,14,P.t,7)+org(108,144,.94,{r:'pendek',k:1,b:P.p,j:'celemek',x:'koki',l:'lambai'}));
g('animasi',P.l,kotak(56,46,288,186,P.t,18)+kotak(72,62,256,154,P.h,8)+lingkar(290,92,22,P.k)+alur('M72 180Q140 146 200 176T328 166V208Q328 216 320 216H80Q72 216 72 208Z',P.ht)+`<g class="lompat">${di(196,146,.9,alur('M-34-22L-46-62L-10-42ZM34-22L46-62L10-42Z',P.o)+lingkar(0,0,46,P.o)+`<ellipse cx="0" cy="16" rx="26" ry="20" fill="${P.p}"/><g class="kedip">${lingkar(-17,-6,7,P.t)}${lingkar(17,-6,7,P.t)}</g>`+alur('M-7 8H7L0 16Z',P.t)+garis('M-10 20Q0 30 10 20',P.t,4))}</g>`+kotak(170,232,60,22,P.t)+kotak(130,252,140,14,P.t,7));
g('polisi',P.l,gedung(20,110,110,190,P.p,kotak(20,110,110,34,P.lt)+huruf(75,136,24,P.p,'交番')+kotak(40,170,70,130,P.l,4))+`<g class="kelip">${lingkar(75,94,16,P.m)}</g>`+org(244,121,0.9,{k:0,b:P.lt,j:'polisi',x:'polisi',l:'salam'}));

const gbr=n=>{const [f,isi]=G[n]||[P.os,lingkar(200,150,70,P.o)];return `<svg class="gbr" viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${kotak(-200,-200,800,700,f)}${isi}</svg>`};

// Tempat adegan 1280×560
const LATAR={
 judul:`${kotak(0,0,1280,560,P.os)}<g class="terbit">${lingkar(900,250,210,P.m)}</g>${awan(220,110,1.6)}${awan(620,70,1.1)}${di(900,396,2.3,fuji(0,0,1))}${alur('M0 470Q240 380 560 452T1280 400V560H0Z',P.h)}${alur('M0 520Q420 440 800 500T1280 470V560H0Z',P.ht)}${pohon(90,420,1.5,P.ms)}${pohon(1200,390,1.4,P.ms)}<g class="kelopak">${[[120,60],[420,20],[700,90],[1010,40],[1180,120]].map(([x,y])=>`<ellipse cx="${x}" cy="${y}" rx="9" ry="6" fill="#e98b93"/>`).join('')}</g>`,
 kelas:`${kotak(0,0,1280,560,P.os)}${kotak(300,40,680,270,'#2f5212',10)}${kotak(288,304,704,16,P.o,6)}${garis('M360 110H520M360 150H470',"rgba(255,255,255,.35)",8)}${huruf(860,210,120,'rgba(255,255,255,.3)','あ')}${kotak(40,70,210,230,P.p,8)}<svg x="52" y="82" width="186" height="206" viewBox="0 0 186 206">${kotak(0,0,186,206,P.l)}${lingkar(140,50,26,P.m)}${fuji(90,140,.8)}${kotak(0,196,186,20,P.h)}</svg>${garis('M145 82V288',P.p,8)}${kotak(1040,90,180,150,P.p,6)}${kotak(1056,106,64,50,P.ms,4)}${kotak(1136,106,64,50,P.hs,4)}${kotak(1056,172,144,52,P.l,4)}${kotak(0,430,1280,130,P.c)}${kotak(0,418,1280,14,'#5c5148')}`,
 kampus:`${kotak(0,0,1280,560,P.l)}${awan(170,90,1.5)}${awan(1100,70,1.3)}${di(330,20,1.9,G.universitas[1].replace(/<g transform="translate\(70 60\).*?<\/g><\/g>/,''))}${alur('M0 500Q300 450 640 480T1280 470V560H0Z',P.h)}${pohon(90,400,1.9,P.ms)}${pohon(1190,400,1.9,P.ms)}`,
 kantor:`${kotak(0,0,1280,560,P.cs)}${kotak(80,50,1120,270,P.l,8)}<svg x="80" y="50" width="1120" height="270" viewBox="0 0 1120 270" preserveAspectRatio="none">${gedung(60,90,120,200,P.c,jendela(76,106,3,4,P.k))}${gedung(230,40,100,240,P.p,jendela(246,58,2,5,P.l,28,24,40))}${gedung(760,70,130,220,P.o,jendela(778,90,3,4,P.p))}${gedung(940,110,110,180,P.c,jendela(956,126,2,3,P.k,28,24,44))}${awan(560,70,1.3)}</svg>${garis('M360 50V320M640 50V320M920 50V320',P.p,12)}${kotak(0,440,1280,120,P.c)}${pohon(40,392,1.5)}${pohon(1240,392,1.5)}`,
 kota:`${kotak(0,0,1280,560,P.l)}${awan(300,80,1.6)}${awan(880,110,1.2)}${gedung(30,150,200,350,P.p,jendela(56,180,4,6,P.l,26,28,40,46))}${gedung(250,230,210,270,P.o,jendela(276,300,4,3,P.p,26,28,42,50)+kotak(262,246,186,38,P.m,6)+huruf(355,274,26,P.p,'さくら'))}${gedung(830,200,190,300,P.h,jendela(856,230,3,5,P.p,30,28,52,46))}${gedung(1040,120,210,380,P.c,jendela(1066,150,4,7,P.k,26,26,44,44))}${kotak(0,490,1280,70,P.cs)}${garis('M40 528H200M300 528H460M560 528H720M820 528H980M1080 528H1240',P.p,8)}${pohon(540,420,1.4,P.ms)}${pohon(740,420,1.3,P.ms)}`};
const latar=n=>`<svg class="latar" viewBox="0 0 1280 560" preserveAspectRatio="xMidYMax slice" aria-hidden="true">${LATAR[n]}</svg>`;
