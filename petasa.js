// Misi pendamping, bukan salinan permainan Construct. Data petak adalah ilustrasi.
// Urutan isi per misi: judul, tema, kasus, prediksi, nama lab, petunjuk,
// daftar opsi, indeks kunci (A=0), pembahasan, refleksi, dan sumber.
const missions=[
['Misteri Planet Layak Huni','Sistem Tata Surya','Tata dan Surya ingin menjelaskan mengapa sawah Desa Sumberarum bisa ditanami padi. Di antara Venus, Bumi dan Mars, planet mana yang paling mendukung sawah terbuka seperti di desa?',
'Perkirakan dua syarat kehidupan yang penting bagi padi.','Planet Detective','Buka ketiga planet dan bandingkan atmosfer, suhu dan peluang adanya air cair di permukaan.',
['Mars paling sesuai karena lama harinya mirip dengan Bumi.','Bumi memiliki air cair, atmosfer dan suhu yang mendukung.','Venus paling cocok karena lebih dekat ke Matahari.'],1,
'Jarak atau panjang hari saja belum cukup. Di Bumi, suhu dan tekanan memungkinkan air cair bertahan di permukaan. Air serta energi Matahari mendukung tumbuhan.',
'Jika irigasi berhenti pada Karo, apa yang berubah pada tanah dan padi? Sebutkan pengamatan untuk menguji dugaanmu.','IPA VII hlm. 190–193 dan 224–225 · BRIN hlm. 32 dan 50'],
['Dua Jam Alam','Bumi dan Bulan','Surya mengira setiap awal mangsa bertepatan dengan Bulan baru. Bisakah Tata memakai fase Bulan saja untuk menandai semua pergantian mangsa?',
'Apakah kedua siklus selalu bertepatan? Bandingkan Karo dan Kanem.','Laboratorium Gerak Bulan','Geser waktu sejak Bulan baru. Bandingkan hari ke-27,3 dan 29,5 dengan lama Karo (23 hari) dan Kanem (43 hari).',
['Semua mangsa berlangsung satu siklus fase.','Bulan tidak berotasi sehingga fasenya berubah.','Siklus fase sekitar 29,5 hari, sedangkan durasi mangsa beragam.'],2,
'Bulan menyelesaikan satu rotasi dan satu orbit relatif terhadap bintang dalam sekitar 27,3 hari. Karena Bumi juga bergerak mengelilingi Matahari, diperlukan sekitar 29,5 hari agar fase yang sama terulang. Pranata Mangsa mengacu pada siklus tahunan Matahari.',
'Jelaskan kepada Surya mengapa sisi Bulan yang sama dapat terlihat dengan fase yang berbeda. Apa yang keliru dari dugaan awalnya?','IPA VII hlm. 217–219 · NASA, Top Moon Questions · BRIN hlm. 42–44'],
['Detektif Mangsa','Matahari dan Pranata Mangsa','Pada 30 Maret, warga Sumberarum ingin memanen dua petak serentak. Kalender menunjukkan masa panen, tetapi kedua petak tampak berbeda. Bukti apa yang perlu diperiksa?',
'Tebak mangsanya. Apakah kedua petak sudah siap dipanen bersamaan?','Laboratorium Bayangan','Ubah posisi semu Matahari. Bandingkan informasi dari bayangan dengan bukti kematangan padi pada tabel di bawah.',
['Prioritaskan pemeriksaan panen A dan periksa kembali kematangan B.','Panen keduanya karena sudah Kasadasa.','Tunda keduanya sampai panjang bayangan nol.'],0,
'30 Maret termasuk Kasadasa. Sampel A lebih matang daripada B. Kalender dan bayangan memberi konteks waktu. Keputusan panen perlu mempertimbangkan sampel tambahan dan kondisi lapangan.',
'Jelaskan kaitan hujan, irigasi, waktu tanam, dan kematangan padi. Bukti baru apa yang bisa mengubah keputusanmu?','BRIN hlm. 35–38 dan 50–54 · IPA VII hlm. 211–216 · BMKG']
]
let mission=-1,planet=1,dayMoon=7.4,decl=23.4
const planets=[
['Venus','Atmosfer sangat tebal, didominasi karbon dioksida. Permukaan sangat panas sehingga air cair tidak stabil di permukaan terbuka.'],
['Bumi','Atmosfer didominasi nitrogen dan oksigen. Tekanan dan suhu di banyak tempat memungkinkan air cair. Hujan dan irigasi membantu menyediakan air untuk tanaman.'],
['Mars','Atmosfer sangat tipis, didominasi karbon dioksida. Kondisi umumnya sangat dingin dan tekanan rendah. Es di Mars tidak langsung menyediakan air cair bagi sawah terbuka.']]
const dec=n=>n.toLocaleString('id-ID',{maximumFractionDigits:1})
// Bulan adalah model cakram dari Bumi. Rumus pendekatan mengabaikan eksentrisitas orbit.

