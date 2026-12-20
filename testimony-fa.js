document.addEventListener('DOMContentLoaded',()=>{
  const labels={Home:'خانه',Contents:'فهرست فصل‌ها','Toggle dark mode':'تغییر حالت تاریک','Toggle larger text':'تغییر اندازهٔ متن','Resume reading':'ادامهٔ خواندن',Language:'زبان','Illustrated chapters':'فصل‌ها به روایت تصویر','Search testimony':'جست‌وجو در داستان','Share chapter':'هم‌رسانی این فصل','External links':'پیوندهای مرتبط',Close:'بستن','Image viewer':'نمایش تصویر'};
  for(const e of document.querySelectorAll('[aria-label],[title]'))for(const k of ['aria-label','title']){
    const v=e.getAttribute(k);if(labels[v])e.setAttribute(k,labels[v]);
  }
  const names=['ارمیا ۲۹:۱۱','اعمال رسولان ۵:۱۵','مزامیر ۱۲۷:۱','رومیان ۸:۲۸','مرقس ۴:۳۵ تا ۵:۲۰','متی ۱۵:۲۱–۲۸'];
  document.querySelectorAll('.journey-bible a[lang=en]').forEach((a,i)=>{
    if(names[i]){a.textContent=names[i];a.removeAttribute('lang');a.href=a.href.replace('/bible/111/','/fa/bible/118/').replace(/\.NIV$/,'');}
  });
});
