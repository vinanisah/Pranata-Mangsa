// TANGGAL. Gunakan UTC untuk menghitung jarak hari tanpa perubahan zona waktu.
const hari=86400000, pad=n=>String(n).padStart(2,'0')

function today(){let d=new Date();return d.getFullYear()+'-'+pad(d.getMonth()+1)+'-'+pad(d.getDate())}

// Cari indeks mangsa dan tahun awal siklus untuk tanggal YYYY-MM-DD.

function locate(t){
 const y=+t.slice(0,4)-(t.slice(5)<'06-22')
 return [N.findLastIndex((_,i)=>start(i,y)<=Date.parse(t)),y]
}

// Januari termasuk Kapitu. Kawolu sampai Sadha dimulai pada tahun berikutnya.

function start(i,y){return Date.parse((y+(i>=7))+'-'+M[i][1])}
const dur=(i,y)=>(start((i+1)%12,y+(i===11))-start(i,y))/hari
const fmt=t=>new Date(t).toLocaleDateString('id-ID',{day:'numeric',month:'long',timeZone:'UTC'})

// Jika tahun tidak diberikan, tampilkan kedua kemungkinan akhir Februari.

function period(i,y){
 let t=start(i,y||2024)
 return fmt(t)+' – '+(i===7&&!y?'28/29 Februari':fmt(t+(dur(i,y||2024)-1)*hari))
}
const long=i=>i===7?'26/27 hari':M[i][2]+' hari'
let selected=0,year=locate(today())[1],mode=0,chosen=''
// Ikon dibuat langsung dengan garis SVG agar jelas di semua ukuran layar.
const paths={
book:'M12 6Q7 2 2 5V20Q7 17 12 21Q17 17 22 20V5Q17 2 12 6V21',
cards:'M8 5l12 3-3 14-12-3z M5 14L2 5l12-3 1 2 M11 11l4 1m-5 3 3 .7',
progress:'M5 19V12M12 19V4M19 19V9',save:'M5 3H19V21L12 17 5 21Z',
cal:'M3 5H21V21H3ZM7 3v4M17 3v4M3 10h18M8 14h.1m4 0h.1m4 0h.1M8 17h.1m4 0h.1',
table:'M3 4H21V20H3ZM3 10h18M3 15h18M10 10v10',
wheel:'M22 12a10 10 0 1 0-20 0 10 10 0 1 0 20 0M16 12a4 4 0 1 0-8 0 4 4 0 1 0 8 0M12 2v6m0 8v6M2 12h6m8 0h6M5 5l4 4m6 6 4 4M5 19l4-4m6-6 4-4',
leaf:'M20 3Q19 6 10 6C0 7 1 23 14 19Q22 16 20 3ZM3 22Q8 13 15 10',
grain:'M12 22V8M12 9Q7 5 12 1Q17 5 12 9M12 14Q5 14 5 7Q12 8 12 14M12 20Q5 20 5 13Q12 14 12 20M12 14Q19 14 19 7Q12 8 12 14M12 20Q19 20 19 13Q12 14 12 20',
close:'M5 5l14 14M5 19L19 5',check:'M4 12l5 5 11-11',
flip:'M3 10A9 9 0 0 1 19 6l2 3V3m0 6h-6M21 14A9 9 0 0 1 5 18l-2-3v6m0-6h6',
clock:'M22 12a10 10 0 1 0-20 0 10 10 0 1 0 20 0M12 6v6l4 2',
sun:'M17 12a5 5 0 1 0-10 0 5 5 0 1 0 10 0M12 1v2m0 18v2M1 12h2m18 0h2M4 4l1.5 1.5m13 13L20 20M4 20l1.5-1.5m13-13L20 4',
rain:'M5 14C-1 11 2 5 7 6C10-1 20 3 19 8C24 8 23 15 19 15M8 14l-2 6m7-6-2 8m7-5-1 3',
time:'M4 5h1m4 0h12M4 12h1m4 0h12M4 19h1m4 0h12',
info:'M22 12a10 10 0 1 0-20 0 10 10 0 1 0 20 0M12 11v6m0-11v.7'
}
const icon=k=>k?`<svg aria-hidden="true" width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="${paths[k]}"/></svg>`:''
// Roda mengikuti durasi. Nol derajat di atas, bergerak searah jarum jam.

