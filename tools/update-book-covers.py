"""Replace the illustrated PDF's front cover and append a language-specific back cover.
Uses the original JPEG streams (no generative changes) and preserves all interior
pages, page numbering and existing bookmarks. Can be run after build-pdfs.py.
"""
from pathlib import Path
import re,html,sys
import fitz
from reportlab.graphics.barcode.qr import QrCodeWidget

SITE=Path(__file__).resolve().parents[1]
IMG=SITE/'img'/'covers'
OUT=SITE/'pdf'
BASE='https://pieterliem.github.io/Liem-family-testimony/'
DARK=(25/255,43/255,36/255); GOLD=(200/255,165/255,102/255); CREAM=(250/255,239/255,216/255)
NOTO=Path('/usr/share/fonts/truetype/noto')
ARCHIVE=fitz.Archive(str(NOTO))
FONT={'ar':'NotoNaskhArabic-Regular.ttf','fa':'NotoNaskhArabic-Regular.ttf','ur':'NotoNaskhArabic-Regular.ttf',
'km':'NotoSerifKhmer-Regular.ttf','hi':'NotoSerifDevanagari-Regular.ttf','ml':'NotoSerifMalayalam-Regular.ttf','th':'NotoSerifThai-Regular.ttf'}
LABEL={'en':'Read the testimony online','ar':'اقرأ الشهادة على الإنترنت','yue':'網上閱讀見證','nl':'Lees het getuigenis online',
'fa':'شهادت را آنلاین بخوانید','fr':'Lire le témoignage en ligne','de':'Das Zeugnis online lesen','hi':'गवाही ऑनलाइन पढ़ें',
'id':'Baca kesaksian secara online','ja':'証しをオンラインで読む','kk':'Куәлікті онлайн оқыңыз','km':'អានទីបន្ទាល់តាមអ៊ីនធឺណិត',
'ko':'온라인으로 간증 읽기','ml':'സാക്ഷ്യം ഓൺലൈനിൽ വായിക്കുക','zh':'在线阅读见证','pt':'Leia o testemunho online',
'ru':'Читайте свидетельство онлайн','sk':'Prečítajte si svedectvo online','es':'Lee el testimonio en línea',
'th':'อ่านคำพยานออนไลน์','ur':'گواہی آن لائن پڑھیں','vi':'Đọc lời chứng trực tuyến'}

def html_font(lang):
    if lang in ('ja','ko','zh','yue'):
        return '', 'sans-serif'
    font=FONT.get(lang,'NotoSerif-Regular.ttf')
    return '@font-face {font-family: Cover; src: url("'+font+'");}', 'Cover'

def centered_text(page, rect, value, lang, size, color='#f9eed8', align='center'):
    face,name=html_font(lang)
    direction='rtl' if lang in ('ar','fa','ur') else 'ltr'
    code={'zh':'zh-CN','yue':'zh-HK'}.get(lang,lang)
    css=face+f'body {{margin:0; padding:0; font-family:{name},serif; font-size:{size}pt; line-height:1.38; color:{color}; text-align:{align}}} p {{margin:0; padding:0; text-align:{align}}}'
    text=f'<body lang="{code}" dir="{direction}"><p>{html.escape(value)}</p></body>'
    extra,scale=page.insert_htmlbox(rect,text,css=css,archive=ARCHIVE,scale_low=0.66)
    if extra<0: raise ValueError((lang,value,'text does not fit'))
    return extra,scale

def imgdoc(path,w,h):
    d=fitz.open()
    p=d.new_page(width=w,height=h);p.insert_image(p.rect,filename=str(path))
    return d

def front(lang,W,H,title,photos):
    d=fitz.open();p=d.new_page(width=W,height=H);p.draw_rect(p.rect,color=None,fill=DARK)
    m=18; g=3; width=W-2*m; photoh=(width-g)/(0.75+945/1680); familyw=photoh*.75
    top=27; end=top+photoh
    p.draw_rect(fitz.Rect(m-2,top-2,W-m+2,end+2),color=None,fill=GOLD)
    p.show_pdf_page(fitz.Rect(m,top,m+familyw,end),photos[0],0,clip=photos[0][0].rect,keep_proportion=True)
    p.show_pdf_page(fitz.Rect(m+familyw+g,top,W-m,end),photos[1],0,
                    clip=fitz.Rect(0,184,945,1864),keep_proportion=True)
    p.draw_line(fitz.Point(W/2-27,end+26),fitz.Point(W/2+27,end+26),color=GOLD,width=1)
    centered_text(p,fitz.Rect(30,end+43,W-30,H-110),title,lang,25)
    p.insert_textbox(fitz.Rect(30,H-91,W-30,H-50),'Pieter Liem',fontname='tiro',fontsize=15,color=GOLD,align=1)
    p.draw_line(fitz.Point(W/2-27,H-34),fitz.Point(W/2+27,H-34),color=GOLD,width=.75)
    return d

