const base='あいうえおかきくけこさしすせそたちつてとなにぬねのはひふへほまみむめもやゆよらりるれろわをんがぎぐげござじずぜぞだぢづでどばびぶべぼぱぴぷぺぽ';
const kana=[...base], sounds='a i u e o ka ki ku ke ko sa shi su se so ta chi tsu te to na ni nu ne no ha hi fu he ho ma mi mu me mo ya yu yo ra ri ru re ro wa wo n ga gi gu ge go za ji zu ze zo da ji zu de do ba bi bu be bo pa pi pu pe po'.split(' ');
for(const [i,c] of [...'きしちにひみりぎじびぴ'].entries()){
 for(const [j,y] of [...'ゃゅょ'].entries()){
 kana.push(c+y);sounds.push('ky sh ch ny hy my ry gy j by py'.split(' ')[i]+'auo'[j])
 }}
const kat=s=>s.replace(/[ぁ-ゖ]/g,c=>String.fromCharCode(c.charCodeAt(0)+96));
const plain=s=>s.replace(/[ァ-ヶ]/g,c=>String.fromCharCode(c.charCodeAt(0)-96));
const extra='ふぁ ふぃ ふぇ ふぉ てぃ でぃ とぅ どぅ うぃ うぇ うぉ しぇ じぇ ちぇ つぁ つぃ つぇ つぉ ゔ ゔぁ ゔぃ ゔぇ ゔぉ'.split(' ');
kana.push(...extra);sounds.push(...'fa fi fe fo ti di tu du wi we wo she je che tsa tsi tse tso vu va vi ve vo'.split(' '));
const readings=new Map(kana.map((c,i)=>[c,sounds[i]]));
function roman(word){
 let s=plain(word),r='';
 while(s){
 let pair=s.slice(0,2),v=readings.get(pair);
 if(v){r+=v;s=s.slice(2);continue}
 let c=s[0];s=s.slice(1);
 if(c==='っ')r+=s[0]==='ち'?'t':readings.get(s[0])[0];
 else if(c==='ー')r+=r.at(-1);
 else if(c==='ん'&&'あいうえおやゆよ'.includes(s[0]))r+="n'";
 else r+=readings.get(c);
 }return r
}
const examples=[
`あめ:hujan いぬ:anjing うみ:laut えき:stasiun おに:ogre
かさ:payung き:pohon くつ:sepatu けむり:asap こえ:suara
さかな:ikan しお:garam すし:sushi せかい:dunia そら:langit
たまご:telur ちず:peta つき:bulan て:tangan とり:burung
なつ:musim_panas にく:daging ぬの:kain ねこ:kucing のり:rumput_laut
はな:bunga ひ:api ふね:kapal へや:kamar ほし:bintang
まど:jendela みず:air むし:serangga め:mata もも:persik
やま:gunung ゆき:salju よる:malam
らいねん:tahun_depan りんご:apel るす:tidak_di_rumah れい:contoh ろく:enam
わたし:saya ほんをよむ:membaca_buku ほん:buku
がっこう:sekolah ぎん:perak ぐあい:kondisi げんき:sehat ごはん:nasi
ざっし:majalah じかん:waktu みず:air かぜ:angin ぞう:gajah
だれ:siapa はなぢ:mimisan つづく:berlanjut でんわ:telepon まど:jendela
ばしょ:tempat えび:udang ぶた:babi べんり:praktis ぼうし:topi
ぱちぱち:tepuk_tangan ぴかぴか:berkilau きっぷ:tiket ぺらぺら:fasih しっぽ:ekor
きゃく:tamu きゅう:sembilan きょう:hari_ini
しゃしん:foto しゅみ:hobi しょくじ:makan
ちゃ:teh ちゅうい:perhatian ちょきん:tabungan
にゃん:suara_kucing にゅうがく:masuk_sekolah にょろにょろ:meliuk
ひゃく:seratus ひゅう:desir_angin ひょう:hujan_es
みゃく:denyut_nadi みゅうみゅう:suara_anak_kucing みょうじ:nama_keluarga
りゃく:singkatan りゅう:naga りょう:asrama
ぎゃく:kebalikan ぎゅうにく:daging_sapi ぎょかい:makanan_laut
じゃま:gangguan じゅう:sepuluh じょうず:pandai
びゃくや:malam_putih びゅうびゅう:deru_angin びょういん:rumah_sakit
はっぴゃく:delapan_ratus ぴゅう:desing はっぴょう:presentasi`,
`アイス:es_krim インク:tinta ウール:wol エアコン:AC オレンジ:jeruk
カメラ:kamera キロ:kilo クラス:kelas ケーキ:kue コーヒー:kopi
サラダ:salad シール:stiker スープ:sup セーター:sweter ソファ:sofa
タクシー:taksi チーズ:keju ツアー:tur テレビ:televisi トマト:tomat
ナイフ:pisau ニット:rajutan ヌードル:mi ネクタイ:dasi ノート:buku_catatan
ハム:ham ヒーター:pemanas フランス:Prancis ヘルメット:helm ホテル:hotel
マスク:masker ミルク:susu ムース:mousse メニュー:menu モデル:model
ヤシ:palem ユニフォーム:seragam ヨーグルト:yoghurt
ラジオ:radio リモコン:remote ルール:aturan レモン:lemon ロボット:robot
ワイン:anggur ヲタク:penggemar_fanatik_(slang) パン:roti
ガラス:kaca ギター:gitar グラス:gelas ゲーム:permainan ゴム:karet
デザイン:desain ジム:gim ズボン:celana ゼロ:nol ゾンビ:zombi
ダンス:tarian ハナヂ:mimisan_(penekanan) ミカヅキ:bulan_sabit_(penekanan) デスク:meja_kerja ドア:pintu
バス:bus ビル:gedung ブラシ:sikat ベッド:ranjang ボール:bola
パン:roti ピアノ:piano プール:kolam_renang ペン:pena ポスト:kotak_pos
キャンプ:kemah キューブ:kubus キョウ:hari_ini_(penekanan)
シャツ:kemeja シュート:tembakan ショップ:toko
チャンス:kesempatan チューブ:tabung チョコ:cokelat
ニャン:meong ニュース:berita ニョッキ:gnocchi
ヒャク:seratus_(penekanan) ヒュー:desing ヒョウ:macan_tutul
ミャンマー:Myanmar ミュージック:musik ミョウガ:jahe_Jepang
リャマ:llama リュック:ransel リョウ:nama_Ryo
ギャグ:lelucon ギュウギュウ:berdesakan ギョーザ:pangsit
ジャズ:jazz ジュース:jus ジョギング:joging
ビャクダン:cendana ビュー:pemandangan ビョウ:detik_(penekanan)
ハッピャク:delapan_ratus_(penekanan) ピュア:murni ピョン:suara_lompatan
ファン:penggemar フィルム:film フェリー:feri フォーク:garpu ティー:teh ディスク:cakram トゥールーズ:Toulouse ドゥバイ:Dubai ウィンター:musim_dingin ウェブ:web ウォーター:air シェフ:koki ジェット:jet チェス:catur ピッツァ:piza ツィート:cuitan ツェッペリン:Zeppelin カンツォーネ:lagu_Italia ヴードゥー:vudu ヴァンパイア:vampir ヴィラ:vila ヴェネツィア:Venesia ヴォーカル:vokal`].map(s=>s.split(/\s+/).map(x=>x.replaceAll('_',' ').split(':')));
const groups=['Dasar · A–N (な)','Dasar · H–N (ん)','Dakuten & handakuten','Yōon · gabungan','Bunyi serapan'];
const all=examples.map((list,k)=>list.map(([word,meaning],i)=>({c:k?kat(kana[i]):kana[i],r:sounds[i],word,meaning,g:i<25?0:i<46?1:i<71?2:i<104?3:4,k})));
