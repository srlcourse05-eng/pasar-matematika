const $=s=>document.querySelector(s),app=$("#app");
let kelas=1,materi="",sesi=[],no=0,suara=true,st,riwayat,isi,salah,petunjuk,beres,audio;
function bunyi(f){if(!suara)return;audio=audio||new AudioContext();const o=audio.createOscillator(),g=audio.createGain();o.frequency.value=f;g.gain.value=.08;o.connect(g).connect(audio.destination);o.start();o.stop(audio.currentTime+.15)}
async function beranda(){
 app.innerHTML=`<div class="kartu hero"><div class="awning"></div><h1>Pasar Matematika</h1><h3>Math Market Adventure</h3>${lapak()}
 <p>Pilih kelas</p><div class="baris">${[1,2,3,4,5,6].map(k=>`<button data-k="${k}" class="${k===kelas?"on":""}">Kelas ${k}</button>`).join("")}</div>
 <div class="baris"><select id="materi" aria-label="Materi"></select><button class="utama" id="mulai" disabled>Memuat…</button></div></div>`;
 app.querySelectorAll("[data-k]").forEach(b=>b.onclick=()=>{kelas=+b.dataset.k;beranda()});
 $("#materi").innerHTML='<option value="">Semua materi</option>'+Object.keys(TOPIK[kelas]).map(m=>`<option>${esc(m)}</option>`).join("");
 const b=$("#mulai");b.disabled=false;b.textContent="Mulai Bermain";
 b.onclick=async()=>{b.disabled=true;b.textContent="Memuat…";const k=kelas,m=$("#materi").value,bank=await ambilBank(k);if(!b.isConnected)return;materi=m;sesi=susunSesi(k,m,bank.filter(x=>ARENA[x[2]]&&TOPIK[k][x[0]]));no=0;Skor.reset();muat()}}
function muat(){st={};riwayat=[];isi={};salah=petunjuk=beres=false;app.innerHTML="";gambar()}
const beratKini=()=>Object.entries(st).reduce((t,[i,q])=>t+(brg(i)?.[4]||0)*q,0);
function ubah(f){if(beres)return;riwayat.push(JSON.stringify(st));f();bunyi(500);gambar()}
function gambar(){
 const [mt,level,tipe,...d]=sesi[no],A=ARENA[tipe];
 app.querySelectorAll("input").forEach(i=>isi[i.id]=i.value);
 app.innerHTML=`<progress max="${sesi.length}" value="${no}"></progress><div class="baris"><b>Misi ${no+1}/${sesi.length}</b><b>⭐ ${Skor.bintang}</b><b>Poin ${Skor.total}</b></div>
 <div class="kartu"><h2>${A.judul} · ${["","Pemula","Terampil","Tantangan"][level]||""}</h2><p>${A.teks(d)}</p><div class="isi">${A.lihat(d,st,level)}</div><p id="pesan" aria-live="polite"></p>
 <div class="baris"><button id="kembali">⬅ Kembali</button><button id="undo">↶ Undo</button><button id="ulang">🔁 Ulangi</button><button id="hint">💡 Petunjuk</button><button class="utama" id="cek">Periksa</button></div></div>`;
 app.querySelectorAll("input").forEach(i=>i.value=isi[i.id]||"");
 app.querySelectorAll("[data-item]").forEach(e=>bisaSeret(e,()=>{if(beres)return;const k=e.dataset.item,asal=e.getBoundingClientRect(),lama=beratKini();ubah(()=>st[k]=(st[k]||0)+1);terbang(asal,$(`[data-hapus="${k}"]`));$(".jarum")?.animate([{transform:`rotate(${sudutJarum(lama)}deg)`},{transform:`rotate(${sudutJarum(beratKini())+12}deg)`,offset:.7},{transform:`rotate(${sudutJarum(beratKini())}deg)`}],800)}));
 app.querySelectorAll("[data-hapus]").forEach(e=>e.onclick=()=>ubah(()=>{const k=e.dataset.hapus;if(!--st[k])delete st[k]}));
 app.querySelectorAll("[data-pilih]").forEach(e=>e.onclick=()=>ubah(()=>st.p=+e.dataset.pilih));
 app.querySelectorAll("[data-ketik]").forEach(e=>e.onclick=()=>{const j=$("#j"),c=e.dataset.ketik;j.value=c==="x"?j.value.slice(0,-1):j.value+c});
 $("#kembali").onclick=beranda;$("#ulang").onclick=()=>{if(!beres){st={};riwayat=[];isi={};app.innerHTML="";gambar()}};
 $("#undo").onclick=()=>{if(!beres&&riwayat.length){st=JSON.parse(riwayat.pop());gambar()}};
 $("#hint").onclick=()=>{$("#pesan").textContent=petunjuk?"Coba tulis langkah hitungmu, lalu periksa satu per satu.":"💡 "+A.hint;petunjuk=true};
 $("#cek").onclick=()=>{
  if(beres){if(++no<sesi.length)muat();else hasil();return}
  const v={};app.querySelectorAll("input").forEach(i=>v[i.id]=i.value.trim());
  if(!A.cek(d,st,v)){salah=true;bunyi(180);$(".kartu").animate([0,-14,12,-8,5,0].map(x=>({transform:`translateX(${x}px)`})),450);$("#pesan").textContent="Belum tepat. Perbaiki lalu periksa lagi, ya!";return}
  beres=true;bunyi(880);rayakan();const p=Skor.tambah(salah,petunjuk,mt);$("#pesan").textContent=`Hebat! +${p} poin. ${A.info(d).replace(/&#(\d+);/g,(_,c)=>String.fromCharCode(c))}`;$("#cek").textContent=no+1<sesi.length?"Misi berikutnya ➜":"Lihat hasil 🏆"}}
function hasil(){app.innerHTML=`<div class="kartu hero"><h1>🏆 Selesai!</h1><h2>⭐ ${Skor.bintang} bintang</h2><p>${Skor.selesai} misi · ${Skor.total} poin</p><p>Materi: ${[...Skor.materi].map(esc).join(", ")}</p><button class="utama" id="lagi">Bermain lagi</button></div>`;$("#lagi").onclick=beranda}
$("#bSuara").onclick=e=>{suara=!suara;e.target.textContent=suara?"🔊 Suara":"🔇 Senyap"};
$("#bPenuh").onclick=()=>document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen?.();
beranda();
