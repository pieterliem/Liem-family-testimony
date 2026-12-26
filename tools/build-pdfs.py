"""Rebuild the downloadable illustrated PDFs in pdf/ from the language pages.

Needs: python3 with weasyprint and beautifulsoup4+lxml, ImageMagick (convert),
and the Noto fonts (fonts-noto-core, fonts-noto-extra, fonts-noto-cjk).
Cover replacement also needs PyMuPDF and reportlab.
Usage (from the repository root):  python3 tools/build-pdfs.py [lang ...]
The pictures are only resized into a temporary folder; img/ is never changed.
"""
import sys, os, re, html, glob, subprocess, tempfile
from bs4 import BeautifulSoup
from weasyprint import HTML
SITE=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT=os.path.join(SITE,'pdf')
IMG=tempfile.mkdtemp(prefix='testimony-pdf-img-')
LANGS='en id fr es nl ru kk yue zh ml th ko vi ar ur'.split()
SKIP_ANC={'nav','details','footer','figure','blockquote','ul','ol','p','button','script','style','li','table'}
def extract(lang):
    s=BeautifulSoup(open(os.path.join(SITE,f'{lang}.html'),encoding='utf-8'),'lxml')
    root=s.body.find('main') or s.body
    title=s.find('h1').get_text(' ',strip=True)
    btns=[b.get_text(strip=True) for b in s.select('.pdf-download')]
    items=[]
    for e in root.find_all(['h2','h3','h4','p','figure','blockquote','ul','ol','table','hr']):
        if any(a.name in SKIP_ANC for a in e.parents): continue
        if any('journey-ui' in (a.get('class') or []) for a in e.parents): continue  # story map and chapter summaries stay web-only
        if e.name=='p' and not e.get_text(strip=True): continue
        if e.name=='p' and e.find('a',href='#contents') and len(e.get_text(strip=True))<40: continue
        items.append(e)
    return s,title,btns,items
FONTS={
 'ar':'"Noto Naskh Arabic","Noto Serif",serif','ur':'"Noto Nastaliq Urdu","Noto Naskh Arabic","Noto Serif",serif',
 'ml':'"Noto Serif Malayalam","Noto Serif",serif','th':'"Noto Serif Thai","Noto Serif",serif',
 'ko':'"Noto Serif CJK KR","Noto Serif",serif','yue':'"Noto Serif CJK HK","Noto Serif CJK TC","Noto Serif",serif','zh':'"Noto Serif CJK SC","Noto Serif",serif',
}
LH={'ur':2.2,'th':1.8,'ml':1.8,'ar':1.9,'ko':1.8,'yue':1.8,'zh':1.8}
COVER='Testimony_CH11_Lonnie_Jeremiah_29_11_Beach_APPROVED'
def img(src):
    base=os.path.splitext(os.path.basename(src))[0]
    p=f'{IMG}/{base}.jpg'
    assert os.path.exists(p), src
    return 'file://'+p