function lunar(){
 let d=dayMoon,c=Math.cos(2*Math.PI*d/29.5),f=(1-c)/2
 let phase=['Bulan baru','Sabit awal','Perbani awal','Cembung awal','Purnama','Cembung akhir','Perbani akhir','Sabit akhir','Bulan baru'][Math.round(d/29.5*8)]
 return `<svg width="154" viewBox="0 0 160 160" role="img" aria-label="${phase}"><circle cx="80" cy="80" r="66" fill="#324860"/>${f<.00001?'':`<path d="M80 14A66 66 0 0 1 80 146A${Math.abs(c)*66} 66 0 0 ${c<0?1:0} 80 14" fill="#fff4cd" transform="${d>14.75?'translate(160,0) scale(-1,1)':''}"/>`}</svg><h3>${phase}</h3>Hari ke-${dec(d)} · Sekitar ${dec(f*100)}% piringan terlihat terang`
}
// Bayangan pada tengah hari Matahari. Arah utara ditampilkan di kanan.

function shadow(){
 let slope=Math.tan((decl+7)*Math.PI/180),x=220-103*slope,sunX=220+77*slope
 return `<svg viewBox="0 0 440 248" width="100%" style="max-width:480px" role="img" aria-label="Tongkat satu meter pada lintang tujuh derajat selatan"><path d="M20 207H420" stroke="#7caa71" stroke-width="6"/><path d="M${sunX} 27L${x} 207" stroke="#d99022" stroke-width="2" stroke-dasharray="5 4"/><path d="M220 207H${x}" stroke="#23463f" stroke-width="8" stroke-linecap="round"/><circle cx="${sunX}" cy="27" r="21" fill="#f7bd3c"/><path d="M220 207V104" stroke="#754225" stroke-width="7"/><g fill="#28463c" font-size="16"><text x="20" y="236">Selatan</text><text x="373" y="236">Utara</text><text x="235" y="164">1 m</text></g></svg><p>Deklinasi ${dec(Math.abs(decl))}° ${decl<0?'LS':decl>0?'LU':''}</p><b>${decl===-7?'Bayangan tepat di bawah tongkat (0 cm)':`Bayangan ${dec(100*Math.abs(slope))} cm ke ${slope>0?'selatan':'utara'}`}</b>`
}
// Eksperimen berpikir sistem. Semua masukan dalam mm per hari.
// Model satu hari ini menyederhanakan penguapan, rembesan dan aliran keluar.
let rainValue=4, irrigation=3

function balanceResult(){
 const end=12+rainValue+irrigation-9
 return "Air akhir <b>"+end+" mm</b>. "+(end<12?"Cadangan berkurang "+(12-end)+" mm.":end===12?"Cadangan tetap.":"Cadangan bertambah "+(end-12)+" mm.")
}

