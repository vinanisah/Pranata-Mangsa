// Bank soal dipakai bersama oleh kuis dan flashcard.
// Jawaban selalu berupa teks agar posisi pilihan bisa diacak tanpa mengubah kunci.
const bank=[], topics=['Tanggal','Tanda alam','Urutan','Candra','IPA & PETASA']

function add(t,q,a,why,src,i=-1,options=N,level=1){
 bank.push({id:bank.length,t,q,a,why,src,i,options:options.filter(o=>o!==a),level})
}
M.forEach((m,i)=>{
 let j=(i+1)%12,f=N[i]+' berlangsung pada '+period(i)+' ('+long(i)+') dalam musim '+S[G(i)]+'. '
 add(0,'Mangsa apa yang dimulai pada '+fmt(start(i,2024))+'?',N[i],f+'Ingat '+m[3].toLowerCase()+'.',ref(i),i)
 add(1,m[4]+' Mangsa apakah ini?',N[i],f+m[5],ref(i),i,N,2)
 add(2,'Apa mangsa tepat sesudah '+N[i]+'?',N[j],f+'Setelahnya ada '+N[j]+' ('+period(j)+'). Hubungkan '+m[3].toLowerCase()+' dengan '+M[j][3].toLowerCase()+'.','BRIN hlm. 31–36',j,N.filter(n=>n!==N[i]))
 add(3,'Candra “'+m[6]+'” dikaitkan dengan mangsa apa?',N[i],m[7]+' Kunci hafalan untuk '+N[i]+' adalah '+m[3].toLowerCase()+'.','BRIN Tabel 3.1',i,N,2)
})
// Setiap baris memuat pertanyaan, kunci, tiga pengecoh, pembahasan, lalu acuan.
const science=[
['Mengapa Kawolu dapat berubah durasi?','Panjang Februari berbeda','Awal Maret tidak tetap','Menunggu Bulan baru','Menunggu hujan','Mulai 3 Februari, ada 26 hari sampai tanggal 28 atau 27 hari sampai tanggal 29.','BRIN hlm. 34'],
['Apa dasar satu siklus Pranata Mangsa?','Gerak semu tahunan Matahari','Satu fase Bulan','Gerak semu harian Matahari','Periode rotasi Bulan','Posisi semu Matahari berubah sepanjang tahun karena revolusi dan kemiringan sumbu Bumi.','BRIN hlm. 30–38'],
['Mana kelompok Labuh?','Kapat, Kalima, Kanem','Kasa, Karo, Katelu','Kanem, Kapitu, Kawolu','Kasadasa, Dhesta, Sadha','Ingat urutan menyiapkan irigasi, mengolah tanah dan menyemai saat peralihan menuju hujan.','BRIN hlm. 44'],
['Mangsa apa yang paling panjang?','Kanem dan Kapitu','Kasa dan Sadha','Karo dan Dhesta','Kalima dan Kawolu','Keduanya 43 hari dan bertemu di batas 21–22 Desember. Kasa dan Sadha masing-masing 41 hari.','BRIN Tabel 3.2'],
['Lintang Waluku berkaitan dengan rasi apa?','Orion','Scorpius','Crux','Leo','Tiga bintang di Sabuk Orion yang hampir segaris membantu kita mengenali pola yang diasosiasikan dengan bajak.','BRIN hlm. 13–15'],
['Mengapa air penting untuk pertumbuhan padi?','Air diperlukan dalam fotosintesis','Air menghasilkan energi cahaya','Air menggantikan karbon dioksida','Air mengubah periode rotasi','Tumbuhan menggunakan energi cahaya untuk mengubah air dan karbon dioksida menjadi gula.','IPA VII hlm. 193, 224–225'],
['Mengapa fase Bulan berganti?','Porsi terang yang terlihat berubah','Cahaya Bulan berkedip','Awan selalu membentuk sabit','Bayangan Bumi menutupinya tiap malam','Bulan memantulkan cahaya Matahari. Bayangan Bumi berperan saat gerhana Bulan.','IPA VII hlm. 217–219 dan NASA'],
['Mengapa sisi Bulan yang menghadap Bumi hampir sama?','Rotasi sinkron dengan orbit','Bulan tidak berotasi','Bulan berotasi setiap 24 jam','Fase Bulan berlangsung setahun','Satu rotasi dan satu orbit relatif terhadap bintang berlangsung sekitar 27,3 hari.','NASA, Top Moon Questions'],
['Berapa lama selang dua Bulan baru?','Sekitar 29,5 hari','24 jam','27,3 hari','365,25 hari','Bumi juga mengitari Matahari sehingga perlu waktu tambahan setelah satu orbit Bulan untuk kembali ke susunan fase yang sama.','NASA, Top Moon Questions'],
['Saat tengah hari Matahari berada di utara. Ke arah mana bayangan jatuh?','Selatan','Utara','Timur','Barat','Cahaya datang dari utara sehingga tongkat menghalangi cahaya di sisi selatan.','BRIN hlm. 37–38 · model geometri'],
['Kapan bayangan tongkat tegak berimpit dengan alasnya?','Saat Matahari di zenit','Tepat pukul 12.00 setiap hari','Saat Matahari terbit','Setiap 22 Juni di semua kota','Ketika kulminasi utama, deklinasi sama dengan lintang setempat. Waktunya bergantung pada lokasi dan tahun.','BMKG, Kulminasi Utama II 2026'],
['Saat Kalima, sumur desa masih kering. Apa langkah penyelidikan terbaik?','Bandingkan hujan, irigasi, dan air sumur','Anggap semua sumur penuh','Ganti nama mangsa menjadi Karo','Gunakan fase Bulan untuk mengukur air','Kalender merangkum pola. Periksa pasokan air, hujan dan lahan untuk menjelaskan penyimpangan lokal.','BRIN hlm. 50–54'],
['Mengapa posisi Matahari saat tengah hari bergeser ke utara dan selatan dalam setahun?','Revolusi dan kemiringan sumbu Bumi','Rotasi harian saja','Gerhana Bulan berurutan','Perubahan jarak Bulan','Arah sumbu relatif tetap sepanjang orbit sehingga belahan yang condong ke Matahari bergantian.','IPA VII hlm. 211–216 · NASA'],
['Pada 30 Maret, sebagian padi masih hijau. Bagaimana menilai kesiapan panen?','Periksa sampel dari beberapa petak','Panen langsung karena Kasadasa','Abaikan kondisi sawah','Tunggu Waluku menghilang','Perbedaan waktu tanam dan pasokan air dapat membedakan tahap pertumbuhan. Periksa bukti setiap petak.','BRIN hlm. 35–36 · kasus latihan'],
['Apa contoh ilmu titen?','Membandingkan catatan berkala','Menyimpulkan musim dari satu sore','Membuang pengamatan berbeda','Menghafal tanpa mengamati','Pengamatan berulang membantu mengenali pola dan perbedaan. Catat juga lokasi dan waktu.','BRIN hlm. 36–37'],
['Saat hujan berkurang, dua petak bertetangga tumbuh berbeda. Apa yang perlu diperiksa?','Pasokan irigasi masing-masing','Fase Bulan untuk tiap petak','Panjang tahun tiap petak','Arah rotasi Bumi per petak','Irigasi dapat menambah pasokan air. Telusuri kaitannya dengan kelembapan tanah dan pertumbuhan.','BRIN hlm. 50–54 · kasus latihan']]
science.forEach(([q,a,x,y,z,w,s])=>add(4,q,a,w,s,-1,[x,y,z],3))
// Acak Fisher–Yates. Salinan dibuat agar urutan kalender tidak ikut berubah.

