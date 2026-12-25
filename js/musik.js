// Musik latar asli buatan sendiri (WebAudio), tanpa berkas audio
(()=>{
 const tombol=document.getElementById("bMusik"),KETUK=.27;
 // melodi pentatonik 32 ketuk (0 = jeda) dan bas per 4 ketuk
 const LAGU=[523,0,659,784,880,784,659,0, 587,659,784,0,659,587,523,0, 659,784,880,1047,880,0,784,659, 587,0,659,587,523,0,392,0];
 const BAS=[131,175,196,131,175,220,196,131];
 let ac,induk,jadwal,waktu=0,i=0,nyala=true;
 function nada(f,t,lama,keras,jenis){const o=ac.createOscillator(),g=ac.createGain();o.type=jenis;o.frequency.value=f;
  g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(keras,t+.02);g.gain.exponentialRampToValueAtTime(.001,t+lama);
  o.connect(g).connect(induk);o.start(t);o.stop(t+lama)}
 function isi(){while(waktu<ac.currentTime+.4){const k=i%32;
   if(LAGU[k])nada(LAGU[k],waktu,KETUK*1.6,.5,"triangle");
   if(k%2===0)nada(BAS[k>>2]*(k%4?1.5:1),waktu,KETUK*1.5,.55,"sine");
   if(k%2)nada(2600,waktu,.04,.05,"square"); // ketukan ringan
   waktu+=KETUK;i++}}
 function main(){if(!nyala||document.hidden)return;
  if(!ac){ac=new AudioContext();induk=ac.createGain();induk.gain.value=.09;induk.connect(ac.destination)}
  ac.resume();if(jadwal)return;waktu=ac.currentTime+.1;jadwal=setInterval(isi,100)}
 function henti(){clearInterval(jadwal);jadwal=null;ac?.suspend()}
 tombol.onclick=()=>{nyala=!nyala;tombol.textContent=nyala?"🎵 Musik":"🔕 Musik";tombol.setAttribute("aria-pressed",nyala);nyala?main():henti()};
 // peramban baru mengizinkan suara setelah layar disentuh
 ["pointerdown","keydown"].forEach(e=>addEventListener(e,x=>{if(x.target!==tombol)main()}));
 document.addEventListener("visibilitychange",()=>document.hidden?henti():ac&&main());
})();
