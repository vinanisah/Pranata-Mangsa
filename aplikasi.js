// ANTARMUKA. Fungsi kecil berikut membangun tombol, judul dan tabel yang konsisten.
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)]
const esc=x=>String(x).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
const btn=(n,a,v='',c='primary',k='',title='')=>`<button data-do="${a}" data-v="${v}" class="btn ${c}" ${title?'aria-label="'+title+'" title="'+title+'"':''}>${icon(k)}${n}</button>`
const link=(n,id,k,c='primary')=>`<a class="btn ${c}" href="#${id}">${icon(k)}${n}</a>`
const label=(s,k='')=>`<div class="label">${icon(k)}${s}</div>`
const heading=(t,h,p)=>`<div class="heading">${label(t,'grain')}<h1>${h}</h1><p>${p}</p></div>`
const cite=t=>btn(t,'sources','','plain fine','book')
const notice=t=>`<div class="note">${t}</div>`
const select=(id,n,list,v)=>`<label>${n}<select id="${id}">${list.map((x,i)=>`<option value="${i}" ${i===v?'selected':''}>${x}</option>`).join('')}</select></label>`
const table=(cols,rows)=>`<div class="table box"><table><thead><tr>${cols.map(c=>'<th>'+c+'</th>').join('')}</tr></thead><tbody>${rows.map(r=>'<tr>'+r.map(c=>'<td>'+c+'</td>').join('')+'</tr>').join('')}</tbody></table></div>`
const bar=(a,b)=>`<div class="bar"><div style="width:${100*a/b}%"></div></div>`
// Progres lokal. Setiap kode kartu sama dengan indeksnya di bank soal.
const empty=()=>({saved:[],learn:[],known:[],retry:[],wrong:[],scores:[],stats:{},notes:{},passed:[],read:[],history:[]})
let db=empty(),persist=true
try{Object.assign(db,JSON.parse(localStorage.getItem('mangsa2026')||'{}'))}catch{persist=false}

function save(){try{localStorage.setItem('mangsa2026',JSON.stringify(db))}catch{persist=false}}

function toggle(key,id,on=!db[key].includes(id)){db[key]=db[key].filter(v=>v!==id);if(on)db[key].push(id);save()}
// Nama setelah tanda pagar menjadi alamat halaman.
const menu={beranda:'Beranda',kalender:'Kalender',catatan:'Catatan',materi:'Materi',flashcard:'Flashcard',kuis:'Kuis',petasa:'PETASA & IPA',sidang:'Sidang'}
let page='beranda',filter=-1,search=''
const dialog=$('dialog')

// Gunakan satu dialog untuk detail, sumber, bantuan, dan progres.

function openBox(t,html){
 dialog.innerHTML=`<div class="row between title"><h2 id="judul">${t}</h2>${btn('','close','','round','close','Tutup')}</div><div class="body">${html}</div>`
 if(!dialog.open)dialog.showModal();dialog.scrollTop=0
}

function materials(){
 return heading('Materi belajar','Mengenal Pranata Mangsa','Pelajari konsep dasar, lalu cari mangsa yang ingin kamu hafalkan.')+`<div class="grid lessons">${lessons.map((m,i)=>btn(`<span class="ico">${icon(db.read.includes(i)?'check':['book','wheel','sun','clock','rain','leaf','cards'][i])}</span><span><b>${m[0]}</b><small>${m[1]}</small></span>`,'lesson',i,'box lesson')).join('')}</div>
 <div class="row between section"><h2>Katalog 12 mangsa</h2><input type="search" id="find" placeholder="Cari nama atau tanda alam" aria-label="Cari mangsa" value="${esc(search)}"></div>
 <div class="row filters">${['Semua',...S,'Tersimpan'].map((s,i)=>btn(s,'filter',i-1,filter===i-1?'primary':'line')).join('')}</div><div id="catalog" class="grid mt">${catalog()}</div>`
}

// Pencarian juga mengenali variasi ejaan dalam buku BRIN.

function catalog(){
 return M.map((m,i)=>(filter===-1||filter===G(i)||filter===4&&db.saved.includes(i))&&(m.join(' ')+' '+(alias[i]||'')+' '+period(i)).toLowerCase().includes(search.toLowerCase().trim())?`<div class="box cat g${G(i)}">${mark(i)}<button class="pad" data-do="detail" data-v="${i}">${label(S[G(i)]+' · '+long(i))}<span class="serif">${i+1}. ${N[i]} ${db.learn.includes(i)?icon('check'):''}</span><span>${period(i)}</span><b>${m[3]}</b></button></div>`:'').join('')||notice('Belum ada mangsa yang cocok. Coba pilih Semua atau gunakan kata kunci lain.')
}

