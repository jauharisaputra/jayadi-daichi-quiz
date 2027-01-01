// Benda dan susunan yang dipakai berulang di kartu kotoba Bab 2 dan seterusnya.
// Setiap benda digambar di sekitar titik (0,0), kira-kira 180×180. Pakai: di(x,y,skala,B.nama)
const an=(k,isi,d=0)=>`<g class="${k}"${d?` style="animation-delay:-${d}s"`:''}>${isi}</g>`;
const elips=(x,y,a,b,f,s='')=>`<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${f}" ${s}/>`;
const gl='rgba(43,38,35,.13)',tr='none';
const cakram=(f,r=118,x=200,y=156)=>lingkar(x,y,r,f);
const gabung=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('');
const daun=(x,y,r,f=P.ht)=>`<path d="M0 0Q-12-16 0-34Q12-16 0 0Z" fill="${f}" transform="translate(${x} ${y}) rotate(${r})"/>`;
// wadah
const mangkuk=(f,kuah,isi='')=>elips(0,-14,92,30,f)+elips(0,-14,80,23,kuah)+isi+alur('M-92-14Q0 34 92-14Q84 62 38 74H-38Q-84 62-92-14Z',f)+alur('M0 10Q50 10 92-14Q84 62 38 74H0Z',gl)+kotak(-36,72,72,12,f,4)+garis('M-70 22Q0 54 70 22','rgba(255,255,255,.45)',5);
const mie=(f)=>garis('M-62-14Q-44-28-26-14T10-14T46-14M-50-4Q-32-18-14-4T22-4T56-6M-50-26Q-30-36-12-26T24-26T54-24',f,7);
const piring=(isi,f=P.p)=>elips(0,38,104,36,P.cs)+elips(0,32,104,36,f)+elips(0,30,74,23,'rgba(43,38,35,.07)')+isi;
const nasi=(s=1)=>di(0,0,s,alur('M-44-8Q-38-46 0-46T44-8Z',P.p)+mangkukKecil(P.m));
const mangkukKecil=f=>alur('M-50-10H50Q46 32 20 38H-20Q-46 32-50-10Z',f)+alur('M0-10H50Q46 32 20 38H0Z',gl);
const nampan=(utama,f=P.mt)=>kotak(-140,-74,280,168,f,18)+kotak(-130,-66,260,150,'#a93a40',14)+di(-82,46,.84,alur('M-44-8Q-38-46 0-46T44-8Z',P.p)+mangkukKecil(P.t))+di(84,46,.84,elips(0,-10,50,15,P.t)+elips(0,-10,42,11,P.o)+kotak(-16,-17,12,10,P.p,2)+kotak(6,-14,12,10,P.p,2)+mangkukKecil(P.t))+di(0,-24,.92,utama);
const sumpit=garis('M-80-70L40 30M-64-82L52 22',P.mt,7);
const gelas=(f,isi='')=>alur('M-38-44H38L30 74H-30Z',f)+alur('M-46-74H46L34 80H-34Z','rgba(255,255,255,.45)',`stroke="${P.p}" stroke-width="6" stroke-linejoin="round"`)+isi+garis('M-28-50L-22 54','rgba(255,255,255,.8)',6);
const cangkir=(f,isi)=>garis('M52-14Q96-20 88 14Q82 42 46 38',f,13)+alur('M-62-34H62Q62 60 24 66H-24Q-62 60-62-34Z',f)+alur('M0-34H62Q62 60 24 66H0Z',gl)+elips(0,-34,62,17,f)+elips(0,-33,52,12,isi)+elips(0,74,86,13,P.cs);
const uap=(x=0,y=-70,f=P.p)=>an('uap',garis(`M${x-22} ${y}Q${x-34} ${y-14} ${x-22} ${y-30}T${x-22} ${y-58}M${x+14} ${y}Q${x+2} ${y-14} ${x+14} ${y-30}T${x+14} ${y-58}`,f,8));
const botol=(f,tutup,label=P.p,tanda='')=>kotak(-16,-92,32,26,tutup,6)+alur('M-15-68H15V-46Q40-34 40-8V74Q40 84 28 84H-28Q-40 84-40 74V-8Q-40-34-15-46Z',f)+alur('M0-68H15V-46Q40-34 40-8V74Q40 84 28 84H0Z',gl)+kotak(-40,-2,80,52,label)+tanda;
const wadah=(f,butir,tutup)=>alur('M-46-40H46L54 76H-54Z','rgba(255,255,255,.75)')+alur('M-49-4H49L54 76H-54Z',f)+kotak(-52,-64,104,28,tutup,8)+butir;
// bangunan: gd(warna, atap, tanda di papan, pintu)
const gd=(f,atap,papan,isi='',lebar=250)=>{const x=-lebar/2;return kotak(x,-70,lebar,160,f,6)+kotak(0,-70,lebar/2,160,'rgba(43,38,35,.07)',6)+kotak(x-10,-86,lebar+20,26,atap,6)+(papan?di(0,-58,1,papan):'')+isi};
const pintuKaca=(x,y,w=70,h=70)=>kotak(x-w/2,y,w,h,P.l,4)+garis(`M${x} ${y}V${y+h}`,P.p,5)+garis(`M${x-8} ${y+h/2}V${y+h/2+12}M${x+8} ${y+h/2}V${y+h/2+12}`,P.t,4);
const tenda=(x,y,w,f,n=6)=>gabung(n,i=>alur(`M${x+i*w/n} ${y}h${w/n}v24a${w/n/2} ${w/n/2} 0 0 1-${w/n} 0Z`,i%2?P.p:f));
const ruang=(f,lantai,isi)=>kotak(-10,0,420,300,f)+kotak(-10,232,420,80,lantai)+isi;
const tempat=(isi,langit=P.l,tn=P.h)=>kotak(-10,0,420,300,langit)+awan(70,56,.9)+awan(332,44,.7)+tanah(tn,244)+di(200,162,1,isi);
const papan=(x,y,w,h,f,isi='')=>kotak(x,y,w,h,f,10)+isi;
const pin=(f=P.m)=>alur('M0 0C-34-40-30-76 0-78C30-76 34-40 0 0Z',f)+lingkar(0,-48,13,P.p);
const panah=(d,f=P.m,w=10)=>garis(d,f,w);
// waktu
const jam=(h,m,f=P.m,r=84)=>{const a=(h%12+m/60)*30,b=m*6;return lingkar(0,0,r,f)+lingkar(0,0,r-13,P.p)+gabung(12,i=>`<rect x="-3" y="${-(r-20)}" width="6" height="${i%3?8:14}" rx="3" fill="${P.c}" transform="rotate(${i*30})"/>`)+`<rect x="-6" y="${-r*.45}" width="12" height="${r*.45+6}" rx="6" fill="${P.t}" transform="rotate(${a})"/><rect x="-4" y="${-r*.68}" width="8" height="${r*.68+6}" rx="4" fill="${P.o}" transform="rotate(${b})"/>`+lingkar(0,0,9,P.t)};
const kalender=(isi,f=P.m,w=180,h=150)=>kotak(-w/2,-h/2,w,h,P.p,14)+kotak(-w/2,-h/2,w,38,f,14)+kotak(-w/2,-h/2+22,w,16,f)+garis(`M${-w/4} ${-h/2-12}V${-h/2+12}M${w/4} ${-h/2-12}V${-h/2+12}`,P.t,9)+isi;
const kisi=(aktif=[],f=P.m,n=5)=>gabung(7*n,i=>{const x=-72+i%7*24,y=-22+Math.floor(i/7)*20;return lingkar(x,y,aktif.includes(i)?11:5,aktif.includes(i)?f:P.cs)});
// tiga kotak berderet (lalu, kini, nanti); yang dimaksud diberi warna dan panah
const deret=(isi,aktif,n=3)=>gabung(n,i=>{const w=n>3?84:112,x=200+(i-(n-1)/2)*(w+10),on=i===aktif;return di(x,on?158:170,1,(on?'<g class="lompat">':'<g opacity=".8">')+kotak(-w/2,-56,w,on?118:96,on?P.p:P.cs,14)+kotak(-w/2,-56,w,26,on?P.m:P.c,12)+kotak(-w/2,-42,w,12,on?P.m:P.c)+di(0,12,1,isi[i])+'</g>')+(on?di(x,78,1,an('lompat',alur('M-16-22H16L0 2Z',P.m),.3)):'')});
const matahari=(r=26)=>an('putar',gabung(8,i=>`<rect x="-4" y="${-r-18}" width="8" height="13" rx="4" fill="${P.o}" transform="rotate(${i*45})"/>`)).replace('class="putar"','class="putar" style="transform-origin:0 0"')+lingkar(0,0,r,P.k);
const bulan=(r=26,f=P.k)=>alur(`M${r*.3}-${r}A${r} ${r} 0 1 0 ${r} ${r*.35}A${r*.85} ${r*.85} 0 0 1 ${r*.3}-${r}Z`,f);
const bintang=(x,y,r=4)=>an('kelip',lingkar(x,y,r,P.p),(x*7+y*3)%13/10);
const malam=(isi='')=>kotak(-10,0,420,300,'#3b4657')+bintang(60,50)+bintang(130,28,3)+bintang(330,96,3)+bintang(250,40)+bintang(36,120,3)+di(326,58,1.1,bulan(30))+isi;
const siang=(isi='')=>kotak(-10,0,420,300,P.l)+di(326,62,1,matahari(28))+isi;
const pagi=(isi='')=>kotak(-10,0,420,300,P.os)+an('terbit',lingkar(200,218,86,P.m)).replace('<circle','<circle')+kotak(-10,222,420,90,P.h)+isi;
// angka besar dengan butir hitung
const angka=(t,n,f=P.m)=>lingkar(n?126:200,150,94,f)+`<text x="${n?126:200}" y="${t.length>2?172:190}" font-size="${t.length>3?56:t.length>2?74:112}" fill="${P.p}" text-anchor="middle" font-weight="900" font-family="Nunito,sans-serif">${t}</text>`+(n?gabung(n,i=>{const k=n>6?3:2,b=Math.ceil(n/k),x=300+(i%k-(k-1)/2)*44,y=150+(Math.floor(i/k)-(b-1)/2)*48;return an('lompat',lingkar(x,y,18,P.o)+alur(`M${x-3} ${y-16}Q${x+2} ${y-28} ${x+12} ${y-28}Q${x+10} ${y-18} ${x-3} ${y-16}Z`,P.ht),i*.13)}):'');
const tulis=(x,y,s,f,t)=>`<text x="${x}" y="${y}" font-size="${s}" fill="${f}" text-anchor="middle" font-weight="900" font-family="Nunito,sans-serif">${t}</text>`;
const koin=(r=30,f=P.k)=>lingkar(0,0,r,P.o)+lingkar(0,0,r-5,f)+tulis(0,r*.42,r*1.15,P.c,'¥');
const uang=(t,f=P.hs)=>kotak(-82,-42,164,84,f,8)+kotak(-72,-32,144,64,tr,6,`stroke="${P.ht}" stroke-width="4"`)+lingkar(0,0,25,P.p)+tulis(0,9,25,P.ht,t);
// dua orang berbicara dengan isi balon
const obrol=(a,b,isi,w=180,h=110)=>org(94,166,.8,a)+(b?org(318,166,.8,b):'')+balon(b?110:170,20,w,h,di((b?110:170)+w/2,20+h/2,1,isi));
const TK=(n,o)=>({...TOKOH[n],...o});
const titik=`<g class="kelip">${lingkar(-34,0,10,P.c)}${lingkar(0,0,10,P.c)}${lingkar(34,0,10,P.c)}</g>`;
const tanya=(s=90,f=P.m)=>huruf(0,s*.36,s,f,'？');
const centang=(f=P.ht,w=16)=>garis('M-34 2L-8 28L38-26',f,w),silang=(f=P.m,w=16)=>garis('M-28-28L28 28M28-28L-28 28',f,w);
const B={
 // alat tulis dan bacaan
 notebook:kotak(-58,-80,122,160,P.h,10)+kotak(4,-80,60,160,gl,10)+gabung(7,i=>garis(`M-66 ${-62+i*21}H-46`,P.t,6))+kotak(-28,-52,76,40,P.p,6)+garis('M-16-38H36M-16-26H18',P.cs,5),
 bukuTutup:alur('M-62-84H50Q62-84 62-72V84H-50Q-66 84-66 68V-68Q-66-84-62-84Z',P.m)+kotak(-66,-84,18,160,P.mt,6)+alur('M-50 84Q-66 84-64 68Q-62 60-50 60H62V84Z',P.p)+garis('M-46 72H60',P.cs,4)+kotak(-26,-54,66,30,P.os,4),
 majalah:kotak(-64,-84,128,168,P.p,4)+kotak(-64,-84,128,38,P.m,4)+kotak(-52,-74,82,16,P.p,4)+`<svg x="-64" y="-46" width="128" height="130" viewBox="-96 -76 192 195">${kotak(-100,-80,200,210,P.l)}${orang({r:'panjang',w:'#4a2f22',k:0,b:P.o})}</svg>`+garis('M-52-28H-18M-52-14H-30',P.m,6)+kotak(24,48,32,24,P.k,3),
 koran:kotak(-78,-76,156,152,'#f3ead9',4)+kotak(-78,-2,156,78,gl,4)+kotak(-66,-64,132,24,P.t,3)+kotak(-66,-30,62,48,P.c,3)+lingkar(-36,-8,13,P.os)+garis('M8-26H64M8-12H64M8 2H64M8 16H64M-64 32H-6M-64 46H-6M-64 60H-20M8 32H64M8 46H64M8 60H46',P.c,4),
 katalog:kotak(-76,-62,152,128,P.p,6)+kotak(-76,-62,76,128,P.os,6)+gabung(4,i=>kotak(-68+i%2*35,-52+Math.floor(i/2)*58,29,32,[P.m,P.h,P.lt,P.o][i],4)+garis(`M${-66+i%2*35} ${-12+Math.floor(i/2)*58}h20`,P.c,4))+kotak(12,-52,52,56,P.ms,4)+di(38,-24,.34,B0().kamera)+garis('M14 18H62M14 32H62M14 46H40',P.c,5)+garis('M0-62V66',P.cs,4),
 menu:kotak(-60,-84,120,168,P.mt,8)+kotak(-50,-74,100,148,P.os,4)+garis('M-20-58H20',P.m,8)+gabung(4,i=>lingkar(-32,-26+i*26,8,[P.o,P.m,P.h,P.c][i])+garis(`M-14 ${-26+i*26}H12M28 ${-26+i*26}H38`,P.c,5)),
 kamus:B0().tebal(P.lt)+huruf(6,-8,40,P.p,'あ')+tulis(6,34,30,P.k,'A-Z'),
 bolpen:`<g transform="rotate(38)">${kotak(-12,-72,24,120,P.lt,8)}${kotak(0,-72,12,120,gl,8)}${kotak(-13,-30,26,9,P.k)}${alur('M-12 48H12L3 76H-3Z',P.t)}${kotak(-7,-88,14,18,P.t,4)}${kotak(10,-70,8,48,P.t,4)}</g>`,
 mekanik:`<g transform="rotate(38)">${kotak(-9,-64,18,112,P.h,4)}${kotak(-10,14,20,34,P.t,4)}${alur('M-9 48H9L3 70H-3Z',P.cs)}${garis('M0 70V86',P.t,3)}${kotak(-6,-82,12,20,P.p,3)}${kotak(8,-58,6,40,P.cs,3)}</g>`,
 pensil:`<g transform="rotate(38)">${kotak(-9,-70,18,80,P.k,3)}${alur('M-9 10H9L0 32Z',P.os)}${kotak(-9,-82,18,14,P.m,4)}</g>`,
 surat:kotak(-88,-58,176,116,P.p,8)+garis('M-84-52L0 14L84-52M-84 54L-26-4M84 54L26-4',P.cs,6)+alur('M0 4C-26-12-18-34 0-22C18-34 26-12 0 4Z',P.m),
 perangko:kotak(-58,-70,116,140,P.p,4)+gabung(7,i=>lingkar(-54+i*18,-70,7,P.p)+lingkar(-54+i*18,70,7,P.p))+kotak(-46,-58,92,116,P.l,2)+di(0,26,.3,fuji(0,0))+lingkar(22,-34,12,P.m)+tulis(-22,-34,22,P.t,'84'),
 peta:alur('M-96-56L-32-76L32-56L96-76V56L32 76L-32 56L-96 76Z',P.hs)+alur('M-32-76L32-56V76L-32 56Z',P.os)+garis('M-82 30Q-30-20 6 16T84-30',P.lt,10)+garis('M-84-20L-20 40M50-60L70 50',P.p,7),
 // elektronik
 laptop:kotak(-76,-72,152,104,P.t,10)+kotak(-66,-62,132,84,P.l,4)+alur('M-96 36H96L106 56Q106 62 98 62H-98Q-106 62-106 56Z',P.cs)+kotak(-22,38,44,7,P.c,3)+an('kelip',garis('M-46-40H6M-46-22H30M-46-4H-10',P.p,7)),
 komputer:kotak(-96,-76,136,100,P.t,8)+kotak(-88,-68,120,80,P.lt,4)+garis('M-74-48H-22M-74-30H4M-74-12H-40',P.p,6)+kotak(-44,24,32,18,P.c)+kotak(-66,40,76,9,P.t,4)+kotak(54,-76,48,126,P.c,8)+lingkar(78,-50,7,P.h)+garis('M64-26H92M64-14H92',P.t,4)+kotak(-90,58,126,20,P.cs,5)+garis('M-80 68H26',P.c,4,'stroke-dasharray="6 9"')+elips(66,68,13,10,P.cs),
 tv:kotak(-96,-66,192,122,P.t,10)+kotak(-86,-56,172,102,P.l,4)+alur('M-86 46V16Q-40-14 0 12T86 4V46Z',P.h)+di(40,-22,1,matahari(13))+garis('M-40 60L-54 78M40 60L54 78',P.t,10),
 kamera:kotak(-84,-40,168,104,P.t,16)+alur('M-34-38L-22-62H22L34-38Z',P.t)+kotak(-84,-10,168,24,P.m)+lingkar(0,14,42,P.p)+lingkar(0,14,32,P.lt)+lingkar(0,14,16,P.t)+lingkar(-9,4,6,P.p)+kotak(50,-28,20,11,P.k,3),
 hp:kotak(-46,-86,92,172,P.t,16)+kotak(-38,-72,76,140,P.l,6)+gabung(6,i=>kotak(-29+i%3*21,-58+Math.floor(i/3)*24,16,16,[P.m,P.o,P.h,P.k,P.lt,P.c][i],4))+di(0,26,.5,alur('M-30-40Q-44-20-10 14T40 30L46 12L26 0L14 8Q-4-2-12-20L-4-32L-16-50Z',P.ht)),
 cd:lingkar(0,0,82,P.cs)+lingkar(0,0,76,P.p)+alur('M0 0L54-54A76 76 0 0 1 76 0ZM0 0L-54 54A76 76 0 0 1-76 0Z',P.l)+alur('M0 0L0-76A76 76 0 0 1 54-54ZM0 0L0 76A76 76 0 0 1-54 54Z',P.ms)+lingkar(0,0,24,P.cs)+lingkar(0,0,11,P.c),
 kulkas:kotak(-54,-94,108,186,P.p,12)+kotak(0,-94,54,186,gl,12)+garis('M-54-30H54',P.cs,7)+garis('M-38-64V-44M-38-14V18',P.c,8)+lingkar(18,-62,8,P.m)+kotak(6,10,24,28,P.k,3),
 ac:kotak(-102,-64,204,68,P.p,14)+kotak(-102,-30,204,34,gl,14)+kotak(-84,-22,168,13,P.c,6)+lingkar(80,-46,5,P.h)+an('uap',garis('M-50 24Q-62 40-50 56T-50 84M0 24Q-12 40 0 56T0 84M50 24Q38 40 50 56T50 84',P.lt,8)),
 microwave:kotak(-98,-58,196,122,P.cs,12)+kotak(-86,-46,126,98,P.t,8)+elips(-24,34,42,10,P.l)+an('kelip',di(-24,20,.5,cangkir(P.o,P.c)))+kotak(52,-44,34,18,P.t,4)+gabung(6,i=>lingkar(58+i%3*12,-12+Math.floor(i/3)*14,4,P.c))+lingkar(69,34,12,P.m),
 cuci:kotak(-70,-86,140,172,P.p,12)+kotak(-70,-86,140,36,P.cs,12)+lingkar(44,-68,9,P.m)+kotak(-56,-76,54,16,P.l,4)+lingkar(0,18,52,P.c)+lingkar(0,18,42,P.l)+`<g class="putar" style="transform-origin:0 18px">${alur('M-36 24Q-10-4 0 18T36 12A38 38 0 0 1-36 24Z',P.lt)}${lingkar(14,2,7,P.p)}${lingkar(-12,8,5,P.p)}</g>`,
 penyedot:elips(-38,46,54,34,P.m)+lingkar(-62,68,16,P.t)+lingkar(-12,68,16,P.t)+lingkar(-38,40,15,P.mt)+garis('M0 30Q34-60 52-82',P.c,9)+garis('M52-82L82 66',P.c,10)+kotak(54,66,58,16,P.t,6),
 teko:garis('M-40-64Q0-108 40-64',P.t,10)+alur('M-46-50H46Q62 0 56 78H-56Q-62 0-46-50Z',P.o)+alur('M0-50H46Q62 0 56 78H0Z',gl)+kotak(-46,-64,92,18,P.t,8)+alur('M-44-40L-78-54L-72-30L-50-18Z',P.t)+kotak(-22,-20,44,36,P.p,6)+lingkar(0,-2,8,P.m),
 // barang pribadi
 payung:garis('M0-70V66Q0 86 18 84T32 64',P.t,9)+alur('M-94 2Q-88-76 0-80Q88-76 94 2Q78-14 62 2Q46-14 31 2Q16-14 0 2Q-16-14-31 2Q-46-14-62 2Q-78-14-94 2Z',P.m)+alur('M0-80Q88-76 94 2Q78-14 62 2Q46-14 31 2Q16-14 0 2Z',gl)+garis('M0-80Q-30-50-31 2M0-80Q30-50 31 2',P.mt,4),
 tas:garis('M-30-40Q-30-84 0-84T30-40',P.c,12)+kotak(-82,-42,164,114,P.o,18)+kotak(0,-42,82,114,gl,18)+alur('M-82-24Q-82-42-64-42H64Q82-42 82-24V-4Q0 32-82-4Z',P.c)+kotak(-13,-2,26,26,P.k,5),
 ransel:garis('M-22-64Q0-92 22-64',P.t,9)+alur('M-60 80V-20Q-60-68 0-68T60-20V80Z',P.h)+alur('M0-68Q60-68 60-20V80H0Z',gl)+kotak(-42,10,84,56,P.ht,10)+garis('M-42 28H42',P.p,5)+garis('M-34-30H34',P.ht,8),
 dompet:kotak(-82,-52,164,108,P.c,14)+kotak(-70,-66,120,40,P.hs,4)+kotak(-82,-36,164,92,'#8a7c6e',14)+kotak(38,-10,54,38,P.c,10)+lingkar(58,9,8,P.k)+garis('M-70-22H70','rgba(255,255,255,.4)',4,'stroke-dasharray="8 8"'),
 sepatu:alur('M-92 44V-20Q-70-8-52-34L-30-46Q-6-6 50 2Q92 8 92 44Z',P.m)+kotak(-94,40,188,18,P.p,8)+garis('M-26-30L-8-40M-12-14L6-24M4-2L22-12',P.p,6)+alur('M-92 20Q-70 20-62 44H-92Z',P.mt),
 mobil:alur('M-104 30V4Q-102-10-84-12L-60-16L-34-50H34L62-16L90-10Q104-6 104 10V30Z',P.m)+alur('M-46-16L-26-42H-4V-16ZM6-16V-42H28L48-16Z',P.l)+kotak(-104,22,208,12,P.mt,5)+[-58,58].map(x=>lingkar(x,34,23,P.t)+lingkar(x,34,11,P.cs)).join('')+lingkar(96,4,7,P.k),
 // minuman dan bumbu
 gula:wadah(P.p,gabung(5,i=>kotak(-36+i*16,[40,52,36,54,42][i],13,13,P.cs,2)),P.ms)+`<g transform="rotate(14)">${garis('M24-98V-54',P.c,7)}</g>`,
 garam:alur('M-36-30H36L44 80H-44Z','rgba(255,255,255,.85)')+alur('M-40 14H40L44 80H-44Z',P.cs)+alur('M-36-30Q-34-68 0-68T36-30Z',P.c)+gabung(5,i=>lingkar(-16+i%3*16,-50+Math.floor(i/3)*11,3,P.p)),
 kecap:botol('#5a2f1c',P.m,P.os,alur('M0 2Q18 24 0 42Q-18 24 0 2Z','#5a2f1c')),
 saus:botol('#8a3b1e',P.t,P.k,di(0,24,.28,B0().tonkatsu)),
 air:gelas(P.l,an('uap',lingkar(-8,20,5,P.p)+lingkar(12,-4,4,P.p))),
 jus:garis('M14-60L32-104L54-98',P.m,7)+gelas(P.o)+lingkar(40,-66,22,P.o)+lingkar(40,-66,16,P.k),
 tehhitam:cangkir(P.p,'#b5532a')+garis('M-20-30L-34 6',P.cs,3)+kotak(-48,4,26,28,P.m,3)+uap(4,-58),
 kopi:cangkir(P.m,'#4a2f22')+uap(0,-58,P.c),
 tehhijau:alur('M-52-50H52L42 72H-42Z',P.ht)+alur('M0-50H52L42 72H0Z',gl)+elips(0,-50,52,14,P.ht)+elips(0,-49,43,10,P.h)+garis('M-40 0H40',P.hs,5)+uap(0,-74,P.ht),
 susu:alur('M-42-36L-24-74H24L42-36V82H-42Z',P.p)+alur('M0-74H24L42-36V82H0Z',gl)+kotak(-26,-92,52,20,P.lt,4)+kotak(-42,0,84,42,P.lt)+elips(0,20,22,13,P.p)+lingkar(-8,18,3,P.t)+lingkar(8,18,3,P.t),
 wine:alur('M-38-84H38Q46-4 0 2Q-46-4-38-84Z','rgba(255,255,255,.7)')+alur('M-41-46H41Q38-2 0-2T-41-46Z',P.m)+garis('M0 0V70',P.p,9)+elips(0,76,40,9,P.p),
 bir:garis('M44-24H74Q82-24 82-10V34Q82 46 70 46H44',P.p,13)+kotak(-50,-50,96,130,P.k,10)+garis('M-24-20V60M0-20V60M24-20V60','rgba(255,255,255,.6)',8)+lingkar(-34,-54,22,P.p)+lingkar(0,-64,26,P.p)+lingkar(32,-54,21,P.p)+kotak(-52,-54,100,18,P.p,8),
 sake:alur('M-50-70H-22V-34Q0-10-4 30V74H-68V30Q-72-10-50-34Z',P.p)+garis('M-62 20H-10M-62 30H-10',P.lt,5)+alur('M18 34H84Q80 70 62 74H40Q22 70 18 34Z',P.p)+elips(51,34,33,9,P.l),
 // makanan
 ayam:alur('M-60-16Q-40-74 24-58Q76-38 52 12Q30 52-18 40Q-66 28-60-16Z','#c9702f')+alur('M24-58Q76-38 52 12Q30 52-18 40Q30 20 24-58Z',gl)+garis('M-26 34L-58 70',P.p,16)+lingkar(-66,66,13,P.p)+lingkar(-54,80,13,P.p)+garis('M-30-24Q-14-44 10-42','rgba(255,255,255,.5)',7),
 babi:alur('M-84 6Q-80-54-10-54Q82-50 84 0Q82 52-4 52Q-84 50-84 6Z','#ef9d96')+alur('M-84 6Q-80-54-10-54Q82-50 84 0Q50-36-14-36Q-66-30-84 6Z',P.p)+garis('M-44 16Q0-8 50 12M-36 32Q4 16 44 30','#f6c6bf',7),
 sapi:alur('M-82-10Q-74-58-8-56Q76-50 84-6Q80 58 12 56Q-28 50-40 30Q-82 32-82-10Z',P.m)+alur('M-82-10Q-74-58-8-56Q76-50 84-6Q62-40-6-42Q-58-40-66-6Q-64 14-44 18L-40 30Q-82 32-82-10Z',P.p)+garis('M-10-14L20-4L10 20M36 0L52 20',P.ms,7)+lingkar(-40,-10,13,P.p),
 domba:garis('M-74 62L-26 14M-50 74L-8 26M-26 84L14 36',P.p,13)+alur('M-34 16Q-34-54 30-60Q84-50 76 2Q62 48 14 44Q-14 40-34 16Z',P.m)+alur('M-34 16Q-34-54 30-60Q84-50 76 2Q62-34 28-38Q-12-34-14 32Z',P.p),
 udon:mangkuk(P.ht,'#e9c98f',mie(P.p)+lingkar(-22,-18,13,P.ms)+lingkar(-22,-18,5,P.m)+gabung(4,i=>lingkar(20+i*9,-24+i%2*8,5,P.h))),
 soba:alur('M-92 20H92V44H-92Z',P.c)+kotak(-92,14,184,12,'#a8632f',4)+gabung(3,i=>di(-54+i*54,0,1,garis('M-24 8Q-26-26 0-28T24 8M-14 8Q-14-14 2-14T14 8M-24 0Q0-18 24 0','#8d6c4c',7)))+gabung(6,i=>kotak(-40+i*14,-30+i%2*9,12,4,P.t,1))+di(58,60,.5,elips(0,-10,50,15,P.t)+elips(0,-10,42,11,'#5a2f1c')+mangkukKecil(P.t)),
 ramen:mangkuk(P.m,'#d98a3d',mie(P.k)+alur('M30-58H62V-14H34Z',P.t)+elips(-34,-24,24,11,'#e8a58a')+elips(-34,-24,12,5,P.p)+lingkar(8,-26,13,P.p)+lingkar(8,-26,7,P.o)),
 gyudon:mangkuk(P.lt,P.p,alur('M-74-14Q-60-44-34-34Q-16-56 6-38Q30-54 46-34Q70-36 74-12Q0 22-74-14Z','#8a4a2c')+garis('M-44-24Q-20-36 0-20M14-28Q34-38 52-20',P.os,6)+lingkar(2,-30,9,P.m)),
 oyako:mangkuk(P.o,P.p,alur('M-74-14Q-50-46-8-42Q60-48 74-12Q0 22-74-14Z',P.k)+alur('M-40-20l20-14l16 12l-18 12ZM10-30l22-4l6 16l-22 8Z','#d98a5a')+garis('M-50-10Q-20-2 0-14T50-12',P.p,7)+daun(0,-26,10)+daun(8,-24,70)),
 tendon:mangkuk(P.t,P.p,gabung(3,i=>`<g transform="translate(${-36+i*36} -16) rotate(${-14+i*14})">${alur('M-14 10V-46Q0-62 14-46V10Z',P.k)}${garis('M-6-44V0M6-36V4','#d9892a',5)}${alur('M-10-50L-18-76L0-62L18-76L10-50Z',P.m)}</g>`)),
 donburi:mangkuk(P.mt,P.p,alur('M-78-14Q-70-58-30-54Q-12-74 16-60Q56-64 78-14Q0 24-78-14Z',P.p)+garis('M-40-34l8 4M-6-46l9 3M28-36l8 4M-16-22l9 2M50-22l-8 2',P.cs,5))+uap(0,-74),
 sukiyaki:kotak(-118,-18,236,14,P.t,7)+elips(0,-20,96,28,P.t)+elips(0,-20,86,22,'#8a4a2c')+elips(-46,-22,26,11,P.m)+garis('M-60-24Q-46-32-32-22',P.p,4)+kotak(-14,-38,26,18,P.p,3)+kotak(8,-26,26,16,P.p,3)+alur('M36-40l34 6l-10 18l-26-6Z',P.h)+lingkar(18,-42,9,P.o)+alur('M-96-18H96Q90 46 54 50H-54Q-90 46-96-18Z',P.t)+an('kelip',alur('M-44 84Q-52 66-36 56Q-34 68-24 84ZM-10 84Q-16 62 2 54Q4 68 14 84ZM28 84Q22 66 38 56Q42 70 48 84Z',P.o)),
 onigiri:alur('M0-76Q14-76 24-60L80 42Q86 68 60 70H-60Q-86 68-80 42L-24-60Q-14-76 0-76Z',P.p)+alur('M0-76Q14-76 24-60L80 42Q86 68 60 70H0Z',gl)+kotak(-28,16,56,56,P.t,3),
 salmon:alur('M-86 24Q-70-46 10-50Q78-44 88 6Q60 34 10 26Q-40 24-60 46Q-84 48-86 24Z','#ee8257')+alur('M-86 24Q-70-46 10-50Q78-44 88 6Q50-26 4-28Q-56-22-86 24Z',P.c)+garis('M-44 12Q-30-4-20 20M-10 0Q4-10 10 18M28-4Q42-10 46 20',P.os,6),
 umeboshi:elips(0,54,70,18,P.p)+lingkar(-26,20,32,P.m)+lingkar(28,26,30,P.mt)+lingkar(2,-10,30,P.m)+garis('M-42 10Q-28 4-18 16M-10-22Q4-30 14-14M16 20Q30 12 42 24','rgba(255,255,255,.45)',5),
 tunakaleng:elips(0,40,84,26,P.c)+kotak(-84,-10,168,50,P.lt)+elips(0,-10,84,26,P.cs)+elips(0,-12,70,19,'#e9b79a')+garis('M-50-14Q-30-26-10-12T30-14T54-10',P.p,7)+di(0,18,.32,B0().ikan(P.p)),
 mi:elips(0,46,96,24,P.p)+gabung(5,i=>garis(`M${-64+i*6} ${34-i*9}Q-30 ${-4-i*12} 0 ${24-i*11}T${64-i*6} ${30-i*9}`,i%2?P.k:P.os,11))+garis('M40-90L8-4M58-84L20 0',P.mt,7),
 spageti:piring(gabung(4,i=>garis(`M${-52+i*5} ${28-i*9}Q-24 ${2-i*9} 0 ${22-i*9}T${52-i*5} ${26-i*9}`,P.k,10))+alur('M-34-14Q-20-36 4-32Q30-34 34-10Q16 4 0-2Q-20 6-34-14Z',P.m)+daun(0,-26,-30,P.h)+daun(2,-26,40,P.h))+garis('M92-76V60M80-76V-50Q92-36 104-50V-76',P.c,6),
 ikan:B0().ikan(P.lt),
 acar:elips(0,46,86,24,P.p)+gabung(3,i=>lingkar(-44+i*24,20-i%2*8,20,P.k)+lingkar(-44+i*24,20-i%2*8,12,'#ffe79b'))+gabung(3,i=>alur(`M${20+i*16} ${30-i*8}l22-26l12 12l-20 26Z`,P.h))+lingkar(8,6,11,P.m),
 nasi:alur('M-76-12Q-70-76 0-78T76-12Z',P.p)+garis('M-30-44l8 4M4-58l9 3M30-38l8 4M-10-28l9 2M52-24l-8 2',P.cs,5)+alur('M-86-14H86Q80 56 34 66H-34Q-80 56-86-14Z',P.m)+alur('M0-14H86Q80 56 34 66H0Z',gl)+kotak(-32,64,64,11,P.mt,4),
 miso:mangkuk(P.t,'#d99a4e',kotak(-44,-30,22,16,P.p,3)+kotak(6,-26,22,16,P.p,3)+alur('M-16-16q12-14 22-2q-8 10-22 2ZM36-22q12-12 20 0q-8 8-20 0Z',P.ht))+uap(0,-52),
 setmenu:nampan(elips(0,6,62,24,P.p)+di(0,-4,.5,B0().tonkatsu)+alur('M18-2Q26-30 52-18Q58 4 40 10Z',P.h)),
 setsashimi:nampan(elips(0,6,66,25,P.p)+gabung(4,i=>alur(`M${-48+i*16} 6Q${-46+i*16}-22 ${-30+i*16}-20L${-24+i*16} 8Z`,i%2?P.ms:P.m))+daun(38,10,0,P.h)+daun(38,10,40,P.h)),
 settempura:nampan(elips(0,6,66,25,P.p)+gabung(3,i=>di(-30+i*26,0,.6,alur('M-14 12V-40Q0-56 14-40V12Z',P.k)+garis('M-5-36V4M6-30V6','#d9892a',5)+(i<2?alur('M-10-44L-18-68L0-54L18-68L10-44Z',P.m):'')))+alur('M36 8q4-22 22-16q4 16-22 16Z',P.h)),
 setikan:nampan(elips(0,6,68,25,P.p)+di(-2,0,.62,B0().ikan('#a8632f'))+alur('M44 8l18-12l4 16Z',P.k)),
 yakiniku:nampan(elips(0,6,66,25,P.t)+gabung(4,i=>elips(-36+i*22,-2+i%2*8,17,9,'#8a4a2c')+garis(`M${-44+i*22} ${-4+i%2*8}q8-6 16 0`,P.os,3))+alur('M40 4l18-8l4 14Z',P.h))+uap(0,-86),
 sendokgarpu:garis('M-28 84V-20M-46-80V-40Q-46-20-28-20T-10-40V-80M-28-80V-34',P.p,9)+garis('M30 84V-10',P.p,10)+elips(30,-44,20,36,P.p),
 coklat:`<g transform="rotate(-12)">${kotak(-50,-82,100,150,'#5a2f1c',6)}${gabung(8,i=>kotak(-43+i%2*46,-76+Math.floor(i/2)*36,40,30,'#7a452b',4))}${alur('M-58 6L-40-4L-20 8L0-4L20 8L40-4L58 6V82H-58Z',P.m)}${kotak(-58,36,116,20,P.k)}</g>`,
 roti:alur('M-88 44Q-100-4-62-14Q-58-52 0-52T62-14Q100-4 88 44Q86 56 70 56H-70Q-86 56-88 44Z',P.o)+garis('M-34-34L-46 2M0-40V2M34-34L46 2','#c9762a',9)+garis('M-60 0Q-50-28-20-36','rgba(255,255,255,.45)',7),
 kari:piring(alur('M-76 26Q-66-34-10-24L4 42Q-60 46-76 26Z',P.p)+alur('M-10-24Q62-30 78 22Q50 48 4 42Z','#a8632f')+kotak(20,-4,17,14,P.o,4)+kotak(44,8,17,14,P.k,4)+kotak(26,18,14,11,P.o,4))+uap(20,-44),
 telur:elips(-34,24,38,50,P.p)+elips(-34,24,38,50,gl)+elips(-40,20,32,44,P.p)+alur('M0 40Q-4 4 26 8Q40-16 62 4Q94 6 88 36Q92 66 56 62Q34 76 20 58Q0 58 0 40Z',P.p)+lingkar(48,34,19,P.o)+lingkar(42,28,5,P.k),
 bento:kotak(-96,-56,192,124,P.t,14)+kotak(-86,-46,84,104,P.p,6)+lingkar(-44,6,13,P.m)+kotak(6,-46,80,48,P.k,6)+kotak(6,8,38,50,P.h,6)+kotak(50,8,36,50,'#c9702f',6)+garis('M14-22H78','#e2b02e',6)+lingkar(25,30,10,P.m),
 kue:alur('M-84 6L64-44Q92-20 88 20V62H-84Z',P.p)+kotak(-84,26,172,13,P.m)+alur('M-84 6L64-44Q92-20 88 20H-84Z',P.ms)+lingkar(20,-38,20,P.m)+daun(20,-54,20,P.h)+daun(20,-54,-40,P.h),
 salad:mangkuk(P.p,P.h,alur('M-76-14Q-74-52-46-40Q-34-66-6-48Q20-66 36-44Q70-50 76-12Q0 20-76-14Z',P.h)+lingkar(-34,-26,13,P.m)+lingkar(30,-24,13,P.m)+lingkar(0,-34,12,P.hs)+lingkar(0,-34,6,P.h)),
 // buah
 apel:alur('M0-40C-30-62-78-44-76 6C-74 56-36 84-14 76Q0 70 14 76C36 84 74 56 76 6C78-44 30-62 0-40Z',P.m)+alur('M0-40C30-62 78-44 76 6C74 56 36 84 14 76Q0 70 0 76Z',gl)+garis('M0-40Q-2-66 10-78',P.c,8)+daun(8,-58,62,P.h)+garis('M-54-6Q-52-26-36-32','rgba(255,255,255,.55)',8),
 jeruk:lingkar(0,10,70,P.o)+alur('M0-60A70 70 0 0 1 0 80Z',gl)+daun(4,-56,50,P.ht)+daun(-2,-56,-50,P.h)+lingkar(-30,-14,8,'rgba(255,255,255,.5)'),
 stroberi:alur('M0 84Q-76 30-68-20Q-56-54 0-46Q56-54 68-20Q76 30 0 84Z',P.m)+[[-36,-10],[0,-4],[36,-10],[-22,24],[20,24],[0,50]].map(([x,y])=>elips(x,y,4,7,P.k)).join('')+gabung(5,i=>daun(0,-36,-80+i*40,P.h)),
 persik:alur('M0-50C-50-66-86-20-74 26C-64 64-26 76 0 78C26 76 64 64 74 26C86-20 50-66 0-50Z','#f7a9a0')+garis('M0-50Q-26 0-4 50','#e2766c',6)+daun(0,-48,70,P.h)+daun(0,-48,-70,P.ht),
 pir:lingkar(0,16,66,'#d9b45c')+alur('M0-50A66 66 0 0 1 0 82Z',gl)+garis('M0-48Q2-74 14-84',P.c,8)+gabung(9,i=>lingkar(-40+i%3*34+(i>5?8:0),-10+Math.floor(i/3)*28,3,'#a8823a'))+daun(6,-64,64,P.h),
 anggur:garis('M0-60V-88Q20-92 26-82',P.c,8)+[[-44,-34],[-15,-38],[15,-38],[44,-34],[-30,-8],[0,-10],[30,-8],[-16,18],[16,18],[0,46]].map(([x,y])=>lingkar(x,y,19,'#6b4a8a')+lingkar(x-6,y-6,5,'rgba(255,255,255,.45)')).join('')+daun(-2,-62,-70,P.h),
 semangka:alur('M-96-28H96Q90 66 0 70Q-90 66-96-28Z',P.ht)+alur('M-86-28H86Q78 54 0 58Q-78 54-86-28Z',P.hs)+alur('M-76-28H76Q68 42 0 46Q-68 42-76-28Z',P.m)+[[-44,-8],[-14,-10],[16,-8],[46,-10],[-26,16],[4,20],[32,14]].map(([x,y])=>elips(x,y,4,7,P.t)).join(''),
 pisang:alur('M-70-50Q-60 40 40 64Q72 68 84 50Q10 30-34-58Z',P.k)+alur('M-34-58Q10 30 84 50Q72 68 40 64Q-8 30-50-56Z','#e9b52e')+kotak(-74,-76,40,24,P.c,6)+lingkar(80,54,7,P.c),
 // sayur
 kentang:alur('M-78 10Q-80-46-20-50Q20-66 58-36Q92 0 64 38Q30 66-22 56Q-72 54-78 10Z','#c99a5a')+alur('M58-36Q92 0 64 38Q30 66-22 56Q50 30 58-36Z',gl)+[[-36,-14],[6,-28],[34,4],[-10,24],[-48,20]].map(([x,y])=>garis(`M${x} ${y}q5 4 10 0`,'#8d6430',5)).join(''),
 bawangbombai:alur('M0-74Q8-44 42-34Q82-14 76 28Q64 72 0 74Q-64 72-76 28Q-82-14-42-34Q-8-44 0-74Z','#d98a3d')+garis('M0-60Q-46 0 0 72M0-60Q46 0 0 72M0-60V72','#b56a24',5)+garis('M-12 74L-18 86M0 74V88M12 74L18 86',P.c,4),
 wortel:`<g transform="rotate(28)">${alur('M-34-40Q0-58 34-40Q24 40 0 88Q-24 40-34-40Z',P.o)}${garis('M-26-14H-4M4 10H20M-14 34H2','#c9762a',6)}${daun(-10,-44,-28,P.h)}${daun(0,-46,0,P.ht)}${daun(10,-44,28,P.h)}</g>`,
 selada:alur('M0 80Q-40 72-60 44Q-92 30-80-6Q-90-44-50-50Q-36-82 0-72Q36-82 50-50Q90-44 80-6Q92 30 60 44Q40 72 0 80Z',P.h)+alur('M0 76Q-26 50-36 10Q-44-20-18-38Q0-50 18-38Q44-20 36 10Q26 50 0 76Z',P.hs)+garis('M0 72V-20M0 30L-20 6M0 30L20 6M0 4L-14-16M0 4L14-16',P.p,6),
 timun:`<g transform="rotate(-24)">${kotak(-96,-24,150,48,P.ht,24)}${garis('M-76-8H30M-76 8H30',P.h,4,'stroke-dasharray="4 12"')}</g>`+lingkar(58,30,30,P.ht)+lingkar(58,30,25,P.hs)+gabung(6,i=>`<ellipse cx="58" cy="17" rx="3" ry="6" fill="${P.h}" transform="rotate(${i*60} 58 30)"/>`),
 tomat:elips(0,14,76,64,P.m)+alur('M0-50A76 64 0 0 1 0 78Z',gl)+gabung(5,i=>daun(0,-38,-90+i*45,P.ht))+garis('M0-40V-60',P.ht,8)+garis('M-52-4Q-48-22-32-28','rgba(255,255,255,.55)',8),
 kol:lingkar(0,6,76,P.h)+alur('M0-70Q-52-50-46 10Q-40 60 0 82Q40 60 46 10Q52-50 0-70Z',P.hs)+garis('M0-58V76M0-10L-32-34M0-10L32-34M0 26L-34 2M0 26L34 2',P.p,6)+garis('M-74 10Q-60 50-30 66M74 10Q60 50 30 66',P.ht,5),
 daunbawang:`<g transform="rotate(24)">${kotak(-13,-10,26,98,P.p,10)}${garis('M-9 88L-14 98M0 90V100M9 88L14 98',P.c,3)}${alur('M-13-4V-96L0-70V-4ZM13-4V-92L0-70V-4Z',P.ht)}${alur('M-13 4H13V-26L0-14L-13-26Z',P.h)}</g>`,
 // laut
 tuna:B0().ikan('#4a6076'),
 saury:`<g transform="scale(1 .55)">${B0().ikan('#8fa3b0')}</g>`,
 udang:alur('M-62 30Q-66-50 14-54Q74-50 78 0Q60-14 40-10Q40-26 14-26Q-28-22-26 30Q-26 50-44 62Q-62 54-62 30Z','#ee8257')+garis('M-58-2L-28 2M-38-32L-14-16M-2-52L6-28M36-48L32-22',P.p,6)+alur('M-44 52L-72 74L-58 84L-40 66L-28 86L-16 76Z',P.m)+lingkar(56,-22,5,P.t)+garis('M74-10Q96-30 92-62M70-16Q84-40 74-70',P.m,4),
 kepiting:garis('M-48 10L-86-8M-50 26L-92 26M-46 40L-82 58M48 10L86-8M50 26L92 26M46 40L82 58',P.mt,9)+garis('M-34-10L-58-42M34-10L58-42',P.m,11)+an('ayun',alur('M-58-36Q-92-52-78-84L-62-62L-44-82Q-34-50-58-36Z',P.m))+an('ayun',alur('M58-36Q92-52 78-84L62-62L44-82Q34-50 58-36Z',P.m),.6)+elips(0,24,58,40,P.m)+garis('M-14-10V-26M14-10V-26',P.mt,5)+lingkar(-14,-30,7,P.t)+lingkar(14,-30,7,P.t)+garis('M-12 34Q0 42 12 34',P.p,5),
 cumi:garis('M-24 30Q-34 60-26 88M-8 34Q-14 62-8 92M8 34Q14 62 8 92M24 30Q34 60 26 88','#f3ead9',10)+alur('M0-92L54-40L34-34Q40 10 24 38H-24Q-40 10-34-34L-54-40Z',P.p)+alur('M0-92L54-40L34-34Q40 10 24 38H0Z',gl)+lingkar(-12,18,6,P.t)+lingkar(12,18,6,P.t),
 gurita:garis('M-40 20Q-50 60-84 50M-22 30Q-24 76-50 80M0 34V84M22 30Q24 76 50 80M40 20Q50 60 84 50',P.m,15)+lingkar(0,-20,56,P.m)+alur('M0-76A56 56 0 0 1 0 36Z',gl)+`<g class="kedip">${lingkar(-18,-8,7,P.t)}${lingkar(18,-8,7,P.t)}</g>`+elips(0,10,11,8,P.mt)+garis('M-44-58Q0-84 44-58',P.p,10),
 kerang:alur('M-70 20Q-74-50 0-56Q74-50 70 20Q40 50 0 52Q-40 50-70 20Z',P.c)+garis('M-52 10Q-50-30 0-38Q50-30 52 10M-32 22Q-30-10 0-16Q30-10 32 22',P.os,7)+di(52,52,.46,alur('M-70 20Q-74-50 0-56Q74-50 70 20Q40 50 0 52Q-40 50-70 20Z',P.os)+garis('M-44 10Q-40-26 0-30Q40-26 44 10',P.c,9)),
 // kendaraan
 bus:kotak(-106,-66,212,118,P.m,16)+kotak(-94,-50,150,46,P.l,6)+garis('M-56-50V-4M-18-50V-4M20-50V-4',P.m,7)+kotak(66,-50,32,92,P.l,4)+kotak(-106,8,164,14,P.p)+[-60,52].map(x=>lingkar(x,54,21,P.t)+lingkar(x,54,9,P.cs)).join(''),
 kereta:kotak(-106,-64,212,112,P.cs,14)+kotak(-106,4,212,18,P.h)+gabung(4,i=>kotak(-94+i*50,-46,38,38,P.l,4))+kotak(-106,40,212,12,P.t,4)+gabung(4,i=>lingkar(-74+i*50,58,10,P.t))+garis('M-112 74H112',P.c,6)+garis('M-30-64L0-88L30-64',P.t,5),
 sepeda:lingkar(-56,34,38,tr,`stroke="${P.t}" stroke-width="8"`)+lingkar(56,34,38,tr,`stroke="${P.t}" stroke-width="8"`)+garis('M-56 34L-26-26H36L8 34H-56M-26-26L8 34M36-26L56 34M36-26L30-52H52',P.m,8)+garis('M-26-26L-32-42M-50-44H-16',P.t,9)+lingkar(8,34,10,P.c),
 // tanda waktu dan arah
 surya:matahari(40),
 raket:`<g transform="rotate(20)">${kotak(-7,34,14,58,P.t,6)}<ellipse cx="0" cy="-18" rx="44" ry="54" fill="${P.p}" stroke="${P.o}" stroke-width="10"/>${garis('M-26-56V20M0-68V32M26-56V20M-38-36H38M-42-14H42M-38 8H38',P.cs,3)}</g>`+an('lompat',lingkar(70,-50,17,'#d6e23c')),
 bolasepak:lingkar(0,0,66,P.p)+alur('M0-26L25-8L15 21H-15L-25-8Z',P.t)+garis('M0-26V-64M25-8L62-20M15 21L38 54M-15 21L-38 54M-25-8L-62-20',P.t,6)+alur('M-22-62Q0-70 22-62L0-48ZM64-22Q68 2 58 28L46 6ZM-64-22Q-68 2-58 28L-46 6ZM-22 62Q0 70 22 62L0 48Z',P.t),
 joystick:alur('M-62-40H62Q92-36 100 34Q100 66 74 62Q58 56 44 32H-44Q-58 56-74 62Q-100 66-100 34Q-92-36-62-40Z',P.t)+garis('M-54-20V14M-71-3H-37',P.p,11)+lingkar(40,-16,8,P.m)+lingkar(62,0,8,P.h)+lingkar(40,16,8,P.k)+lingkar(18,0,8,P.lt),
 kotakP3K:kotak(-80,-44,160,110,P.p,14)+garis('M-26-46V-66H26V-46',P.c,10)+garis('M0-20V42M-31 11H31',P.ht,20),
 // olahraga beladiri
 shinai:`<g transform="rotate(38)">${kotak(-6,-96,12,140,P.os,4)}${kotak(-8,44,16,48,P.p,5)}${kotak(-20,38,40,10,P.c,4)}</g>`,
 busur:garis('M30-92Q-50-40-10 10T30 92',P.c,9)+garis('M30-92V92',P.p,3)+garis('M-60 6H84',P.o,6)+alur('M-84 6L-56-7V19Z',P.t)+alur('M66 6L92-10V22Z',P.m)};
