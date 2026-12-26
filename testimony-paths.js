/* Runs after the shared scripts. 1) A link such as en.html#ch6 opens at the chapter, even while pictures load.
   2) The business link sits on its own line below the faith links. */
(()=>{'use strict';
let moved=false;
for(const e of ['wheel','touchstart','keydown','pointerdown'])addEventListener(e,()=>{moved=true},{once:true,passive:true});
function go(){
  if(moved||!/^#ch\d+$/.test(location.hash))return;
  const h=document.getElementById(location.hash.slice(1));
  if(h&&Math.abs(h.getBoundingClientRect().top-65)>40)h.scrollIntoView({behavior:'instant',block:'start'});
}
function tidy(){
  const f=document.querySelector('footer.feature-footer,nav.journey-footer'),d=f&&f.querySelector('a[href*="dominionnumismatics"]');
  if(!d)return;
  (d.closest('article')||d).remove();
  const p=document.createElement('p');p.className='journey-ui';p.style.cssText='text-align:center;font:15px/1.6 system-ui,sans-serif';
  p.innerHTML='Pieter’s work: <a href="https://dominionnumismatics.com/">Dominion Numismatics</a>';f.after(p);
}
document.addEventListener('DOMContentLoaded',()=>{for(const t of [50,400,1000,2000,3500])setTimeout(go,t)});
addEventListener('load',()=>{setTimeout(go,100);setTimeout(tidy,300)});
})();