function mix(list){let a=list.slice();for(let i=a.length-1;i>0;i--){let j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
let deck=[],pos=0,flip=false,again=[],category=1,statusCard=0

// Saring kartu sebelum memulai sesi dan kosongkan daftar pengulangan sesi lama.

function newDeck(shuffle=false){
 deck=bank.filter(k=>(category<0||k.t===category)&&[true,!db.known.includes(k.id),db.retry.includes(k.id),db.saved.includes(k.i)][statusCard])
 if(shuffle)deck=mix(deck)
 pos=0;again=[];flip=false
}

function cards(){
 let k=deck[pos],top=heading('Latihan hafalan','Flashcard','Jawab dalam hati, balik kartu, lalu nilai seberapa baik kamu mengingatnya.')+`<div class="study"><div class="row deck">${select('category','Topik',['Semua topik',...topics],category+1)}${select('statusCard','Kumpulan',['Semua kartu','Belum hafal','Perlu diulang ('+db.retry.length+')','Mangsa tersimpan'],statusCard)}${btn('Acak','shuffle','','line','flip')}</div>`
 if(!k)return top+`<div class="box pad center"><h3>${deck.length?'Sesi selesai':'Belum ada kartu'}</h3><p>${deck.length?(deck.length-again.length)+' dari '+deck.length+' kartu ditandai hafal dalam sesi ini.':'Coba pilih kumpulan atau topik lain.'}</p><div class="row center">${again.length?btn('Ulangi '+again.length+' kartu','again'):''}${btn(deck.length?'Mulai lagi':'Semua kartu',deck.length?'shuffle':'allcard','','line')}</div></div></div>`
 return top+`<div class="row between"><b>${topics[k.t]}</b>Kartu ${pos+1} dari ${deck.length}</div>${bar(pos+1,deck.length)}
 <button class="flash box g${k.i<0?2:G(k.i)}" data-do="flip"><span class="label">${flip?'Jawaban':'Pertanyaan'}</span><span class="serif">${flip?k.a:k.q}</span>${flip?`<span>${k.why}</span><small>${k.src}</small>`:''}<b>${icon('flip')} ${flip?'Lihat pertanyaan':'Ketuk untuk membalik'}</b></button>
 <div class="row center mt">${flip?btn('Ulangi lagi','judge',0,'line','flip')+btn('Sudah hafal','judge',1,'primary','check'):btn('Balik kartu','flip','','primary','flip')}</div><p class="fine center">Spasi untuk membalik. Tekan 1 untuk mengulang atau 2 jika sudah hafal.</p></div>`
}

// Nilai hafalan diberikan oleh pengguna setelah melihat belakang kartu.

function judge(ok){
 if(!flip||!deck[pos])return
 let k=deck[pos++];toggle('retry',k.id,!ok);toggle('known',k.id,ok)
 if(!ok)again.push(k)
 flip=false;render()
}
// Tiga mode berbagi catatan nilai. Skor memakai percobaan pertama.
let game=null,level=0,amount=10,topic=-1
const levels=['Campuran','Dasar · Nama dan tanggal','Menengah · Tanda dan candra','Lanjutan · IPA dan kasus']

function pool(){return bank.filter(k=>(!level||level===k.level)&&(topic<0||topic===k.t))}
// Pemain bebas memilih pasangan dari kedua kolom, dengan petunjuk di kiri lebih dahulu.

function pairsView(g){
 let selected=g.chosen,log=g.log,done=log[g.i],seen=log.slice(0,g.i)
 function col(clues){
  return (clues?g.clues:g.choices).map(name=>{
   let i=N.indexOf(name),index=seen.findIndex(k=>k.i===i)
   let locked=index>=0,active=selected===i,style=locked?'locked':clues&&active?'primary':'line'
   if(done&&!clues)style=name===done.a?'yes':name===done.answer?'no':style
   let disabled=locked||done||(!clues&&selected===null)
   return `<button class="btn ${style}" data-do="${clues?'clue':'pair'}" data-v="${i}" ${disabled?'disabled':''}>${locked?(index+1)+'. ':''}${clues?M[i][3]:name}</button>`
  }).join('')
 }
 return `<h2>Pasangkan tanda dan mangsa</h2><p>Pilih satu tanda di kiri, kemudian pilih namanya di kanan. Nomor yang sama menandai pasangan yang sudah dibahas.</p>
 <div class="pairlist"><div><b>Tanda alam</b>${col(true)}</div><div><b>Nama mangsa</b>${col(false)}</div></div>`
}

function quiz(){
 if(!game){
 let n=pool().length,counts=[...new Set([5,10,n])]
 if(!counts.includes(amount))amount=10
 return heading('Latihan mandiri','Kuis Pranata Mangsa','Pilih cara berlatih. Baca pembahasan setelah menjawab dan tinjau lagi hasilmu.')+`<div class="playgrid"><div class="box pad"><h3>Kuis acak</h3><p>Pilih tingkat kesulitan atau fokus pada satu topik.</p>${select('level','Tingkat kesulitan',levels,level)}${select('topic','Topik khusus',['Semua topik',...topics],topic+1)}<b>Jumlah soal</b><div class="row mt">${counts.map(c=>btn(c+' soal','count',c,c===amount?'primary':'line')).join('')}</div><div class="row mt">${btn('Mulai kuis','start') }${db.wrong.length?btn('Ulangi '+db.wrong.length+' soal salah','retry','','line'):''}</div></div>
 <div>${['Cocokkan pasangan','Urutkan mangsa'].map((s,i)=>`<div class="box pad challenge g${i+1}"><h3>${s}</h3><p>${i?'Susun 12 nama dari awal hingga akhir siklus.':'Temukan enam pasangan nama dan tanda alam.'}</p>${btn(i?'Mulai mengurutkan':'Mulai mencocokkan',i?'order':'pairs','','line')}</div>`).join('')}</div></div>${db.scores.length?notice('Hasil terakhir · '+db.scores[0].title+' · '+db.scores[0].right+' benar dari '+db.scores[0].total):''}`
 }
 let g=game
 if(g.end)return results()
 let k=g.list[g.i],a=g.log[g.i],html=''
 let top=`<div class="study mt"><div class="row between"><b>${g.title} · ${g.i+1} / ${g.list.length}</b>${btn('Akhiri','exit','','plain','close')}</div>${bar(g.i+1,g.list.length)}<div class="box pad quiz">`
 if(g.type==='pairs')html=pairsView(g)
 else if(g.type==='quiz'){
 html=`<h2>${k.q}</h2><div class="answers">${k.choices.map((o,j)=>`<button class="answer ${a?o===k.a?'yes':a.answer===o?'no':'':''}" data-do="answer" data-v="${j}" ${a?'disabled':''}><b>${'ABCD'[j]}</b><span>${o}</span>${a&&o===k.a?icon('check'):a&&o===a.answer?icon('close'):''}</button>`).join('')}</div>`
 }else{
 html=`<h2>${k.q}</h2><p>${g.type==='pairs'?'Pilih nama yang sesuai dengan tanda di atas.':'Ketuk nama yang mengisi posisi berikutnya.'}</p><div class="row">${g.choices.map(o=>`<button class="btn ${a&&o===k.a?'yes':a&&o===a.answer?'no':'line'}" data-do="pick" data-v="${N.indexOf(o)}" ${a||g.log.slice(0,g.i).some(b=>b.a===o)?'disabled':''}>${o}</button>`).join('')}</div><div class="note">${g.log.map((b,j)=>g.type==='pairs'?N[b.i]+' · '+M[b.i][3]:j+1+'. '+b.a).join(' &nbsp; / &nbsp; ')||'Belum ada jawaban.'}</div>`
 }
 return top+html+(a?explain(a)+`<div class="row between mt"><b>${correct()} benar</b>${btn(g.i+1===g.list.length?'Lihat hasil':'Berikutnya','next')}</div>`:'')+'</div></div>'
}

// Acak urutan soal dan pilihan. Hanya satu jawaban benar dalam empat pilihan.

function begin(list,title,type='quiz'){
 let items=type==='quiz'?mix(list).map(k=>({...k,choices:mix([k.a,...mix(k.options).slice(0,3)])})):list
 game={type,title,list:items,choices:mix(items.map(o=>o.a)),clues:mix(items.map(o=>o.a)),chosen:null,i:0,log:[],end:false}
 render(true)
}

function otherGame(type){
 let order=type==='order'
 let list=(order?N.map((_,i)=>i):mix(N.map((_,i)=>i)).slice(0,6)).map(i=>({q:order?'Mangsa ke-'+(i+1)+' dalam siklus tahunan?':M[i][3],a:N[i],i,why:N[i]+' ('+period(i)+') termasuk '+S[G(i)]+'. '+M[i][4],src:ref(i)}))
 begin(list,order?'Urutkan mangsa':'Cocokkan pasangan',type)
}
const correct=()=>game.log.filter(b=>b.ok).length

function pairAnswer(i){
 if(game.chosen===null)return
 // Lakukan penilaian untuk tanda yang benar-benar dipilih.
 let j=game.list.findIndex(k=>k.i===game.chosen)
 if(j<game.i)return
 let temp=game.list[game.i];game.list[game.i]=game.list[j];game.list[j]=temp
 answer(N[i])
}

function answer(ans){
 let g=game,k=g.list[g.i];if(g.log[g.i]||g.end)return
 let ok=ans===k.a;g.log.push({...k,answer:ans,ok})
 if(g.type==='quiz')toggle('wrong',k.id,!ok)
 save();render();$('[data-do=next]').scrollIntoView({block:'nearest'})
}

// Masukkan skor ke riwayat sekali saja setelah soal terakhir dibahas.

function next(){
 let g=game
 if(g.i+1===g.list.length){
 g.end=true
 let record={title:g.title,date:new Date().toLocaleDateString('id-ID'),right:correct(),total:g.list.length}
 db.scores=[record,...db.scores].slice(0,30)
 g.log.forEach(k=>{let key=g.type==='quiz'?topics[k.t]:g.title;let stat=db.stats[key]??=[0,0];stat[0]+=Number(k.ok);stat[1]++})
 save()
 }else {g.i++;g.chosen=null}
 render(true)
}

function explain(k){return `<div class="feedback ${k.ok?'yes':'no'}" role="status"><b>${k.ok?'Benar!':'Belum tepat. Jawaban yang sesuai adalah '+k.a+'.'}</b><p>${k.why}</p>${cite(k.src)}</div>`}

function results(){
 let g=game,c=correct(),n=g.list.length
 return `<div class="study mt"><section class="box pad center">${label('Hasil · '+g.title)}<h1>${Math.round(100*c/n)}%</h1><p>${c} benar dari ${n} soal</p><div class="row center">${c<n?btn('Latih kembali','redo'):''}${btn('Kuis baru','newquiz','','line') }${btn('Evaluasi','progress','','line')}</div></section><h2 class="mt">Pembahasan</h2>${g.log.map((k,i)=>`<details><summary>${icon(k.ok?'check':'close')} ${i+1}. ${k.q}</summary><p>Jawabanmu <b>${k.answer}</b></p>${explain(k)}</details>`).join('')}</div>`
}