// potongan yang dipakai benda lain sebelum B selesai dibuat
function B0(){return {
 tebal:f=>kotak(-70,-84,140,168,f,10)+kotak(-70,-84,20,168,gl,10)+kotak(-50,62,120,20,P.p,4)+garis('M-46 72H66',P.cs,4),
 kamera:kotak(-84,-40,168,104,P.t,16)+lingkar(0,14,42,P.p)+lingkar(0,14,28,P.lt),
 tonkatsu:elips(0,0,86,36,'#c9702f')+garis('M-48-24V24M-16-32V32M16-32V32M48-24V24',P.os,7),
 ikan:f=>alur('M-96-34Q-84 0-96 34Q-62 26-50 6Q-10 52 46 38Q84 26 96 0Q84-26 46-38Q-10-52-50-6Q-62-26-96-34Z',f)+alur('M-50 6Q-10 52 46 38Q84 26 96 0Q40 20-50 6Z','rgba(255,255,255,.45)')+lingkar(66,-8,7,P.p)+lingkar(67,-8,4,P.t)+garis('M40-26Q28 0 40 26','rgba(43,38,35,.35)',5)+alur('M-8-40Q10-62 30-40Z',f)}}
// === susunan kartu
const tanyaDi=(x,y,s=90,f=P.m)=>`<g class="lompat">${huruf(x,y+s*.36,s,f,'？')}</g>`;
const sumpitMiring=()=>garis('M96-84L26-26M104-66L40-18',P.t,6);
const jam2=(x,y,s)=>di(x,y,s,jam(10,10));const jamKecil=f=>jam(9,0,f);
const matahari2=(x,y)=>di(x,y,1,matahari(26));
const kepalaHewan=n=>({
 babi:lingkar(0,0,56,'#ef9d96')+alur('M-50-26L-44-66L-14-50ZM50-26L44-66L14-50Z','#e2857d')+elips(0,14,25,18,'#e2857d')+lingkar(-9,14,5,P.mt)+lingkar(9,14,5,P.mt)+`<g class="kedip">${lingkar(-22,-14,6,P.t)}${lingkar(22,-14,6,P.t)}</g>`,
 sapi:garis('M-34-44Q-54-54-50-74M34-44Q54-54 50-74',P.os,12)+elips(-62,-22,22,12,P.t)+elips(62,-22,22,12,P.t)+alur('M-44-46H44Q56 0 34 40Q0 62-34 40Q-56 0-44-46Z',P.p)+alur('M6-46H44Q54-14 42 8Q14 4 6-46Z',P.t)+elips(0,34,35,22,P.ms)+lingkar(-12,34,5,P.mt)+lingkar(12,34,5,P.mt)+`<g class="kedip">${lingkar(-20,-8,6,P.t)}${lingkar(22,-8,6,P.p)}</g>`,
 ayam:lingkar(-14,-46,14,P.m)+lingkar(4,-54,15,P.m)+lingkar(22,-44,12,P.m)+lingkar(0,0,48,P.p)+alur('M-12 2H12L0 24Z',P.o)+elips(0,34,8,12,P.m)+`<g class="kedip">${lingkar(-20,-8,6,P.t)}${lingkar(20,-8,6,P.t)}</g>`,
 domba:gabung(9,i=>lingkar(Math.cos(i*.7)*44,Math.sin(i*.7)*44-6,22,P.p))+elips(0,4,36,42,'#5c5148')+elips(-44,-2,16,9,'#5c5148')+elips(44,-2,16,9,'#5c5148')+lingkar(0,-38,20,P.p)+`<g class="kedip">${lingkar(-13,-2,6,P.p)}${lingkar(13,-2,6,P.p)}</g>`+garis('M-7 24Q0 30 7 24',P.p,4)}[n]);
