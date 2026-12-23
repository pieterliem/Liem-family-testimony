'use strict';
(() => {
  const headings=[...document.querySelectorAll('section > h2[id]')];
  const select=document.getElementById('sk-chapter');
  for(const h of headings){const o=new Option(h.textContent,h.id);select.add(o);}
  const status=document.getElementById('sk-audio-status');
  const syn=window.speechSynthesis;
  const msg='Toto zariadenie nemá slovenský hlas. Ak je k dispozícii, môžeš ho pridať v nastaveniach zariadenia.';
  let ticket=0;
  const stop=()=>{ticket++;if(syn)syn.cancel();status.textContent='';};
  document.getElementById('sk-play').onclick=()=>{
    stop();
    const voice=syn?.getVoices().find(v=>/^sk(?:-|_|$)/i.test(v.lang));
    if(!voice){status.textContent=msg;return;}
    const h=document.getElementById(select.value);
    const list=[h,...h.parentElement.querySelectorAll(':scope > p:not(:has(a[href="#contents"]))')].map(e=>e.textContent.trim()).filter(Boolean);
    const id=ticket;
    function advance(){
      if(id!==ticket)return;
      const text=list.shift();
      if(!text){status.textContent='Kapitola dočítaná.';return;}
      const utterance=new SpeechSynthesisUtterance(text);
      utterance.lang='sk-KH';utterance.voice=voice;utterance.onend=advance;
      utterance.onerror=()=>{if(id===ticket)status.textContent='Čítanie sa nepodarilo. Skús to znova.';};
      syn.speak(utterance);
    }
    status.textContent='Čítam…';advance();
  };
  document.getElementById('sk-pause').onclick=()=>{if(syn)(syn.paused?syn.resume():syn.pause());};
  document.getElementById('sk-stop').onclick=stop;
  window.addEventListener('pagehide',stop);
  // Do not make a request on a hidden prerender or store per-person details.
  let counted=false;
  async function count(){
    if(counted||document.visibilityState!=='visible')return;
    counted=true;document.removeEventListener('visibilitychange',count);
    const optOut=navigator.globalPrivacyControl===true||navigator.doNotTrack==='1';
    try{
      const r=await fetch('https://liem-testimony-views.furryparrot5.chatgpt.site/api/views/sk',{
        method:optOut?'GET':'POST',headers:optOut?{}:{'X-Testimony-View':'1'},credentials:'omit',referrerPolicy:'no-referrer',cache:'no-store'
      });
      if(!r.ok)return;
      const d=await r.json();
      if(d.language==='sk'&&Number.isSafeInteger(d.total)&&d.total>=0)document.getElementById('sk-views').textContent='Počet zobrazení: '+new Intl.NumberFormat('sk').format(d.total);
    }catch{}
  }
  document.addEventListener('visibilitychange',count);count();
})();
