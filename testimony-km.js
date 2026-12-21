'use strict';
(() => {
  const headings=[...document.querySelectorAll('section > h2[id]')];
  const select=document.getElementById('km-chapter');
  for(const h of headings){const o=new Option(h.textContent,h.id);select.add(o);}
  const status=document.getElementById('km-audio-status');
  const syn=window.speechSynthesis;
  const msg='ឧបករណ៍នេះមិនមានសំឡេងអានភាសាខ្មែរទេ។ អ្នកអាចបន្ថែមសំឡេងខ្មែរក្នុងការកំណត់ឧបករណ៍ បើមាន។';
  let ticket=0;
  const stop=()=>{ticket++;if(syn)syn.cancel();status.textContent='';};
  document.getElementById('km-play').onclick=()=>{
    stop();
    const voice=syn?.getVoices().find(v=>/^km(?:-|_|$)/i.test(v.lang));
    if(!voice){status.textContent=msg;return;}
    const h=document.getElementById(select.value);
    const list=[h,...h.parentElement.querySelectorAll(':scope > p:not(:has(a[href="#contents"]))')].map(e=>e.textContent.trim()).filter(Boolean);
    const id=ticket;
    function advance(){
      if(id!==ticket)return;
      const text=list.shift();
      if(!text){status.textContent='អានចប់ជំពូក';return;}
      const utterance=new SpeechSynthesisUtterance(text);
      utterance.lang='km-KH';utterance.voice=voice;utterance.onend=advance;
      utterance.onerror=()=>{if(id===ticket)status.textContent='មិនអាចអានបាន។ សូមសាកល្បងម្តងទៀត។';};
      syn.speak(utterance);
    }
    status.textContent='កំពុងអាន…';advance();
  };
  document.getElementById('km-pause').onclick=()=>{if(syn)(syn.paused?syn.resume():syn.pause());};
  document.getElementById('km-stop').onclick=stop;
  window.addEventListener('pagehide',stop);
  // Do not make a request on a hidden prerender or store per-person details.
  let counted=false;
  async function count(){
    if(counted||document.visibilityState!=='visible')return;
    counted=true;document.removeEventListener('visibilitychange',count);
    const optOut=navigator.globalPrivacyControl===true||navigator.doNotTrack==='1';
    try{
      const r=await fetch('https://liem-testimony-views.furryparrot5.chatgpt.site/api/views/km',{
        method:optOut?'GET':'POST',headers:optOut?{}:{'X-Testimony-View':'1'},credentials:'omit',referrerPolicy:'no-referrer',cache:'no-store'
      });
      if(!r.ok)return;
      const d=await r.json();
      if(d.language==='km'&&Number.isSafeInteger(d.total)&&d.total>=0)document.getElementById('km-views').textContent='ចំនួនដងដែលបានមើលទំព័រ៖ '+new Intl.NumberFormat('km').format(d.total);
    }catch{}
  }
  document.addEventListener('visibilitychange',count);count();
})();