function balance(){
 return `<div class="balance"><h3>Uji hubungan air sawah</h3>
 <p>Dalam model satu hari, genangan awal 12 mm. Air yang hilang lewat penguapan, rembesan dan aliran keluar berjumlah 9 mm. Ubah satu masukan, lalu pertahankan yang lain.</p>
 <label>Hujan <span id="rainText">${rainValue}</span> mm<input type="range" min="0" max="15" id="rainValue" value="${rainValue}"></label>
 <label>Irigasi <span id="irrigText">${irrigation}</span> mm<input type="range" min="0" max="15" id="irrigation" value="${irrigation}"></label>
 <small>Air akhir = 12 + hujan + irigasi − 9.</small><output id="water" aria-live="polite">${balanceResult()}</output>
 <p>Jika hujan berhenti, berapa tambahan irigasi agar cadangan tetap 12 mm?</p>
 <details><summary>Periksa alasanmu</summary><p>Saat hujan nol, total irigasi perlu 9 mm, yaitu 6 mm lebih banyak daripada nilai awal 3 mm. Irigasi dapat mengimbangi berkurangnya hujan. Angka latihan ini tidak memprediksi hasil panen atau kebutuhan air nyata.</p></details></div>`
}

function lab(i){
 if(i===0)return `<div class="lab"><div class="row center">${planets.map(([n],j)=>btn(n,'planet',j,j===planet?'primary':'line')).join('')}</div><div class="planet p${planet}"></div><h3>${planets[planet][0]}</h3><p>${planets[planet][1]}</p><small>Ilustrasi planet tidak berskala.</small></div>`
 let moon=i===1
 let presets=moon?[0,7.4,14.8,22.1,27.3,29.5].map(n=>[n,dec(n)+' hari']):[[-23.4,'Solstis Desember'],[-7,'Zenit'],[0,'Ekuinoks'],[23.4,'Solstis Juni']]
 return `<div class="lab ${moon?'night':''}"><div id="reading">${moon?lunar():shadow()}</div><label>${moon?'Hari sejak Bulan baru':'Deklinasi Matahari'}<input id="range" type="range" step="0.1" ${moon?'min="0" max="29.5"':'min="-23.4" max="23.4"'} value="${moon?dayMoon:decl}"></label><div class="row center">${presets.map(([v,n])=>btn(n,'preset',v,'line')).join('')}</div></div>
 ${moon?'<p class="fine">Model ideal dengan siklus rata-rata 29,5 hari. Nama fase menunjukkan tahap terdekat. Orientasi sabit di langit bergantung pada lokasi dan waktu pengamatan.</p>':`<p class="fine">Model ideal pada lintang 7° LS, mendekati Semarang. Saat tengah hari Matahari, panjang bayangan = tinggi × tan(|lintang − deklinasi|). Jam kulminasi tidak dihitung.</p><h3>Data sawah · 30 Maret</h3><p>Contoh fiktif dari 100 bulir tiap petak. Angka ini hanya untuk membandingkan sampel.</p>${table(['Petak','Kuning dan keras','Hijau'],[['A',94,6],['B',57,43]])}${balance()}`}`
}

function prompts(m){return [m[3],'Bagaimana kamu akan menguji dugaan itu? Jika berkelompok, bagi tugas pengamatan.','Tuliskan dua bukti dari penyelidikan.','Susun rekomendasi untuk warga dan jelaskan hubungan antarbagian sistem.',m[9]]}

