// Cari ukuran huruf terbesar yang masih muat satu layar; semua ukuran memakai rem
function pasLayar(){
 const akar=document.documentElement,main=document.getElementById("app");
 akar.classList.toggle("main-game",!!main.querySelector(".pp,.isi"));
 main.classList.toggle("depan",!!main.querySelector(".spesial"));
 // Pasar Pintar: adegan dikunci menurut ukuran layar, hanya kotak misi yang menyesuaikan
 const meja=main.querySelector(".meja");akar.classList.toggle("pasar",!!meja);
 if(meja){const datar=innerWidth>innerHeight;
  akar.style.fontSize=Math.min(innerHeight/(datar?34:46),innerWidth/(datar?60:24))+"px";
  const isi=meja.firstElementChild,g=getComputedStyle(meja),ruang=meja.clientHeight-parseFloat(g.paddingTop)-parseFloat(g.paddingBottom);
  let a=.4,b=1.35;for(let i=0;i<9;i++){const z=(a+b)/2;isi.style.zoom=z;
   if(isi.getBoundingClientRect().height<=ruang&&isi.scrollWidth<=isi.clientWidth+1)a=z;else b=z}
  isi.style.zoom=a;return}
 akar.classList.add("ukur");
 let bawah=9,atas=Math.max(12,Math.min(innerHeight/24,innerWidth/21,60));
 for(let i=0;i<9;i++){const x=(bawah+atas)/2;akar.style.fontSize=x+"px";
  if(akar.scrollHeight<=innerHeight&&document.body.scrollWidth<=innerWidth&&akar.scrollWidth<=innerWidth)bawah=x;else atas=x}
 akar.style.fontSize=bawah+"px";akar.classList.remove("ukur")}
new MutationObserver(pasLayar).observe(document.getElementById("app"),{childList:true,subtree:true});
addEventListener("resize",()=>{if(document.activeElement?.tagName!=="INPUT")pasLayar()});
document.addEventListener("focusout",()=>setTimeout(pasLayar,300));
addEventListener("load",pasLayar);pasLayar();
