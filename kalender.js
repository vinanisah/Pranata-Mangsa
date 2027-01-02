// RUANG MANGSA 2.0 — kalender sipil berwarna dan ruang belajar pribadi.
// Semua tanggal menggunakan fungsi locate/start/dur dari roda.js.
const calColors=['#F5D98B','#EDB78C','#F1A6AC','#D9BCED','#B4B8F3','#A7D4F4','#9ADDDC','#9DDDB5','#C4E49E','#DFD59A','#D9C1A7','#E8B9D5']
const calMonths=['Januari','Februari','Maret','April','Mei','Juni','Juli','Agustus','September','Oktober','November','Desember']
let calDate=today(), calFilter=-1, calView='annual'
const calISO=(y,m,d)=>String(y).padStart(4,'0')+'-'+pad(m+1)+'-'+pad(d)
const calLength=(y,m)=>new Date(Date.UTC(y,m+1,0)).getUTCDate()
const calInfo=t=>{let [i,y]=locate(t);return {i,y,day:1+(Date.parse(t)-start(i,y))/hari,total:dur(i,y)}}
const calStyle=i=>'--mangsa:'+calColors[i]
function calendarMonth(y,m){
 const first=(new Date(Date.UTC(y,m,1)).getUTCDay()+6)%7
 let cells=Array.from({length:first},()=>'<span class="rm-blank" aria-hidden="true"></span>')
 for(let d=1;d<=calLength(y,m);d++){
  const t=calISO(y,m,d), {i,day}=calInfo(t)
  const active=t===calDate, now=t===today()
  cells.push('<button type="button" class="rm-day'+(active?' is-selected':'')+(now?' is-today':'')+(calFilter>=0&&calFilter!==i?' is-muted':'')+'" style="'+calStyle(i)+'" data-do="calDay" data-v="'+t+'" aria-pressed="'+active+'" '+(now?'aria-current="date" ':'')+'aria-label="'+d+' '+calMonths[m]+' '+y+', '+N[i]+', hari ke-'+day+'" title="'+N[i]+' · hari ke-'+day+'"><b>'+d+'</b><small>'+day+'</small></button>')
 }
 return '<section class="rm-month box"><h3>'+calMonths[m]+'</h3><div class="rm-days">'+['Sen','Sel','Rab','Kam','Jum','Sab','Min'].map(s=>'<span class="rm-week">'+s+'</span>').join('')+cells.join('')+'</div></section>'
}
function calendarDetailed(){
 const y=+calDate.slice(0,4), {i,y:cycle,day,total}=calInfo(calDate)
 const cycleDays=(start(0,cycle+1)-start(0,cycle))/hari
 return heading('Kalender interaktif','Kalender 12 mangsa','Lihat setiap tanggal, bandingkan durasi, dan hafalkan urutan mangsa melalui warna.')+
 '<section class="rm-card box pad"><div class="row between"><div><span class="label">Kalender Masehi</span><h2>'+y+'</h2></div><div class="row rm-controls">'+btn('‹','calYear',-1,'line','','Tahun sebelumnya')+btn('Hari ini','calToday','','line','cal')+btn('›','calYear',1,'line','','Tahun berikutnya')+'</div></div>'+
 '<div class="rm-date-controls"><label>Lompat ke tanggal <input type="date" id="rmDate" value="'+calDate+'" min="1001-01-01" max="9998-12-31"></label></div>'+
 '<div class="rm-selected" style="'+calStyle(i)+'"><div><span class="label">'+fmt(Date.parse(calDate))+' '+y+' · '+S[G(i)]+'</span><h2>'+N[i]+' <small>Mangsa '+(i+1)+'</small></h2><p>'+period(i,cycle)+' · '+total+' hari</p></div><div><strong class="rm-daycount">'+day+'<small> / '+total+'</small></strong><span>Hari dalam mangsa</span></div><div class="rm-progress"><span style="width:'+100*day/total+'%"></span></div><p><b>Tanda alam:</b> '+M[i][4]+'</p>'+btn('Pelajari mangsa ini','detail',i,'line','book')+'</div></section>'+
 '<section class="box pad rm-card"><div class="row between"><h2>Durasi satu siklus</h2><span class="fine">'+cycleDays+' hari</span></div><p>22 Juni '+cycle+' – 21 Juni '+(cycle+1)+'. Panjang tiap segmen sebanding dengan durasinya.</p><div class="rm-strip-scroll"><div class="rm-strip">'+M.map((m,j)=>'<button type="button" style="'+calStyle(j)+';flex:'+dur(j,cycle)+' 1 0" data-do="calJump" data-v="'+j+'" title="'+period(j,cycle)+'" aria-label="'+N[j]+', '+dur(j,cycle)+' hari"><b>'+N[j]+'</b><small>'+dur(j,cycle)+' h</small></button>').join('')+'</div></div><p class="fine">Klik segmen untuk menuju hari pertama mangsa pada siklus tersebut. Kawolu berlangsung 26 atau 27 hari, sesuai Februari.</p></section>'+
 '<section class="box pad rm-card"><div class="row between"><h2>Legenda warna</h2>'+btn('Tampilkan semua','calFilter',-1,calFilter===-1?'primary':'line')+'</div><p>Ketuk nama mangsa untuk menyorot tanggalnya. Angka kecil pada tiap tanggal adalah hari ke-n dalam mangsa.</p><div class="rm-legend">'+M.map((m,j)=>'<button type="button" style="'+calStyle(j)+'" class="rm-key'+(calFilter===j?' is-selected':'')+'" data-do="calFilter" data-v="'+j+'" aria-pressed="'+(calFilter===j)+'"><span class="rm-swatch"></span><span><b>'+(j+1)+'. '+N[j]+'</b><small>'+long(j)+'</small></span></button>').join('')+'</div></section>'+
 '<div class="rm-year">'+calMonths.map((_,m)=>calendarMonth(y,m)).join('')+'</div><p class="fine">Garis ganda = hari ini; garis gelap = tanggal terpilih. Warna dibedakan untuk setiap mangsa, bukan prakiraan cuaca aktual. '+cite('BRIN Tabel 3.2')+'</p>'
}
// Tampilan tahunan seperti kalender cetak: 12 bulan, tiga kolom, empat baris.
function annualMonth(y,m){
 const first=(new Date(Date.UTC(y,m,1)).getUTCDay()+6)%7
 const blanks=n=>'<span class="rm-a-blank" aria-hidden="true"></span>'.repeat(n)
 const count=calLength(y,m), now=today(), ids=new Set()
 let cells=blanks(first)
 for(let d=1;d<=count;d++){
  const t=calISO(y,m,d), {i,day,total}=calInfo(t), active=t===calDate
  ids.add(i)
  cells+='<button type="button" class="rm-a-day'+(active?' is-selected':'')+(now===t?' is-today':'')+(calFilter>=0&&calFilter!==i?' is-muted':'')+'" style="'+calStyle(i)+'" data-do="calDay" data-v="'+t+'" aria-pressed="'+active+'" '+(now===t?'aria-current="date" ':'')+'title="'+N[i]+' · hari '+day+' dari '+total+'" aria-label="'+d+' '+calMonths[m]+' '+y+', '+N[i]+', hari '+day+' dari '+total+'">'+d+'</button>'
 }
 cells+=blanks(42-first-count)
 return '<section class="rm-a-month" aria-label="'+calMonths[m]+' '+y+'"><h3>'+calMonths[m]+'</h3><div class="rm-a-days">'+['S','S','R','K','J','S','M'].map((x,i)=>'<span class="rm-a-week" title="'+['Senin','Selasa','Rabu','Kamis','Jumat','Sabtu','Minggu'][i]+'">'+x+'</span>').join('')+cells+'</div><div class="rm-a-monthkey">'+[...ids].map(i=>'<span><i style="'+calStyle(i)+'"></i>'+N[i]+'</span>').join('')+'</div></section>'
}
function calendarAnnual(){
 const y=+calDate.slice(0,4), c=calInfo(calDate)
 const periodFor=j=>j<6?period(j,y):j===6?period(j,y):period(j,y-1)
 return '<section class="rm-annual-sheet box"><div class="rm-a-title"><div><span class="label">RUANG MANGSA · KALENDER JAWA</span><h1>Kalender Pranata Mangsa <span>'+y+'</span></h1><p>Januari – Desember · '+(calLength(y,1)===29?366:365)+' hari</p></div><div class="rm-a-controls row">'+btn('‹','calYear',-1,'line','','Tahun sebelumnya')+btn('Hari ini','calToday','','line','cal')+btn('›','calYear',1,'line','','Tahun berikutnya')+btn('Cetak','calPrint','','line')+'</div></div>'+
 '<div class="rm-a-selection"><label for="rmDate">Pilih tanggal</label><input type="date" id="rmDate" min="1001-01-01" max="9998-12-31" value="'+calDate+'"><span class="rm-a-current" style="'+calStyle(c.i)+'"><i></i><b>'+N[c.i]+'</b> · Hari '+c.day+'/'+c.total+'</span>'+btn('Detail','calSelected','','plain','info')+'</div>'+
 '<div class="rm-a-grid">'+calMonths.map((_,m)=>annualMonth(y,m)).join('')+'</div>'+
 '<div class="rm-a-legendhead"><h2>12 warna · 12 mangsa</h2>'+btn('Semua warna','calFilter',-1,'plain')+'</div><div class="rm-a-legend">'+N.map((name,j)=>'<button type="button" class="rm-a-key'+(calFilter===j?' is-selected':'')+'" data-do="calFilter" data-v="'+j+'" aria-pressed="'+(calFilter===j)+'" style="'+calStyle(j)+'"><i></i><span><b>'+name+'</b><small>'+periodFor(j)+' · '+(j===7?dur(j,y-1):M[j][2])+' h</small></span></button>').join('')+'</div>'+
 '<p class="rm-a-help fine">Senin–Minggu. Warna tanggal menunjukkan mangsa, bukan prakiraan cuaca. Ketuk tanggal untuk detail atau warna legenda untuk menyorot mangsa. Kapitu melintasi pergantian tahun. '+cite('BRIN Tabel 3.2')+'</p></section>'
}
function calendar(){
 return '<div class="rm-view-switch row"><div class="seg">'+btn('Kalender tahunan','calView','annual',calView==='annual'?'active':'','cal')+btn('Mode detail','calView','detail',calView==='detail'?'active':'','table')+'</div></div>'+(calView==='annual'?calendarAnnual():calendarDetailed())
}
function calendarDateDialog(){
 const {i,y,day,total}=calInfo(calDate)
 openBox(fmt(Date.parse(calDate))+' '+calDate.slice(0,4),'<div class="note" style="border-left:8px solid '+calColors[i]+'"><b>'+N[i]+' · Hari '+day+' dari '+total+'</b><br>'+period(i,y)+' · '+S[G(i)]+'</div>'+card(i,true))
}