function petasa(){
 if(mission===-1)return heading('IPA kelas VII','PETASA & IPA','Bantu Tata dan Surya memecahkan tiga masalah di Desa Sumberarum.')+`<div class="grid">${missions.map((m,i)=>`<article class="box mission g${[0,2,3][i]}"><div class="land"></div><div class="pad">${label('Misi '+(i+1)+' · '+m[1])}<h3>${m[0]}</h3><p>${m[2]}</p>${btn(db.passed.includes(i)?'Tinjau misi':db.notes[i]?'Lanjutkan misi':'Mulai misi','mission',i)}</div></article>`).join('')}</div>${notice('Pendamping Petualangan Tata dan Surya (PETASA) berorientasi Problem-Based Learning. Cerita desa dan sampel sawah dibuat untuk latihan. Lengkapi prediksi, rencana, penyelidikan, rekomendasi dan refleksi untuk mengisi LKPD.') }${btn('Unduh LKPD','export','','line','book')}`
 let i=mission,m=missions[i],r=db.notes[i]||{},ok=r.choice===m[7]
 let field=j=>`<label>${prompts(m)[j]}<textarea maxlength="3500" data-note="${j}" placeholder="Tulis pemikiranmu di sini…">${esc(r[j]||'')}</textarea></label>`
 return `<div class="study mt"><div class="row between">${btn('Semua misi','mission',-1,'line') }${btn('Unduh LKPD','export','','line','book')}</div>${heading('Misi '+(i+1)+' · '+m[1],m[0],m[2])}
 <div class="box pad"><h3>Kotak Prediksi</h3>${field(0)}${field(1)}<small>${persist?'Catatan tersimpan otomatis di peramban ini.':'Unduh catatan sebelum menutup halaman.'}</small></div>
 <div class="box pad"><h3>${m[4]}</h3><p>${m[5]}</p><div id="lab">${lab(i)}</div>${field(2)}</div>
 <div class="box pad"><h3>Ambil keputusan</h3><p>Pilih kesimpulan yang paling sesuai dengan bukti.</p><div class="answers">${m[6].map((o,j)=>btn('<b>'+'ABC'[j]+'</b>'+o,'decide',j,'answer '+(r.choice===j?ok?'yes':'no':''))).join('')}</div>
 ${r.choice!==undefined?`<div class="feedback ${ok?'yes':'no'}"><b>${ok?'Sesuai bukti.':'Coba tinjau kembali.'}</b><p>${m[8]}</p></div>`:''}
 ${field(3)}<h3>Periksa kembali</h3>${field(4)}${cite(m[10])}<div class="row mt">${btn('Selesaikan misi','finish','','primary','check')}</div><div id="message" role="status"></div></div></div>`
}

// Simpan setiap isian berdasarkan nomor misi dan nomor pertanyaan.

function record(key,value){
 let r=db.notes[mission]??={};r[key]=value
 if(key==='choice'?value!==missions[mission][7]:!value.trim())toggle('passed',mission,false)
 save()
}

// Buat berkas teks yang bisa dibuka di Notepad atau Word, tanpa server.

function exportNotes(){
 let str='PETASA | LKPD PRANATA MANGSA\nNama ____________________     Kelas __________\n'
 missions.forEach((m,i)=>{
 let r=db.notes[i]||{}
 str+='\nMISI '+(i+1)+' · '+m[0]+'\n'+m[2]+'\n'+m[4]+' · '+m[5]+(i===2?' Sampel A memiliki 94 bulir kuning dan keras dari 100, B memiliki 57 dari 100. Model neraca air satu hari: air akhir = 12 mm + hujan + irigasi − 9 mm. Apa yang terjadi jika hujan berhenti?':'')+'\n\n'
 prompts(m).forEach((p,j)=>{if(j===3)str+='Keputusan: '+(m[6][r.choice]||'____________________')+'\n';str+=p+'\n'+(r[j]||'_________________________________________________')+'\n\n'})
 str+='Acuan: '+m[10]+'\n'
 })
 const url=URL.createObjectURL(new Blob(['\ufeff'+str],{type:'text/plain;charset=utf-8'})),a=document.createElement('a')
 a.href=url;a.download='LKPD-PETASA-Pranata-Mangsa.txt';a.click();setTimeout(()=>URL.revokeObjectURL(url),5000)
}