const k1=(nama,latar,cak,isi,s=1.1)=>g(nama,latar,cakram(cak)+di(200,156,s,isi));
const pg=(o,isi,s=.6,x=200)=>org(x,121,.9,{...o,l:'pegang',bawa:di(0,-8,s,isi)});
const jauhdekat=(pos,isi,s=.5)=>{const [x,y]=[[150,232],[262,232],[200,62]][pos];return kotak(-10,262,420,40,P.cs)+an('denyut',lingkar(x,y-6,56,P.k))+org(66,176,.78,{...TOKOH.ari,l:pos?'angkat':'tunjuk'})+org(340,176,.78,{...TOKOH.rina,m:pos==1?'':'datar'})+(pos==2?garis('M100 170Q120 110 148 84M312 170Q290 110 256 84',P.c,5,'stroke-dasharray="3 13"'):pos==1?garis('M108 196Q160 176 212 214',P.c,5,'stroke-dasharray="3 13"'):'')+di(x,y,s,isi)};
const jamKartu=(nama,latar,h,m,isi='')=>g(nama,latar,di(200,152,1.3,jam(h,m))+isi);
const hari7=(nama,i,latar,isi)=>g(nama,latar,di(200,160,1,kalender('',P.m,310,216))+di(200,148,.95,isi)+gabung(7,j=>{const x=77+j*41;return lingkar(x,234,j===i?20:15,j===i?P.m:P.cs)+tulis(x,j===i?242:240,j===i?22:16,j===i?P.p:P.c,'SSRKJSM'[j])}));
const garisWaktu=(a,b)=>garis('M70 190H330',P.c,12)+(a?an('denyut',lingkar(70,190,24,P.m))+garis('M70 166V86',P.t,8)+an('kibar',alur('M74 86H144L126 110L144 134H74Z',P.m)):lingkar(70,190,15,P.c))+(b?an('denyut',lingkar(330,190,24,P.m))+garis('M330 166V86',P.t,8)+gabung(12,i=>kotak(334-i%4*18-18,86+Math.floor(i/4)*16,18,16,(i%4+Math.floor(i/4))%2?P.p:P.t)):lingkar(330,190,15,P.c));
const rikishi=(x,y,s)=>di(x,y,s,`<g transform="scale(1.22 1)">${orang({r:'sanggul',b:KULIT[0],j:'-'})}${kotak(-84,162,168,30,P.m,4)}${garis('M-34 110Q-14 122-2 110M34 110Q14 122 2 110','rgba(150,80,40,.4)',5)}</g>`);
const berlabel=(pos,isi,nama)=>jauhdekat(pos,isi,.46)+((x,y)=>an('muncul',kotak(x-42,y-17,84,34,P.m,10)+tulis(x,y+8,21,P.p,nama)))(...[[150,166],[262,166],[200,122]][pos]);
const pintu=(f,isi,papanWarna=P.ht)=>kotak(-10,0,420,300,P.cs)+kotak(-10,256,420,50,P.c)+kotak(50,46,140,214,f,6)+kotak(68,66,104,76,P.l,6)+lingkar(172,166,8,P.k)+kotak(214,60,150,130,papanWarna,14)+di(289,125,.72,isi);
const rakBuku=(x,y,w,n)=>gabung(n,r=>kotak(x,y+r*62,w,56,'#5c5148')+gabung(Math.floor(w/16),i=>kotak(x+4+i*16,y+8+r*62+(i*7+r*3)%4*4,13,48-(i*7+r*3)%4*4,[P.m,P.o,P.h,P.lt,P.p,P.k][(i*5+r)%6],2))+kotak(x-4,y+54+r*62,w+8,8,P.c));
const disini=(pos,f)=>{const [x,y]=[[96,262],[304,262],[200,120]][pos];return kotak(-10,0,420,300,P.hs)+kotak(-10,100,420,210,P.h)+garis('M200 110Q180 200 96 290',P.os,26)+garis('M206 110Q240 200 304 290',P.os,26)+di(200,92,.34,gd(P.p,P.m,''))+org(96,196,.66,{...TOKOH.ari,l:pos==0?'tunjuk':'angkat'})+org(304,196,.66,{...TOKOH.rina})+di(x,y-(pos==2?28:150),1,an('lompat',di(0,0,.9,pin())))+elips(x,y+(pos==2?8:18),pos==2?60:74,13,P.k,'opacity=".75"')};
const genre=(nama,latar,o,isi,d)=>g(nama,latar,org(d||200,150,.96,o)+isi);
const makanwaktu=(nama,bg,isi)=>g(nama,bg[0],bg[1]+kotak(-10,232,420,80,P.c)+kotak(-10,224,420,14,P.o)+isi);
const lompatHari=(nama,latar,n)=>g(nama,latar,gabung(3,i=>di(78+i*122,186,.66,kalender(tulis(0,58,80,i===n?P.m:P.c,15+i),i===n?P.m:P.c)))+(n>1?panah('M78 118Q138 56 200 112M200 112Q262 56 318 108'):panah('M78 118Q138 56 196 108'))+di(n>1?318:200,118,1,alur('M-16-18L12-10L-4 12Z',P.m))+lingkar(78,118,9,P.m));
const tiap=(f)=>gabung(7,i=>{const x=52+i*50;return an('lompat',lingkar(x,236,20,f)+di(x,236,.5,centang(P.p,16)),i*.15)});
const laut=(nama,isi,s=1.1)=>g(nama,P.l,cakram(P.p)+di(200,148,s,isi)+an('ombak',alur('M-80 252Q-40 236 0 252T80 252T160 252T240 252T320 252T400 252T480 252V310H-80Z',P.lt)));
const kota2=(n)=>gabung(5,i=>kotak(i*84-6,170-[30,0,50,16,38][i],74,140+[30,0,50,16,38][i],P.t,4)+jendela(i*84+6,186-[30,0,50,16,38][i],3,3,P.k,10,14,20,30));
const ampm=(nama,f,a,b,isi)=>g(nama,f,isi+kotak(40,206,320,26,P.p,13)+kotak(a,206,160,26,P.m,13)+tulis(40,262,26,P.t,'0')+tulis(200,262,26,P.t,'12')+tulis(360,262,26,P.t,'24'));
const silat=(nama,latar,cak,isi)=>g(nama,latar,ruang(latar,'#c99a5a',lingkar(200,120,92,cak)+isi));
// === tempat adegan tambahan (1280×560)
const lt2=(f,y=430)=>kotak(0,y,1280,560-y,f)+kotak(0,y-12,1280,14,'rgba(43,38,35,.25)');
const lampu=(x,h=70,f=P.k)=>garis(`M${x} 0V${h}`,P.c,6)+alur(`M${x-40} ${h+36}Q${x-36} ${h} ${x} ${h}T${x+40} ${h+36}Z`,P.m)+an('denyut',lingkar(x,h+42,13,f));
const rak2=(x,y,w,isi,s=.6)=>gabung(Math.ceil(isi.length/4),r=>kotak(x,y+r*110,w,100,'rgba(255,255,255,.55)',6)+kotak(x,y+96+r*110,w,12,P.c,3)+isi.slice(r*4,r*4+4).map((b,i)=>di(x+w/8+i*w/4,y+50+r*110,s,b)).join(''));
const jendelaL=(x,y,w,h,isi=awan(60,50))=>`<svg x="${x}" y="${y}" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">${kotak(0,0,w,h,P.l)}${isi}</svg>`+kotak(x,y,w,h,tr,8,`stroke="${P.p}" stroke-width="12"`)+garis(`M${x+w/2} ${y}V${y+h}`,P.p,8);
Object.assign(LATAR,{
 restoran:kotak(0,0,1280,560,P.os)+kotak(0,0,1280,40,P.m)+lampu(330)+lampu(640,54)+lampu(950)+gabung(5,i=>kotak(410+i*96,120,76,100,P.p,4)+di(448+i*96,160,.36,[B.ramen,B.kari,B.udon,B.tendon,B.soba][i])+garis(`M${424+i*96} 204H${472+i*96}`,P.cs,6))+kotak(380,240,520,16,P.c,4)+kotak(400,256,480,180,'#a8632f')+lt2('#8a3b2e')+di(60,360,1.1,pohon(0,0,1.2))+di(1220,360,1.1,pohon(0,0,1.2)),
 rumah:kotak(0,0,1280,560,P.ms)+jendelaL(470,60,340,210,awan(80,60)+pohon(280,170,1.3))+kotak(60,70,190,130,P.p,6)+di(155,140,.6,fuji(0,0))+rakBuku(1020,60,200,3)+kotak(480,300,320,90,P.lt,26)+kotak(450,350,380,80,'#3d7486',20)+lt2('#c99a5a')+elips(640,500,330,40,P.os)+lampu(900,50),
 kamar:kotak(0,0,1280,560,P.hs)+jendelaL(90,70,260,200,matahari2(180,70).replace(/$/,''))+kotak(440,310,400,120,P.p,14)+kotak(440,350,400,90,P.m,14)+kotak(456,290,110,50,P.p,16)+kotak(424,250,24,190,P.c,6)+rakBuku(980,70,220,3)+jam2(640,130,.7)+lt2('#c99a5a'),
 toko:kotak(0,0,1280,560,P.l)+tenda(0,0,1280,P.m,24)+rak2(60,90,400,[B.tas,B.sepatu,B.payung,B.dompet,B.kamera,B.hp,B.jus,B.buku||B.bukuTutup])+rak2(820,90,400,[B.apel,B.roti,B.susu,B.tomat,B.coklat,B.jeruk,B.saus,B.pisang])+kotak(520,300,240,136,P.o,8)+kotak(505,288,270,20,P.c,6)+di(640,250,.5,B.komputer)+lt2(P.cs),
 stasiun:kotak(0,0,1280,560,P.l)+awan(160,70,1.4)+awan(1080,90,1.2)+kotak(0,400,1280,50,P.c)+an('ayun',di(640,300,3.1,B.kereta))+kotak(0,0,1280,34,P.c)+[150,1130].map(x=>kotak(x-12,30,24,420,P.cs)).join('')+kotak(500,50,280,70,P.ht,8)+garis('M540 34V50M740 34V50',P.t,6)+garis('M540 86H720M700 70L724 86L700 102',P.p,8)+jam2(1130,110,.6)+kotak(0,440,1280,120,P.cs)+garis('M0 456H1280',P.k,12,'stroke-dasharray="26 16"'),
 taman:kotak(0,0,1280,560,P.l)+matahari2(1060,90)+awan(200,80,1.6)+awan(720,70,1.2)+alur('M0 400Q320 330 660 390T1280 360V560H0Z',P.h)+pohon(110,320,2)+pohon(1180,310,2)+pohon(480,330,1.1,P.ms)+pohon(800,326,1.1,P.ms)+kotak(540,380,200,14,P.c,4)+kotak(540,346,200,14,P.c,4)+garis('M558 346V430M722 346V430',P.t,9)+alur('M0 490Q400 440 800 480T1280 460V560H0Z',P.ht)+gabung(12,i=>lingkar(60+i*104,500+i%3*16,8,[P.m,P.k,P.p][i%3])),
 jalan:LATAR.kota});
