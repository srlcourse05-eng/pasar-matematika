const rp=n=>"Rp"+Number(n).toLocaleString("id-ID");
const esc=s=>String(s).replace(/[&<>"']/g,c=>"&#"+c.charCodeAt(0)+";");
const brg=id=>BARANG.find(b=>b[0]===id);
const UANG=[500,1000,2000,5000,10000,20000],WARNA={2:"#ef4444",3:"#8b5cf6",4:"#f59e0b",6:"#0ea5e9",8:"#22c55e"};
const angka=s=>Number(String(s).trim().replace(/^rp/i,"").replace(/\.(?=\d{3}(\D|$))/g,"").replace(",","."));
// sisa terkecil yang mungkin untuk misi anggaran
function sisaTerbaik(dana,jenis){let best=dana;(function cari(i,total,j){if(total>dana)return;if(i===BARANG.length){if(j>=jenis)best=Math.min(best,dana-total);return}
 for(let q=0;q<6;q++)cari(i+1,total+q*BARANG[i][3],j+(q>0))})(0,0,0);return best}
const hitung=o=>Object.entries(o).reduce((t,[id,q])=>t+brg(id)[3]*q,0);
const input=(id,label)=>`<label>${label} <input id="${id}" inputmode="decimal" autocomplete="off"></label>`;
const piz=list=>{let a=0;const s=list.map(d=>`${WARNA[d]} ${a}deg ${a+=360/d}deg`);return `conic-gradient(${[...s,`#fef3c7 ${a}deg 360deg`]})`};
const rak=ids=>ids.map(([v,isi])=>`<button class="barang" data-item="${v}">${isi}</button>`).join("");
const rakBarang=()=>rak(BARANG.map(b=>[b[0],`${art(b[0])}${b[1]}<small>${rp(b[3])} · ${b[4]} g</small>`]));
const keranjang=s=>Object.entries(s).map(([id,q])=>`<button data-hapus="${id}">${art(id)} × ${q} ➖</button>`).join("")||"Seret atau ketuk barang ke sini";

const ARENA={
 pilih:{judul:"Analisis Pembeli Cerdas",teks:d=>esc(d[0]),info:d=>esc(d[3]),hint:"Hitung setiap pilihan dulu, baru bandingkan. Waspadai jebakan!",
  lihat:(d,s)=>`<div class="opsi">${d[1].map((o,i)=>`<button data-pilih="${i}" class="${s.p===i?"on":""}">${"ABCD"[i]}. ${esc(o)}</button>`).join("")}</div>${d[4]?`<div class="baris">${input("j",esc(d[4]))}</div>`:""}`,
  cek:(d,s,v)=>s.p===d[2]&&(!d[4]||(v.j!==""&&angka(v.j)===d[5]))},
 isian:{judul:"Pojok Hitung",teks:d=>esc(d[0]).replace(/\[(\w+)\]/g,(_,i)=>art(i)),info:d=>esc(d[2]),hint:"Baca lagi: apa yang diketahui dan ditanyakan?",
  lihat:()=>`<div class="baris">${input("j","Jawaban")}</div><div class="baris">${[..."1234567890,/"].map(c=>`<button data-ketik="${c}">${c}</button>`).join("")}<button data-ketik="x">⌫</button></div>`,
  cek:(d,s,v)=>typeof d[1]==="string"?(([x,y],[m,n])=>y>0&&x*n===m*y)(v.j.split("/"),d[1].split("/")):v.j!==""&&angka(v.j)===d[1]},
 belanja:{judul:"Belanja di Pasar",teks:d=>`Uangmu ${rp(d[0])}. Belanja: ${Object.entries(d[1]).map(([i,q])=>q+" "+brg(i)[1]).join(" dan ")}. Lalu isi total dan sisa uang.`,
  info:d=>`Total ${rp(hitung(d[1]))}, sisa ${rp(d[0]-hitung(d[1]))}.`,hint:"Harga × jumlah, jumlahkan, lalu kurangkan dari uangmu.",
  lihat:(d,s,l)=>`<div class="baris rak">${rakBarang()}</div><div class="zona baris" data-drop>${keranjang(s)}</div>${l<2?`<p>Bantuan total keranjang: ${rp(hitung(s))}</p>`:""}<div class="baris">${input("t","Total")}${input("u","Sisa")}</div>`,
  cek:(d,s,v)=>Object.keys({...s,...d[1]}).every(k=>s[k]===d[1][k])&&angka(v.t)===hitung(d[1])&&angka(v.u)===d[0]-hitung(d[1])},
 anggaran:{judul:"Keranjang Anggaran",teks:d=>`Anggaran ${rp(d[0])}. Pilih minimal ${d[1]} jenis barang, sisakan uang sesedikit mungkin.`,
  info:d=>`Sisa terkecil yang mungkin ${rp(sisaTerbaik(...d))}. Ada lebih dari satu cara!`,hint:"Pilih jenis wajib dulu, lalu tambah barang yang harganya pas dengan sisa.",
  lihat:(d,s)=>`<div class="baris rak">${rakBarang()}</div><div class="zona baris" data-drop>${keranjang(s)}</div>`,
  cek:(d,s)=>Object.keys(s).length>=d[1]&&d[0]-hitung(s)===sisaTerbaik(...d)},
 kasir:{judul:"Kasir dan Kembalian",teks:d=>`Total belanja ${rp(d[0])}, dibayar ${rp(d[1])}. Susun kembaliannya.`,info:d=>`Kembalian ${rp(d[1]-d[0])}.`,hint:"Hitung maju dari total sampai uang yang dibayar.",
  lihat:(d,s)=>`<div class="baris rak">${rak(UANG.map(u=>[u,`${uang(u)}${rp(u)}`]))}</div><div class="zona baris" data-drop>${Object.entries(s).map(([u,q])=>`<button data-hapus="${u}">${rp(u)} × ${q} ➖</button>`).join("")||"Area kembalian"}</div>`,
  cek:(d,s)=>Object.entries(s).reduce((t,[u,q])=>t+u*q,0)===d[1]-d[0]},
 timbang:{judul:"Timbangan Pasar",teks:d=>`Timbang: ${Object.entries(d[0]).map(([i,g])=>(g>=1000?(g/1000).toLocaleString("id-ID")+" kg ":g+" g ")+brg(i)[1]).join(" dan ")}.`,
  info:d=>Object.entries(d[0]).map(([i,g])=>`${g/brg(i)[4]} ${brg(i)[1]} × ${brg(i)[4]} g = ${g} g`).join("; "),hint:"1 kg = 1.000 g. Bagi berat pesanan dengan berat satu buah.",
  lihat:(d,s)=>`<div class="baris rak">${rakBarang()}</div><div class="zona baris" data-drop>${timbangan(Object.entries(s).reduce((t,[i,q])=>t+brg(i)[4]*q,0))}${keranjang(s)}</div>`,
  cek:(d,s)=>Object.keys({...s,...d[0]}).every(k=>(s[k]||0)*brg(k)[4]===d[0][k])},
 pecahan:{judul:"Pesanan Pecahan",teks:d=>`Susun pesanan ${d[0]}/${d[1]} pizza.`,info:d=>`Gabungan potonganmu senilai ${d[0]}/${d[1]}.`,hint:"Semakin besar penyebut, semakin kecil potongannya.",
  lihat:(d,s)=>{const list=Object.entries(s).flatMap(([p,q])=>Array(q).fill(+p));return `<div class="baris rak">${rak(d[2].map(p=>[p,`<span class="irisan" style="background:${piz([p])}"></span>1/${p}`]))}</div><div class="zona baris" data-drop><span class="pizza" style="background:${piz(list)}"></span>${Object.entries(s).map(([p,q])=>`<button data-hapus="${p}">1/${p} × ${q} ➖</button>`).join("")}</div>`},
  cek:(d,s)=>Object.entries(s).reduce((t,[p,q])=>t+q*24/p,0)===d[0]*24/d[1]},
 diskon:{judul:"Diskon dan Promo",teks:()=>"Pilih tas yang lebih murah, lalu hitung selisih harga akhirnya.",
  info:d=>{const a=d[0]*(100-d[1])/100,b=d[2]*(100-d[3])/100;return `Tas A ${rp(a)}, Tas B ${rp(b)}, selisih ${rp(Math.abs(a-b))}.`},hint:"Harga akhir = harga − (persen × harga).",
  lihat:(d,s)=>`<div class="baris">${["A","B"].map((n,i)=>`<button data-pilih="${i}" class="${s.p===i?"on":""}">${art("tas")}<br>Tas ${n}<br>${rp(d[i*2])}<br>diskon ${d[i*2+1]}%</button>`).join("")}</div><div class="baris">${input("j","Selisih")}</div>`,
  cek:(d,s,v)=>{const a=d[0]*(100-d[1])/100,b=d[2]*(100-d[3])/100;return s.p===(a<b?0:1)&&angka(v.j)===Math.abs(a-b)}},
 nota:{judul:"Detektif Pasar",teks:()=>"Satu baris nota salah. Pilih baris itu, lalu tulis jumlah yang benar.",
  info:d=>d[0].filter(([i,q,t])=>brg(i)[3]*q!==t).map(([i,q])=>`${q} × ${rp(brg(i)[3])} = ${rp(q*brg(i)[3])}`).join(""),hint:"Periksa tiap baris: jumlah × harga satuan.",
  lihat:(d,s)=>`<table class="nota">${d[0].map(([i,q,t],n)=>`<tr><td>${q} ${brg(i)[1]} @${rp(brg(i)[3])}</td><td>${rp(t)}</td><td><button data-pilih="${n}" class="${s.p===n?"on":""}">Salah</button></td></tr>`).join("")}</table><div class="baris">${input("j","Yang benar")}</div>`,
  cek:(d,s,v)=>{const r=d[0][s.p];return !!r&&r[2]!==brg(r[0])[3]*r[1]&&angka(v.j)===brg(r[0])[3]*r[1]}}
};