function calendarAction(a,v,el){
 const y=+calDate.slice(0,4), m=+calDate.slice(5,7)-1,d=+calDate.slice(8,10)
 if(a==='calPrint'){window.print();return}
 if(a==='calSelected'){calendarDateDialog();return}
 if(a==='calView'){calView=v==='detail'?'detail':'annual';render();return}
 if(a==='calDay')calDate=v
 else if(a==='calToday'){calDate=today();calFilter=-1}
 else if(a==='calYear'){const next=Math.max(1001,Math.min(9998,y+Number(v)));calDate=calISO(next,m,Math.min(d,calLength(next,m)))}
 else if(a==='calFilter')calFilter=calFilter===+v?-1:+v
 else if(a==='calJump'){const {y:cycle}=calInfo(calDate);calDate=new Date(start(+v,cycle)).toISOString().slice(0,10);calFilter=+v}
 else return
 const focus=el&&document.activeElement===el
 render()
 if(a==='calDay'&&calView==='annual'){calendarDateDialog();return}
 if(focus){const target=document.querySelector('[data-do="'+a+'"][data-v="'+v+'"]');if(target)target.focus({preventScroll:true})}
}
const personalFields=[['konsep','Catatan konsep','Definisi, tanda alam, tanggal, dan mekanisme astronomi yang perlu kuingat.'],['tesis','Catatan tesis dan referensi','Sintesis artikel, kaitan dengan PETASA, sitasi, dan hal yang perlu diverifikasi.'],['latihan','Pertanyaan sempro & refleksi','Pertanyaan yang belum bisa kujawab, jawaban sementara, dan target belajar berikutnya.']]
function personalOverview(){
 return '<section class="rm-study box pad"><div class="row between"><div><span class="label">Ruang belajar pribadi</span><h2>Persiapan tesis</h2><p>Belajar etnoastronomi sedikit demi sedikit, sambil menyiapkan argumen penelitian.</p></div>'+link('Kalender warna','kalender','cal')+'</div><div class="rm-metrics"><div><strong>'+db.learn.length+'/12</strong><span>Mangsa dihafal</span></div><div><strong>'+db.read.length+'/'+lessons.length+'</strong><span>Materi dibaca</span></div><div><strong>'+db.known.length+'/'+bank.length+'</strong><span>Flashcard dikuasai</span></div></div><div class="row">'+link('Catatan pribadi','catatan','book','line')+link('Latihan sidang','sidang','clock','line')+btn('Lihat progres','progress','','line','progress')+'</div></section>'
}
function personalNotes(){
 const p=db.personal||{}
 return heading('Jurnal belajar','Catatan pribadi','Simpan pemahaman, referensi dan pertanyaan tesis di satu tempat.')+
 '<section class="box pad rm-card"><div class="row between"><h2>Jurnal belajarku</h2><span id="rmSaveState" class="fine">'+(persist?'Tersimpan lokal':'Penyimpanan lokal tidak tersedia')+'</span></div><p>Catatan disimpan di browser ini, tidak dikirim ke GitHub atau server. Unduh salinan untuk cadangan. Situs ini tetap publik.</p>'+
 personalFields.map(([id,title,hint])=>'<label class="rm-note"><b>'+title+'</b><span class="fine">'+hint+'</span><textarea rows="7" data-personal="'+id+'" placeholder="'+hint+'">'+esc(p[id]||'')+'</textarea></label>').join('')+
 '<div class="row">'+btn('Unduh catatan TXT','personalExport','','primary','book')+link('Latihan sidang','sidang','clock','line')+'</div></section>'
}
function personalInput(t){
 const key=t.dataset.personal
 if(!personalFields.some(f=>f[0]===key))return
 if(!db.personal||typeof db.personal!=='object')db.personal={}
 db.personal[key]=t.value;save()
 const state=document.querySelector('#rmSaveState')
 if(state)state.textContent=persist?'Tersimpan otomatis':'Tidak dapat menyimpan; unduh cadangan'
}
function personalExport(){
 const content='RUANG MANGSA — CATATAN BELAJAR\n'+today()+'\n\n'+personalFields.map(([id,title])=>title.toUpperCase()+'\n'+((db.personal||{})[id]||'')+'\n').join('\n')
 const url=URL.createObjectURL(new Blob([content],{type:'text/plain;charset=utf-8'}))
 const a=document.createElement('a');a.href=url;a.download='Ruang-Mangsa-Catatan-'+today()+'.txt';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000)
}
