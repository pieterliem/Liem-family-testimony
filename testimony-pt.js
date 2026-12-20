document.addEventListener('DOMContentLoaded',()=>{
  const labels={Home:'Início',Contents:'Sumário','Toggle dark mode':'Alternar modo escuro','Toggle larger text':'Aumentar ou reduzir o texto','Resume reading':'Continuar a leitura',Language:'Idioma','Illustrated chapters':'Capítulos ilustrados','Search testimony':'Buscar no testemunho','Share chapter':'Compartilhar capítulo','External links':'Links relacionados',Close:'Fechar','Image viewer':'Visualizador de imagens'};
  for(const e of document.querySelectorAll('[aria-label],[title]'))for(const k of ['aria-label','title']){
    const v=e.getAttribute(k);if(labels[v])e.setAttribute(k,labels[v]);
  }
  const names=['Jeremias 29:11','Atos 5:15','Salmos 127:1','Romanos 8:28','Marcos 4:35–5:20','Mateus 15:21–28'];
  document.querySelectorAll('.journey-bible a[lang=en]').forEach((a,i)=>{
    if(names[i]){a.textContent=names[i];a.removeAttribute('lang');a.href=a.href.replace('/bible/111/','/pt/bible/129/').replace(/\.NIV$/,'');}
  });
});