// === tambahan Bab 6-9
const bunga=(f,r=30,inti=P.k,n=5)=>gabung(n,i=>`<ellipse cx="0" cy="${-r*.72}" rx="${r*.5}" ry="${r*.72}" fill="${f}" transform="rotate(${i*360/n})"/>`)+lingkar(0,0,r*.34,inti);
const potret=(x,y,w,o,on,f=P.l)=>(on?an('denyut',kotak(x-w/2-7,y-w/2-7,w+14,w+14,P.m,16)):'')+`<g${on===false?' opacity=".42"':''}>${kotak(x-w/2,y-w/2,w,w,P.p,11)}<svg x="${x-w/2+4}" y="${y-w/2+4}" width="${w-8}" height="${w-8}" viewBox="-84 -84 168 168">${kotak(-90,-90,180,180,f)}${orang(o)}</svg></g>`;
const lembar=(n,f=P.m,s=92)=>kalender('',f)+tulis(0,58,s,f,n);
const tglKartu=(nama,latar,n,f=P.m)=>g(nama,latar,di(200,156,1.35,lembar(n,f)));
const libur=(nama,latar,t,isi,s=1)=>g(nama,latar,cakram(P.p,104,272,160)+di(272,160,s,isi)+di(92,160,.82,kalender('',P.m)+tulis(0,48,t.length>3?52:t.length>2?66:88,P.m,t)));
const tahunMini=(on)=>gabung(12,i=>lingkar(Math.cos(i*Math.PI/6-Math.PI/2)*36,Math.sin(i*Math.PI/6-Math.PI/2)*36,8,on?[P.lt,P.m,P.h,P.o][Math.floor(((i+1)%12)/3)]:P.c));
const layar=(nama,f,isi,latar='#2b2623')=>g(nama,latar,kotak(26,18,348,206,P.p,10)+`<svg x="36" y="28" width="328" height="186" viewBox="0 0 328 186">${kotak(0,0,328,186,f)}${isi}</svg>`+gabung(6,i=>lingkar(38+i*65,290,28,'#4f453c')+kotak(12+i*65,276,52,40,P.mt,10)));
const anakOrg=(x,y,s,o)=>di(x,y,s,`<g transform="scale(1.12 1)">${orang(o)}</g>`);
Object.assign(B,{
 motor:lingkar(-58,40,34,P.t)+lingkar(-58,40,15,P.cs)+lingkar(60,40,34,P.t)+lingkar(60,40,15,P.cs)+garis('M60 40L36-36L14-44',P.c,10)+alur('M-84 6Q-70-22-34-18H-4L10-34H36L46-4L24 26H-26Q-44 2-84 6Z',P.m)+kotak(-62,-32,62,15,P.t,7)+lingkar(44,-24,10,P.k)+kotak(-22,20,42,24,P.c,6)+garis('M-20 44H-84',P.c,8),
 kapal:alur('M-92 20H92L66 66H-66Z',P.m)+alur('M0 20H92L66 66H0Z',gl)+kotak(-54,-16,104,38,P.p,5)+kotak(-34,-46,64,32,P.p,5)+kotak(-16,-82,24,38,P.o,3)+kotak(-16,-74,24,9,P.p)+gabung(4,i=>lingkar(-38+i*24,3,7,P.lt))+garis('M-80 32H80',P.p,5),
 panda:lingkar(-44,-48,22,P.t)+lingkar(44,-48,22,P.t)+elips(0,0,68,60,P.p)+`<g transform="rotate(20 -26 -4)">${elips(-26,-2,15,21,P.t)}</g><g transform="rotate(-20 26 -4)">${elips(26,-2,15,21,P.t)}</g>`+an('kedip',lingkar(-23,-5,6,P.p)+lingkar(23,-5,6,P.p))+elips(0,20,10,7,P.t)+garis('M-10 32Q0 40 10 32',P.t,4),
 bambu:garis('M0-80V80',P.ht,13)+garis('M-8-30H8M-8 20H8',P.hs,4)+daun(0,-34,62)+daun(0,-34,-62)+daun(0,18,70)+daun(0,-74,20),
 shinkansen:alur('M-130-30H20Q84-28 128 26Q132 40 112 42H-130Z',P.p)+alur('M-130 16H124Q132 40 112 42H-130Z',P.lt)+gabung(5,i=>kotak(-118+i*28,-16,18,18,P.t,4))+alur('M46-20Q74-10 88 2H52Z',P.t)+kotak(-130,42,246,9,P.c),
 subway:kotak(-62,-74,124,142,P.cs,22)+kotak(-62,-4,124,24,P.o)+kotak(-48,-54,96,46,P.t,8)+kotak(-22,-72,44,14,P.t,4)+lingkar(-40,38,10,P.k)+lingkar(40,38,10,P.k)+kotak(-18,26,36,30,P.c,4),
 kuil:alur('M-118-18Q-64-26-48-72H48Q64-26 118-18L112-4H-112Z',P.t)+kotak(-82,-4,164,64,P.os)+gabung(5,i=>kotak(-82+i*38,-4,12,64,P.mt))+kotak(-20,8,40,52,P.c,3)+kotak(-100,58,200,14,P.c,3)+kotak(-40,72,80,12,P.cs,2)+lingkar(0,-50,10,P.k),
 anjing:elips(-52,6,18,38,P.c)+elips(52,6,18,38,P.c)+elips(0,0,52,54,'#d99a55')+elips(0,24,30,24,P.p)+elips(0,12,11,8,P.t)+an('kedip',lingkar(-20,-10,7,P.t)+lingkar(20,-10,7,P.t))+elips(0,42,9,12,P.m)+garis('M-12 28Q0 38 12 28',P.t,4),
 kucing:alur('M-50-20L-44-72L-10-46ZM50-20L44-72L10-46Z',P.c)+elips(0,0,56,50,P.c)+elips(0,20,24,17,P.p)+an('kedip',elips(-22,-8,7,10,P.k)+elips(22,-8,7,10,P.k)+elips(-22,-8,3,9,P.t)+elips(22,-8,3,9,P.t))+alur('M-7 10H7L0 18Z',P.m)+garis('M-34 14L-74 6M-34 22L-74 26M34 14L74 6M34 22L74 26',P.p,4)+garis('M-14-44V-30M0-48V-32M14-44V-30',P.t,6),
 kelinci:elips(-20,-66,12,36,P.p)+elips(20,-66,12,36,P.p)+elips(-20,-64,5,24,P.ms)+elips(20,-64,5,24,P.ms)+elips(0,0,48,44,P.p)+an('kedip',lingkar(-18,-6,6,P.t)+lingkar(18,-6,6,P.t))+alur('M-6 8H6L0 15Z',P.m)+garis('M0 15V24',P.c,3),
 gajah:elips(-58,-6,34,44,P.c)+elips(58,-6,34,44,P.c)+elips(0,-8,46,50,'#a79f95')+garis('M0 10V54Q0 76 24 70','#a79f95',26)+an('kedip',lingkar(-18,-16,6,P.t)+lingkar(18,-16,6,P.t))+garis('M-26 26V46M26 26V46',P.p,9),
 mejaB:kotak(-96,-30,192,20,P.o,5)+kotak(-86,-10,14,86,P.c)+kotak(72,-10,14,86,P.c)+kotak(18,-10,54,40,'#c97f1c',4)+lingkar(45,8,5,P.c),
 kursi:kotak(-44,-86,88,70,P.o,10)+kotak(-30,-72,60,42,P.os,6)+kotak(-50,-6,100,18,P.c,5)+kotak(-44,-16,10,98,P.c)+kotak(34,-16,10,98,P.c)+kotak(-44,46,88,8,P.c),
 kotakKardus:alur('M-80-26L0-52L80-26L0 4Z','#c99a5a')+alur('M-80-26L0 4V78L-80 46Z','#d9b06f')+alur('M80-26L0 4V78L80 46Z','#b98848')+alur('M-44-38L36-10V12L24 8V-6L-56-34Z',P.os),
 piano:alur('M-90-60H90V54H-90Z',P.t)+kotak(-82,-4,164,40,P.p,2)+gabung(10,i=>garis(`M${-82+(i+1)*15} -4V36`,P.cs,2))+gabung(9,i=>i%7==2||i%7==6?'':kotak(-72+i*15,-4,9,24,P.t))+kotak(-44,-50,88,34,P.p,3)+not(-20,-26,.34,P.t)+not(8,-28,.34,P.t)+kotak(-86,54,14,26,P.t)+kotak(72,54,14,26,P.t),
 kotakpos:kotak(-46,-76,92,104,P.m,16)+kotak(-46,-76,46,104,'rgba(255,255,255,.1)',16)+kotak(-34,-54,68,12,P.t,4)+kotak(-26,-28,52,38,P.p,5)+garis('M-14-16H14M-14-4H14',P.m,5)+kotak(-10,28,20,46,P.mt)+kotak(-34,70,68,12,P.c,3),
 jidohan:kotak(-64,-92,128,180,P.m,10)+kotak(-54,-80,108,96,P.l,6)+gabung(8,i=>kotak(-46+i%4*25,-72+Math.floor(i/4)*46,17,32,[P.o,P.h,P.k,P.t,P.lt,P.p,P.h,P.o][i],5))+kotak(-54,-36,108,4,P.p)+kotak(-50,52,76,26,P.t,5)+kotak(36,28,14,26,P.cs,3)+lingkar(43,64,6,P.k)+gabung(4,i=>lingkar(-38+i*25,30,5,P.p)),
 ranjang:kotak(-96,-52,18,122,P.c,6)+kotak(84,-4,14,74,P.c,5)+kotak(-82,8,170,36,P.p,8)+kotak(-74,-16,56,28,P.p,12)+alur('M-14-4Q30-16 86 0V44H-14Z',P.lt)+kotak(-82,42,170,12,P.c),
 loker:gabung(6,i=>kotak(-78+i%3*53,-78+Math.floor(i/3)*80,48,74,[P.lt,P.o,P.lt][i%3],5)+garis(`M${-66+i%3*53} ${-62+Math.floor(i/3)*80}h24m-24 9h24`,P.p,4)+lingkar(-40+i%3*53,-36+Math.floor(i/3)*80,5,P.t)),
 telepon:kotak(-64,-14,128,82,P.t,18)+lingkar(0,28,30,P.p)+gabung(8,i=>lingkar(Math.cos(i*.785)*19,28+Math.sin(i*.785)*19,5,P.t))+lingkar(0,28,7,P.m)+an('geleng',alur('M-92-22Q-92-70-40-70H40Q92-70 92-22H52Q50-42 34-42H-34Q-50-42-52-22Z',P.m)),
 piama:alur('M-34-76H34L84-40L68 0L46-12V40H-46V-12L-68 0L-84-40Z',P.lt)+garis('M0-60V40',P.p,5)+lingkar(8,-40,4,P.t)+lingkar(8,-14,4,P.t)+lingkar(8,12,4,P.t)+alur('M-20-76L0-48L20-76Z',P.p)+bulan(0)+gabung(5,i=>lingkar([-30,-28,30,32,-34][i],[-40,-6,-30,20,24][i],6,P.k)),
 mantel:alur('M-30-84H30L72-60L92 44L64 50L56-4V86H-56V-4L-64 50L-92 44L-72-60Z',P.o)+alur('M-30-84L0-34L30-84L44-60L8 0H-8L-44-60Z',P.c)+garis('M0 0V86',P.c,4)+gabung(3,i=>lingkar(14,16+i*24,6,P.t))+kotak(-44,26,30,8,P.c,3)+kotak(24,70,0,0,P.c),
 palet:alur('M-80 10Q-84-58-4-64Q80-64 84-4Q84 34 44 30Q16 26 20 48Q20 70-10 68Q-74 62-80 10Z','#d9a861')+gabung(5,i=>lingkar([-50,-26,12,46,58][i],[0,-34,-44,-30,2][i],12,[P.m,P.k,P.h,P.lt,P.t][i]))+lingkar(-34,36,10,P.os),
 daunmerah:gabung(7,i=>`<path d="M0 0Q-15-30 0-66Q15-30 0 0Z" fill="${i%2?P.m:P.o}" transform="rotate(${-108+i*36}) scale(${[.66,.85,.95,1.1,.95,.85,.66][i]})"/>`)+garis('M0 0V48',P.mt,7),
 kipas:alur('M0 62L-84-20A118 118 0 0 1 84-20Z',P.m)+gabung(5,i=>garis(`M0 62L${-60+i*30} ${-44-[0,10,14,10,0][i]}`,P.p,4))+lingkar(-20,-22,13,P.k)+lingkar(26,-30,9,P.p),
 bungkusan:kotak(-64,-34,128,92,P.ms,8)+kotak(-70,-46,140,28,P.m,7)+kotak(-10,-46,20,104,P.k)+alur('M0-46Q-50-90-54-58Q-52-44 0-46ZM0-46Q50-90 54-58Q52-44 0-46Z',P.k),
 lentera:kotak(-22,-62,44,9,P.t,3)+elips(0,-10,46,46,P.m)+garis('M-44-22H44M-46-8H46M-44 8H44',P.mt,4)+kotak(-22,34,44,9,P.t,3)+garis('M0 43V66',P.k,7),
 gitar:di(-30,34,1,lingkar(0,0,38,P.o)+lingkar(30,-30,28,P.o)+lingkar(8,-8,13,P.t))+garis('M-4 6L74-72',P.c,13)+kotak(60,-92,30,26,P.t,5)+garis('M-44 48L74-70',P.cs,3),
 bolabasket:lingkar(0,0,60,P.o)+garis('M0-60V60M-60 0H60M-44-41Q-12 0-44 41M44-41Q12 0 44 41',P.t,5),
 bolavoli:lingkar(0,0,58,P.p)+garis('M0 0Q10-34-10-57M0 0Q24 24 54 20M0 0Q-34 8-44 38M-20-54Q20-40 48-34M56 8Q34 44 20 54M-54-20Q-54 20-34 47',P.lt,6),
 bolarugby:`<g transform="rotate(-28)">${elips(0,0,76,46,'#a8632f')}${garis('M-34 0H34M-20-10V10M0-10V10M20-10V10',P.p,6)}${garis('M-52-32Q-40 0-52 32M52-32Q40 0 52 32',P.p,6)}</g>`,
 bolabisbol:lingkar(0,0,46,P.p)+garis('M-34-31Q-10 0-34 31M34-31Q10 0 34 31',P.m,5),
 bet:`<g transform="rotate(28)">${kotak(-11,26,22,58,'#a8632f',6)}${elips(0,-14,48,52,P.m)}${alur('M-34 20H34L11 42H-11Z','#a8632f')}</g>`,
 pinbowling:alur('M0-80Q20-78 16-50Q12-34 24 0Q34 44 16 72H-16Q-34 44-24 0Q-12-34-16-50Q-20-78 0-80Z',P.p)+garis('M-15-42H15M-14-32H14',P.m,5),
 mik:`<g transform="rotate(30)">${kotak(-11,-20,22,98,P.t,8)}${lingkar(0,-44,32,P.cs)}${garis('M-28-52H28M-30-38H30M0-74V-14M-16-70V-18M16-70V-18',P.c,4)}${kotak(-20,-20,40,12,P.m,4)}</g>`,
 });
