// Saat bermain, seluruh tampilan diskalakan agar muat dalam satu layar
function pasLayar(){
 const main=document.getElementById("app"),bermain=!!main.querySelector(".pp,.isi");
 document.documentElement.classList.toggle("main-game",bermain);main.style.zoom="";if(!bermain)return;
 scrollTo(0,0);const sisa=innerHeight-main.getBoundingClientRect().top-2;let z=1;
 for(let i=0;i<6;i++){const h=main.getBoundingClientRect().height;if(h<=sisa&&(h>sisa*.95||z>=1.3))break;z=Math.min(1.3,z*(h>sisa?sisa/h*.98:Math.min(1.08,sisa/h)));main.style.zoom=z}
 for(let i=0;i<8&&main.getBoundingClientRect().height>sisa;i++)main.style.zoom=z*=.95}
new MutationObserver(pasLayar).observe(document.getElementById("app"),{childList:true,subtree:true});
addEventListener("resize",()=>{if(document.activeElement?.tagName!=="INPUT")pasLayar()});
document.addEventListener("focusout",()=>setTimeout(pasLayar,300));
pasLayar();
