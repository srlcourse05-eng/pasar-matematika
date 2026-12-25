const GAS_URL=""; // tempel URL Web App GAS (…/exec) di sini
function jsonp(params){return new Promise((ok,gagal)=>{
 if(!GAS_URL)return gagal();
 const cb="cb_"+Date.now()+Math.floor(Math.random()*1000),s=document.createElement("script");
 const bersih=()=>{clearTimeout(t);delete window[cb];s.remove()};
 const t=setTimeout(()=>{bersih();window[cb]=()=>{};gagal()},6000);
 window[cb]=r=>{bersih();r&&r.ok?ok(r.data):gagal()};
 s.onerror=()=>{bersih();gagal()};
 s.src=GAS_URL+"?"+new URLSearchParams({...params,callback:cb});document.body.appendChild(s)})}
async function ambilBank(kelas){
 try{const [misi,brg]=await Promise.all([jsonp({action:"misi",kelas}),jsonp({action:"barang"})]);
  brg.forEach(b=>{const x=BARANG.find(y=>y[0]===b.ID);if(x&&b.Harga>0&&b.Berat>0){x[3]=+b.Harga;x[4]=+b.Berat}});
  const d=misi.map(m=>JSON.parse(m.DataJSON));return d}
 catch(e){return []}}