def build(lang):
    s,title,btns,items=extract(lang)
    rtl = s.html.get('dir')=='rtl'
    tocel=s.select_one('#contents summary') or s.select_one('#contents h2')
    toch=tocel.get_text(' ',strip=True) if tocel else ''
    font=FONTS.get(lang,'"Noto Serif",serif'); lh=LH.get(lang,1.6)
    body=[]; chapters=[]; epi=[]; started=False; n=0
    for e in items:
        if e.name=='h2':
            started=True; n+=1; cid=f'chap{n}'
            t=e.get_text(' ',strip=True); chapters.append((cid,t))
            if n>1: body.append('</section>')
            body.append(f'<section class="chapter"><h2 id="{cid}">{html.escape(t)}</h2>')
            continue
        if not started:
            epi.append(e.get_text(' ',strip=True)); continue
        if e.name=='figure':
            im=e.find('img'); cap=e.find('figcaption')
            alt=html.escape(im.get('alt',''),quote=True)
            c=f'<figcaption>{html.escape(cap.get_text(" ",strip=True))}</figcaption>' if cap else ''
            body.append(f'<figure><img src="{img(im["src"])}" alt="{alt}">{c}</figure>')
            continue
        # strip links/scripts, keep inline formatting
        for a in e.find_all('a'): a.unwrap()
        for x in e.find_all(['button','script','img']): x.decompose()
        for x in e.find_all(True):
            x.attrs={k:v for k,v in x.attrs.items() if k in ('lang','dir')}
        e.attrs={k:v for k,v in e.attrs.items() if k in ('lang','dir')}
        body.append(str(e))
    body.append('</section>')
    toc=''.join(f'<li><a href="#{c}"><span class="t">{html.escape(t)}</span></a></li>' for c,t in chapters)
    css=f'''
@page {{ size:A5; margin:16mm 15mm 18mm;
  @bottom-center {{ content:counter(page); font:9pt {font}; color:#7a6237 }}
  @top-center {{ content:string(booktitle); font:8pt {font}; color:#9a8461 }} }}
@page cover {{ margin:0; @bottom-center{{content:none}} @top-center{{content:none}} }}
@page front {{ @bottom-center{{content:none}} @top-center{{content:none}} }}
html {{ font-family:{font}; font-size:10.5pt; line-height:{lh}; color:#29251f; }}
.cover {{ page:cover; height:210mm; position:relative; background:#1d2622; color:#fff4de; text-align:center; }}
.cover img {{ width:148mm; height:118mm; object-fit:cover; display:block }}
.cover h1 {{ string-set:booktitle content(); font-size:24pt; line-height:1.35; margin:12mm 12mm 5mm; color:#f1d9a6 }}
.cover .epi {{ margin:0 16mm; font-size:10pt; font-style:{'normal' if lang in ('ar','ur','yue','zh','ko','th','ml') else 'italic'}; line-height:{max(lh,1.5)} }}
.cover .by {{ margin-top:7mm; font-size:11pt; letter-spacing:.06em; color:#d5af69 }}
.toc {{ page:front; break-before:page }}
.toc h2 {{ font-size:16pt; margin:0 0 6mm; color:#4a3a1f }}
.toc ol {{ list-style:none; padding:0; margin:0 }}
.toc li {{ margin:0 0 2.2mm; font-size:10pt; line-height:1.4 }}
.toc a {{ color:inherit; text-decoration:none }}
.toc a::after {{ content:leader('. ') target-counter(attr(href), page); color:#7a6237 }}
section.chapter {{ break-before:page }}
h2 {{ font-size:16pt; line-height:1.35; color:#4a3a1f; margin:4mm 0 7mm; padding-bottom:3mm; border-bottom:1px solid #c9ad79 }}
p {{ margin:0 0 3mm; text-align:{'justify' if lang in ('en','id','fr','es','nl','ru','kk','vi','yue','zh') else 'start'}{'; word-break:keep-all' if lang=='ko' else ''}; hyphens:auto; orphans:2; widows:2 }}
blockquote {{ margin:3mm 6mm; font-style:italic }}
figure {{ margin:5mm 0; break-inside:avoid; text-align:center }}
figure img {{ max-width:100%; max-height:120mm; border-radius:2mm }}
figcaption {{ font-size:8.5pt; line-height:1.4; color:#6d5a3a; margin-top:2mm }}
'''
    doc=f'''<!doctype html><html lang="{s.html.get('lang',lang)}" dir="{'rtl' if rtl else 'ltr'}"><head><meta charset="utf-8"><meta name="author" content="Pieter Liem"><title>{html.escape(title)}</title><style>{css}</style></head><body>
<div class="cover"><img src="{img(COVER)}" alt=""><h1>{html.escape(title)}</h1><div class="epi">{html.escape(' '.join(epi))}</div><div class="by">Pieter Liem</div></div>
<nav class="toc"><h2>{html.escape(toch)}</h2><ol>{toc}</ol></nav>
{''.join(body)}</body></html>'''
    HTML(string=doc, base_url=IMG).write_pdf(f'{OUT}/Liem-Family-Testimony-{lang}.pdf')

if __name__=='__main__':
    os.makedirs(OUT,exist_ok=True)
    for f in sorted(glob.glob(os.path.join(SITE,'img','*'))):
        if not os.path.isfile(f): continue  # img/share/ holds the link-preview pictures
        base=os.path.splitext(os.path.basename(f))[0]
        subprocess.run(['convert',f,'-resize','860x860>','-strip','-sampling-factor','4:2:0','-quality','70',os.path.join(IMG,base+'.jpg')],check=True)
    chosen = sys.argv[1:] or LANGS
    for l in chosen:
        build(l); print(l,'done',flush=True)
    subprocess.run([sys.executable, os.path.join(SITE, 'tools', 'update-book-covers.py'), *chosen], check=True)
