const Skor={total:0,selesai:0,bintang:0,materi:new Set(),
 reset(){this.total=this.selesai=this.bintang=0;this.materi=new Set()},
 tambah(salah,petunjuk,materi){const p=petunjuk?60:salah?80:100;this.total+=p;this.selesai++;this.bintang+=p===100?3:p===80?2:1;this.materi.add(materi);return p}};
