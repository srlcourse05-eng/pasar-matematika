// Permainan Spesial: Pasar Pintar (Penjual & Pembeli), 5 misi acak per permainan
const PP_B=["apel","pisang","jeruk","mangga","roti","susu"],nama=i=>brg(i)[1],jml=o=>Object.entries(o).map(([i,q])=>q+" "+nama(i)).join(", ");
const nilai=(o,h)=>Object.entries(o).reduce((t,[i,q])=>t+h[i]*q,0),total=o=>Object.entries(o).reduce((t,[u,q])=>t+u*q,0);
const harga=ids=>Object.fromEntries(ids.map(i=>[i,r(2,7)*1000]));
const isiAcak=(ids,n,m)=>Object.fromEntries(acak(ids).slice(0,n).map(i=>[i,r(1,m)]));
function misiJual(n){const ids=acak(PP_B).slice(0,4),h=harga(ids),beli=isiAcak(ids,n<2?2:3,n<2?2:3),pot=n>2?r(1,3)*1000:0,t=nilai(beli,h)-pot;
 return{h,beli,pot,t,bayar:Math.ceil((t+1000)/10000)*10000,sapa:pilih(["Selamat pagi! Saya mau beli ini, ya!","Halo! Tolong hitung belanjaan saya.","Permisi, saya jadi beli ini.","Siang! Berapa semuanya?"]),cewek:Math.random()<.5}}
function misiBeli(jenis){const ids=acak(PP_B).slice(0,4),h=harga(ids),c=isiAcak(ids,r(2,3),3),v=nilai(c,h),saku=Math.ceil((v+r(1,8)*1000)/5000)*5000,m={h,ids,saku,cewek:Math.random()<.5};
 const n=Object.values(c).reduce((a,b)=>a+b),jenisDi=o=>Object.keys(o).length,buah=o=>Object.values(o).reduce((a,b)=>a+b,0);
 if(jenis===0)return{...m,tugas:`Beli tepat: ${jml(c)}.`,sah:o=>jenisDi(o)===jenisDi(c)&&Object.keys(c).every(i=>o[i]===c[i])};
 if(jenis===1)return{...m,tugas:`Beli minimal 3 jenis barang dengan uang sakumu.`,saku:Math.max(r(4,7)*5000,Math.ceil(ids.map(i=>h[i]).sort((x,y)=>x-y).slice(0,3).reduce((a,b)=>a+b)/5000)*5000),sah:(o,s)=>jenisDi(o)>=3&&nilai(o,h)<=s};
 if(jenis===2)return{...m,tugas:`Belanja pas ${rp(v)}, tidak lebih dan tidak kurang.`,sah:o=>nilai(o,h)===v};
 if(jenis===3)return{...m,tugas:`Beli ${n} barang, minimal 2 jenis, uang harus cukup.`,sah:(o,s)=>buah(o)===n&&jenisDi(o)>=2&&nilai(o,h)<=s};
 const [a,b]=ids.map(i=>h[i]).sort((x,y)=>x-y),min=3*a+b,q=4;return{...m,saku:Math.ceil((min+5000)/5000)*5000,tugas:`Beli ${q} barang, minimal 2 jenis, dengan biaya semurah mungkin.`,sah:o=>buah(o)===q&&jenisDi(o)>=2&&nilai(o,h)===min}}