def qr(page,url,x,y,size):
    widget=QrCodeWidget(url);widget.qr.make()
    matrix=widget.qr.modules; n=len(matrix); step=size/(n+8)
    page.draw_rect(fitz.Rect(x,y,x+size,y+size),color=None,fill=(1,1,1))
    shape=page.new_shape()
    for i,row in enumerate(matrix):
        for j,on in enumerate(row):
            if on: shape.draw_rect(fitz.Rect(x+(j+4)*step,y+(i+4)*step,x+(j+5)*step,y+(i+5)*step))
    shape.finish(color=None,fill=(0,0,0));shape.commit()

def back(lang,W,H,photo):
    d=fitz.open();p=d.new_page(width=W,height=H);p.draw_rect(p.rect,color=None,fill=DARK)
    top=25; h=378; w=h*.75; x=(W-w)/2
    p.draw_rect(fitz.Rect(x-2,top-2,x+w+2,top+h+2),color=None,fill=GOLD)
    p.show_pdf_page(fitz.Rect(x,top,x+w,top+h),photo,0)
    p.draw_line(fitz.Point(28,top+h+24),fitz.Point(W-28,top+h+24),color=GOLD,width=.8)
    url=BASE+lang+'.html'; size=104
    qr(p,url,29,top+h+42,size)
    centered_text(p,fitz.Rect(150,top+h+47,W-29,top+h+98),LABEL[lang],lang,14,align='left')
    p.insert_textbox(fitz.Rect(150,top+h+106,W-29,top+h+140),'pieterliem.github.io/\nLiem-family-testimony/'+lang+'.html',
                     fontname='helv',fontsize=8.9,color=CREAM,align=0)
    p.insert_link({'kind':fitz.LINK_URI,'from':fitz.Rect(27,top+h+40,W-25,top+h+145),'uri':url})
    return d

def main():
    photos=[imgdoc(IMG/'family.jpg',1536,2048),imgdoc(IMG/'beach.jpg',945,2048),imgdoc(IMG/'harbour.jpg',960,1280)]
    for path in sorted(OUT.glob('Liem-Family-Testimony-*.pdf')):
        lang=path.stem.rsplit('-',1)[1]
        if sys.argv[1:] and lang not in sys.argv[1:]:continue
        url=BASE+lang+'.html'
        d=fitz.open(path)
        if any(link.get('uri')==url for link in d[-1].get_links()):
            print(lang,'already updated');continue
        text=(SITE/(lang+'.html')).read_text(); title=html.unescape(re.search(r'<h1[^>]*>(.*?)</h1>',text,re.S).group(1))
        title=re.sub(r'<[^>]+>','',title)
        old_count=len(d); old_toc=d.get_toc(); W,H=d[0].rect.width,d[0].rect.height
        first=front(lang,W,H,title,photos); last=back(lang,W,H,photos[2])
        # Keep the original cover page object (bookmarks and internal links point to it)
        # and substitute only its content stream. Interior pages are untouched.
        xref=d.get_new_xref(); d.update_object(xref,'<<>>'); d.update_stream(xref,b''); d[0].set_contents(xref)
        d[0].show_pdf_page(d[0].rect,first,0)
        d.insert_pdf(last,links=True)
        temp=path.with_suffix('.tmp.pdf')
        d.save(temp,garbage=3,deflate=True)
        d.close();final=fitz.open(temp)
        assert len(final)==old_count+1 and final.get_toc()==old_toc,(lang,len(final),old_count)
        assert any(x.get('uri')==url for x in final[-1].get_links()),lang
        final.close();temp.replace(path)
        first.close();last.close()
        print(lang,old_count,'->',old_count+1,flush=True)
    for p in photos:p.close()
if __name__=='__main__':main()