function lesson(i){
 let m=lessons[i]
 openBox(m[0],`<div class="reading"><p><b>${m[1]}</b></p>${m.slice(3).map(([k,t],j)=>`<h3>${k}</h3><p>${t}</p>${i===1&&!j?S.map((s,g)=>`<div class="note g${g}"><b>${s} · ${[88,95,'94/95',88][g]} hari</b><br>${N.slice(3*g,3*g+3).join(' · ')}<br>${M.slice(3*g,3*g+3).map(r=>r[3]).join(', ')}</div>`).join(''):''}`).join('')}${cite(m[2])}<div class="row mt between">${btn(db.read.includes(i)?'Sudah dibaca':'Tandai dibaca','read',i,'primary','check')}${i<lessons.length-1?btn('Materi berikutnya','lesson',i+1,'line'):link('Simulasi sidang','sidang','book','line')}</div></div>`)
}
// Daftar pustaka pada tombol Sumber. Kolom kedua diisi URL jika tersedia.
const references=[
['BRIN · Pranata Mangsa dalam Tinjauan Sains','https://doi.org/10.55981/brin.691','Handayani, Prasetyo & Wilujeng (2023). Waluku hlm. 13–15, sejarah dan tanda alam hlm. 29–38, candra dan lintang Tabel 3.1 hlm. 40–41, tanggal dan durasi Tabel 3.2 hlm. 42–44, musim dan batas penerapan hlm. 44–54.'],
['IPA untuk SMP/MTs Kelas VII, edisi revisi','','Inabuy dkk. (2023), Kemendikbudristek. ISBN 978-623-118-457-3, Bab VII dalam PDF unggahan. Planet hlm. 190–193, Bumi dan Bulan hlm. 211–219, Matahari hlm. 222–225, perubahan iklim hlm. 227–233. Nomor merujuk halaman cetak.'],
['Repositori Kemendikdasmen · Kearifan tradisional di Jawa Tengah','https://repositori.kemendikdasmen.go.id/29817/1/KEARIFAN%20TRADISIONAL%20DALAM%20UPAYA%20PEMELIHARAAN%20LINGKUNGAN%20HIDUP%20DI%20JATENG.pdf#page=59','Pembakuan tahun 1855, halaman PDF 59.'],
['BMKG · Kulminasi Utama II 2026','https://content.bmkg.go.id/wp-content/uploads/kulminasi_utama_II_2026.pdf#page=16','Waktu dan tempat kulminasi, tabel Jawa Tengah.'],
['BMKG · Keragaman iklim','https://iklim.bmkg.go.id/publikasi-klimat/ftp/brosur/LEAFLETINDO.pdf','Monsun, suhu laut dan variabilitas iklim.'],
['BMKG · Laju Perubahan Curah Hujan','https://www.bmkg.go.id/iklim/analisis-laju-perubahan-curah-hujan','Peta berdasarkan observasi selama 1981–2025.'],
['BMKG · Catatan Iklim dan Kualitas Udara 2024','https://iklim.bmkg.go.id/bmkgadmin/storage/buletin/Catatan%20Iklim%20dan%20Kualitas%20Udara%202024%20BMKG.pdf#page=6','Ringkasan eksekutif, halaman PDF 6.'],
['NASA · Earth Facts','https://science.nasa.gov/earth/facts/','Orbit dan kemiringan sumbu Bumi.'],
['NASA · Top Moon Questions','https://science.nasa.gov/moon/top-moon-questions/','Rotasi sinkron dan periode fase.'],
['Nabila & Wirawan (2024), Lembaran Antropologi · Sistem Pranata Mangsa dan Uji Keakuratan Data Iklim 2023 di Yogyakarta','https://journal.ugm.ac.id/v3/LA/article/view/7254','Kajian kecocokan periode musim di Yogyakarta.'],
['Budiyoko dkk. (2025) · How Robust Is Local Knowledge?','https://doi.org/10.22135/sje.2025.10.1.27-33','Sriwijaya Journal of Environment 10(1), 27–33. Studi komunitas Bonokeling.']
]

