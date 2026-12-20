document.addEventListener('DOMContentLoaded',()=>{
 const labels={Home:'ホーム',Contents:'目次','Toggle dark mode':'ダークモードの切り替え','Toggle larger text':'文字サイズの切り替え','Resume reading':'続きから読む',Language:'言語','Illustrated chapters':'挿絵で見る各章','Search testimony':'本文を検索','Share chapter':'この章を共有','External links':'関連リンク',Close:'閉じる','Image viewer':'画像表示'};
 for(const e of document.querySelectorAll('[aria-label],[title]'))for(const k of ['aria-label','title']){const v=e.getAttribute(k);if(labels[v])e.setAttribute(k,labels[v]);}
 const p=document.querySelector('.journey-bible');if(p){p.querySelector('summary').textContent='聖書箇所';const names=['エレミヤ書29:11','使徒の働き5:15','詩篇127:1','ローマ人への手紙8:28','マルコの福音書4:35–5:20','マタイの福音書15:21–28'];p.querySelectorAll('a[lang=en]').forEach((a,i)=>{a.textContent=names[i]||a.textContent;});}
});
