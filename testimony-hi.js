document.addEventListener('DOMContentLoaded',()=>{
 const labels={'Home':'मुखपृष्ठ','Contents':'विषय-सूची','Toggle dark mode':'गहरा रंग चुनें','Toggle larger text':'अक्षरों का आकार बदलें','Resume reading':'जहाँ छोड़ा था वहाँ से पढ़ें','Language':'भाषा','Illustrated chapters':'चित्रों वाले अध्याय','Search testimony':'कहानी में खोजें','Share chapter':'अध्याय साझा करें','External links':'और जानें','Close':'बंद करें','Image viewer':'चित्र देखें'};
 for(const el of document.querySelectorAll('[aria-label],[title]'))for(const k of ['aria-label','title']){const v=el.getAttribute(k);if(labels[v])el.setAttribute(k,labels[v]);}
 const p=document.querySelector('.journey-bible');if(p){p.querySelector('summary').textContent='बाइबल के संदर्भ';const names=['यिर्मयाह 29:11','प्रेरितों के काम 5:15','भजन संहिता 127:1','रोमियों 8:28','मरकुस 4:35–5:20','मत्ती 15:21–28'];p.querySelectorAll('a[lang=en]').forEach((a,i)=>{a.textContent=names[i]||a.textContent;});}
});