function sources(){
 openBox('Sumber & catatan ilmiah',`<div class="reading">${notice('Roda digambar ulang berdasarkan durasi pada Tabel 3.2. Nama mengikuti uraian BRIN, kecuali Dhesta mengikuti tabel. Tanda tradisional perlu diperiksa dengan kondisi lokal. Situs tidak memuat cuaca langsung.')}${references.map(([n,url,t])=>`<h4>${url?`<a target="_blank" rel="noopener" href="${url}">${n}</a>`:n}</h4><p>${t}</p>`).join('')}<p>Materi adaptasi BRIN mengikuti <a href="https://creativecommons.org/licenses/by-nc-sa/4.0/" target="_blank" rel="noopener">CC BY-NC-SA 4.0</a>. Ilustrasi, alat bantu hafalan, model, kuis, cerita Sumberarum dan contoh data dikembangkan untuk belajar. Uraian dan skor belum divalidasi sebagai instrumen penelitian.</p></div>`)
}

// Hitung akurasi dari jawaban aktual, terpisah dari penilaian hafalan pribadi.

function progress(){
 let scores=Object.entries(db.stats).sort((a,b)=>a[1][0]/a[1][1]-b[1][0]/b[1][1])
 openBox('Progresku',`${[['Mangsa yang dihafal',db.learn,12],['Materi dibaca',db.read,lessons.length],['Flashcard dikuasai',db.known,bank.length],['Misi selesai',db.passed,3]].map(([t,a,n])=>`<div class="row between"><b>${t}</b>${a.length}/${n}</div>${bar(a.length,n)}`).join('')}
 <div class="row">${btn('Tersimpan ('+db.saved.length+')','saved','','line','save') }${db.retry.length?btn('Ulangi '+db.retry.length+' kartu','train',2,'line','cards'):''}</div>
 <h3 class="mt">Penguasaan per topik</h3>
 ${scores.length?table(['Topik','Benar','Akurasi'],scores.map(([k,[a,n]])=>[k,a+'/'+n,Math.round(100*a/n)+'%']))+notice(scores[0][1][0]===scores[0][1][1]?'Semua jawaban yang tercatat benar. Coba topik lain atau ulangi tanpa petunjuk.':'Prioritaskan latihan '+scores[0][0]+'. Lihat pembahasan dan ulangi tanpa membaca materi.'):'<p>Selesaikan kuis untuk melihat evaluasi.</p>'}
 <small>Akurasi dihitung dari semua jawaban dalam sesi selesai, termasuk pengulangan. Ini umpan balik pribadi. Hafalan dinilai sendiri.</small>
 ${vivaHistory()}<h3 class="mt">Riwayat kuis</h3>${db.scores.slice(0,5).map(q=>`<div class="row between">${q.title} · ${q.date}<b>${q.right}/${q.total}</b></div>`).join('')||'Belum ada skor.'}
 <p class="fine">${persist?'Progres tersimpan di peramban dan perangkat ini.':'Progres hanya bertahan selama halaman terbuka.'}</p><div class="row between">${link('Buka kuis','kuis','check') }${btn('Reset progres','confirm','','plain')}</div>`)
}
// Menu memakai hash supaya file HTML juga dapat dibuka langsung dari komputer.

function render(top=false){
 $('#main').innerHTML=({beranda:home,kalender:calendar,catatan:personalNotes,materi:materials,flashcard:cards,kuis:quiz,petasa,sidang})[page]()
 if(top)window.scrollTo(0,0)
}

function route(){
 pauseViva()
 let id=location.hash.slice(1);page=Object.hasOwn(menu,id)?id:'beranda'
 dialog.close()
 $('nav').innerHTML=Object.entries(menu).map(([k,n])=>`<a href="#${k}" ${k===page?'aria-current="page"':''}>${n}</a>`).join('')
 $('#tools').innerHTML=btn('','saved','','round','save','Mangsa tersimpan')+btn('Progresku','progress','','pale','progress')
 render(true)
}

function go(id){dialog.close();if(id===page)route();else location.hash=id}

function detail(i){openBox('Mangsa '+(i+1)+' dari 12',card(i,true))}

function sector(i){
 selected=i;chosen='';let focus=document.activeElement?.matches('.wheel g')
 render()
 if(focus)$('[data-do=sector][data-v="'+i+'"]').focus({preventScroll:true})
 if(innerWidth<801)$('#brief').scrollIntoView({block:'nearest'})
}
// Setiap tombol data-do dipasangkan ke satu aksi di sini.

