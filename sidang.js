// SIMULASI SIDANG. Isi setiap baris mengikuti urutan berikut.
// Topik, pertanyaan utama, susulan, tiga poin evaluasi, contoh jawaban, rujukan.
// Pertanyaan simulasi ini dibuat untuk latihan, bukan transkrip sidang nyata.
const subjects=['Pranata Mangsa','Etnoastronomi','Kebaruan PETASA']
const vivaBank=[
[0,'Mengapa menggunakan Pranata Mangsa untuk mengajarkan Bumi dan Tata Surya?','Jika topiknya pertanian, di mana letak konsep astronominya?',
['Menjelaskan acuan tahunan Matahari','Menghubungkan pengamatan langit dengan gejala lokal','Memberi contoh tugas yang meminta bukti'],
'Saya memilih Pranata Mangsa karena siswa dapat menelusuri hubungan siklus tahunan Matahari dengan pengalaman sehari-hari. Misalnya, mereka mengamati bayangan, menentukan posisi dalam kalender, lalu membandingkan tanda di sawah dengan data. Pertanian memberi konteks untuk menguji apakah petunjuk waktu cukup untuk mengambil keputusan.','BRIN hlm. 29–38 dan IPA VII hlm. 211–216'],
[0,'Mengapa roda dimulai pada 22 Juni dan panjang irisannya tidak sama?','Bagaimana menjelaskan jika solstis terjadi pada 21 Juni?',
['Menyebutkan batas siklus tradisional','Membedakan tanggal kalender dan peristiwa astronomi','Menjelaskan durasi dan contoh dua mangsa'],
'Versi yang saya pakai mengikuti tabel BRIN, dari 22 Juni hingga 21 Juni berikutnya. Awal ini dekat titik balik utara Matahari. Waktu tepat solstis bergantung tahun dan zona waktu. Satu putaran roda dibagi sesuai lama tiap mangsa. Karena itu irisan Kanem yang 43 hari lebih lebar daripada Karo yang 23 hari.','BRIN hlm. 31–38 dan Tabel 3.2 · BMKG'],
[0,'Bagaimana Anda mempertanggungjawabkan variasi ejaan dan durasi dalam sumber tradisional?','Mengapa Kawolu kadang 26 hari dan kadang 27 hari?',
['Menunjukkan sumber acuan','Memberi contoh dua ejaan','Menghitung durasi secara inklusif'],
'Saya menggunakan satu rujukan utama agar diagram, materi, dan latihan konsisten. Uraian menyebut Destha, sedangkan tabel memakai Dhesta. Keduanya merujuk periode yang sama. Kawolu berlangsung sejak 3 Februari sampai akhir bulan. Menghitung kedua tanggal batas memberi 26 hari pada tahun biasa dan 27 pada tahun kabisat.','BRIN hlm. 34–36, 41 dan 43–44'],
[0,'Apakah perubahan iklim membuat Pranata Mangsa tidak relevan lagi?','Jika hujan terlambat, apakah nama mangsanya juga harus diubah?',
['Memisahkan kalender dan kejadian aktual','Membedakan variasi satu musim dan tren iklim','Mengusulkan pembanding lokal'],
'Nilai budayanya tetap relevan dan dugaan yang berasal dari kalender dapat diuji. Kalima tetap dimulai 13 Oktober pada acuan ini meski suatu desa belum menerima hujan. Saya akan membandingkan catatan beberapa tahun, pasokan irigasi dan informasi BMKG. Satu keterlambatan hujan belum membuktikan tren iklim jangka panjang.','BRIN hlm. 50–54 · BMKG, Laju Perubahan Curah Hujan'],
[0,'Apakah hasil studi Yogyakarta cukup untuk menyatakan kalender ini akurat di Semarang?','Bagaimana jika penguji menanyakan perbedaan angka 83,3% dan 66,70%?',
['Menyebutkan lokasi dan tahun','Membedakan indikator yang diuji','Membatasi generalisasi ke tempat lain'],
'Tidak cukup. Nabila dan Wirawan menggunakan data Yogyakarta tahun 2023. Angka 83,3% berasal dari perbandingan periode musim dan 66,70% dari data curah hujan. Dua indikator itu memberi hasil berbeda. Kesimpulan untuk Semarang memerlukan data Semarang dan kriteria kecocokan yang jelas.','Nabila & Wirawan (2024) · Lembaran Antropologi'],
[0,'Apa bedanya menghafal nama mangsa dengan menerapkan ilmu titen?','Bagaimana siswa menangani pengamatan yang bertentangan dengan kalender?',
['Menjelaskan pengamatan berulang','Mencatat waktu dan lokasi','Menggunakan ketidaksesuaian untuk menguji dugaan'],
'Hafalan membantu mengenali urutan. Dalam ilmu titen siswa mencatat gejala berulang pada waktu dan tempat tertentu. Bila sumur tetap kering saat Kalima, saya meminta mereka menyimpan temuan itu, membandingkan hujan dan pasokan air, lalu memperbaiki penjelasan awal.','BRIN hlm. 36–37 dan 50–54'],
[1,'Apa yang membuat suatu kegiatan layak disebut pembelajaran etnoastronomi?','Seandainya hanya ada motif batik dan nama rasi, apakah itu cukup?',
['Menjelaskan cara masyarakat memaknai langit','Mengaitkan makna dengan kegiatan masyarakat','Menjelaskan tugas siswa berbasis pengamatan'],
'Siswa perlu mengkaji bagaimana masyarakat mengamati dan memanfaatkan langit. Pada contoh Waluku, mereka menghubungkan pola bintang yang dimaknai sebagai bajak dengan penentuan waktu kegiatan pertanian. Mereka kemudian menyelidiki alasan astronomis perubahan posisi tampaknya dan mengecek tanda di lapangan. Ornamen saja belum menunjukkan keterkaitan itu.','BRIN hlm. 13–15 dan 47'],
[1,'Mengapa Waluku dapat dipakai sebagai penanda waktu?','Apakah kemunculan Orion menyebabkan hujan?',
['Menghubungkan Waluku dengan Orion','Menjelaskan perubahan langit pada jam yang sama','Membedakan petunjuk waktu dari penyebab hujan'],
'Waluku dikaitkan dengan pola bintang Orion. Seiring revolusi Bumi, arah ke langit malam pada jam pengamatan yang sama berubah sepanjang tahun. Pola berulang itu membantu mengenali waktu. Hujan dipengaruhi proses atmosfer dan pasokan uap air, sehingga terlihatnya Orion tidak menyebabkan hujan.','BRIN hlm. 13–15 dan 47 · BMKG, Keragaman iklim'],
[1,'Mengapa Waluku dikaitkan dengan waktu menanam, sementara Tabel 3.1 mencantumkannya pada Kasadasa?','Apakah warga selalu menanam padi saat Kasadasa?',
['Membedakan konteks dua bagian sumber','Menghindari klaim waktu terlihat yang mutlak','Menyebutkan bukti tambahan yang diperlukan'],
'Bab II menguraikan peran Waluku dalam praktik petani. Tabel 3.1 memuat asosiasi lintang dalam penafsiran tradisional. Pencantuman pada Kasadasa tidak menetapkan satu-satunya waktu Orion terlihat maupun kewajiban menanam serentak. Penafsiran praktik perlu mempertimbangkan tempat, jam pengamatan dan kondisi sawah.','BRIN hlm. 13–15 dan 40–41'],
[1,'Bagaimana menjelaskan gerak semu tahunan Matahari kepada siswa kelas VII?','Apa yang terjadi jika Bumi tetap berevolusi tetapi sumbunya tidak miring?',
['Membedakan gerak harian dan tahunan','Menjelaskan kemiringan sumbu dan revolusi','Menggunakan kondisi pembanding yang tepat'],
'Gerak harian timur ke barat berkaitan dengan rotasi. Selama revolusi, sumbu Bumi miring sekitar 23,4° terhadap garis tegak lurus bidang orbit dan arahnya relatif tetap. Titik yang menerima sinar tegak lurus bergeser utara–selatan. Pada model tanpa kemiringan, titik itu tetap di khatulistiwa sepanjang tahun.','IPA VII hlm. 211–216 · NASA, Earth Facts'],
[1,'Bagaimana menjelaskan mangsa tumbuk tanpa menimbulkan miskonsepsi?','Apakah tongkat di Semarang selalu kehilangan bayangan pukul 12.00?',
['Menjelaskan zenit dan posisi bayangan','Membedakan waktu Matahari dan waktu jam','Memberi contoh pengamatan setempat'],
'Saat Matahari di zenit, bayangan benda tegak berimpit dengan alas. Hal itu mensyaratkan deklinasi sama dengan lintang pengamat ketika Matahari melintasi meridian. Waktu setempat bergantung lokasi dan tanggal. Sebagai contoh, BMKG mencatat kulminasi utama kedua di Semarang pada 11 Oktober 2026 pukul 11.25.02 WIB.','BRIN hlm. 37–38 · BMKG, Kulminasi Utama II 2026'],
[1,'Mengapa gerak Bulan dibahas dalam PETASA bila Pranata Mangsa berbasis Matahari?','Jika Bulan baru jatuh pada awal Kasa, apakah kejadian itu pasti berulang setiap mangsa?',
['Menjelaskan fungsi pembanding pada Misi 2','Menyebutkan periode fase Bulan','Membandingkan dengan dua durasi mangsa'],
'Misi 2 melatih siswa membedakan keteraturan benda langit sebagai penanda waktu. Satu siklus fase Bulan sekitar 29,5 hari. Karo 23 hari dan Kanem 43 hari. Jika Bulan baru kebetulan bertepatan dengan satu batas, kesamaan itu tidak berlaku untuk seluruh batas. Acuan Pranata Mangsa tetap siklus tahunan Matahari.','IPA VII hlm. 217–219 · NASA, Top Moon Questions · BRIN Tabel 3.2'],
[2,'Di mana letak kebaruan PETASA dibandingkan versi sebelumnya?','Bagaimana membuktikan bahwa perubahan itu lebih dari pergantian tema?',
['Menyebutkan pembanding yang jelas','Menjelaskan perubahan tindakan siswa','Menunjukkan bukti yang dapat diperiksa'],
'Kebaruan yang saya ajukan terletak pada alur penyelidikan. Kegiatan yang sebelumnya tersedia melalui menu terpisah kini dihubungkan dalam misi. Siswa membuat prediksi berdasarkan tanda lokal, menguji bukti, lalu memperbaiki keputusan dalam LKPD. Saya dapat menunjukkan perubahan itu melalui perbandingan alur kedua versi dan contoh pekerjaan siswa yang diharapkan.','Rancangan PETASA · Materi Bekal seminar tesis'],
[2,'Bagaimana memastikan Pranata Mangsa berperan dalam pemecahan masalah?','Apa yang hilang jika konteks lokal dihapus dari Misi 3?',
['Menghubungkan tanda lokal dengan dugaan','Memperlihatkan bukti yang tidak sepenuhnya cocok','Menjelaskan perubahan keputusan'],
'Dalam Detektif Mangsa, tanggal 30 Maret memberi dugaan awal bahwa panen mungkin dilakukan. Dua petak ternyata memiliki kematangan berbeda. Siswa membandingkan bukti sebelum memutuskan. Jika konteks dihapus, kesempatan menguji dugaan dari pengetahuan lokal terhadap data lapangan ikut hilang.','Misi Detektif Mangsa · BRIN hlm. 35–36'],
[2,'Mengapa memakai istilah berorientasi Problem-Based Learning?','Apa peran guru dan LKPD ketika siswa sudah bisa bermain sendiri?',
['Menjelaskan fungsi game sebagai media','Menelusuri tahapan PBL','Menyebutkan bukti dari diskusi atau LKPD'],
'Permainan dirancang mengikuti tahapan pembelajaran berbasis masalah. Cerita mengenalkan masalah, guru membantu mengatur penyelidikan, siswa menguji dugaan, menyajikan alasan dan menilai ulang keputusan. LKPD menyimpan perubahan pemikiran. Guru dapat membahas alasan yang berbeda meskipun siswa memilih jawaban akhir yang sama.','Rancangan PETASA · Tiga misi dan LKPD'],
[2,'Bagaimana membedakan bukti pemecahan masalah dan berpikir sistem?','Apakah satu jawaban benar cukup untuk memberi skor tinggi pada keduanya?',
['Menyebutkan empat proses pemecahan masalah','Menjelaskan hubungan dan dinamika sistem','Mengusulkan penilaian terpisah'],
'Pemecahan masalah terlihat ketika siswa memahami masalah, merancang dan menjalankan strategi, serta memeriksa hasil. Berpikir sistem tampak pada penjelasan hubungan hujan, irigasi, ketersediaan air dan pertumbuhan padi saat kondisi berubah. Satu tugas dapat memunculkan keduanya, tetapi bukti dan rubriknya harus dipisahkan.','Rancangan PETASA · Materi Bekal seminar tesis'],
[2,'Bagaimana Anda menilai kontribusi PETASA jika kedua kelas sama-sama menggunakan PBL?','Apa yang harus dijaga agar perbandingan kedua kelas dapat ditafsirkan?',
['Menjelaskan pembeda perlakuan','Memperhatikan kemampuan awal dan kesetaraan kegiatan','Membatasi kesimpulan sesuai rancangan'],
'Jika kedua kelas menggunakan PBL, pembeda yang dituju adalah penggunaan PETASA. Saya perlu membandingkan kemampuan awal, menjaga kesetaraan materi, durasi dan penilaian, serta mencatat keterlaksanaan pembelajaran. Kesimpulan dibatasi pada perbedaan yang didukung data kedua kelas dan mempertimbangkan faktor kelas lain.','Latihan metodologi · sesuaikan dengan rancangan penelitian final'],
[2,'Jika validasi ahli tinggi, bolehkah menyimpulkan bahwa PETASA efektif?','Bukti apa yang perlu Anda tunjukkan saat seminar proposal dan saat sidang hasil?',
['Membedakan validitas, kepraktisan dan efektivitas','Menentukan sumber bukti yang sesuai','Menghindari klaim sebelum data tersedia'],
'Validasi ahli memberi informasi tentang kelayakan isi atau desain. Pengalaman pengguna membantu menilai kepraktisan. Efektivitas memerlukan bukti perubahan keterampilan melalui pengukuran yang sesuai. Pada tahap proposal saya menjelaskan rencana pengujian. Pada sidang hasil saya harus menunjukkan data, besarnya perbedaan dan keterbatasan penelitian.','Latihan metodologi · Materi Bekal seminar tesis']
]