// susunan kartu Bab 6-9
const keluargaK=(nama,aktif,punya)=>{const A=[['ayah',142,66,{r:'belah',k:1,b:P.h,j:'kaos',a:'kacamata'}],['ibu',258,66,{r:'sanggul',k:0,b:P.m,j:'blus'}],['kakakL',54,196,{r:'tegak',k:1,b:P.lt,j:'jas'}],['kakakP',127,196,{r:'panjang',k:0,b:P.o,j:'blus'}],['aku',200,196,punya?TK('ari'):TK('rina')],['adikL',273,212,{r:'pendek',k:1,b:P.k,j:'kaos'}],['adikP',346,212,{r:'ekor',k:0,b:P.ms,j:'kaos'}]];const on=aktif.split(' ');
 return g(nama,punya?P.os:P.hs,kotak(-10,0,420,300,punya?P.os:P.hs)+garis('M200 66V150M54 150V134H346V150M200 134V150M54 134V160M127 134V160M273 134V170M346 134V170',P.c,5)+A.map(([n,x,y,o])=>potret(x,y,n[0]=='a'&&n[1]=='d'?56:n=='ayah'||n=='ibu'?78:68,o,n=='aku'?undefined:on.includes(n),n=='aku'?P.k:P.l)).join('')+(punya?an('lompat',alur('M186 252H214L200 236Z',P.m))+lingkar(200,268,13,P.m)+lingkar(200,268,5,P.p):garis('M166 250H234',P.ht,8)))};
const posisi=(nama,latar,dx,dy,d,belakang)=>{const b=di(200+dx,176+dy,.52,B.kucing);const meja=kotak(130,140,140,90,P.o,8)+kotak(130,140,140,20,'#c97f1c',8);return g(nama,latar,kotak(-10,232,420,80,P.cs)+(belakang?b+meja:meja+b)+(d?an('denyut',panah(d)):''))};
const pintuKeluar=(nama,latar,arah)=>{const [x,y]=[[200,52],[330,152],[200,252],[70,152]][arah];return g(nama,latar,garis('M200 60V244M78 152H322',P.p,40)+kotak(130,92,140,120,P.c,12)+di(200,152,.5,B.subway)+gabung(4,i=>{const [a,b]=[[200,52],[330,152],[200,252],[70,152]][i];return lingkar(a,b,i===arah?36:22,i===arah?P.m:P.cs)+tulis(a,b+(i===arah?13:8),i===arah?36:22,i===arah?P.p:P.c,'UTSB'[i])})+an('denyut',lingkar(x,y,44,tr,`stroke="${P.m}" stroke-width="6"`)))};
const orangBerapa=(n,x0=200)=>gabung(n,i=>org(x0+(i-(n-1)/2)*92,150,.8,[TOKOH.ari,TOKOH.rina,TOKOH.budi,TOKOH.sari][i]));
const bumi=(nama,langit,isi)=>g(nama,langit,kotak(-10,0,420,300,langit)+isi);
const bungaKecil=x=>gabung(4,i=>lingkar(x-14+i%2*26,246+Math.floor(i/2)*20,5,[P.m,P.p][i%2]));
const ombak=(y,f=P.lt)=>an('ombak',alur(`M-80 ${y}Q-40 ${y-14} 0 ${y}T80 ${y}T160 ${y}T240 ${y}T320 ${y}T400 ${y}T480 ${y}V310H-80Z`,f));
const hati=(s=1,f=P.m)=>`<g transform="scale(${s})">${alur('M0 44C-70 0-52-48-22-46Q-6-44 0-26Q6-44 22-46C52-48 70 0 0 44Z',f)}</g>`;
const jempol=(f=KULIT[1])=>alur('M-20 50V-4L0-60Q22-62 18-34L14-14H46Q62-12 56 6L42 44Q38 54 24 54Z',f)+kotak(-50,-8,30,64,P.lt,6);
const rendam=(x,y,s,o)=>`<svg x="${x-110*s}" y="${y-110*s}" width="${220*s}" height="${180*s}" viewBox="-110 -110 220 180">${orang(o)}</svg>`;
// latar olahraga
const lapang=(nama,f,isi)=>g(nama,f,kotak(-10,0,420,300,P.l)+kotak(-10,190,420,120,f)+isi);
const salju=(nama,isi)=>g(nama,P.l,lingkar(330,54,26,P.k)+alur('M60 210L170 60L300 220Z','#8fb9cc')+alur('M170 60L210 118L176 106L150 122L128 116Z',P.p)+alur('M-10 120Q160 190 410 250V310H-10Z',P.p)+pohon(40,110,.9,P.ht)+isi);
// ---- dipakai mulai Bab 10 ----
// dua orang dan barang yang berpindah; arah 1 = kiri ke kanan; sorot = siapa pelakunya (0 kiri, 1 kanan)
const beri=(nama,latar,a,b,isi,arah=1,sorot=0,extra='')=>g(nama,latar,an('denyut',elips(sorot?312:88,258,88,26,P.k))+org(88,150,.84,a)+org(312,150,.84,b)+an('lompat',di(200,112,.6,isi))+panah(arah>0?'M150 196H244M226 178L246 196L226 214':'M250 196H156M174 178L154 196L174 214')+extra);
const baju=(f,isi='')=>alur('M-34-72L-84-44L-68-2L-48-14V76H48V-14L68-2L84-44L34-72Q0-50-34-72Z',f)+alur('M0-60Q22-60 34-72L84-44L68-2L48-14V76H0Z',gl)+isi;
const hitung=(nama,latar,n,isi,s)=>{const c=n<4?n:n===4?2:n<7?3:n<9?4:n===9?3:5,r=Math.ceil(n/c),j=Math.min(330/c,210/r,110);return g(nama,latar,gabung(n,i=>{const q=Math.floor(i/c),m=q===r-1?n-q*c:c;return an('muncul',di(200+(i%c-(m-1)/2)*j,152+(q-(r-1)/2)*j,j/190*(s||1),isi),i*.12)}))};
const pilBuah=(f=P.m)=>lingkar(-26,10,52,f)+lingkar(26,10,52,f)+lingkar(0,16,56,f)+lingkar(-34,-12,13,'rgba(255,255,255,.35)')+garis('M0-34Q2-60 16-72',P.c,9)+daun(20,-58,24,P.h);
const wajah=(o={})=>{const k=o.k||KULIT[0];return lingkar(-88,6,22,k)+lingkar(88,6,22,k)+lingkar(0,0,92,k)+alur('M-94-6C-104-118 104-118 94-6Q70-58 20-56Q-50-52-94-6Z',P.t)+lingkar(-36,4,10,P.t)+lingkar(36,4,10,P.t)+garis('M-52-24Q-36-34-22-26M22-26Q36-34 52-24',P.t,7)+garis('M0 12Q10 28-4 32',P.c,6)+garis('M-26 54Q0 74 26 54',P.mt,8)+lingkar(-58,36,13,P.ms)+lingkar(58,36,13,P.ms)};
const cincin=(x,y,rx,ry=rx)=>an('denyut',elips(x,y,rx,ry,tr,`stroke="${P.m}" stroke-width="9"`));
// badan utuh; bagian yang ditunjuk digambar merah
const BAGIAN={kepala:()=>lingkar(0,-92,34,P.m),leher:()=>kotak(-11,-64,22,24,P.m,6),pundak:()=>garis('M-40-38H-18M18-38H40',P.m,22),dada:()=>kotak(-32,-40,64,36,P.m,10),perut:()=>kotak(-30,-2,60,38,P.m,12),pinggang:()=>kotak(-32,16,64,26,P.m,10),pantat:()=>lingkar(-15,48,18,P.m)+lingkar(15,48,18,P.m),punggung:()=>kotak(-32,-40,64,62,P.m,12),lengan:()=>garis('M44-32L76 2',P.m,20)+garis('M-44-32L-76 2',P.m,20),siku:()=>lingkar(76,2,15,P.m)+lingkar(-76,2,15,P.m),tangan:()=>lingkar(58,40,15,P.m)+lingkar(-58,40,15,P.m),kaki:()=>garis('M18 62V128M-18 62V128',P.m,24),lutut:()=>lingkar(18,92,17,P.m)+lingkar(-18,92,17,P.m),semua:()=>''};
const tubuh=(b,belakang)=>garis('M44-32L76 2L58 38M-44-32L-76 2L-58 38',KULIT[0],20)+garis('M18 56V128M-18 56V128',KULIT[0],24)+garis('M18 134H30M-18 134H-30',P.t,20)+kotak(-11,-66,22,30,KULIT[0])+kotak(-42,-46,84,80,P.lt,18)+kotak(-34,24,68,46,P.t,14)+lingkar(0,-92,34,KULIT[0])+(belakang?alur('M-36-92C-40-136 40-136 36-92Q30-60 0-58Q-30-60-36-92Z',P.t):alur('M-36-92C-40-136 40-136 36-92Q20-112-10-110Q-30-106-36-92Z',P.t)+lingkar(-12,-90,4,P.t)+lingkar(12,-90,4,P.t)+garis('M-8-76Q0-70 8-76',P.mt,4))+(b?an('denyut',BAGIAN[b]()):'');
const badan=(nama,latar,b,arah,belakang)=>{const [x,y]=arah;return g(nama,latar,cakram(P.p,130)+di(200,148,1.02,tubuh(b,belakang))+(b==='semua'?cincin(200,146,106,138):an('lompat',alur(`M${x} ${y}l34-20v12h40v16h-40v12Z`,P.m))))};
// angkasa
const angkasa=(nama,isi)=>g(nama,'#2c3444',gabung(18,i=>an('kelip',lingkar((i*97)%390+6,(i*61)%286+8,i%4?2.5:4,P.p),i%5*.4))+isi);
const planet=(r,f,isi='')=>`<svg x="${-r}" y="${-r}" width="${2*r}" height="${2*r}" viewBox="${-r} ${-r} ${2*r} ${2*r}">${lingkar(0,0,r,f)}${isi}</svg>`+alur(`M0-${r}A${r} ${r} 0 0 1 0 ${r}A${r*1.35} ${r*1.35} 0 0 0 0-${r}Z`,'rgba(0,0,0,.18)');
// pita mendatar pada planet, pas di dalam lingkarannya
const pita=(r,y,t,f)=>{const a=y-t/2,b=y+t/2,x=v=>Math.sqrt(Math.max(0,r*r-v*v)).toFixed(1);return alur(`M-${x(a)} ${a}H${x(a)}A${r} ${r} 0 0 1 ${x(b)} ${b}H-${x(b)}A${r} ${r} 0 0 1 -${x(a)} ${a}Z`,f)};
const bumiP=r=>planet(r,'#6fa9c4',di(0,0,r/100,alur('M-80-50Q-40-90-6-70Q10-40-24-26Q-30 6-60 0Q-90-16-80-50ZM10-20Q50-44 84-20Q96 20 60 50Q30 70 22 36Q-4 10 10-20ZM-50 50Q-20 40-10 66Q-20 96-50 84Z',P.h)));
const urutan=(n)=>lingkar(40,40,26,P.k)+gabung(8,i=>lingkar(92+i*40,40,i===n?13:6,i===n?P.m:P.c));
// gedung sekolah dengan lambang
const sekolahK=(f,isi,atap=P.c,w=270)=>gd(f,atap,'',lingkar(0,-38,32,P.p)+di(0,-38,.34,isi)+gabung(4,i=>kotak(-w/2+16+[0,1,0,1][i]*40,-46+Math.floor(i/2)*54,28,34,P.lt,4)+kotak(w/2-44-[0,1,0,1][i]*40,-46+Math.floor(i/2)*54,28,34,P.lt,4))+pintuKaca(0,14,60,76),w);
const fakultas=(nama,latar,isi,s=.8,o)=>g(nama,latar,kotak(30,40,150,170,P.p,16)+alur('M30 84L105 40L180 84Z',P.o)+gabung(3,i=>kotak(52+i*40,100,20,84,P.cs,4))+kotak(30,196,150,20,P.c)+cakram(P.p,84,288,150)+an('lompat',di(288,150,s,isi)));
const topiWisuda=alur('M-90-20L0-60L90-20L0 20Z',P.t)+alur('M-48 2V40Q0 68 48 40V2L0 26Z','#4f453c')+garis('M0-20L70-8V36',P.k,6)+an('ayun',garis('M70 36V58',P.k,12));
const salib=(f=P.m,r=40)=>kotak(-r/3,-r,r*2/3,r*2,f,5)+kotak(-r,-r/3,r*2,r*2/3,f,5);
const timbangan=garis('M0-70V60M-70-52H70',P.c,10)+kotak(-44,56,88,16,P.c,6)+an('geleng',garis('M-70-52L-96 4H-44ZM70-52L44 4H96Z',P.t,5)+alur('M-102 4H-38Q-44 36-70 36T-102 4ZM38 4H102Q96 36 70 36T38 4Z',P.k))+lingkar(0,-70,12,P.m);
const grafik=kotak(-84,-64,168,128,P.p,8)+garis('M-68-48V48H72',P.c,7)+[30,48,40,74].map((h,i)=>kotak(-54+i*30,46-h,20,h,[P.h,P.o,P.lt,P.m][i],3)).join('')+garis('M-50 0L-14-26L16-14L58-50M40-50H60V-30',P.ht,7);
const roda=(r=40,f=P.c)=>gabung(8,i=>`<rect x="-9" y="${-r-12}" width="18" height="24" rx="4" fill="${f}" transform="rotate(${i*45})"/>`)+lingkar(0,0,r,f)+lingkar(0,0,r*.42,P.p);
const gerigi=(r,f)=>an('putar',roda(r,f)).replace('class="putar"','class="putar" style="transform-origin:0 0"');
const tamu=(n,w=54)=>gabung(n,i=>lingkar((i-(n-1)/2)*w,0,18,KULIT[i%3])+alur(`M${(i-(n-1)/2)*w-26} 56Q${(i-(n-1)/2)*w-26} 18 ${(i-(n-1)/2)*w} 18T${(i-(n-1)/2)*w+26} 56Z`,[P.m,P.lt,P.o,P.h][i%4])+lingkar((i-(n-1)/2)*w,-7,17,P.t));
Object.assign(B,{
hadiah:kotak(-66,-30,132,96,P.m,8)+kotak(-76,-48,152,32,P.mt,8)+kotak(-14,-48,28,114,P.k)+alur('M0-48C-60-50-62-96-34-90Q-8-84 0-48C60-50 62-96 34-90Q8-84 0-48Z',P.k)+lingkar(0,-50,12,P.o),
kartuU:kotak(-82,-56,164,112,P.p,10)+kotak(-82,-56,164,112,tr,10,`stroke="${P.m}" stroke-width="7"`)+di(-34,0,.5,hati())+garis('M14-20H60M14 4H60M14 28H44',P.c,7),
kartuPos:kotak(-90,-60,180,120,P.p,6)+`<svg x="-82" y="-52" width="164" height="104" viewBox="0 0 164 104">${kotak(0,0,164,104,P.l)}${fuji(78,54,.5)}${kotak(0,82,164,30,P.h)}${lingkar(134,24,14,P.m)}</svg>`,
kalung:garis('M-70-60Q-64 30 0 46Q64 30 70-60',P.k,7)+gabung(7,i=>lingkar(-48+i*16,[14,28,38,42,38,28,14][i],8,P.p))+alur('M0 44L-20 66L0 92L20 66Z',P.m)+alur('M0 44L20 66L0 92Z',P.mt),
dasi:alur('M-20-84H20L12-56H-12Z',P.mt)+alur('M-12-56H12L32 50L0 88L-32 50Z',P.m)+garis('M-17-10L20-34M-24 26L26-6M-26 60L32 24',P.k,7),
kemeja:baju(P.p,garis('M0-54V74',P.cs,5)+gabung(4,i=>lingkar(0,-34+i*26,4.5,P.c))+alur('M0-54L-34-72L-40-46L-12-32ZM0-54L34-72L40-46L12-32Z',P.l)+kotak(14,-14,24,24,P.cs,3)),
sweter:baju(P.o,garis('M-44 4H44M-44 30H44',P.p,8,'stroke-dasharray="10 10"')+garis('M-44 17H44',P.m,8)+kotak(-48,62,96,14,'#b96d10',4)+garis('M-26-66Q0-46 26-66','#b96d10',9)),
kaosB:baju(P.h,di(0,8,.3,hati(1,P.p))),
sabun:kotak(-70,-22,140,70,P.ms,26)+kotak(-52,-8,104,40,tr,16,`stroke="${P.p}" stroke-width="6"`)+an('uap',lingkar(-44,-50,16,'rgba(255,255,255,.85)')+lingkar(-6,-66,22,'rgba(255,255,255,.85)')+lingkar(38,-48,14,'rgba(255,255,255,.85)')),
sandwich:alur('M-84 50L0-62L84 50Z',P.p)+alur('M-84 34L-84 50H84V34Z',P.os)+alur('M-84 20Q-60 6-40 20T0 20T40 20T84 20V36H-84Z',P.h)+kotak(-78,8,156,10,P.m)+kotak(-70,-4,140,12,P.k)+alur('M-66-4L0-84L66-4Z',P.p)+alur('M-66-4L0-84L66-4',tr,`stroke="${P.o}" stroke-width="9" stroke-linejoin="round"`),
steak:piring(alur('M-66 10Q-72-32-14-38Q52-46 66-6Q74 34 14 38Q-58 44-66 10Z','#7d4523')+garis('M-40 20L-8-26M-12 28L22-28M18 26L46-18','#4f2b17',7)+alur('M-58 2Q-60-24-14-28',tr,`stroke="${P.os}" stroke-width="8" stroke-linecap="round"`))+uap(0,-50),
sumpit:`<g transform="rotate(28)">${alur('M-20-90H-6L-10 88H-14Z',P.m)}${alur('M10-90H24L16 88H12Z',P.m)}${kotak(-20,-90,14,24,P.k)}${kotak(10,-90,14,24,P.k)}</g>`,
sendok:elips(0,-50,28,38,'#b9c2c6')+elips(-6,-54,14,22,'#dfe5e7')+kotak(-6,-16,12,104,'#9aa6ab',6),
pisau:alur('M-14 10V-60Q-14-90 14-88V10Z','#dfe5e7')+garis('M12-84V8','#9aa6ab',5)+kotak(-14,10,28,80,P.c,10),
garpu:garis('M-22-86V-46Q-22-22 0-22T22-46V-86M0-86V-22','#9aa6ab',10)+kotak(-6,-24,12,112,'#9aa6ab',6),
laporan:kotak(-60,-82,120,164,P.p,8)+kotak(-60,-82,120,34,P.h,8)+garis('M-42-28H42M-42-8H42M-42 12H20',P.cs,7)+kotak(-42,28,84,38,P.cs,4)+garis('M-34 58L-10 42L8 50L34 34',P.m,6),
paket:kotak(-74,-50,148,116,'#c99a5a',6)+kotak(-74,-50,148,28,'#b5854a',6)+kotak(-14,-50,28,116,P.os)+kotak(18,8,44,36,P.p,3)+garis('M24 20H56M24 32H48',P.c,4),
melon:lingkar(0,10,70,'#a9c98d')+garis('M-60-20Q0 10 62-14M-68 22Q0 50 68 20M-30-52Q-50 10-22 74M6-60Q30 10 14 78M44-44Q60 10 46 62',P.p,5)+garis('M0-60V-84M-26-84H28',P.ht,10),
tonkatsu:piring(elips(0,0,72,26,P.h)+gabung(5,i=>`<g transform="translate(${-52+i*26} 4) skewX(-10)">${kotak(-14,-26,24,50,'#c98a3c',8)}${kotak(-14,-26,8,50,P.os,4)}</g>`)+garis('M-50-8Q0 14 54-8','#5a2f18',7)),
futon:kotak(-94,24,188,34,P.cs,14)+kotak(-94,14,188,34,P.l,14)+kotak(-92,-14,62,32,P.p,14)+kotak(-92,-14,62,32,tr,14,`stroke="${P.lt}" stroke-width="5"`)+alur('M-30 50V-2Q-28-24-6-24H70Q94-24 94 0V50Z',P.m)+gabung(3,i=>di(-2+i*38,16,.36,bunga(P.p,26)))+alur('M-30-2Q-28-24-6-24H2V50H-30Z',P.p,'opacity=".9"'),
piringK:elips(0,12,94,58,P.cs)+elips(0,4,94,58,P.p)+elips(0,2,60,35,P.l)+elips(0,2,60,35,tr,`stroke="${P.lt}" stroke-width="5"`),
gelasK:alur('M-44-70H44L34 74H-34Z','rgba(143,185,204,.55)')+alur('M-40-18H40L33 68H-33Z',P.lt)+garis('M-26-54L-20 50','rgba(255,255,255,.7)',8)+garis('M-44-70H44',P.p,6),
robot:kotak(-54,-88,108,76,P.lt,16)+kotak(-38,-72,76,40,P.t,10)+an('kelip',lingkar(-18,-52,10,P.k)+lingkar(18,-52,10,P.k))+garis('M0-88V-106',P.c,7)+lingkar(0,-110,9,P.m)+kotak(-44,-4,88,70,P.lt,12)+lingkar(0,26,16,P.m)+garis('M-52 6L-80 34M52 6L80-18',P.c,14)+lingkar(-82,38,12,P.o)+lingkar(82,-22,12,P.o)+kotak(-34,66,24,22,P.c,4)+kotak(10,66,24,22,P.c,4),
tiket:`<g transform="rotate(-10)">${kotak(-90,-46,180,92,P.os,8)}${kotak(-90,-46,48,92,P.o,8)}${garis('M-42-40V40',P.p,5,'stroke-dasharray="6 9"')}${garis('M-22-18H66M-22 4H66M-22 24H30',P.c,7)}${lingkar(-66,0,14,P.p)}${lingkar(-90,0,10,P.p)}${lingkar(90,0,10,P.p)}</g>`,
tendaK:alur('M-98 66L0-74L98 66Z',P.o)+alur('M0-74L98 66H0Z','#c97f1c')+alur('M-34 66L0-20L34 66Z',P.t)+alur('M-34 66L0-20L-6 66Z',P.p)+garis('M0-74V-92',P.c,6),
beker:lingkar(-46,-56,24,P.o)+lingkar(46,-56,24,P.o)+garis('M-40 60L-56 84M40 60L56 84',P.t,12)+jam(7,0,P.m,66)+kotak(-8,-92,16,20,P.t,4),
shower:garis('M-60 90V-60Q-60-86-30-86H10Q34-86 34-62','#9aa6ab',11)+alur('M-4-60H72L82-38H-14Z','#9aa6ab')+an('uap',garis('M0-20L-6 14M24-20V20M48-20V14M70-20L76 14M-6 34L-12 66M20 40V72M50 34L52 66M80 34L86 62',P.lt,7)),
sikat:`<g transform="rotate(-24)">${kotak(-90,-8,180,18,P.h,9)}${gabung(5,i=>kotak(46+i*9,-36,7,30,i%2?P.p:P.lt,2))}${alur('M44-36Q60-58 74-42Q90-50 92-34Z',P.l)}</g>`,
gigi:alur('M-52-50Q-28-74 0-56Q28-74 52-50Q68-20 48 20Q40 74 24 72Q14 70 8 30Q0 18-8 30Q-14 70-24 72Q-40 74-48 20Q-68-20-52-50Z',P.p)+garis('M-34-36Q-40-16-32 6',P.l,9),
tatami:kotak(-90,-60,180,120,'#c5cf9a',4)+gabung(11,i=>garis(`M-82 ${-50+i*10}H82`,'#a9b67c',2))+kotak(-90,-60,180,12,P.ht)+kotak(-90,48,180,12,P.ht),
ikebana:alur('M-44 34H44L32 76H-32Z',P.t)+garis('M0 34Q-8-20-44-56M0 34Q6-30 20-84M0 34Q20 0 56-16',P.ht,6)+di(-46,-60,.75,bunga('#ef9d96'))+di(20,-84,.6,bunga(P.m))+di(58,-20,.7,bunga(P.p))+daun(20,10,26,P.h)+daun(-24,-6,24,P.h),
panggangan:garis('M-50 30L-66 88M50 30L66 88M0 34V88',P.t,9)+alur('M-82-8H82Q76 40 0 40T-82-8Z',P.m)+kotak(-88,-16,176,11,P.t,4)+gabung(3,i=>`<g transform="translate(${-48+i*48} -28)">${garis('M-22 0H30',P.os,5)}${lingkar(-10,0,10,P.m)}${kotak(0,-9,16,18,P.h,4)}</g>`)+uap(-20,-62)+uap(30,-62),
koper2:kotak(-56,-40,112,110,P.h,14)+garis('M-26-40V-66H26V-40',P.c,10)+kotak(-56,-4,112,14,P.ht)+lingkar(-34,78,10,P.t)+lingkar(34,78,10,P.t),
bando:garis('M-60 0H60',P.m,8),
bendaDunia:bumiP(70)});
const kalT=(nama,latar,isi)=>g(nama,latar,di(150,164,1.15,kalender(isi))+tanyaDi(326,150,130));
// jenjang sekolah: SD, SMP, SMA, perguruan tinggi
const jenjang=(nama,latar,on)=>g(nama,latar,gabung(4,i=>{const a=on.includes(i);return (a?'<g class="denyut">':'<g opacity=".45">')+kotak(24+i*90,236-i*36,86,90+i*36,[P.o,P.h,P.lt,P.m][i],6)+'</g>'+`<g${a?'':' opacity=".45"'}>${di(67+i*90,202-i*36,.38,orang([{r:'tegak',k:0,b:P.o,j:'kaos',x:'renang'},{r:'pendek',k:0,b:P.h,j:'seragam'},{r:'ekor',k:0,b:P.lt,j:'seragam'},{r:'bob',k:0,b:P.m,j:'kaos'}][i]))}</g>`}));
const tangkapTangan=(x,y,s,f=KULIT[0])=>di(x,y,s,kotak(-34,-20,58,46,f,16)+gabung(4,i=>kotak(-30+i*15,-34,13,32,f,6)));