function act(a,v,el){
 if(a.startsWith('cal')&&a!=='catalog')return calendarAction(a,v,el)
 if(a==='personalExport')return personalExport()
 if(a.startsWith('viva'))return vivaAction(a,+v)
 let n=+v
 switch(a){
 // Dialog umum
 case 'close':dialog.close();break
 case 'sources':sources();break
 case 'progress':progress();break
 case 'saved':openBox('Mangsa tersimpan',db.saved.length?`<div class="answers">${db.saved.map(i=>btn(N[i]+' · '+M[i][3],'detail',i,'line')).join('')}</div><div class="mt">${btn('Latih dengan flashcard','train',3)}</div>`:notice('Pilih ikon penanda pada gambar mangsa untuk menyimpannya di sini.')+btn('Pilih mangsa','catalog'));break
 case 'catalog':search='';filter=-1;go('materi');break
 case 'confirm':openBox('Reset progres?',notice('Semua penanda, catatan pribadi, catatan misi, kartu hafalan dan skor di peramban ini akan dihapus. Tindakan ini tidak dapat dibatalkan.')+'<div class="row">'+btn('Batal','progress')+btn('Hapus seluruh progres','reset','','line')+'</div>');break
 case 'reset':viva=null;db=empty();save();mission=-1;game=null;category=1;statusCard=0;newDeck();dialog.close();render();break
 case 'help':openBox('Cara membaca kalender',`<p>Mulai dari Kasa di atas, lalu ikuti arah jarum jam. Lebar irisan sebanding dengan jumlah hari. Kalender memiliki 365 hari atau 366 jika mencakup 29 Februari.</p>${S.map((s,g)=>`<div class="note g${g}"><b>${s} · ${musim[g]}</b><br>${N.slice(g*3,g*3+3).join(' · ')}</div>`).join('')}<p>Warna menunjukkan empat musim pertanian. Tanda alam tradisional bisa berbeda dari kondisi hari ini.</p>${cite('BRIN hlm. 31–45')}`);break
 // Kalender dan materi
 case 'date':openBox('Cek mangsa dari tanggal',`<label>Tanggal pengamatan<input type="date" id="date" min="1001-01-01" max="9998-12-31" value="${chosen||today()}" required></label><div id="found"></div><div class="row">${btn('Lihat di roda','applydate') }${btn('Hari ini','today','','line','cal')}</div>`);matchDate();break
 case 'today':$('#date').value=today();matchDate();break
 case 'applydate':if(!$('#date').checkValidity())return;chosen=$('#date').value;[selected,year]=locate(chosen);mode=0;dialog.close();render();$('#explore').scrollIntoView();break
 case 'sector':sector(n);break
 case 'mode':mode=n;render();break
 case 'mark':toggle('saved',n);$$('[data-do=mark]').forEach(b=>b.outerHTML=mark(+b.dataset.v));if($('#catalog'))$('#catalog').innerHTML=catalog();break
 case 'detail':detail(n);break
 case 'learn':toggle('learn',n);$$('[data-do=learn]').forEach(b=>b.innerHTML=icon('check')+(db.learn.includes(+b.dataset.v)?'Sudah hafal':'Tandai hafal'));if($('#catalog'))$('#catalog').innerHTML=catalog();break
 case 'lesson':lesson(n);break
 case 'filter':filter=n;render();break
 case 'read':toggle('read',n);render();el.innerHTML=icon('check')+(db.read.includes(n)?'Sudah dibaca':'Tandai dibaca');break
 // Kartu hafalan
 case 'train':category=-1;statusCard=n;newDeck();go('flashcard');break
 case 'shuffle':newDeck(true);render();break
 case 'again':deck=mix(again);again=[];pos=0;flip=false;render();break
 case 'allcard':category=-1;statusCard=0;newDeck();render();break
 case 'flip':if(deck[pos]){flip=!flip;render()}break
 case 'judge':judge(n);break
 // Tiga bentuk kuis
 case 'count':amount=n;render();break
 case 'start':begin(mix(pool()).slice(0,amount),topics[topic]||levels[level].split(' · ')[0]);break
 case 'retry':begin(bank.filter(k=>db.wrong.includes(k.id)),'Perbaikan');break
 case 'pairs':case 'order':otherGame(a);break
 case 'answer':answer(game.list[game.i].choices[n]);break
 case 'pick':answer(N[n]);break
 case 'clue':game.chosen=n;render();break
 case 'pair':pairAnswer(n);break
 case 'next':next();break
 case 'redo':if(game.type==='quiz')begin(game.log.filter(b=>!b.ok),'Perbaikan');else otherGame(game.type);break
 case 'exit':openBox('Akhiri kuis?',notice('Skor sesi ini belum dicatat. Soal pilihan ganda yang salah tetap bisa diulang.')+'<div class="row">'+btn('Lanjutkan','close')+btn('Akhiri kuis','newquiz','','line')+'</div>');break
 case 'newquiz':dialog.close();game=null;render(true);break
 // Misi sains, laboratorium, dan penyimpanan jawaban
 case 'mission':dialog.close();mission=n;render(true);break
 case 'planet':planet=n;$('#lab').innerHTML=lab(0);break
 case 'preset':$('#range').value=v;$('#range').dispatchEvent(new Event('input',{bubbles:true}));break
 case 'decide':record('choice',n);render();$('.feedback').scrollIntoView({block:'nearest'});break
 case 'finish':{
 let r=db.notes[mission]||{}
 if(r.choice!==missions[mission][7]){$('#message').innerHTML=notice('Pilih keputusan yang paling sesuai dengan bukti.');break}
 let t=$$('textarea').find(b=>!b.value.trim())
 if(t){t.placeholder='Lengkapi jawaban ini untuk menyelesaikan misi.';t.focus();break}
 toggle('passed',mission,true)
 openBox('Misi selesai',notice('Keputusanmu sesuai bukti. Uraian tersimpan untuk ditinjau sendiri. Periksa kembali apakah alasanmu menggunakan data dan menjelaskan hubungan sebab akibat.')+'<div class="row">'+btn('Unduh LKPD','export','','line')+btn(mission===2?'Semua misi':'Misi berikutnya','mission',mission===2?-1:mission+1)+'</div>');break}
 case 'export':exportNotes();break
 }
}
document.addEventListener('click',e=>{
 let b=e.target.closest('[data-do]')
 if(b&&!b.disabled)act(b.dataset.do,b.dataset.v,b)
 else if(e.target.closest('a[href^="#"]'))dialog.close()
 else if(e.target===dialog){let r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close()}
})
// Peristiwa input memproses perubahan ketika penggeser bergerak atau teks diketik.
document.addEventListener('input',e=>{
 let t=e.target
 if(t.dataset.personal!==undefined){personalInput(t);return}
 if(t.dataset.viva&&viva){here()[t.dataset.viva]=t.value;return}
 if(t.id==='rainValue'||t.id==='irrigation'){
  rainValue=+$('#rainValue').value;irrigation=+$('#irrigation').value
  $('#rainText').textContent=rainValue;$('#irrigText').textContent=irrigation
  $('#water').innerHTML=balanceResult()
 }
 if(t.id==='find'){search=t.value;$('#catalog').innerHTML=catalog()}
 if(t.id==='date')matchDate()
 if(t.dataset.note!==undefined)record(t.dataset.note,t.value)
 if(t.id==='range'){if(mission===1)dayMoon=+t.value;else decl=+t.value;$('#reading').innerHTML=mission===1?lunar():shadow()}
})
document.addEventListener('change',e=>{
 let t=e.target,n=+t.value
 if(t.id==='rmDate'){if(t.value&&t.checkValidity()){calDate=t.value;calFilter=-1;render()}return}
 if(t.id==='vivaTopic'){focusTopic=n;vivaCount=Math.min(vivaCount,vivaList().length);render();return}
 if(t.id==='vivaTime'){duration=[0,60,90,120][n];return}
 if(t.dataset.check!==undefined&&viva){here().checks[+t.dataset.check]=t.checked;$('#selfScore').textContent=here().checks.filter(Boolean).length+'/3 poin';return}
 if(t.id==='level'){level=n;topic=-1;render()}
 if(t.id==='topic'){topic=n-1;level=0;render()}
 if(t.id==='category'||t.id==='statusCard'){category=+$('#category').value-1;statusCard=+$('#statusCard').value;newDeck();render()}
})
// Pintasan papan ketik dimatikan ketika siswa menulis jawaban.
document.addEventListener('keydown',e=>{
 if(e.repeat||dialog.open||e.target.closest('input,select,textarea')||e.ctrlKey||e.metaKey||e.altKey)return
 let b=e.target.closest('[data-do=sector]')
 if(b&&[' ','Enter'].includes(e.key)){e.preventDefault();sector(+b.dataset.v)}
 if(page==='flashcard'){
 if(e.key===' '&&(!e.target.closest('button,a')||e.target.closest('[data-do=flip]'))){e.preventDefault();act('flip')}
 if(flip&&['1','2'].includes(e.key))judge(e.key==='2')
 }
})
newDeck();window.addEventListener('hashchange',route);route()
