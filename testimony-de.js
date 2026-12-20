document.addEventListener('DOMContentLoaded',()=>{
 const labels={'Home':'Startseite','Contents':'Inhaltsverzeichnis','Toggle dark mode':'Dunkelmodus umschalten','Toggle larger text':'Schriftgröße ändern','Resume reading':'Weiterlesen','Language':'Sprache','Illustrated chapters':'Illustrierte Kapitel','Search testimony':'Im Zeugnis suchen','Share chapter':'Kapitel teilen','External links':'Weiterführende Links','Menu':'Menü','Close menu':'Menü schließen','Close':'Schließen','Previous image':'Vorheriges Bild','Next image':'Nächstes Bild','Open image':'Bild öffnen','Image viewer':'Bildansicht','Downloads':'Downloads'};
 for(const el of document.querySelectorAll('[aria-label],[title]'))for(const k of ['aria-label','title']){const v=el.getAttribute(k);if(labels[v])el.setAttribute(k,labels[v]);}
 for(const el of document.querySelectorAll('.journey-footer'))el.remove();
 const bibleNames=['Jeremia 29,11','Apostelgeschichte 5,15','Psalm 127,1','Römer 8,28','Markus 4,35–5,20','Matthäus 15,21–28'];
 const panel=document.querySelector('.journey-bible');if(panel){panel.querySelector('summary').textContent='Bibelstellen';[...panel.querySelectorAll('a[lang=en]')].forEach((a,i)=>{a.lang='de';a.textContent=bibleNames[i];a.href=a.href.replace('/111/','/73/').replace(/\.NIV$/,'.LUT');});}
});