// --- Bab 15-18: dapur, komputer, peta Jepang ---
const api=(x,y,n=5)=>gabung(n,i=>an('kelip',alur(`M${x+(i-(n-1)/2)*24-10} ${y}q-4-18 10-30q14 12 10 30Z`,i%2?P.k:P.o),i*.2));
const kompor=(isi,f=P.c)=>kotak(60,226,280,80,f,12)+kotak(84,244,232,12,'rgba(255,255,255,.25)',6)+lingkar(110,276,12,P.p)+lingkar(290,276,12,P.p)+kotak(120,214,160,12,P.t,6)+api(200,216)+isi;
const spatula=(x,y,r=30)=>`<g transform="translate(${x} ${y}) rotate(${r})">${kotak(-5,-100,10,84,P.t,5)}${kotak(-20,-20,40,44,'#b9c3c7',8)}</g>`;
const tanganP=(x,y,s=1,r=0)=>`<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})">${kotak(-22,20,44,70,P.h,8)+alur('M-26 30V-6Q-26-16-16-16H-14V-62Q-14-74-3-74T8-62V-20Q34-20 34 0V30Z',KULIT[0])}</g>`;
const kursor=(x,y,s=1)=>di(x,y,s,an('lompat',alur('M0 0V54L14 42L24 64L36 58L26 38H44Z',P.t,`stroke="${P.p}" stroke-width="5" stroke-linejoin="round"`)));
const aplikasi=(nama,latar,isi)=>g(nama,latar,kotak(40,24,320,236,P.p,14)+kotak(40,24,320,40,P.c,14)+kotak(40,46,320,18,P.c)+lingkar(62,44,8,P.m)+lingkar(86,44,8,P.k)+lingkar(110,44,8,P.h)+di(200,162,1,isi)+kursor(312,214,.9));
const dokumen=(f=P.p,isi='')=>alur('M-54-76H24L56-44V76H-54Z',f,`stroke="${P.c}" stroke-width="5" stroke-linejoin="round"`)+alur('M24-76V-44H56Z',P.cs)+isi;
const baris=(n,y0=-30,f=P.c,w=72)=>gabung(n,i=>garis(`M-36 ${y0+i*20}H${-36+w-(i===n-1?24:0)}`,f,7));
const amplop=(f=P.os)=>kotak(-76,-50,152,104,f,10)+alur('M-74-44L0 18L74-44V-50H-74Z',P.o)+garis('M-72 48L-22 2M72 48L22 2',P.o,5);
const petaJ=(f=P.h,s=1)=>{const k=a=>'M'+a.match(/[\d.]+,[\d.]+/g).map(q=>{const [a,b]=q.split(',');return ((a-137.6)*13.4).toFixed(1)+' '+((38.3-b)*16.6).toFixed(1)}).join('L')+'Z';return `<g transform="scale(${s})" stroke-linejoin="round">`+['140.0,41.5 141.2,41.8 140.9,42.4 141.9,42.5 143.3,42.0 144.4,43.0 145.7,43.3 145.3,44.3 143.5,44.2 141.9,45.5 141.6,45.3 141.7,43.9 141.2,43.2 140.4,43.3 139.8,42.4','141.4,41.4 141.5,40.5 142.0,39.6 141.5,38.3 140.9,38.0 141.0,37.0 140.6,36.2 140.8,35.7 139.9,34.9 139.7,35.5 139.1,35.1 138.8,34.6 138.2,34.6 137.0,34.6 136.8,35.0 136.9,34.3 135.8,33.5 135.1,34.2 135.3,34.7 134.0,34.6 132.4,34.3 131.0,33.9 130.9,34.4 132.7,35.5 134.2,35.5 135.3,35.7 136.0,35.9 136.8,37.3 137.3,37.4 137.0,36.8 138.0,37.1 139.3,38.2 140.0,39.3 139.8,40.0 140.3,41.2 140.9,40.9 141.0,41.5','132.1,33.4 133.0,32.8 134.2,33.3 134.7,34.0 133.6,34.3 132.8,34.0','130.9,33.9 131.7,33.6 131.9,32.8 131.3,31.4 130.6,31.1 130.2,31.3 130.1,32.1 129.7,32.8 129.9,33.5'].map(a=>alur(k(a),f,`stroke="${f}" stroke-width="5"`)).join('')+'</g>'};
// prefektur: peta dengan pin di kiri, ciri khas daerah di kanan
const ken=(nama,bujur,lintang,isi,s=.8)=>g(nama,P.l,di(112,152,1,petaJ())+an('denyut',lingkar(112+(bujur-137.6)*13.4,152+(38.3-lintang)*16.6,15,'rgba(192,30,46,.35)'))+di(112+(bujur-137.6)*13.4,152+(38.3-lintang)*16.6,.62,an('lompat',pin(P.m)))+cakram(P.p,84,292,176)+di(292,176,s,isi));
const perut=(x,y)=>an('denyut',gabung(3,i=>garis(`M${x-28+i*28} ${y}l8 10l-8 10`,P.m,6)));
Object.assign(B,{
 panci:garis('M-92-6H-70M92-6H70',P.t,14)+alur('M-72-30H72V40Q72 62 50 62H-50Q-72 62-72 40Z',P.m)+alur('M0-30H72V40Q72 62 50 62H0Z',gl)+kotak(-80,-44,160,18,P.mt,9)+alur('M-64-44Q0-84 64-44Z',P.lt)+lingkar(0,-72,11,P.t),
 panciBuka:garis('M-92-6H-70M92-6H70',P.t,14)+alur('M-72-30H72V40Q72 62 50 62H-50Q-72 62-72 40Z',P.m)+alur('M0-30H72V40Q72 62 50 62H0Z',gl)+elips(0,-30,76,18,P.mt)+elips(0,-30,64,12,P.lt),
 wajan:garis('M70 6L128-14',P.t,18)+alur('M-88-8H88Q80 42 44 42H-44Q-80 42-88-8Z',P.t)+elips(0,-8,88,20,'#4f453c')+elips(0,-6,72,13,'#6b5f54'),
 slipper:di(-36,0,1,alur('M-34 60Q-44 0-30-60Q-20-84 4-80Q28-72 26-30Q20 20 18 60Q-8 84-34 60Z',P.os)+alur('M-36-18Q-34-84 0-84T28-18Q-4-34-36-18Z',P.m))+di(46,10,1,alur('M34 60Q44 0 30-60Q20-84-4-80Q-28-72-26-30Q-20 20-18 60Q8 84 34 60Z',P.os)+alur('M36-18Q34-84 0-84T-28-18Q4-34 36-18Z',P.m)),
 tongsampah:alur('M-50-44H50L40 78H-40Z',P.lt)+alur('M0-44H50L40 78H0Z',gl)+garis('M-20-24L-16 60M20-24L16 60',P.p,6)+kotak(-62,-62,124,20,P.c,8)+kotak(-18,-76,36,16,P.c,6),
 talenan:kotak(-86,-44,150,96,'#d9a25c',14)+garis('M-70-18H48M-70 10H48M-70 34H48','#c98f48',4)+kotak(56,-16,40,40,'#d9a25c',12)+lingkar(78,4,8,P.p),
 mangkukAduk:elips(0,-20,88,24,'#c3ced2')+elips(0,-20,76,18,'#9fadb3')+alur('M-88-20Q-84 56-30 62H30Q84 56 88-20Q0 24-88-20Z','#dfe5e7')+alur('M10 20Q60 10 88-20Q84 56 30 62H10Z',gl),
 pisauDapur:'<g transform="rotate(-28)">'+alur('M-98-18H30V26H-50Q-90 20-98-18Z','#dfe5e7')+garis('M-90-12H26','#fff',5)+kotak(28,-20,70,28,P.t,8)+lingkar(50,-6,4,P.p)+lingkar(76,-6,4,P.p)+'</g>',
 penanak:kotak(-76,-26,152,92,P.p,26,`stroke="${P.cs}" stroke-width="5"`)+alur('M-76-10Q-72-62 0-62T76-10Z',P.m)+garis('M-52-50Q0-96 52-50',P.t,9)+kotak(-34,8,68,38,P.c,8)+lingkar(-14,27,8,P.h)+lingkar(14,27,8,P.o),
 merica:alur('M-30-26H30L38 76H-38Z',P.c)+alur('M-30-26Q-30-60 0-60T30-26Z',P.t)+gabung(5,i=>lingkar(-16+i%3*16,-46+Math.floor(i/3)*10,3,P.p))+kotak(-26,4,52,40,P.p,6)+gabung(4,i=>lingkar(-12+i%2*24,16+Math.floor(i/2)*16,5,P.t)),
 minyak:kotak(-14,-92,28,22,P.m,5)+alur('M-12-70H12V-44Q38-30 38-4V74Q38 84 28 84H-28Q-38 84-38 74V-4Q-38-30-12-44Z',P.k)+alur('M0-70H12V-44Q38-30 38-4V74Q38 84 28 84H0Z',gl)+kotak(-38,8,76,46,P.p)+alur('M0 12Q18 34 0 50Q-18 34 0 12Z',P.o),
 mayo:alur('M-9-92H9L14-58H-14Z',P.m)+alur('M-18-58H18Q44-34 40 20Q36 82 28 84H-28Q-36 82-40 20Q-44-34-18-58Z','#fbf0cf')+alur('M0-58H18Q44-34 40 20Q36 82 28 84H0Z',gl)+garis('M-26-24V60M-8-30V66M10-30V66M28-24V60','#f0dfae',4)+elips(0,18,24,30,P.m)+elips(0,18,13,17,P.p),
 misoP:alur('M-76-26H76L64 62H-64Z',P.o)+elips(0,-26,76,18,'#7a4a24')+alur('M-54-28Q-30-66 0-44Q34-70 54-28Q0-10-54-28Z','#96602f')+kotak(-40,2,80,36,P.p,6)+gabung(3,i=>elips(-20+i*20,20,8,10,P.k)),
 tomatB:alur('M-8-92H8L16-58H-16Z',P.p)+alur('M-20-58H20Q36-44 36-10V74Q36 84 26 84H-26Q-36 84-36 74V-10Q-36-44-20-58Z',P.m)+alur('M0-58H20Q36-44 36-10V74Q36 84 26 84H0Z',gl)+elips(0,20,24,28,P.p)+lingkar(0,24,15,P.m)+alur('M-10 10L0 16L10 10L4 4H-4Z',P.h),
 cabai:alur('M-60-54Q-10-60 30-10Q62 30 74 66Q20 56-20 24Q-62-10-60-54Z',P.m)+alur('M-44-40Q0-36 34 8Q10-2-16-18T-44-40Z','rgba(255,255,255,.35)')+alur('M-72-62Q-50-74-40-50Q-54-38-68-44Z',P.h)+garis('M-64-58Q-84-64-82-88',P.h,9),
 dresing:kotak(-16,-92,32,24,P.h,5)+alur('M-13-68H13L24-26Q38-10 34 20L30 84H-30L-34 20Q-38-10-24-26Z','#f3d98c')+alur('M0-68H13L24-26Q38-10 34 20L30 84H0Z',gl)+kotak(-32,4,64,42,P.p)+di(0,24,.36,daun(-12,26,-30,P.h)+daun(12,26,30,P.ht)+daun(0,30,0,P.h)),
 mentega:elips(0,46,100,20,P.cs)+elips(0,40,100,20,P.p)+kotak(-62,-18,124,52,P.k,8)+alur('M-62-10L-44-38H80L62-10Z','#ffe58f')+alur('M62-18L80-38V12L62 34Z','#e0ad3a')+garis('M22-14V32','#e0ad3a',4),
 margarin:alur('M-80-18H80L68 52H-68Z',P.h)+elips(0,-18,80,18,'#ffe58f')+garis('M-40-20Q-10-8 20-20T60-18','#f0c95a',6)+kotak(-38,4,76,32,P.p,6)+di(0,20,.3,bunga(P.k,36,P.o,9)),
 selai:alur('M-50-44H50Q62-36 62-20V60Q62 76 46 76H-46Q-62 76-62 60V-20Q-62-36-50-44Z','#c3283a')+alur('M0-44H50Q62-36 62-20V60Q62 76 46 76H0Z',gl)+kotak(-56,-72,112,30,P.p,8)+gabung(5,i=>kotak(-50+i*22,-72,11,30,P.m))+kotak(-38,-16,76,60,P.p,8)+di(0,14,.3,pilBuah(P.m)),
 cuka:botol('#f3ead2',P.t,P.p,alur('M-24 2H24V46H-24Z',P.ht)+alur('M0 8Q12 24 0 38Q-12 24 0 8Z',P.p)),
 lemon:alur('M-74 0Q-60-50 0-50T74 0Q60 50 0 50T-74 0Z',P.k)+lingkar(-74,0,10,P.k)+lingkar(74,0,10,P.k)+garis('M-44-20Q-20-36 10-34','#fff3c4',7),
 rokok:'<g transform="rotate(-10)">'+kotak(-84,-10,120,26,P.p,4)+kotak(32,-10,50,26,P.o,4)+kotak(-94,-10,16,26,P.m,4)+'</g>',
 kurakura:alur('M-62 30Q-58-46 0-46T62 30Z',P.ht)+garis('M-24-36L-34 26M24-36L34 26M-54 2H54',P.h,6)+kotak(-50,26,26,26,P.h,10)+kotak(24,26,26,26,P.h,10)+alur('M56 22Q66-18 90-16T106 12Q96 34 60 32Z',P.h)+lingkar(90,-2,5,P.t),
 kastil:alur('M-90 84L-66 20H66L90 84Z',P.c)+kotak(-58,-10,116,36,P.p)+alur('M-82-4L-58-28H58L82-4Z',P.t)+kotak(-42,-46,84,24,P.p)+alur('M-64-40L-42-64H42L64-40Z',P.t)+kotak(-26,-78,52,18,P.p)+alur('M-46-74L-22-98H22L46-74Z',P.t)+gabung(3,i=>kotak(-36+i*28,2,14,16,P.c)),
 mahkota:alur('M-60 40L-72-36L-34-2L0-54L34-2L72-36L60 40Z',P.k)+kotak(-60,34,120,20,P.o,6)+lingkar(0,-56,10,P.m)+lingkar(-72,-38,8,P.m)+lingkar(72,-38,8,P.m),
 elevator:kotak(-80,-90,160,184,P.c,8)+kotak(-62,-66,124,160,'#dfe5e7')+garis('M0-66V94',P.c,6)+alur('M-30-74L-20-88L-10-74ZM10-88H30L20-74Z',P.k),
 merpati:alur('M-20 50Q-76 40-96 62Q-84 8-44-4Q-14-12 2-40Q10-66 36-62Q60-58 56-32Q62 30 10 50Z','#9aa9b5')+alur('M-48 6Q-10-6 16 14Q-4 42-44 34Z','#7c8d9a')+alur('M56-44L78-36L56-30Z',P.o)+lingkar(40,-44,6,P.t)+alur('M10-22Q34-14 52-22Q52-2 30 2Q12-2 10-22Z',P.ht)+garis('M-4 50V72M16 48V72',P.o,6),
 steker:kotak(-44,-26,70,64,P.p,14,`stroke="${P.c}" stroke-width="6"`)+garis('M26-8H62M26 20H62',P.c,11)+garis('M-44 6H-70Q-92 6-92 40V76',P.t,11),
 handuk:kotak(-62,-66,124,140,P.lt,8)+kotak(-62,24,124,16,P.p)+kotak(-62,48,124,8,P.p)+garis('M-62 74V86M-40 74V86M-18 74V86M4 74V86M26 74V86M48 74V86M62 74V86',P.lt,6)+kotak(-90,-78,180,14,P.c,7)
});
const NENEK={r:'sanggul',w:'#dcd6cf',k:0,b:P.os,j:'blus',a:'kacamata'},KAKEK={r:'belah',w:'#dcd6cf',k:0,b:P.c,j:'rompi'};
const keluargaku=(nama,latar,o)=>g(nama,latar,an('denyut',cincin(262,150,96,112))+org(262,156,1,o)+org(96,186,.8,{...TOKOH.ari,l:'lambai'})+di(176,70,.5,hati()));
const keluargaOrang=(nama,latar,o)=>g(nama,latar,kotak(150,20,240,230,P.p,14)+org(220,146,.72,{r:'bob',k:0,b:P.h,j:'blus'})+cincin(318,138,66,88)+org(318,144,.8,o)+org(64,190,.8,{...TOKOH.ari,l:'tunjuk'}));
const pintuArah=(nama,latar,i)=>g(nama,latar,kotak(60,70,280,190,P.p,10)+kotak(60,70,280,46,P.m,10)+kotak(60,96,280,20,P.m)+kotak(140,140,120,120,P.t,4)+garis('M200 140V260',P.c,5)+org(200,222,.44,TOKOH.ari)+an('lompat',lingkar(200,48,40,P.t)+di(200,48,1,`<g transform="rotate(${i*90})">${alur('M0-28L18 20L0 8L-18 20Z',P.m)}</g>`)));
Object.assign(B,{
 pencetak:kotak(-46,-70,92,50,P.p,4)+kotak(-84,-30,168,72,P.c,12)+lingkar(62,-10,7,P.h)+kotak(-54,18,108,56,P.p,3)+garis('M-36 36H36M-36 54H14',P.cs,6)
});
Object.assign(B,{
 gajahB:elips(10,0,70,50,'#9aa9b5')+kotak(-44,20,26,56,'#8797a4',8)+kotak(44,20,26,56,'#8797a4',8)+lingkar(-62,-20,38,'#9aa9b5')+garis('M-92-8Q-112 30-98 62',"#9aa9b5",20)+elips(-40,-22,24,32,'#b9c6cf')+lingkar(-76,-26,5,P.t)+alur('M-80 4Q-92 20-78 30Q-76 16-70 8Z',P.p)+garis('M78-8Q94 4 88 26',"#8797a4",6),
 pizza:alur('M0 76L-76-46Q0-92 76-46Z',P.k)+alur('M-76-46Q0-92 76-46L68-30Q0-72-68-30Z','#c98f48')+lingkar(-22,-22,13,P.m)+lingkar(26,-20,13,P.m)+lingkar(0,20,12,P.m)+lingkar(2,-44,7,P.h)+lingkar(-4,-4,6,P.ht),
 cangkirP:alur('M-60-40H60L50 50Q46 62 30 62H-30Q-46 62-50 50Z',P.o)+alur('M0-40H60L50 50Q46 62 30 62H0Z',gl)+garis('M58-16Q92-20 86 12Q80 36 54 32',P.o,13),
 natto:alur('M-80-20H80L66 50H-66Z',P.p,`stroke="${P.cs}" stroke-width="5"`)+elips(0,-20,78,24,'#8d5b2c')+gabung(14,i=>elips(-56+i%7*18,-28+Math.floor(i/7)*13+(i%2)*4,10,7,i%3?'#b98343':'#c99a5a'))+garis('M20-30Q40-70 24-92M-6-30Q10-66-2-92',"#e8d9b8",4)+garis('M-10-94L60-70M0-104L64-84',P.mt,6),

 semangkuk:elips(0,-10,66,16,P.mt)+alur('M-66-10Q-60 50-20 54H20Q60 50 66-10Z',P.m)+elips(0,-12,56,11,'#f3dca8'),
 tokyo:alur('M-8-90H8L14-20L44 76H24L0 10L-24 76H-44L-14-20Z',P.m)+kotak(-22,-30,44,14,P.p,3)+kotak(-28,10,56,12,P.p,3)+garis('M0-90V-112',P.m,6),
 torii:kotak(-54,-50,16,130,P.m)+kotak(38,-50,16,130,P.m)+alur('M-92-86Q0-66 92-86L86-62Q0-46-86-62Z',P.t)+alur('M-84-64Q0-48 84-64L80-50Q0-36-80-50Z',P.m)+kotak(-70,-24,140,14,P.m),
 daibutsu:alur('M-76 78Q-84 30-44 14H44Q84 30 76 78Z','#5f8d7c')+lingkar(0,-28,42,'#78a594')+alur('M-44-34Q-44-84 0-88T44-34Q0-60-44-34Z','#47705f')+garis('M-22-22h14M8-22h14M-8 0h16',P.t,4)+alur('M-40 60Q0 36 40 60Q0 78-40 60Z','#78a594'),
 dino:alur('M-90 50Q-60 20-44 10Q-30-26 6-30L20-70Q24-88 46-88H74Q86-86 82-72L54-60Q58-20 44 12L50 66H26L20 32H-4L-10 66H-34L-36 32Q-62 36-90 50Z',P.h)+lingkar(52,-76,5,P.t)+garis('M44-16L62-8',P.ht,8)+gabung(4,i=>alur(`M${-46+i*16} ${4-i*12}l4-16l10 8Z`,P.ht)),
 takoyaki:alur('M-88-10H88L72 44H-72Z',"#dcaa68")+gabung(4,i=>lingkar(-60+i*40,-22,26,'#b5713a')+garis(`M${-74+i*40} -34q14 12 28 0`,P.mt,5)+lingkar(-62+i*40,-20,3,P.ht)+lingkar(-52+i*40,-16,3,P.ht)),
 rusa:elips(0,20,46,26,'#c08a55')+garis('M-28 36V80M-10 40V80M18 40V80M34 36V80',"#a87443",9)+alur('M24 10L44-40H66L52 24Z','#c08a55')+elips(64,-46,24,15,'#c08a55')+lingkar(70,-50,4,P.t)+lingkar(87,-44,5,P.t)+garis('M52-58Q44-80 54-98M48-76L34-88M66-60Q72-80 64-100M70-78L84-90',"#7a5a40",6)+gabung(4,i=>lingkar(-26+i*16,12+i%2*12,4,P.p)),
 daruma:lingkar(0,0,70,P.m)+elips(0,-8,46,38,KULIT[0])+lingkar(-18,-12,12,P.p)+lingkar(18,-12,12,P.p)+lingkar(-18,-12,5,P.t)+lingkar(18,-12,5,P.t)+garis('M-34-34Q-18-44-6-32M34-34Q18-44 6-32M-12 14Q0 8 12 14',P.t,6)+garis('M-30 50Q0 34 30 50',P.k,7),
 akabeko:elips(0,14,62,38,P.m)+kotak(-48,34,18,42,P.m,6)+kotak(30,34,18,42,P.m,6)+an('angguk',elips(-64,-24,34,30,P.m)+alur('M-84-46L-96-66L-72-54ZM-46-46L-34-66L-58-54Z',P.t)+lingkar(-74,-28,6,P.p)+lingkar(-54,-28,6,P.p)+lingkar(-74,-28,3,P.t)+lingkar(-54,-28,3,P.t)+elips(-66,-8,16,9,P.p))+lingkar(14,6,10,P.t)+lingkar(36,18,7,P.t),
 tanabataH:kotak(-4,-96,8,24,P.c)+lingkar(0,-50,32,P.ms)+gabung(8,i=>lingkar(Math.cos(i*.785)*24,-50+Math.sin(i*.785)*24,10,i%2?P.m:P.p))+gabung(6,i=>kotak(-30+i*10.4,-18,8,90+i%2*12,[P.m,P.k,P.h,P.lt,P.o,P.m][i])),
 kacang:alur('M-30-60C-70-60-66-8-42 2C-66 20-56 76-8 74C40 72 44 24 20 8C42-10 24-60-30-60Z','#dcb06a')+garis('M-36-40Q-50-20-34-8M-16-46V-10M8-36Q14-20 4-8M-30 20Q-42 44-20 60M-4 18V60M20 26Q24 44 12 56',"#b98343",4),
 senbei:lingkar(-16,0,54,'#c98f48')+lingkar(-16,0,44,'#dcaa68')+kotak(-38,-54,44,108,P.t,4)+lingkar(44,30,34,'#c98f48')+lingkar(44,30,26,'#dcaa68'),
 padi:garis('M-10 84Q-4 0 30-60',P.ht,7)+gabung(8,i=>`<g transform="rotate(${20+i*4} 0 0)">${elips(22+i%2*-26+i*1.5,-60+i*16,8,13,P.k)}</g>`)+daun(-6,50,-60,P.h),
 tulip:garis('M0-6V82',P.ht,9)+alur('M0 70Q-44 50-46 6Q-10 20 0 70ZM0 70Q44 50 46 6Q10 20 0 70Z',P.h)+alur('M-38-70L-18-46L0-78L18-46L38-70Q46 2 0 2T-38-70Z',P.m),
 gassho:alur('M0-88L-90 50H90Z','#8d6a45')+alur('M0-88L0 50H90Z',gl)+alur('M0-50L-46 50H46Z',P.p)+kotak(-26,0,52,20,P.t,2)+kotak(-10,28,20,22,P.c)+elips(0,54,98,12,P.p),
 danauBiwa:elips(0,24,86,46,P.lt)+garis('M-50 20q10-8 20 0t20 0M0 40q10-8 20 0t20 0',P.p,5)+alur('M-86 4L-50-50L-20 0ZM-34 0L10-66L60 0Z',P.h)+di(44,8,.4,alur('M-50 10H50L34 34H-34Z',P.m)+alur('M-4 4V-60L40 4Z',P.p)),
 kinkakuK:elips(0,60,90,16,P.lt)+kotak(-50,14,100,40,P.k)+kotak(-38,-30,76,32,P.k)+kotak(-22,-62,44,24,P.k)+alur('M-74 18Q-60 4-50 2H50Q60 4 74 18ZM-58-26Q-46-38-38-40H38Q46-38 58-26ZM-38-60Q-20-74 0-92Q20-74 38-60Z',P.t),
 teh:B.tehhijau,

 udangIse:alur('M-60 40Q-76-20-10-40Q40-56 62-20Q40-26 20-10Q-16 10-10 46Z',P.m)+garis('M-44 10L-14-14M-50 28L-18 10M-26-26L-6 -6',P.ms,5)+garis('M58-26Q80-70 40-92M50-30Q50-64 14-84',P.mt,5)+lingkar(46,-28,5,P.t)+alur('M-60 40L-84 76L-48 66L-30 86L-12 46Z',P.mt)+garis('M6-4L26 28M-4 8L10 42',P.mt,6)
});
// Bab 19-22
const sakit=(o={})=>org(200,164,1.06,{...TOKOH.ari,m:'datar',...o});
const pusaran=(x,y,f=P.m,s=1)=>an('goyang',`<g transform="translate(${x} ${y}) scale(${s})">${garis('M0 0q-8-14-20-4t-4 24t30 2t6-38t-44-6',f,7)}</g>`);
const kilat=(x,y,s=1)=>an('kelip',di(x,y,s,alur('M6-34L-20 6H-2L-10 36L20-8H2Z',P.m)));
const warnaK=(nama,latar,f,isi)=>g(nama,latar,cakram(P.p)+alur('M110 176Q84 130 126 110Q130 70 176 84Q204 50 236 82Q286 76 280 122Q316 150 284 180Q286 224 240 214Q208 246 178 216Q124 228 110 176Z',f,f==='#fffdf8'?`stroke="${P.cs}" stroke-width="6"`:'')+an('uap',lingkar(112,232,10,f,f==='#fffdf8'?`stroke="${P.cs}" stroke-width="4"`:'')+lingkar(296,70,13,f,f==='#fffdf8'?`stroke="${P.cs}" stroke-width="4"`:''))+di(198,150,.62,isi));
const motifBaju=(nama,latar,f,pola)=>g(nama,latar,cakram(P.p)+`<defs><clipPath id="mb-${nama}"><path d="M-34-72L-84-44L-68-2L-48-14V76H48V-14L68-2L84-44L34-72Q0-50-34-72Z"/></clipPath></defs>`+di(200,156,1.15,baju(f)+`<g clip-path="url(#mb-${nama})">${pola}</g>`));
const gulungan=(f,x=0,y=0)=>di(x,y,1,kotak(-84,-34,150,72,f,10)+elips(66,2,18,36,f)+elips(66,2,18,36,gl)+elips(66,2,8,16,P.p)+alur('M-84 10H40Q30 56 52 78H-70Q-92 50-84 10Z',f)+alur('M-84 10H40Q30 56 52 78H-70Q-92 50-84 10Z',gl));
const zaman=(nama,th,f,isi,s=.9)=>g(nama,f,cakram(P.p,104,200,132)+di(200,132,s,isi)+kotak(70,246,260,38,P.t,19)+tulis(200,273,24,P.k,th));
const kepalaH=(nama,latar,isi)=>g(nama,latar,cakram(P.p)+an('angguk',di(200,160,1.1,isi)));
const mataH=(d=24,y=-8,r=7)=>lingkar(-d,y,r,P.t)+lingkar(d,y,r,P.t)+lingkar(-d+2,y-2,2,P.p)+lingkar(d+2,y-2,2,P.p);
Object.assign(B,{
 pil:`<g transform="rotate(-30)">${kotak(-60,-22,60,44,P.m,22)}${kotak(-22,-22,24,44,P.m)}${kotak(0,-22,60,44,P.k,22)}${kotak(0,-22,24,44,P.k)}</g>`,
 botolObat:kotak(-44,-34,88,108,'#b5713a',14)+kotak(0,-34,44,108,gl,14)+kotak(-50,-62,100,30,P.p,8,`stroke="${P.cs}" stroke-width="4"`)+kotak(-44,-6,88,52,P.p)+garis('M0 4V36M-16 20H16',P.m,10),
 bel:alur('M-50 40Q-40 20-40-14Q-36-60 0-62Q36-60 40-14Q40 20 50 40Z',P.k)+alur('M0-62Q36-60 40-14Q40 20 50 40H0Z',gl)+kotak(-58,38,116,12,P.o,6)+lingkar(0,60,12,P.o)+lingkar(0,-66,8,P.o),
 termometer:`<g transform="rotate(38)">${kotak(-12,-84,24,124,P.p,12,`stroke="${P.c}" stroke-width="5"`)}${lingkar(0,52,20,P.m)}${kotak(-5,-50,10,96,P.m,5)}${garis('M14-60H22M14-40H22M14-20H22M14 0H22',P.c,4)}</g>`,
 sandal:di(-40,4,1,alur('M-30 62Q-38 0-28-56Q-18-84 4-80Q26-74 24-30Q18 20 18 60Q-6 82-30 62Z',P.o)+garis('M-4-62L-26-14M-4-62L20-14',P.t,9))+di(44,4,1,alur('M30 62Q38 0 28-56Q18-84-4-80Q-26-74-24-30Q-18 20-18 60Q6 82 30 62Z',P.o)+garis('M4-62L26-14M4-62L-20-14',P.t,9)),
 topi:alur('M-62 24Q-60-56 0-58T62 24Z',P.m)+alur('M0-58Q60-56 62 24H0Z',gl)+alur('M-62 20H62Q108 26 104 42Q60 36-62 38Z',P.mt)+lingkar(0,-58,7,P.mt)+garis('M0-56V20',P.mt,3),
 rok:kotak(-44,-62,88,18,P.mt,4)+alur('M-44-46H44L84 62Q0 84-84 62Z',P.m)+garis('M-18-42L-36 70M18-42L36 70',P.mt,5),
 kacamata:lingkar(-46,0,38,'rgba(190,225,235,.7)',`stroke="${P.t}" stroke-width="11"`)+lingkar(46,0,38,'rgba(190,225,235,.7)',`stroke="${P.t}" stroke-width="11"`)+garis('M-10-6Q0-14 10-6M-84-6L-100-20M84-6L100-20',P.t,10),
 lembaran:alur('M-60-80H36L64-52V80H-60Z',P.p,`stroke="${P.c}" stroke-width="5"`)+alur('M36-80L64-52H36Z',P.cs),
 gunting:garis('M-40-76L34 40M40-76L-34 40','#9aa6ab',15)+lingkar(0,-14,5,P.t)+lingkar(-44,58,22,tr,`stroke="${P.m}" stroke-width="13"`)+lingkar(44,58,22,tr,`stroke="${P.m}" stroke-width="13"`),
 tabung:kotak(-18,-70,36,20,P.p,6,`stroke="${P.c}" stroke-width="5"`)+alur('M-14-50V-10L-62 62Q-66 78-48 78H48Q66 78 62 62L14-10V-50Z',P.p,`stroke="${P.c}" stroke-width="6"`)+alur('M-38 30H38L58 64Q60 74 46 74H-46Q-60 74-58 64Z',P.h)+lingkar(-12,50,7,P.p,'opacity=".7"')+lingkar(16,40,5,P.p,'opacity=".7"'),
 stasiunAngkasa:kotak(-26,-24,52,48,'#dfe5e7',10)+kotak(-10,-62,20,124,'#b9c3c7',8)+garis('M-26 0H-96M26 0H96','#b9c3c7',8)+gabung(2,i=>kotak(i?40:-100,-36,60,72,P.lt,4)+garis(i?'M60-36V36M80-36V36M40 0H100':'M-80-36V36M-60-36V36M-100 0H-40',P.l,4))+lingkar(0,0,13,P.l),
 kartuBank:kotak(-90,-56,180,112,P.lt,14)+kotak(-90,-34,180,22,P.t)+kotak(-70,4,36,26,P.k,5)+garis('M-70 42H-10',P.p,7)+lingkar(56,28,16,P.m)+lingkar(70,28,16,P.o,'opacity=".85"'),
 pot:alur('M-40-60H40L30-40Q60-10 44 40L24 74H-24L-44 40Q-60-10-30-40Z','#b5713a')+alur('M0-60H40L30-40Q60-10 44 40L24 74H0Z',gl)+garis('M-42-4q10-14 20 0t20 0t20 0t20 0M-40 22q10-14 20 0t20 0t20 0t16 0','#7a4a24',6)+garis('M-40-58l10-14l12 14l12-14l12 14l12-14l12 14l10-12','#b5713a',8),
 pagoda:garis('M0-96V-70',P.k,6)+gabung(3,i=>alur(`M${-44-i*12} ${-46+i*44}Q-30 ${-56+i*44} -20 ${-70+i*44}H20Q30 ${-56+i*44} ${44+i*12} ${-46+i*44}Z`,P.t)+kotak(-24-i*6,-46+i*44,48+i*12,22,P.m))+kotak(-60,86,120,8,P.c),
 samuraiH:alur('M-58 20Q-64-56 0-60T58 20Z',P.t)+alur('M-60 6L-84 40L-50 34ZM60 6L84 40L50 34Z',P.mt)+kotak(-62,4,124,14,P.m,6)+alur('M-10-20Q-60-60-50-104Q-20-60 0-40Q20-60 50-104Q60-60 10-20Z',P.k)+lingkar(0,-20,13,P.k)+alur('M-44 18H44V44Q40 80 0 84Q-40 80-44 44Z',KULIT[0])+garis('M-26 38L-10 42M26 38L10 42',P.t,7)+garis('M-14 64Q0 56 14 64',P.t,6),
 rumahpanggung:alur('M-90-10L-50-70H50L90-10Z','#c99a4d')+kotak(-60,-10,120,40,'#8d6a45')+kotak(-14,-4,28,34,P.t)+garis('M-50 30V80M-18 30V80M18 30V80M50 30V80M-14 80L-34 32','#7a5a40',8),
 kofun:elips(0,10,96,66,P.lt)+lingkar(0,-18,40,P.h)+alur('M-22-4L-46 62H46L22-4Z',P.h)+lingkar(0,-18,20,P.ht)+elips(0,10,96,66,tr,`stroke="${P.ht}" stroke-width="6"`),
 kipasE:an('ayun',alur('M0 60L-92-20Q0-100 92-20Z',P.k)+garis('M0 60L-56-44M0 60L-20-60M0 60L20-60M0 60L56-44',P.o,4)+lingkar(0,-26,22,P.m)),
 kapalUap:alur('M-94 14H94L70 62H-66Z',P.t)+kotak(-50,-16,90,30,P.p,4)+kotak(-24,-60,18,46,P.m)+kotak(8,-60,18,46,P.m)+lingkar(-30,0,6,P.lt)+lingkar(-4,0,6,P.lt)+lingkar(22,0,6,P.lt)+garis('M-96 70q12-10 24 0t24 0t24 0t24 0t24 0t24 0t24 0t24 0',P.lt,8),
 radio:kotak(-84,-44,168,110,'#a9683a',16)+lingkar(-36,12,34,P.os)+garis('M-58 12H-14M-54-2H-18M-54 26H-18','#a9683a',5)+kotak(12,-24,58,26,P.os,5)+lingkar(28,34,11,P.os)+lingkar(58,34,11,P.os)+garis('M40-44L66-92',P.c,6),
 proyektor:kotak(-80,-20,130,70,P.p,14,`stroke="${P.c}" stroke-width="6"`)+lingkar(-46,14,20,P.lt,`stroke="${P.t}" stroke-width="6"`)+kotak(0,4,34,10,P.h,5)+kotak(-70,50,18,12,P.c)+kotak(20,50,18,12,P.c),
 penghapus:`<g transform="rotate(-18)">${kotak(-84,-34,168,68,P.p,14,`stroke="${P.cs}" stroke-width="4"`)}${kotak(-30,-36,116,72,P.lt,12)}${kotak(-30,-12,116,22,P.p)}</g>`,
 bonekaH:elips(0,40,58,46,P.m)+alur('M-16 0L0 30L16 0Z',P.p)+lingkar(0,-34,42,'#f9e0c6')+alur('M-44-26C-56-92 56-92 44-26L50 6H34V-34Q0-50-34-34V6H-50Z',P.t)+lingkar(-14,-28,5,P.t)+lingkar(14,-28,5,P.t)+lingkar(0,-12,4,P.m)+lingkar(-24,-16,7,P.ms)+lingkar(24,-16,7,P.ms)+kotak(-60,34,120,14,P.k),
 saputangan:`<g transform="rotate(-8)">${kotak(-74,-64,148,134,P.ms,8)}${kotak(-62,-52,124,110,tr,4,`stroke="${P.m}" stroke-width="5"`)}</g>`+alur('M-70 74L74 54V70L-60 86Z',gl)+di(20,14,.36,bunga(P.m,30)),
 kartuNenga:kotak(-62,-88,124,176,P.p,8,`stroke="${P.cs}" stroke-width="5"`)+lingkar(0,-28,34,P.m)+di(0,10,.34,fuji(0,0,1))+tulis(0,70,20,P.m,'年賀')
});
Object.assign(B,{
 pensilT:kotak(-14,-70,28,18,P.m,6)+kotak(-14,-58,28,8,'#c3ced2')+kotak(-14,-50,28,92,P.k)+kotak(0,-50,14,92,gl)+alur('M-14 42H14L0 76Z','#f0d3a8')+alur('M-5 64H5L0 76Z',P.t),
 sepatuH:alur('M-80 30V-30Q-60-20-44-34Q-20 0 30 6Q84 12 84 34Z',P.t)+kotak(-84,30,170,14,'#5b5048',5)+garis('M-26-16L-12-28M-8-4L4-18M12 2L22-10',P.p,5)
});
const rumahJ=(f,atap,t)=>kotak(-100,-50,200,140,f,4)+kotak(0,-50,100,140,gl,4)+kotak(-112,-78,224,38,atap,6)+tulis(0,-50,26,P.p,t)+kotak(-82,-18,46,40,P.lt,4)+kotak(36,-18,46,40,P.lt,4)+kotak(-22,18,44,72,P.c,4)+lingkar(12,56,4,P.k);
const duaOrg=(a,b,isi='',s=.9)=>org(104,172,s,a)+org(296,172,s,b)+isi;
const katakan=(nama,latar,o,isi,w=150,h=96)=>g(nama,latar,org(130,172,1,o)+an('muncul',balon(210,24,w,h,di(210+w/2,24+h/2,1,isi))));
// Bab 23-42
const lampuG=(on,x=200,y=0)=>garis(`M${x} ${y}V${y+70}`,P.c,6)+(on?an('denyut',alur(`M${x-50} ${y+122}H${x+50}L${x+120} 300H${x-120}Z`,'rgba(255,212,92,.35)')):'')+alur(`M${x-62} ${y+122}Q${x-56} ${y+68} ${x} ${y+68}T${x+62} ${y+122}Z`,P.m)+lingkar(x,y+126,20,on?P.k:P.cs);
const simpang=(isi='',f=P.hs)=>kotak(-10,0,420,300,f)+kotak(150,-10,100,330,P.c)+kotak(-10,110,420,100,P.c)+garis('M200 0V90M200 224V300M0 160H130M270 160H400',P.p,5,'stroke-dasharray="18 14"')+gabung(5,i=>kotak(156+i*19,92,11,16,P.p)+kotak(156+i*19,212,11,16,P.p))+isi;
const atasM=(f)=>kotak(-20,-36,40,72,f,12)+kotak(-15,-18,30,16,P.l,4)+kotak(-15,14,30,10,P.l,3)+lingkar(-13,-33,4,P.k)+lingkar(13,-33,4,P.k);
const daur=(f=P.ht)=>gabung(3,i=>`<g transform="rotate(${i*120})">${garis('M-34-34Q0-62 34-34',f,16)}${alur('M22-54L62-26L18-12Z',f)}</g>`);
const putarDi=(x,y,s,isi)=>di(x,y,s,`<g class="putar" style="transform-origin:0 0">${isi}</g>`);
const toples=(f,isi='')=>kotak(-38,-46,76,122,'rgba(255,255,255,.75)',18,`stroke="${P.cs}" stroke-width="5"`)+kotak(-33,-6,66,77,f,14)+isi;
const tirai=(f=P.m)=>gabung(6,i=>kotak(-10+i*14,0,13,260,i%2?f:P.mt))+gabung(6,i=>kotak(328+i*14,0,13,260,i%2?f:P.mt));
const panahLurus=(x,y,r,f=P.m,s=1)=>`<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})">${alur('M-14 50V-10H-38L0-56L38-10H14V50Z',f)}</g>`;
const tombol=(f=P.m)=>elips(0,34,84,26,P.c)+kotak(-84,10,168,24,P.c)+elips(0,10,84,26,P.cs)+an('angguk',kotak(-50,-20,100,30,P.mt)+elips(0,10,50,16,P.mt)+elips(0,-20,50,16,f));
const sosok=(kx,ky,badan,tangan,kaki,f=P.m,o={})=>garis(kaki,o.c||P.t,15)+garis(tangan,KULIT[o.k||0],11)+garis(badan,f,28)+lingkar(kx,ky,20,KULIT[o.k||0])+alur(`M${kx-21} ${ky+2}A21 21 0 0 1 ${kx+21} ${ky-2}Q${kx} ${ky-12} ${kx-21} ${ky+2}Z`,o.r||P.t);
const pelari=(f=P.m,o)=>an('ayun',sosok(16,-74,'M4-36L-6 10','M6-34L34-14L52-32M2-32L-26-16L-40 8','M-4 20L26 36L16 72M-8 20L-30 42L-64 34',f,o));
const duduk=(f=P.m,o)=>sosok(0,-70,'M0-34V18','M-8-30L-26 0L-4 10M8-30L26 0L4 10','M0 34H-56Q-40 48 0 44H56Q40 48 0 34',f,o);
const orangTidur=(f=P.lt)=>lingkar(-70,6,20,KULIT[0])+alur('M-91 8A21 21 0 0 1-50 0Q-70-12-91 8Z',P.t)+kotak(-46,-10,130,44,f,18);
const mejaR=(f=P.o,y=216)=>kotak(-10,y,420,18,f,4)+kotak(-10,y+18,420,90,P.c);
const gedungK=(x,y,w,h,f)=>kotak(x,y,w,h,f,4)+jendela(x+8,y+10,Math.floor((w-8)/20),Math.floor((h-10)/24),P.l,12,14,20,24);
const serupa=(pos,isi)=>jauhdekat(pos,isi,.42)+an('muncul',di(...[[150,166],[262,166],[200,122]][pos],1,kotak(-46,-17,92,34,P.ht,10)+garis('M-26-4q8-10 16 0t16 0t16 0M-26 7q8-10 16 0t16 0t16 0',P.p,5)));
const ktp=(f,isi='',o=TOKOH.ari)=>kotak(-98,-62,196,126,P.p,14,`stroke="${f}" stroke-width="7"`)+kotak(-98,-62,196,30,f,10)+`<svg x="-84" y="-22" width="62" height="72" viewBox="-70 -100 140 163">${kotak(-70,-100,140,163,P.l)}${orang(o)}</svg>`+garis('M-4-8H78M-4 14H78M-4 36H48',P.cs,8)+isi;
const hpB=(isi,f=P.t)=>kotak(-52,-92,104,184,f,16)+kotak(-44,-78,88,150,P.p,6)+lingkar(0,82,5,P.cs)+isi;
const berkilau=(...a)=>a.map(([x,y,s=1],i)=>an('kelip',di(x,y,s,alur('M0-22L5-5L22 0L5 5L0 22L-5 5L-22 0L-5-5Z',P.k)),i*.3)).join('');
const panggung=(isi)=>kotak(-10,0,420,300,P.mt)+alur('M110 0H290L350 240H50Z','rgba(255,212,92,.25)')+tirai()+kotak(-10,240,420,70,P.c)+isi;
const grafikB=(n=[40,70,50,90],f=[P.h,P.o,P.lt,P.m])=>garis('M-80-60V56H84',P.c,7)+n.map((h,i)=>kotak(-62+i*36,52-h,26,h,f[i%4],3)).join('');
const jasB=(f=P.t)=>alur('M-34-72L-84-44L-72 70H-46V-10H46V70H72L84-44L34-72L0-20Z',f)+kotak(-46,-30,92,110,f,6)+alur('M-22-76H22L0-6Z',P.p)+alur('M-6-62H6L9-20L0-6L-9-20Z',P.m)+alur('M-34-72L-46-40L-22-36L0 10L-16-70ZM34-72L46-40L22-36L0 10L16-70Z','#45505c')+lingkar(0,30,4,P.k)+lingkar(0,52,4,P.k);
const tanggaB=(x,y,n,w=40,h=26,f=P.c)=>alur(`M${x} ${y}`+gabung(n,i=>`V${y-(i+1)*h}H${x+(i+1)*w}`)+`V${y}Z`,f);
const torii2=()=>garis("M-60-50Q0-38 60-50M-46-22H46M-36-44V60M36-44V60",P.p,13);
const gigiB=(f=P.p)=>alur('M0-50Q-30-72-52-50Q-66-20-46 14Q-40 60-28 64Q-18 64-12 22Q0 8 12 22Q18 64 28 64Q40 60 46 14Q66-20 52-50Q30-72 0-50Z',f);
const pentagram=(x,y,s,f=P.k)=>di(x,y,s,alur('M0-50L14-18L48-15L22 8L30 42L0 24L-30 42L-22 8L-48-15L-14-18Z',f));
const pintuR=(f=P.o,buka)=>kotak(-46,-84,92,160,P.c,4)+(buka?kotak(-38,-76,76,152,P.t)+alur('M-38-76L-4-92V92L-38 76Z',f)+lingkar(-14,6,5,P.k):kotak(-38,-76,76,152,f,2)+kotak(-26,-62,52,52,'rgba(255,255,255,.35)',4)+kotak(-26,4,52,58,'rgba(255,255,255,.35)',4)+lingkar(28,2,6,P.k));
const pap=(x,y,w,h,t,f=P.m,s=30)=>kotak(x-w/2,y-h/2,w,h,f,8)+huruf(x,y+s*.36,s,P.p,t);
const megafon=(f=P.m)=>alur('M-50-16H-20L40-50V50L-20 16H-50Z',f)+kotak(-58,-20,12,40,P.t,4)+alur('M-38 16H-14L-20 52H-38Z',P.t)+garis('M54-30Q74 0 54 30',P.o,8);
const posterB=(isi='',f=P.p)=>kotak(-62,-84,124,168,f,4,`stroke="${P.c}" stroke-width="4"`)+isi;
const kunci=(f=P.k)=>lingkar(-56,0,34,f)+lingkar(-56,0,14,P.p)+kotak(-26,-9,120,18,f,5)+kotak(56,6,12,26,f,3)+kotak(78,6,12,20,f,3);
const papanT=(isi='',w=240,h=130)=>kotak(-w/2-8,-h/2-8,w+16,h+16,P.c,8)+kotak(-w/2,-h/2,w,h,P.p,4)+isi+kotak(-w/2,h/2+4,w,10,P.cs,4);
const bohlam=()=>lingkar(0,-12,40,P.k)+kotak(-18,26,36,26,P.c,6)+garis('M-10 24L-4-4L4-4L10 24',P.o,5);
const kepalaO=(f,o={})=>lingkar(0,0,26,KULIT[o.k||0])+alur('M-27 2A27 27 0 0 1 27-2Q0-16-27 2Z',o.r||P.t)+kotak(-34,30,68,46,f,18);
const burungB=(f=P.p)=>alur('M-96 6L-60-8Q-20-34 30-22Q50-40 74-26L96-20L76-12Q66 22 14 26Q-30 30-58 12Z',f)+alur('M-20-14Q-40-84 10-104Q36-60 24-16Z',P.cs)+alur('M-96 6L-120-10L-112 14L-122 30L-76 16Z',f)+alur('M74-26L98-20L76-12Z',P.o)+lingkar(62,-22,4,P.t);
