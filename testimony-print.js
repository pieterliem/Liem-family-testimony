/* Temporary safe PDF export while updated illustrated PDF editions are rebuilt. */
(()=> {
 const css=document.createElement('style');
 css.textContent='@media print{.journey-ui,nav,footer,details,button,.pdf-download,.journey-menu,.story-map,.journey-now-playing{display:none!important}body{max-width:none!important;margin:0!important}section,article{display:block!important}figure{break-inside:avoid}img{max-width:100%;height:auto}}';
 document.head.append(css);
 window.saveTestimonyPrint=async button=>{
  button.disabled=true;
  try {
   const imgs=[...document.querySelectorAll('figure img')];
   imgs.forEach(img=>{img.loading='eager'});
   await Promise.race([Promise.allSettled(imgs.map(img=>img.decode())),new Promise(resolve=>setTimeout(resolve,12000))]);
   window.print();
  } finally {button.disabled=false;}
 };
})();
