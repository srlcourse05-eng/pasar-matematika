// [id, nama, ikon, harga, gram]
const BARANG=[["apel","Apel","🍎",6000,200],["jeruk","Jeruk","🍊",4000,100],["mangga","Mangga","🥭",4000,250],["pisang","Pisang","🍌",2000,100],["roti","Roti","🍞",5000,80],["susu","Susu","🥛",7000,250]];
const r=(a,b)=>a+Math.floor(Math.random()*(b-a+1)),pilih=a=>a[r(0,a.length-1)],f=n=>n.toLocaleString("id-ID"),bulat=n=>+n.toFixed(2);
const orang=()=>pilih(["Bu Sari","Pak Budi","Dina","Raka","Nenek","Ayah"]),tempat=()=>pilih(["pasar","toko Makmur","warung","minimarket","koperasi sekolah"]),buah=()=>pilih(BARANG);
const tanya=(q,a,p)=>["isian",q,a,p],gbr=(id,n)=>`[${id}]`.repeat(n);
const keranjangAcak=(jenis,maks)=>Object.fromEntries([...BARANG].sort(()=>Math.random()-.5).slice(0,jenis).map(b=>[b[0],r(1,maks)]));
const belanja=L=>{const o=keranjangAcak(L,L+1),t=Object.entries(o).reduce((s,[i,q])=>s+BARANG.find(b=>b[0]===i)[3]*q,0);return["belanja",Math.ceil((t+r(1,3)*5000)/5000)*5000,o]};
const kembali=(L,kel)=>{const bayar=pilih(kel<2?[5000,10000]:[10000,20000,50000]),s=L<2||kel<2?1000:500;return["kasir",r(2,bayar/s-1)*s,bayar]};
const anggaran=L=>["anggaran",r(12,L*10+6)*1000,L];
const nota=()=>{const salah=r(0,2);return["nota",[...BARANG].sort(()=>Math.random()-.5).slice(0,3).map((b,i)=>{const q=r(2,5);return[b[0],q,b[3]*q+(i===salah?pilih([-2000,-1000,1000,2000]):0)]})]};
const pecah=list=>L=>{const x=pilih(list);return["pecahan",...x]};
const P1=pecah([[1,2,[2,4]],[1,4,[4,8]],[3,4,[4,8]],[1,3,[3,6]],[2,3,[3,6]],[3,8,[8]],[5,8,[4,8]],[5,6,[2,3,6]],[7,8,[2,4,8]],[1,6,[6]],[1,8,[8]],[2,4,[4,8]]]);
const senilai=pecah([[1,2,[4]],[1,2,[8]],[1,2,[6]],[1,4,[8]],[2,4,[2]],[3,4,[8]],[1,3,[6]],[2,3,[6]],[2,6,[3]],[4,6,[3]],[2,8,[4]],[6,8,[4]]]);
const timbang=L=>["timbang",Object.fromEntries([...BARANG.slice(0,4)].sort(()=>Math.random()-.5).slice(0,L<3?1:2).map(b=>[b[0],b[4]*r(2,L*2+4)]))];
const diskon=()=>{const a=r(3,12)*20000,p=pilih([10,20,25,30,50]);return["diskon",a,p,a*(100-p)/100+pilih([-8000,-5000,-3000,3000,5000,8000]),0]};
const TOPIK={
1:{Membilang:L=>{const b=buah(),n=r(3,5+L*3);return tanya(`${orang()} memilih ${b[1]} di ${tempat()}. Berapa jumlahnya? ${gbr(b[0],n)}`,n,`Ada ${n} buah.`)},
 Membandingkan:L=>{const a=r(4,6+L),b=r(1,a-1);return tanya(`Di lapak: ${gbr("apel",a)} dan ${gbr("jeruk",b)}. Apel lebih banyak berapa?`,a-b,`${a} − ${b} = ${a-b}`)},
 Penjumlahan:L=>{const b=buah(),x=r(1,3+L*2),y=r(1,3+L*2);return tanya(`${orang()} membeli ${x} ${b[1]}, lalu ${y} lagi. ${gbr(b[0],x)} + ${gbr(b[0],y)}`,x+y,`${x} + ${y} = ${x+y}`)},
 Pengurangan:L=>{const b=buah(),x=r(5,6+L*3),y=r(1,x-1);return tanya(`Di ${tempat()} ada ${x} ${b[1]}. Terjual ${y}. Sisanya? ${gbr(b[0],x)}`,x-y,`${x} − ${y} = ${x-y}`)},
 Bentuk:L=>{const [n,s]=pilih([["segitiga",3],["persegi",4],["persegi panjang",4],["segi lima",5],["segi enam",6]]),k=r(1,L);return tanya(`Di ${tempat()} ada ${k} papan harga berbentuk ${n}. Jumlah semua sisinya?`,k*s,`${k} × ${s} sisi = ${k*s}`)},
 Uang:L=>kembali(L,1)},
2:{"Nilai uang":L=>{const a=r(1,L+2),b=r(1,4);return tanya(`Isi dompet ${orang()}: ${a} lembar Rp2.000 dan ${b} koin Rp500. Berapa rupiah?`,a*2000+b*500,`${f(a*2000)} + ${f(b*500)} = ${f(a*2000+b*500)}`)},
 "Total belanja":L=>L<3?belanja(L):anggaran(3),Kembalian:L=>kembali(L,2),
 Perkalian:L=>{const x=r(2,3+L*2),y=r(2,5),b=buah();return tanya(`${x} kantong belanja, tiap kantong berisi ${y} ${b[1]}. Semuanya?`,x*y,`${x} × ${y} = ${x*y}`)},
 Pembagian:L=>{const x=r(2,5),y=r(2,3+L*2),b=buah();return tanya(`${x*y} ${b[1]} dibagi rata ke ${x} keranjang. Isi tiap keranjang?`,y,`${x*y} ÷ ${x} = ${y}`)},
 Panjang:L=>{const m=r(1,L*3),c=r(1,9)*10;return tanya(`Di toko kain, ${orang()} membeli ${m} m ${c} cm kain. Berapa cm?`,m*100+c,`${m*100} + ${c} = ${m*100+c} cm`)},
 Waktu:L=>{const a=r(5,9),d=r(2,L*3+2);return tanya(`Toko buka pukul ${a} dan tutup pukul ${a+d}. Berapa jam buka?`,d,`${a+d} − ${a} = ${d}`)}},
3:{"Operasi hitung":L=>L<2?belanja(2):L<3?kembali(L,3):nota(),Pecahan:P1,Berat:timbang,
 Keliling:L=>{const p=r(3,5+L*4),l=r(2,p-1);return tanya(`Lapak sayur berukuran ${p} m × ${l} m dipasangi pita keliling. Panjang pita (m)?`,2*(p+l),`2 × (${p} + ${l}) = ${2*(p+l)}`)},
 Tabel:L=>{const a=[r(5,15*L),r(5,15*L),r(5,15*L)];return tanya(`Catatan toko: Senin ${a[0]}, Selasa ${a[1]}, Rabu ${a[2]} roti terjual. Totalnya?`,a[0]+a[1]+a[2],`${a.join(" + ")} = ${a[0]+a[1]+a[2]}`)},
 Diagram:L=>{const a=r(3,4+L),b=r(1,a-1),s=pilih([2,5,10]);return tanya(`Diagram penjualan (1 gambar = ${s} buah): ${gbr("apel",a)} | ${gbr("jeruk",b)}. Selisih penjualannya?`,(a-b)*s,`(${a} − ${b}) × ${s} = ${(a-b)*s}`)}},
4:{Faktor:L=>{const g=r(2,4+L*3),[a,b]=pilih([[2,3],[3,4],[3,5],[4,5],[5,7]]);return tanya(`${g*a} apel dan ${g*b} jeruk dikemas sama rata. Paling banyak berapa paket?`,g,`FPB ${g*a} dan ${g*b} = ${g}`)},
 Kelipatan:L=>{const [a,b,k]=pilih([[2,3,6],[3,4,12],[4,6,12],[3,5,15],[4,5,20],[6,8,24],[5,6,30],[4,10,20],[6,9,18],[8,12,24],[10,15,30],[9,12,36]]);return tanya(`Pemasok sayur datang tiap ${a} hari, pemasok buah tiap ${b} hari. Datang bersama lagi setelah berapa hari?`,k,`KPK ${a} dan ${b} = ${k}`)},
 "Pecahan senilai":senilai,
 Desimal:L=>{const a=r(2,L*10+10)/4,b=r(1,12)/4;return tanya(`Di warung, ${orang()} membeli ${f(a)} kg beras dan ${f(b)} kg gula. Total kg?`,bulat(a+b),`${f(a)} + ${f(b)} = ${f(bulat(a+b))}`)},
 Luas:L=>{const p=r(3,6+L*4),l=r(2,6);return tanya(`Kios di pasar berukuran ${p} m × ${l} m. Luasnya (m²)?`,p*l,`${p} × ${l} = ${p*l}`)},
 Keliling:L=>{const s=r(4,10+L*8)*5;return tanya(`Meja kasir persegi bersisi ${s} cm diberi lis. Kelilingnya (cm)?`,4*s,`4 × ${s} = ${4*s}`)},
 Konversi:L=>L<2?timbang(1):L<3?timbang(3):(()=>{const k=r(3,30)/4;return tanya(`Karung tepung di toko beratnya ${f(k)} kg. Berapa gram?`,k*1000,`${f(k)} × 1.000 = ${f(k*1000)}`)})()},
5:{Pecahan:L=>{if(L<2)return P1(L);const d=pilih([5,7,9,11]),a=r(1,d-2),b=r(1,d-1-a);return tanya(`Pedagang menjual ${a}/${d} karung beras pagi dan ${b}/${d} karung sore. Total? (tulis a/b)`,`${a+b}/${d}`,`${a}/${d} + ${b}/${d} = ${a+b}/${d}`)},
 Desimal:L=>{const n=r(2,3+L*2),v=pilih([.25,.5,.75,1.5,2.5]);return tanya(`${orang()} membeli ${n} botol minyak @${f(v)} liter. Total liter?`,bulat(n*v),`${n} × ${f(v)} = ${f(bulat(n*v))}`)},
 Persentase:L=>{if(L>2)return diskon();const h=r(2,20)*10000,p=pilih([10,20,25,50]);return tanya(`Harga sepatu di toko Rp${f(h)}. Berapa rupiah potongan ${p}%?`,h*p/100,`${p}/100 × ${f(h)} = ${f(h*p/100)}`)},
 Luas:L=>{const a=r(3,6+L*4)*2,t=r(3,12);return tanya(`Bendera promo segitiga: alas ${a} cm, tinggi ${t} cm. Luasnya (cm²)?`,a*t/2,`½ × ${a} × ${t} = ${a*t/2}`)},
 Volume:L=>{const p=r(3,4+L*4),l=r(2,6),t=r(2,6);return tanya(`Dus susu di gudang toko berukuran ${p} × ${l} × ${t} dm. Volumenya (dm³)?`,p*l*t,`${p} × ${l} × ${t} = ${p*l*t}`)},
 Data:L=>{const m=r(5,20),a=[m,m,m+r(1,3),m-r(1,3),m+r(4,6)].sort(()=>Math.random()-.5);return tanya(`Roti terjual 5 hari: ${a.join(", ")}. Modusnya?`,m,`${m} paling sering muncul.`)}},
6:{Rasio:L=>{const [a,b]=pilih([[2,3],[3,4],[3,5],[4,5],[5,2]]),k=r(2,4+L*3);return tanya(`Di keranjang, apel : jeruk = ${a} : ${b}. Jika apel ${a*k}, berapa jeruk?`,b*k,`${a*k} ÷ ${a} × ${b} = ${b*k}`)},
 Skala:L=>{const s=pilih([100,200,500]),c=r(2,5+L*3);return tanya(`Denah pasar berskala 1 : ${s}. Lorong ${c} cm pada denah, sebenarnya berapa meter?`,c*s/100,`${c} × ${s} = ${c*s} cm = ${c*s/100} m`)},
 Diskon:diskon,Pecahan:P1,
 Volume:L=>{const p=r(2,4+L*2)*10,l=pilih([20,30,40]),t=pilih([10,20,50]);return tanya(`Bak ikan penjual: ${p} × ${l} × ${t} cm. Volumenya (liter)?`,p*l*t/1000,`${f(p*l*t)} cm³ = ${p*l*t/1000} liter`)},
 Konversi:timbang,
 "Rata-rata":L=>{const m=r(12,20*L),d=r(1,6),e=r(1,5);return tanya(`Telur terjual 4 hari: ${m-d}, ${m+e}, ${m+d}, ${m-e}. Rata-ratanya?`,m,`${4*m} ÷ 4 = ${m}`)},
 Multilangkah:L=>{if(L>2)return nota();const k=r(2,5),h=r(8,15)*1000,p=pilih([10,20]),t=k*h*(100-p)/100;return tanya(`${orang()} membeli ${k} kg beras @Rp${f(h)}, diskon ${p}%, membayar Rp100.000. Kembaliannya (rupiah)?`,100000-t,`${f(k*h)} − diskon = ${f(t)}; 100.000 − ${f(t)} = ${f(100000-t)}`)}}};
// 10 misi: level naik, tanpa soal kembar; misi dari Google Sheets didahulukan
function susunSesi(kelas,materi,bank){const nama=Object.keys(TOPIK[kelas]),ada=new Set(),hasil=bank.filter(m=>!materi||m[0]===materi).sort(()=>Math.random()-.5).slice(0,materi?10:0);
 hasil.forEach(m=>ada.add(JSON.stringify(m.slice(2,m[2]==="isian"?4:undefined))));
 for(let i=0;hasil.length<10&&i<2000;i++){const n=hasil.length,L=n<3?1:n<7?2:3,t=materi||nama[n%nama.length],d=TOPIK[kelas][t](L),k=JSON.stringify(d[0]==="pilih"?[d[1],[...d[2]].sort()]:d.slice(0,d[0]==="isian"?2:undefined));
  if(!ada.has(k)){ada.add(k);hasil.push([t,L,...d])}}
 return hasil.sort((a,b)=>a[1]-b[1])}