// Jawaban disimpan hanya dalam memori tab. Riwayat lokal hanya menyimpan ringkasan.
let viva=null,focusTopic=0,vivaCount=3,duration=90
const focusNames=['Campuran',...subjects]
const vivaList=()=>vivaBank.map((_,i)=>i).filter(i=>!focusTopic||vivaBank[i][0]===focusTopic-1)
function startViva(ids){
 const q=ids||mix(vivaList()).slice(0,vivaCount)
 viva={q,num:0,phase:0,end:false,items:q.map(()=>({text:'',more:'',checks:[false,false,false],spent:0})),running:0}
 render(true)
}
const here=()=>viva.items[viva.num]
const elapsed=()=>here().spent+(viva.running?Date.now()-viva.running:0)
const timeString=sec=>pad(Math.floor(sec/60))+':'+pad(sec%60)
function pauseViva(){
 if(viva?.running){here().spent=elapsed();viva.running=0}
}
function tick(){
 if(!viva||viva.end||!duration||!$('#vivaClock'))return
 const remaining=Math.max(0,duration-Math.floor(elapsed()/1000))
 $('#vivaClock').textContent=timeString(remaining)
 if(!remaining&&viva.running){pauseViva();render()}
}
function vivaHistory(){
 return db.history.length?`<h3 class="mt">Riwayat simulasi</h3>${db.history.slice(0,4).map(r=>`<div class="row between summaryline"><span>${r.date} · ${r.count} pertanyaan</span><b>${r.score}/${3*r.count} poin</b></div>`).join('')}`:''
}
function sidang(){
 if(!viva)return `<div class="viva-intro">${heading('Ruang latihan peneliti','Simulasi sidang tesis','Latih jawaban lisan, hadapi pertanyaan susulan, lalu periksa kekuatan argumenmu.')}</div>
 <div class="playgrid"><section class="box pad"><h3>Atur sesi latihan</h3>
 ${select('vivaTopic','Fokus pertanyaan',focusNames,focusTopic)}
 <b>Jumlah pertanyaan utama</b><div class="row limits">${[...new Set([1,3,6,vivaList().length])].map(n=>btn(n,'vivaCount',n,n===vivaCount?'primary':'line')).join('')}</div>
 ${select('vivaTime','Waktu per pertanyaan utama',['Tanpa batas','60 detik','90 detik','120 detik'],[0,60,90,120].indexOf(duration))}
 ${btn('Mulai simulasi','vivaStart','','primary','clock')}
 </section><aside class="box pad introSide"><div class="introIcon">${icon('book')}</div><h3>Seperti apa latihannya?</h3><p>Ada 18 pertanyaan utama dan 18 pertanyaan susulan. Topiknya mencakup Pranata Mangsa, etnoastronomi, dan kebaruan PETASA.</p><p>Jawab dengan suaramu sendiri atau ketik ringkasan. Mikrofon tidak diperlukan. Bandingkan jawaban dengan contoh dan tandai poin yang sudah kamu sebutkan.</p><small>Simulasi ini untuk evaluasi mandiri. Pertanyaan dibuat untuk latihan dan contoh jawaban perlu disesuaikan dengan penelitianmu.</small></aside></div>
 ${notice('Isi jawaban hanya ada di tab ini sampai dimuat ulang atau sesi ditutup. Unduh catatan sebelum meninggalkan latihan. Hanya ringkasan skor yang disimpan di peramban.') }${vivaHistory()}`
 if(viva.end)return vivaResult()
 let s=viva,r=here(),[topic,main,follow,criteria,sample,source]=vivaBank[s.q[s.num]],remaining=Math.max(0,duration-Math.floor(elapsed()/1000))
 const timer=duration&&s.phase===0?`<div class="timer row between"><b>${icon('clock')} <span id="vivaClock" role="timer">${timeString(remaining)}</span></b>${remaining?btn(s.running?'Jeda':elapsed()?'Lanjutkan waktu':'Mulai waktu','vivaClock','','line'):'<span role="status">Waktu selesai. Tuntaskan jawabanmu.</span>'}</div>`:''
 const input=(k,t)=>`<label>${t}<textarea data-viva="${k}" maxlength="4500" placeholder="Catat inti jawabanmu jika perlu…">${esc(r[k])}</textarea></label>`
 return `<section class="study mt viva"><div class="row between"><b>Simulasi sidang · ${s.num+1} dari ${s.q.length}</b>${btn('Akhiri sesi','vivaExit','','plain','close')}</div>
 ${bar(s.num+1,s.q.length)}<div class="box pad">${label(subjects[topic],'book')}
 ${s.phase?`<details><summary>Pertanyaan utama dan catatanmu</summary><p>${main}</p><p class="typed">${esc(r.text)||'Dijawab secara lisan.'}</p></details>`:''}
 ${!s.phase?`<h2>${main}</h2>${timer}${input('text','Jawaban utama · opsional')}<div class="row between">${btn('Pertanyaan susulan','vivaPhase',1)}${btn('Unduh catatan','vivaExport','','plain')}</div>`:
 s.phase===1?`<div class="mt">${label('Pertanyaan susulan')}</div><h2>${follow}</h2>${input('more','Jawaban susulan · opsional')}<div class="row between">${btn('Edit jawaban utama','vivaPhase',0,'line')}${btn('Lihat pembahasan','vivaPhase',2)}</div>`:
 `<details><summary>Pertanyaan susulan dan catatanmu</summary><p>${follow}</p><p class="typed">${esc(r.more)||'Dijawab secara lisan.'}</p></details><h3 class="mt">Contoh jawaban</h3><p>${sample}</p>${cite(source)}
 <h3 class="mt">Evaluasi mandiri</h3><p>Centang hanya poin yang sudah kamu sampaikan sebelum melihat contoh. Setiap poin bernilai satu.</p>
 ${criteria.map((t,j)=>`<label class="rubric"><input type="checkbox" data-check="${j}" ${r.checks[j]?'checked':''}>${t}</label>`).join('')}
 <div class="row between mt"><b id="selfScore">${r.checks.filter(Boolean).length}/3 poin</b>${btn(s.num===s.q.length-1?'Lihat hasil':'Pertanyaan berikutnya','vivaNext')}</div>`}
 </div></section>`
}
function vivaScore(){return viva.items.reduce((sum,r)=>sum+r.checks.filter(Boolean).length,0)}
function vivaResult(){
 let q=viva.q,repeat=q.filter((id,j)=>!viva.items[j].checks.every(Boolean))
 return `<div class="study mt"><section class="box pad center">${label('Evaluasi mandiri')}<h1>${vivaScore()} / ${3*q.length}</h1><p>Poin yang kamu tandai dalam ${q.length} pertanyaan utama dan susulan.</p>
 <div class="row center">${btn('Unduh catatan','vivaExport','','primary','book') }${repeat.length?btn('Latih ulang ('+repeat.length+')','vivaRepeat','','line','flip'):''}${btn('Sesi baru','vivaReset','','line')}</div>
 <p class="fine">Unduh jawaban sebelum memulai sesi baru. Nilai ini menggambarkan penilaianmu sendiri.</p></section><h2 class="mt">Tinjau jawaban</h2>
 ${q.map((id,j)=>{
 let [t,m,f,c,s,src]=vivaBank[id],r=viva.items[j]
 return `<details><summary>${j+1}. ${subjects[t]} · ${r.checks.filter(Boolean).length}/3 poin</summary><h4>${m}</h4><p class="typed">${esc(r.text)||'Dijawab secara lisan.'}</p><b>${f}</b><p class="typed">${esc(r.more)||'Dijawab secara lisan.'}</p>${notice(c.filter((_,i)=>!r.checks[i]).join('<br>')||'Semua poin sudah kamu tandai.')}<p>${s}</p>${cite(src)}</details>`
 }).join('')}</div>`
}
function vivaExport(){
 let text='RUANG MANGSA | LATIHAN SIDANG TESIS\n'+new Date().toLocaleDateString('id-ID')+'\n'
 viva.q.slice(0,viva.num+1).forEach((id,j)=>{
 let [topic,m,f,c,s,src]=vivaBank[id],r=viva.items[j]
 text+='\n'+(j+1)+'. '+subjects[topic]+'\n'+m+'\nCatatan: '+(r.text||'—')+'\n'
 if(j<viva.num||viva.phase>=1)text+='Susulan: '+f+'\nCatatan: '+(r.more||'—')+'\n'
 if(j<viva.num||viva.phase===2)text+='Contoh jawaban: '+s+'\n'+c.map((t,n)=>(r.checks[n]?'[x] ':'[ ] ')+t).join('\n')+'\nAcuan: '+src+'\n'
 })
 if(viva.end)text+='\nEvaluasi mandiri: '+vivaScore()+' / '+viva.q.length*3+' poin'
 let url=URL.createObjectURL(new Blob(['\ufeff'+text],{type:'text/plain;charset=utf-8'}))
 const a=document.createElement('a');a.href=url;a.download='Latihan-Sidang-PETASA.txt';a.click();setTimeout(()=>URL.revokeObjectURL(url),5000)
}
function vivaAction(a,n){
 switch(a){
 case 'vivaCount':vivaCount=n;render();break
 case 'vivaStart':startViva();break
 case 'vivaClock':if(viva.running)pauseViva();else viva.running=Date.now();render();break
 case 'vivaPhase':pauseViva();viva.phase=n;render(true);break
 case 'vivaNext':
 if(viva.num===viva.q.length-1){
 viva.end=true;db.history.unshift({count:viva.q.length,score:vivaScore(),date:new Date().toLocaleDateString('id-ID')});db.history=db.history.slice(0,20);save()
 }else{viva.num++;viva.phase=0}
 render(true);break
 case 'vivaExport':vivaExport();break
 case 'vivaExit':pauseViva();render();openBox('Akhiri sesi?',notice('Catatan sesi ini akan dihapus. Kamu dapat mengunduhnya dahulu.')+'<div class="row">'+btn('Kembali','close')+btn('Unduh catatan','vivaExport','','line')+btn('Akhiri','vivaReset','','line')+'</div>');break
 case 'vivaReset':dialog.close();viva=null;render(true);break
 case 'vivaRepeat':startViva(viva.q.filter((id,j)=>!viva.items[j].checks.every(Boolean)));break
 }
}
if(typeof window.setInterval==='function')window.setInterval(tick,300)