// tokoh bergaya kartun
const tokoh=cewek=>`<svg class="tokoh" viewBox="0 0 120 130">${cewek?'<path d="M22 40q-20 20-6 52 16-10 20-30z" fill="#4e2a14"/>':""}<path d="M24 130q2-48 36-48t36 48z" fill="${cewek?"#ec5b78":"#fff"}"/>${cewek?'<path d="M42 96h36v34H42z" fill="#d81b60"/>':'<path d="M32 98l8 32M88 98l-8 32" stroke="#1565c0" stroke-width="9"/>'}<circle cx="60" cy="50" r="34" fill="#ffd2a8"/><path d="M26 50Q18 8 60 10q44-2 34 44-6-22-22-24-16 16-46 20z" fill="#5d3015"/><g fill="#3e2012"><circle cx="47" cy="54" r="5"/><circle cx="73" cy="54" r="5"/></g><g fill="#fff"><circle cx="49" cy="52" r="1.8"/><circle cx="75" cy="52" r="1.8"/></g><path d="M48 66q12 16 24 0z" fill="#b3261e"/><g fill="#ff8a80" opacity=".5"><circle cx="38" cy="66" r="5"/><circle cx="82" cy="66" r="5"/></g></svg>`;
let pp;
const uangBaris=()=>`<div class="baris">${UANG.map(u=>`<button data-uang="${u}">${uang(u)}<br>${rp(u)}</button>`).join("")}</div><div class="zona baris">${Object.entries(pp.uang).map(([u,q])=>`<button data-balik="${u}">${rp(u)} × ${q} ➖</button>`).join("")||"Ketuk uang di atas"}<b>= ${rp(total(pp.uang))}</b></div>`;
const pecahUang=n=>{let h="";for(const u of[20000,10000,5000,2000,1000])while(n>=u){h+=uang(u);n-=u}return h};
function mulaiPP(mode){const jenis=acak([0,1,2,3,4]);pp={mode,no:0,skor:0,bintang:0,misi:[0,1,2,3,4].map(n=>mode==="jual"?misiJual(n):misiBeli(jenis[n]))};awalMisi()}
function awalMisi(){Object.assign(pp,{tahap:1,cart:{},uang:{},salah:false,beres:false,pesan:"",ketik:""});gambarPP()}
function gambarPP(){
 const m=pp.misi[pp.no],jual=pp.mode==="jual";let adegan,panel,tombol;
 const bicara=jual?(pp.tahap===1?m.sapa:`Ini uang saya ${rp(m.bayar)}. Mana kembaliannya?`):(pp.tahap===1?"Selamat datang! Silakan pilih barang.":"Silakan bayar, lalu hitung kembaliannya.");
 const atas=`<div class="adegan">${tokoh(m.cewek)}<div class="balon">${bicara}</div></div>`;
 if(jual){
  adegan=atas+`<div class="kasir"><div class="layar">Total Belanja<br><b>${pp.tahap>1?rp(m.t):"Rp ?"}</b></div><div class="daftar"><h4>Barang yang Dibeli</h4>${Object.entries(m.beli).map(([i,q])=>`<div>${art(i)} ${q} × ${rp(m.h[i])}</div>`).join("")}${m.pot?`<div>🏷️ Potongan ${rp(m.pot)}</div>`:""}</div></div>`;
  panel=pp.tahap===1?`<p class="tugas">① Hitung total belanja dengan tepat!</p><div class="baris"><label>Total: Rp <input id="pj" inputmode="numeric" autocomplete="off"></label></div>`:`<p class="tugas">② Pembeli membayar ${rp(m.bayar)}. Susun uang kembaliannya.</p><div class="baris">${pecahUang(m.bayar)}</div>${uangBaris()}`;
  tombol=pp.tahap===1?"🧮 Periksa Total":"💵 Beri Kembalian";
 }else{
  const t=nilai(pp.cart,m.h),n=Object.values(pp.cart).reduce((a,b)=>a+b,0);
  adegan=atas+`<div class="etalase">${m.ids.map(i=>`<button class="peti" data-ambil="${i}" ${pp.tahap>1?"disabled":""}>${art(i)}${art(i)}<span>${rp(m.h[i])}</span></button>`).join("")}</div>`;
  panel=`<div class="baris"><div class="dompet">👛 Uang Saku<br><b>${rp(m.saku)}</b></div><div class="dompet" id="troli">🛒 Keranjang<br><b>${n} barang</b></div></div><p class="tugas">${pp.tahap===1?"① "+m.tugas:`② Total belanja ${rp(t)}. Pilih uang pembayaran dan isi kembaliannya.`}</p>`+(pp.tahap===1?`<div class="baris">${Object.entries(pp.cart).map(([i,q])=>`<button data-keluar="${i}">${art(i)} × ${q} ➖</button>`).join("")}</div>`:`${uangBaris()}<div class="baris"><label>Kembalian: Rp <input id="pj" inputmode="numeric" autocomplete="off"></label></div>`);
  tombol=pp.tahap===1?"🛒 Bayar ke Penjual":"✅ Selesaikan Pembayaran";
 }
 app.innerHTML=`<div class="pp"><div class="pp-atas"><button id="pp-rumah" aria-label="Halaman awal">🏠</button><div class="papan">Pasar Pintar<small>Penjual &amp; Pembeli</small></div><b class="bintang">⭐ ${pp.bintang}</b></div>
 <div class="mode">Mode ${jual?"Penjual":"Pembeli"} · Misi ${pp.no+1}/5 · Skor ${pp.skor}</div>
 <div class="pp-isi"><div>${adegan}</div><div class="meja"><div class="muat">${panel}<p class="umpan ${pp.beres?"ya":pp.pesan?"tidak":""}" aria-live="polite">${pp.pesan}</p><button class="hijau" id="pp-cek">${pp.beres?(pp.no<4?"Misi berikutnya ➜":"Lihat hasil 🏆"):tombol}</button></div></div></div></div>`;
 const j=$("#pj");if(j){j.value=pp.ketik;j.oninput=()=>pp.ketik=j.value}
 const klik=(sel,f)=>app.querySelectorAll(sel).forEach(e=>e.onclick=()=>{if(pp.beres)return;f(e);bunyi(500);gambarPP()});
 klik("[data-uang]",e=>pp.uang[e.dataset.uang]=(pp.uang[e.dataset.uang]||0)+1);
 klik("[data-balik]",e=>{if(!--pp.uang[e.dataset.balik])delete pp.uang[e.dataset.balik]});
 klik("[data-keluar]",e=>{if(!--pp.cart[e.dataset.keluar])delete pp.cart[e.dataset.keluar]});
 app.querySelectorAll("[data-ambil]").forEach(e=>e.onclick=()=>{if(pp.beres)return;const i=e.dataset.ambil,asal=e.getBoundingClientRect();pp.cart[i]=(pp.cart[i]||0)+1;bunyi(500);gambarPP();pasLayar();terbang(asal,$(`[data-keluar="${i}"]`))});
 $("#pp-rumah").onclick=()=>beranda();$("#pp-cek").onclick=periksaPP}
