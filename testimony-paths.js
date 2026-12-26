/* Runs after the shared scripts, on every language page.
   1) A link such as id.html#ch6 opens at the chapter, even while pictures load.
   2) Previous / next chapter buttons (en.html has its own in the HTML).
   3) English only: the business link sits on its own line below the faith links. */
(()=>{'use strict';
let moved=false;
for(const e of ['wheel','touchstart','keydown','pointerdown'])addEventListener(e,()=>{moved=true},{once:true,passive:true});
function go(){
  const m=/^#ch?(\d+)$/.exec(location.hash);
  if(moved||!m)return;
  const h=document.getElementById('ch'+m[1]);
  if(h&&Math.abs(h.getBoundingClientRect().top-65)>40)h.scrollIntoView({behavior:'instant',block:'start'});
}
function tidy(){
  if(document.documentElement.lang!=='en')return;
  const f=document.querySelector('footer.feature-footer,nav.journey-footer'),d=f&&f.querySelector('a[href*="dominionnumismatics"]');
  if(!d)return;
  (d.closest('article')||d).remove();
  const p=document.createElement('p');p.className='journey-ui';p.style.cssText='text-align:center;font:15px/1.6 system-ui,sans-serif';
  p.innerHTML='Pieter’s work: <a href="https://dominionnumismatics.com/">Dominion Numismatics</a>';f.after(p);
}
const T={ar:['السابق','الفصل التالي'],yue:['上一章','下一章'],nl:['Vorige','Volgend hoofdstuk'],fa:['قبلی','فصل بعدی'],fr:['Précédent','Chapitre suivant'],de:['Zurück','Nächstes Kapitel'],hi:['पिछला','अगला अध्याय'],id:['Sebelumnya','Bab berikutnya'],ja:['前の章','次の章'],kk:['Алдыңғы','Келесі тарау'],km:['មុន','ជំពូកបន្ទាប់'],ko:['이전','다음 장'],ml:['മുമ്പത്തേത്','അടുത്ത അധ്യായം'],zh:['上一章','下一章'],pt:['Anterior','Próximo capítulo'],ru:['Назад','Следующая глава'],sk:['Predchádzajúca','Ďalšia kapitola'],es:['Anterior','Siguiente capítulo'],th:['ก่อนหน้า','บทถัดไป'],ur:['پچھلا','اگلا باب'],vi:['Trước','Chương tiếp theo']};
function chapters(){
  const t=T[(location.pathname.split('/').pop()||'').replace(/\.html$/,'')];
  if(!t||document.querySelector('.chapter-nav'))return;
  const hs=[...document.querySelectorAll('h2[id]')].filter(h=>/^ch\d+$/.test(h.id));
  if(hs.length<2)return;
  const rtl=document.documentElement.dir==='rtl'||document.body.dir==='rtl',back=rtl?'→ ':'← ',on=rtl?' ←':' →';
  const toc=document.querySelector('#contents,#toc'),tocText=toc&&(toc.querySelector('summary,h2')||{}).textContent;
  const title=h=>h.textContent.trim().replace(/^[\p{Nd}]+\s*[.．、。۔]?\s*/u,'');
  const link=(cls,h,small)=>{const a=document.createElement('a'),s=document.createElement('small');a.className=cls;a.href='#'+h.id;s.textContent=small;a.append(s,title(h));return a};
  hs.forEach((h,i)=>{
    const n=document.createElement('nav');n.className='chapter-nav journey-ui';n.setAttribute('aria-label',title(h));
    if(i)n.append(link('prev',hs[i-1],back+t[0]));
    if(hs[i+1])n.append(link('next',hs[i+1],t[1]+on));
    if(toc&&tocText){const a=document.createElement('a');a.className='all';a.href='#'+toc.id;a.textContent=tocText.trim();n.append(a)}
    const box=h.parentElement;
    if(box.tagName==='SECTION'){
      const old=[...box.children].reverse().find(e=>e.tagName==='P'&&e.children.length===1&&e.querySelector('a[href="#contents"],a[href="#toc"]'));
      if(old&&toc)old.replaceWith(n);else box.append(n);
    }else{
      /* older flat pages: headings and paragraphs side by side */
      let e=h;const parts=[h];
      for(let b=h.previousElementSibling;b&&b.classList.contains('journey-ui')&&!b.classList.contains('chapter-nav')&&b.matches('.journey-chapter-banner,.journey-next');b=b.previousElementSibling)parts.push(b);
      while(e.nextElementSibling&&!e.nextElementSibling.matches('h2[id^="ch"],.journey-next,.journey-chapter-banner,footer,.journey-footer,.journey-writeback,script,style,dialog,.journey-progress')){e=e.nextElementSibling;parts.push(e)}
      for(const x of parts)x.classList.add('chapter-flow');
      n.classList.add('chapter-flow');
      if(e.tagName==='P'&&e.children.length===1&&e.querySelector('a[href="#contents"]')&&toc)e.replaceWith(n);else e.after(n);
    }
  });
}
document.addEventListener('DOMContentLoaded',()=>{chapters();for(const t of [50,400,1000,2000,3500])setTimeout(go,t)});
addEventListener('load',()=>{setTimeout(go,100);setTimeout(tidy,300)});
})();