function wheel(){
 const total=(start(0,year+1)-start(0,year))/hari
 const a=[0]
 M.forEach((m,i)=>a.push(a[i]+360*dur(i,year)/total))
 const point=(r,d)=>[280+r*Math.sin(d*Math.PI/180),280-r*Math.cos(d*Math.PI/180)]
 const arc=(r,s,e,rev=false)=>`M ${point(r,rev?e:s)} A ${r} ${r} 0 0 ${rev?0:1} ${point(r,rev?s:e)}`
 const wedge=(r,R,s,e)=>arc(R,s,e)+arc(r,s,e,true).replace('M',' L')+'Z'
 let svg=`<svg class="wheel" viewBox="0 0 560 560" role="group" aria-label="Pilih satu dari 12 mangsa"><circle cx="280" cy="280" r="277" fill="white" stroke="#e1e7dd"/>`
 S.forEach((n,i)=>{
 let s=a[i*3]+.3,e=a[i*3+3]-.3,rev=i===1||i===2
 svg+=`<path d="${wedge(230,270,s,e)}" fill="${['#ebb34e','#508f65','#4181a3','#cf794b'][i]}"/><path id="arc${i}" d="${arc(rev?256:245,s,e,rev)}" fill="none"/><text font-size="17" font-weight="700" fill="${i?'white':'#56360a'}" letter-spacing="3"><textPath href="#arc${i}" startOffset="50%" text-anchor="middle">${n.toUpperCase()}</textPath></text>`
 })
 N.forEach((n,i)=>{
 let [x,y]=point(164,(a[i]+a[i+1])/2)
 let pic=['leaf','sun','grain','leaf','rain','grain','rain','leaf','grain','sun','grain','leaf'][i]
 svg+=`<g tabindex="0" role="button" aria-pressed="${selected===i}" data-do="sector" data-v="${i}" class="g${G(i)}" aria-label="${n} · ${period(i,year)}"><title>${n} · ${dur(i,year)} hari</title><path class="slice" d="${wedge(94,226,a[i]+.35,a[i+1]-.35)}"/><g transform="translate(${x},${y})" pointer-events="none"><path d="${paths[pic]}" fill="none" stroke="var(--tone)" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.85" transform="translate(-14,-29) scale(1.18)"/><text text-anchor="middle" font-size="${n.length>7?16.5:18}" font-weight="700" fill="#1a3c34" y="21">${n}</text></g></g>`
 })
 return svg+`<circle cx="280" cy="280" r="90" fill="#fffcf2" stroke="#e8debf"/><image href="logo.svg" x="247" y="209" width="66" height="66"/><g text-anchor="middle" fill="#194b40"><text x="280" y="302" class="serif" font-size="25">12 Mangsa</text><text x="280" y="328" font-size="18">${total} hari</text></g></svg>`
}

function mark(i){return btn('','mark',i,'round bookmark '+(db.saved.includes(i)?'on':''),'save',db.saved.includes(i)?'Hapus dari simpanan':'Simpan mangsa')}

// Bagian atas kartu memakai ilustrasi dari kelompok musim terpilih.

function banner(i,all=false){return `<div class="strip"><div class="art"></div><span class="tag">${icon(['sun','leaf','rain','grain'][G(i)])} ${S[G(i)]} · Mangsa ${i+1}</span><h2>${N[i]}</h2><div class="row meta">${icon('cal')} ${period(i,all?null:year)} <span></span> ${icon('clock')} ${all?long(i):dur(i,year)+' hari'}</div>${mark(i)}</div>`}
const field=(k,n,t)=>`<div class="field"><span class="ico">${icon(k)}</span><div><b>${n}</b><p>${t}</p></div></div>`

