(() => {
'use strict';
const labels={en:'Page views',ar:'مشاهدات الصفحة',yue:'瀏覽次數',zh:'浏览次数',nl:'Paginaweergaven',fr:'Vues de la page',de:'Seitenaufrufe',hi:'पेज कितनी बार देखा गया',id:'Tayangan halaman',ja:'ページ閲覧数',fa:'بازدیدهای صفحه',pt:'Visualizações da página',kk:'Бет қаралымдары',ko:'페이지 조회수',ml:'പേജ് കാഴ്ചകൾ',ru:'Просмотры страницы',es:'Visitas a la página',th:'จำนวนการเปิดหน้า',ur:'صفحے کے ملاحظات',vi:'Lượt xem trang'};
const lang=location.pathname.split('/').pop().replace(/\.html$/,'');
if(!Object.hasOwn(labels,lang))return;
const origin='https://liem-testimony-views.furryparrot5.chatgpt.site';
let started=false;
async function show(){
 if(started||document.visibilityState!=='visible')return;
 started=true;document.removeEventListener('visibilitychange',show);
 try{
  const optedOut=navigator.globalPrivacyControl===true||navigator.doNotTrack==='1';
  const res=await fetch(origin+'/api/views/'+lang,{
   method:optedOut?'GET':'POST',
   headers:optedOut?{}:{'X-Testimony-View':'1'},
   credentials:'omit',referrerPolicy:'no-referrer',cache:'no-store',
  });
  if(!res.ok)return;
  const payload=await res.json();
  if(payload.language!==lang||!Number.isSafeInteger(payload.total)||payload.total<0)return;
  const out=document.createElement('p');
  out.className='testimony-page-views journey-ui';
  const local=document.documentElement.lang||lang;
  out.textContent=labels[lang]+': '+new Intl.NumberFormat(local).format(payload.total);
  out.style.cssText='font:0.85rem system-ui,sans-serif;text-align:center;opacity:.78;margin:1rem 0';
  document.body.append(out);
 }catch{/* Never show a fake zero on network errors. */}
}
document.addEventListener('visibilitychange',show);
show();
})();
