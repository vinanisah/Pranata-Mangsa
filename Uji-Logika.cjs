// Jalankan dari direktori berkas ini dengan perintah node Uji-Logika.cjs
// Berkas uji menggunakan penyimpanan tiruan dan tidak mengubah progres asli.
const fs=require('node:fs'), path=require('node:path'), vm=require('node:vm'), assert=require('node:assert/strict')
const folder=fs.existsSync(path.join(__dirname,'web'))?'web':fs.existsSync(path.join(__dirname,'materi.js'))?'.':'ruang-mangsa/dist'
const source=['materi','roda','latihan','petasa','sidang','kalender','aplikasi'].map(n=>fs.readFileSync(path.join(__dirname,folder,n+'.js'),'utf8')).join('\n')
const store={}, dom={}, listeners={}
const elem=()=>({innerHTML:'',showModal(){this.open=true},close(){this.open=false},scrollIntoView(){},checkValidity(){return true},focus(){},click(){}})
const document={querySelector:s=>dom[s]??=elem(),querySelectorAll:()=>[],addEventListener:(t,f)=>listeners[t]=f,createElement:elem}
const localStorage={setItem:(k,v)=>{store[k]=v},getItem:k=>store[k]}
let context={document,location:{hash:''},window:{addEventListener(){},scrollTo(){}},localStorage,console,assert,listeners,URL,Blob,setTimeout:fn=>fn(),innerWidth:1280}
const tests=`
let nt=0
for(let y of [1899,1999,2023,2024,2025,2026,2027,2028,2099]){
 let leap=new Date(Date.UTC(y+1,1,29)).getUTCMonth()===1
 let total=0
 M.forEach((m,i)=>{
   let count=dur(i,y)
   assert.equal(count,+m[2]+Number(i===7&&leap));total+=count
   for(let day=0;day<count;day++){
    let str=new Date(start(i,y)+day*hari).toISOString().slice(0,10)
    let [index,yr]=locate(str)
    assert.equal(index,i);assert.equal(yr,y);nt++
   }
 })
 assert.equal(total,365+Number(leap))
}
console.log('Tanggal kalender lulus:',nt,'hari, termasuk batas siklus 1900, 2000 dan 2100')
for(let id of Object.keys(menu)){location.hash='#'+id;route();assert($('#main').innerHTML.length>100)}
for(let i=0;i<12;i++){selected=i;assert(home().includes(M[i][4]));detail(i);assert(dialog.innerHTML.includes(M[i][6]));toggle('saved',i)}
for(let i=0;i<3;i++){mode=i;assert(N.every(name=>home().includes(name)))}
for(let i=0;i<lessons.length;i++){lesson(i);assert(dialog.innerHTML.includes(lessons[i][3][0]))}
for(let y of [1900,2000,2027,2028,2100]){
 let counts=Array(12).fill(0),days=0
 for(let m=0;m<12;m++){let html=calendarMonth(y,m);assert.equal((html.match(/data-do="calDay"/g)||[]).length,calLength(y,m));for(let d=1;d<=calLength(y,m);d++){let t=calISO(y,m,d),c=calInfo(t);assert(c.day>=1&&c.day<=c.total);assert.equal(c.i,locate(t)[0]);counts[c.i]++;days++}}
 assert.equal(days,365+Number(calLength(y,1)===29));assert.equal(counts[7],calLength(y,1)-2);assert.equal(counts[0],41)
}
assert.equal(calInfo('2027-06-22').day,1);assert.equal(calInfo('2027-08-01').day,41);assert.equal(calInfo('2027-08-02').day,1);assert.equal(calInfo('2028-02-29').day,27)
calDate='2028-02-29';calendarAction('calYear',1);assert.equal(calDate,'2029-02-28')
personalInput({dataset:{personal:'konsep'},value:'<catatan>'});assert(personalNotes().includes('&lt;catatan&gt;'));assert.equal(JSON.parse(localStorage.getItem('mangsa2026')).personal.konsep,'<catatan>')
console.log('Kalender berwarna, tahun kabisat, batas mangsa dan catatan pribadi lulus')
console.log('Navigasi, 12 detail, 3 tampilan dan 7 materi lulus')
assert.equal(bank.length,64);assert.equal(new Set(bank.map(k=>k.q)).size,64)
for(let l=0;l<=3;l++){level=l;assert.equal(pool().length,[64,24,24,16][l])}
level=0
page='kuis';begin(bank,'Semua')
for(let i=0;i<64;i++){
 let k=game.list[i]
 assert.equal(k.choices.length,4);assert.equal(new Set(k.choices).size,4);assert(k.choices.includes(k.a))
 assert(k.why.length>15&&k.src.length>2);answer(i%2?k.a:k.choices.find(o=>o!==k.a));assert(quiz().includes(k.why));next()
}
assert.equal(correct(),32);assert.equal(db.wrong.length,32);assert(quiz().includes('50%'))
act('redo');while(!game.end){answer(game.list[game.i].a);next()}
assert.equal(db.wrong.length,0);assert.equal(correct(),32)
for(let type of ['order','pairs']){
 otherGame(type)
 while(!game.end){
  if(type==='pairs'){let id=game.list.at(-1).i;act('clue',id);act('pair',id)}
  else act('pick',game.i)
  assert(quiz().includes(game.log.at(-1).why))
  next()
 }
 assert.equal(correct(),type==='pairs'?6:12)
}
otherGame('pairs');let k=game.list[1];act('clue',k.i);act('pair',game.list[0].i)
assert.equal(correct(),0);assert(game.log[0].a===k.a);assert(quiz().includes('Belum tepat'))
console.log('64 soal, jawaban benar dan salah, perbaikan, urutan dan pasangan lulus')
page='flashcard';category=-1;statusCard=0;newDeck(true)
for(let i=0;i<64;i++){act('flip');assert(cards().includes(deck[i].why));judge(i%2)}
assert.equal(db.known.length,32);assert.equal(db.retry.length,32);act('again');assert.equal(deck.length,32)
while(deck[pos]){act('flip');judge(1)}
assert.equal(db.known.length,64);assert.equal(db.retry.length,0)
console.log('64 flashcard dan pengulangan lulus')
page='petasa'
for(let j=0;j<3;j++){
 act('mission',j);assert(petasa().includes(missions[j][4]))
 act('decide',(missions[j][7]+1)%3);act('finish');assert(!db.passed.includes(j))
 for(let n=0;n<5;n++)record(n,'<teks uji>')
 assert(petasa().includes('&lt;teks uji&gt;'));act('decide',missions[j][7]);act('finish');assert(db.passed.includes(j))
}
for(let j=0;j<3;j++){planet=j;assert(lab(0).includes(planets[j][1]))}
dayMoon=0;assert(lunar().includes('0%'));dayMoon=14.8;assert(lunar().includes('100%'))
dayMoon=29.5;assert(lunar().includes('0%'))
decl=-7;assert(shadow().includes('0 cm'));decl=23.4;assert(shadow().includes('selatan'));decl=-23.4;assert(shadow().includes('utara'))
rainValue=0;irrigation=9;assert(balanceResult().includes('tetap'))
rainValue=5;assert(balanceResult().includes('bertambah'))
irrigation=0;assert(balanceResult().includes('berkurang'))
exportNotes();progress();assert(dialog.innerHTML.includes('3/3'));sources();assert(dialog.innerHTML.includes('BMKG'))
assert.equal(JSON.parse(localStorage.getItem('mangsa2026')).scores.length,4)
page='sidang'
assert.equal(vivaBank.length,18)
for(let t of [1,2,3]){focusTopic=t;assert.equal(vivaList().length,6)}
focusTopic=0;vivaCount=18;startViva()
assert.equal(new Set(viva.q).size,18)
for(let i=0;i<18;i++){
 assert(sidang().includes(vivaBank[viva.q[i]][1]))
 listeners.input({target:{dataset:{viva:'text'},value:'<cek>'}})
 act('vivaPhase',1);assert(sidang().includes('&lt;cek&gt;'));assert(sidang().includes(vivaBank[viva.q[i]][2]))
 act('vivaPhase',2);assert(sidang().includes(vivaBank[viva.q[i]][4]))
 for(let j=0;j<3;j++)listeners.change({target:{dataset:{check:String(j)},checked:i!==0}})
 act('vivaNext')
}
assert(viva.end);assert.equal(vivaScore(),51);assert.equal(db.history[0].score,51)
assert(!localStorage.getItem('mangsa2026').includes('<cek>'))
vivaExport();act('vivaRepeat');assert.equal(viva.q.length,1)
act('vivaReset');assert.equal(viva,null)
console.log('18 soal sidang, 18 susulan, 54 poin, ekspor, riwayat dan pengulangan lulus')
act('reset');assert.equal(db.scores.length,0);assert.equal(db.passed.length,0)
console.log('Misi, laboratorium, ekspor, penyimpanan, evaluasi dan reset lulus')
`
vm.runInNewContext(source+'\n'+tests,context,{timeout:15000})