function periksaPP(){
 if(pp.beres){if(++pp.no<5)awalMisi();else hasilPP();return}
 const m=pp.misi[pp.no],v=pp.ketik.trim()===""?NaN:angka(pp.ketik);let galat="",lanjut="",menang="";
 if(pp.mode==="jual"){
  if(pp.tahap===1){if(v!==m.t)galat=v>m.t?"Totalnya terlalu besar. Hitung lagi!":"Totalnya masih kurang. Kalikan jumlah dengan harga."+(m.pot?" Jangan lupa potongan.":"");else lanjut="Total benar! Sekarang kembaliannya."}
  else{const s=total(pp.uang)-(m.bayar-m.t);if(s)galat=s>0?"Kembalian terlalu banyak.":"Kembalian masih kurang.";else menang=`Kembalian ${rp(m.bayar-m.t)}.`}
 }else{const t=nilai(pp.cart,m.h);
  if(pp.tahap===1){if(t>m.saku)galat="Uang sakumu tidak cukup.";else if(!m.sah(pp.cart,m.saku))galat="Belanjaan belum sesuai tugas. Baca lagi, ya!";else lanjut="Pilihanmu tepat! Sekarang bayar."}
  else{const b=total(pp.uang);if(b<t)galat="Uang pembayaranmu masih kurang.";else if(b>m.saku)galat="Kamu membayar melebihi uang sakumu.";else if(v!==b-t)galat="Kembaliannya belum tepat.";else menang=`Kembalian ${rp(b-t)}.`}}
 if(galat){pp.salah=true;pp.pesan="❌ "+galat;bunyi(180)}
 else if(lanjut){pp.tahap=2;pp.uang={};pp.ketik="";pp.pesan="✔️ "+lanjut;bunyi(700)}
 else{pp.beres=true;const p=pp.salah?80:100;pp.skor+=p;pp.bintang+=pp.salah?2:3;pp.pesan=`✅ Benar! ${menang} +${p} poin`;bunyi(880);rayakan()}
 gambarPP();if(galat)$(".meja").animate([0,-12,10,-6,0].map(x=>({transform:`translateX(${x}px)`})),400)}
function hasilPP(){app.innerHTML=`<div class="kartu hero"><h1>🏆 Hebat!</h1><h2>⭐ ${pp.bintang} bintang · Skor ${pp.skor} dari 500</h2><div class="baris"><button class="utama" id="lagi">Main lagi (misi baru)</button><button id="rumah">🏠 Halaman awal</button></div></div>`;const m=pp.mode;$("#lagi").onclick=()=>mulaiPP(m);$("#rumah").onclick=()=>beranda()}
const berandaDasar=beranda;
beranda=function(){berandaDasar();app.insertAdjacentHTML("beforeend",`<div class="kartu hero spesial"><h2>🌟 Permainan Spesial: Pasar Pintar</h2><div class="baris">${["jual","beli"].map((m,i)=>`<button data-pp="${m}">${tokoh(!i)}<br><b>Jadi ${i?"Pembeli":"Penjual"}</b></button>`).join("")}</div></div>`);app.querySelectorAll("[data-pp]").forEach(b=>b.onclick=()=>mulaiPP(b.dataset.pp))};
beranda();
