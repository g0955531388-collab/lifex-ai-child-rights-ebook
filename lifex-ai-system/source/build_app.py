import json,sys
t=open('/home/claude/template3.html',encoding='utf-8').read()
core=open('/home/claude/a11y.js',encoding='utf-8').read()+open('/home/claude/app_core.js',encoding='utf-8').read()
import re
def rep(a,b):
    global t
    assert a in t,a[:60]
    t=t.replace(a,b,1)
rep(',B=BOOK;',';')
rep('function render(){B.ch.forEach','function renderBook(){view="book";B.ch.forEach')
rep('a.href="#"+c.id;','a.href="#"+B.id+"-"+c.id;')
rep('s.id=c.id;','s.id="x"+c.id;')
rep('const c=B.ch.find(c=>{const r=$(c.id).getBoundingClientRect()','if(view!="book")return;const c=B.ch.find(c=>{const r=$("x"+c.id).getBoundingClientRect()')
rep('function flt(){','function fltOld(){')
rep('function tl(){en=!en;window.speechSynthesis&&speechSynthesis.cancel();render()}','function tl(){en=!en;try{localStorage.setItem("lang",en?"en":"ar")}catch(e){}window.speechSynthesis&&speechSynthesis.cancel();refresh()}')
rep('addEventListener("scroll",prog);render();','addEventListener("scroll",prog);boot();')
rep('<div class="toolbar">','<div class="toolbar">\n<button onclick="location.hash=\'home\'">🏛️ المكتبة / Library</button>')
rep('{icons:FIG.icons,bar:FIG.bar}','{icons:FIG.icons,bar:FIG.bar,signs:signsFig}')
rep('<button onclick="location.hash=\'home\'">🏛️ المكتبة / Library</button>','<button onclick="location.hash=\'home\'">🏛️ المكتبة / Library</button>\n<button onclick="location.hash=\'contacts\'">📒 دليلي / My Directory</button>')
rep('if(c.quiz)s.append(quiz(c.quiz,en));','if(c.quiz)s.append(quiz(c.quiz,en));if(c.check)s.append(checklist(B.id,c,en));')

t=re.sub(r"animation:mq \d+s linear infinite","animation:none",t)
t=t.replace("padding-right:100%;","")
t=re.sub(r"@media\(prefers-reduced-motion:reduce\)\{\.banner span\{[^}]*\}\}","",t)
t=re.sub(r'<input id="q"[^>]*>\n','',t)
rep('<button onclick="rd()">🔊 قراءة القسم</button><button onclick="window.speechSynthesis&&speechSynthesis.cancel()">⏹ إيقاف</button>','<button onclick="readHere()">🔊 اقرأ هنا / Read</button><button onclick="readBook()">📚 اقرأ الكتاب / Read all</button><button onclick="ttsPauseToggle()">⏯ مؤقت / Pause</button><button onclick="ttsStop()">⏹ إيقاف / Stop</button><label>السرعة / Speed <select id="trate" aria-label="speed"><option value="0.7">0.7</option><option value="0.85">0.85</option><option value="1" selected>1.0</option><option value="1.2">1.2</option><option value="1.5">1.5</option></select></label><button onclick="MQ.run=!MQ.run">🎞️ الشريط / Ticker</button>')
rep('<div class="toolbar">\n<button onclick="location.hash=\'home\'">','<a class="skip" href="#ch">تخطَّ إلى المحتوى / Skip to content</a>\n<div class="sbar"><input id="q" type="text" inputmode="search" enterkeyhint="search" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="🔎 ابحث… / Search…" aria-label="بحث في المكتبة والموسوعات / Search the library and encyclopedias"><button id="sbtn" type="button" aria-label="بحث / Search">🔎</button></div>\n<div id="tts" class="notice" role="status" aria-live="polite" style="display:none"></div>\n<div class="toolbar">\n<img class="lx tlogo" alt="شعار LIFEX-AI">\n<button onclick="location.hash=\'home\'">')
rep('<div class="ser" id="ser"></div>','<img class="lx logo" alt="شعار LIFEX-AI Logo"><div class="ser" id="ser"></div>')
rep('<main class="book">','<button id="fab" class="fab" aria-label="اقرأ بصوت عالٍ / Read aloud" onclick="fabClick()">🔊</button>\n<main class="book" id="main">')
rep('function say(','function sayOld(')
rep('function rd(){','function rdOld(){')
rep('.note{font-size:13px;opacity:.85}','.note{font-size:13px;opacity:.85}\n.sbar{display:flex;gap:8px;max-width:1050px;margin:12px auto;padding:0 12px}.sbar input{flex:1;min-width:0;font:700 20px "Amiri",serif;padding:12px 14px;border:3px solid var(--border);border-radius:12px;background:var(--paper);color:var(--ink);min-height:52px}.sbar button{flex:0 0 60px;min-height:52px;font-size:22px;padding:0}.lx.logo{display:block;margin:0 auto 8px;width:130px;height:130px;border-radius:50%;box-shadow:0 3px 12px var(--shadow)}.tlogo{width:44px;height:44px;border-radius:50%;margin-inline-end:4px}.fab{position:fixed;inset-block-end:18px;inset-inline-end:18px;z-index:40;width:64px;height:64px;border-radius:50%;font-size:28px;background:var(--accent);color:var(--paper);border:3px solid var(--paper);box-shadow:0 4px 14px rgba(0,0,0,.4)}.skip{position:absolute;inset-inline-start:-9999px}.skip:focus{inset-inline-start:8px;top:8px;z-index:50;background:var(--paper);padding:8px;border:2px solid var(--accent)}@media print{.fab,.sbar,.skip{display:none!important}}')

rep('/*BOOKDATA*/\n',core)
rep('.note{font-size:13px;opacity:.85}','.note{font-size:13px;opacity:.85}\n.grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(260px,1fr));gap:14px}a.bk{display:block;background:var(--card);border:2px solid var(--border);border-radius:10px;padding:12px 16px;color:var(--ink);text-decoration:none;line-height:1.7}a.bk:hover,a.bk:focus-visible{outline:3px solid var(--accent)}a.bk .n{font:700 14px "Reem Kufi",sans-serif;color:var(--accent)}a.bk .t{font:700 21px/1.6 "Reem Kufi",sans-serif}a.bk .e{font-size:16px;opacity:.9}')
rep('.grid{display:grid','.mask{filter:blur(7px);user-select:none}@media print{#contactsroot{display:none!important}}\n.grid{display:grid')
rep('<title>Lifex-AI</title>','<title>الموسوعة الصحية العالمية | Lifex-AI</title>')
data=open('/home/claude/pack2/data/bundle.js',encoding='utf-8').read()
import base64
logo='data:image/webp;base64,'+base64.b64encode(open('/home/claude/logo.webp','rb').read()).decode()
data_art=data.replace('"logo":"data/logo.webp"','"logo":"'+logo+'"')
open('/mnt/user-data/outputs/library_app.html','w',encoding='utf-8').write(t.replace('<script>\n','<script>\n'+data_art,1) if '<script>\n' in t else t)
open('/home/claude/pack2/index.html','w',encoding='utf-8').write(t.replace('<script>\n','<script src="data/bundle.js"></script>\n<script>\n',1))
print('built',len(t)//1024,'KB app')
