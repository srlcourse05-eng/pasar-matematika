// Seret (mouse/sentuh) atau ketuk; keduanya memanggil aksi(id)
function bisaSeret(el,aksi){
 el.addEventListener("click",e=>{if(e.detail===0)aksi()});
 el.addEventListener("pointerdown",e=>{
  const x=e.clientX,y=e.clientY,zona=document.querySelector("[data-drop]");let g;el.setPointerCapture(e.pointerId);
  const gerak=v=>{if(!g&&Math.hypot(v.clientX-x,v.clientY-y)<8)return;
   if(!g){g=el.cloneNode(true);g.classList.add("hantu");document.body.appendChild(g)}
   g.style.left=v.clientX-45+"px";g.style.top=v.clientY-45+"px";
   zona?.classList.toggle("nyala",!!document.elementFromPoint(v.clientX,v.clientY)?.closest("[data-drop]"))};
  const lepas=v=>{el.removeEventListener("pointermove",gerak);el.removeEventListener("pointerup",lepas);el.removeEventListener("pointercancel",lepas);zona?.classList.remove("nyala");
   if(v.type==="pointercancel"){g?.remove();return}
   if(!g)return aksi();
   if(document.elementFromPoint(v.clientX,v.clientY)?.closest("[data-drop]")){g.remove();aksi()}
   else{g.classList.add("balik");g.style.left=x-45+"px";g.style.top=y-45+"px";setTimeout(()=>g.remove(),300)}};
  el.addEventListener("pointermove",gerak);el.addEventListener("pointerup",lepas);el.addEventListener("pointercancel",lepas)})}