function card(i,all=false){
 let m=M[i]
 return `<article class="panel g${G(i)}">${banner(i,all)}<div class="pad">${field('leaf','Tanda alam',m[4])}${field('grain','Kegiatan petani',m[5])}
 ${all?field('book','Candra · '+m[6],m[7])+field('sun','Angin dan lintang dalam catatan Jawa',m[9]+'. Lintang yang dipasangkan dalam Tabel 3.1 ialah '+m[8]+'. Ini asosiasi tradisional, bukan jadwal pasti kemunculan.')+(alias[i]?'<p>Ejaan lain dalam BRIN <b>'+alias[i]+'</b>.</p>':'')+(i===7?'<p>Kawolu berakhir pada hari terakhir Februari sehingga bertambah sehari pada tahun kabisat.</p>':'')+'<p class="fine">Tanda di atas merupakan pola tradisional. Kondisi tiap daerah dan tahun dapat berbeda.</p>'+cite(ref(i)):''}
 <div class="note">Kunci hafalan &nbsp; <b>${m[0]} · ${m[3]}</b></div>
 <div class="row between">${all?btn('Lanjut ke '+N[(i+1)%12],'detail',(i+1)%12,'primary'):btn('Lihat detail','detail',i,'primary','book')}${btn(db.learn.includes(i)?'Sudah hafal':'Tandai hafal','learn',i,'line','check')}</div></div></article>`
}

// Empat panel dengan tiga nama per panel, dibaca mulai dari Ketiga.

function timeline(){
 return `<div class="timeline">${S.map((s,g)=>`<section class="box g${g}"><div class="land"></div><div class="pad"><h3>${s}</h3><p>${musim[g]}</p>${[0,1,2].map(j=>{let i=g*3+j;return btn(`<b>${pad(i+1)} · ${N[i]}</b><span>${period(i,year)}</span><small>${M[i][3]} · ${dur(i,year)} hari</small>`,'detail',i,'moment')}).join('')}</div></section>`).join('')}</div>`
}

function home(){
 return `<section class="hero"><div>${label('Kalender musim Jawa','grain')}<h1>Pranata Mangsa</h1><p>Ruang belajar pribadimu untuk mendalami 12 mangsa, etnoastronomi, dan persiapan tesis.</p><div class="row">${link('Mulai belajar','materi','book')}${link('Main flashcard','flashcard','cards','paper')}</div></div></section>
 ${personalOverview()}
 <section id="explore"><div class="section row between"><div><div class="row"><h2>${['Roda Mangsa','Linimasa Mangsa','Tabel Mangsa'][mode]}</h2>${btn('','help','','plain','info','Cara membaca kalender')}</div><p>Pilih mangsa untuk mengenali ciri dan waktunya.</p></div>
 <div class="row controls"><div class="seg">${['Roda','Linimasa','Tabel'].map((n,i)=>btn(n,'mode',i,i===mode?'active':'',['wheel','time','table'][i])).join('')}</div>${btn(chosen?fmt(Date.parse(chosen)):'Cek tanggal','date','','line','cal')}</div></div>
 ${mode===0?`<div class="diagram"><div>${wheel()}<div class="fine center">22 Juni ${year} – 21 Juni ${year+1} · ${cite('BRIN hlm. 31–45')}</div></div><div id="brief" aria-live="polite">${card(selected)}</div></div>`:mode===1?timeline():table(['Mangsa','Musim','Tanggal','Durasi','Kunci hafalan'],M.map((m,i)=>[btn(pad(i+1)+' · '+N[i],'detail',i,'plain'),S[G(i)],period(i,year),dur(i,year)+' hari',m[3]]))}
 ${mode?`<p class="fine">Siklus ${year}–${year+1} · ${cite('BRIN Tabel 3.2')}</p>`:''}</section>
 <h2 class="section">Latihan pilihan</h2><div class="grid exercise">${[['cards','Flashcard','Ingat kembali tanda dan urutan.','flashcard'],['check','Kuis','Cocokkan pasangan dan susun mangsa.','kuis'],['sun','Misi PETASA','Selidiki tiga masalah di Sumberarum.','petasa'],['clock','Simulasi sidang','Uji argumenmu lewat tanya jawab tesis.','sidang']].map(([k,n,s,id])=>`<a href="#${id}" class="box pad"><span class="ico">${icon(k)}</span><h3>${n}</h3>${s}</a>`).join('')}</div>`
}

// Perbarui hasil pencarian segera setelah pengguna mengubah tanggal.

function matchDate(){
 let c=$('#date'),valid=c.checkValidity()
 $('[data-do=applydate]').disabled=!valid
 if(!valid){$('#found').textContent='Lengkapi tanggal yang valid.';return}
 let [i,y]=locate(c.value)
 $('#found').innerHTML=`<div class="note g${G(i)}"><b>${N[i]} · ${S[G(i)]}</b><br>Hari ke-${1+(Date.parse(c.value)-start(i,y))/hari} dari ${dur(i,y)} hari<br>${period(i,y)}</div>`
}
