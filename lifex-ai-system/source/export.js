const fs=require('fs'),H='/home/claude/',O=H+'pack2/data/';
fs.mkdirSync(O+'books',{recursive:true});
const rd=f=>fs.readFileSync(H+f,'utf8'),src=rd('common.js');
const run=(files,ret)=>new Function(src+files.map(rd).join('\n')+';return '+ret)();
const typo=(t)=>t.replace(/'/g,'’');
const books=[];
const add=(b,meta)=>{b.id=meta.id;fs.writeFileSync(O+'books/'+meta.id+'.json',JSON.stringify(b));let ent=0;b.ch.forEach(c=>ent+=(c.drugs||[]).length);books.push(Object.assign({file:'books/'+meta.id+'.json',title:b.title,sub:b.sub,chapters:b.ch.length,entries:ent},meta))};
// health series
const b1=run(['book1.js'],'BOOK');add(b1,{id:'b1',cat:'health',icon:'🤰'});
[['b2','b2.js','👶'],['b3','b3.js','🧒'],['b4','b4.js','🎒'],['b5','b5.js','🤝'],['b6','b6.js','💊'],['b7','b7.js','🩺'],['b8','b8.js','🏥'],['b9','b9.js','🚑'],['b14','b14.js','🦴'],['b15','b15.js','🦽']].forEach(([id,f,ic])=>{const b=run([f],'BOOK');add(b,{id,cat:'health',icon:ic})});
// encyclopedias
const dis=run(['dis1.js','dis2.js','dis3.js','dis4a.js','dis4b.js','dis5.js'],'{D1,D2,D3,D4A,D4B,D5}');
const bio=run(['bio.js'],'BIO');
const drug=run(['b13.js'],'BOOK');
const D6=[...run(['drug4.js'],'D6'),...run(['drug5.js'],'D7')];
const allDrugCh=[...drug.ch.filter(c=>c.drugs),...D6];
const idxMap={};allDrugCh.forEach(c=>c.drugs.forEach(d=>{const L=d[0][1][0].toUpperCase();(idxMap[L]=idxMap[L]||[]).push(d[0][1]+' ('+d[0][0]+')')}));
const idxLines=Object.keys(idxMap).sort().map(L=>L+' — '+idxMap[L].sort().join(' · '));
const drugIntro=drug.ch.find(c=>c.id=='c0');
const drugCh=[drugIntro,...allDrugCh,{id:'cx',t:['الفهرس الأبجدي للمواد','Alphabetical Index of Substances'],ar:idxLines,en:idxLines}];
const base=run(['b9.js'],'BOOK');
const CAP={body:['القياس الجسمي (رسم توضيحي)','Body measurement points (schematic)']};
const NOTE=run(['b2.js'],'BOOK').note;
const mk=(title,sub,ser,ch,note)=>Object.assign({},base,{title,sub,ser,ch,cap:CAP,note:note||NOTE});
const intro=Object.assign({},dis.D1[0]);
add(mk(["موسوعة الأمراض المبوّبة","The Classified Disease Encyclopedia"],["الأعراض والعلامات ودليل الاختصاص و23 قسماً من الأمراض","Symptoms, signs, a specialty guide, and 23 disease sections"],["الموسوعة الطبية · الأمراض","Medical Encyclopedia · Diseases"],[intro,dis.D1[1],dis.D1[2],...dis.D2,...dis.D3,...dis.D4A,...dis.D4B,...dis.D5],NOTE),{id:'encD',cat:'enc',icon:'🩺'});
add(mk(["موسوعة المعايير والقياسات البيومترية","Encyclopedia of Biometric Standards and Measurements"],["العلامات الحيوية والقياسات الجسمية والتحاليل والتعريف البيومتري مع حاسبات وتمارين","Vital signs, body measures, labs, and biometric identification with calculators and exercises"],["الموسوعة الطبية · القياسات","Medical Encyclopedia · Measurements"],bio,NOTE),{id:'encM',cat:'enc',icon:'📏'});
add(Object.assign({},drug,{ch:drugCh,title:["موسوعة الأدوية","The Drug Encyclopedia"],sub:["المواد الفعالة وأسماؤها التجارية واستطباباتها ومحاذيرها وآثارها ومنشؤها","Active ingredients: brands, indications, cautions, effects, and origin"],ser:["الموسوعة الطبية · الأدوية","Medical Encyclopedia · Drugs"],cap:{}}),{id:'encR',cat:'enc',icon:'💊'});
// family
const mh=rd('../../mnt/user-data/outputs/marital_book.html');
const m=mh.match(/const CH=(\[[\s\S]*?\}\]);\s*let en=false/);
const CH=new Function('return '+m[1])();
const mch=CH.map(c=>{const ar=[...c.ar],en=[...c.en];if(c.story){ar.push('📖 '+c.story[0]+': '+c.story[1]+' — '+c.story[4]+' '+c.story[5]);en.push('📖 '+c.sen[0]+': '+c.sen[1]+' — '+c.sen[4]+' '+c.sen[5])}return{id:c.id,t:[c.a,c.e],ar,en}});
add(mk(["الخلافات الزوجية: من فهم الشخصيتين إلى حماية البيت","Marital Conflicts: From Understanding Personalities to Protecting the Home"],["دراسة تأملية في أثر المعرفة والتربية والظروف والأصوات الخارجية","A reflective study of knowledge, upbringing, hardship, and outside voices"],["الأسرة والتربية","Family and Upbringing"],mch,["<b>ملاحظة:</b> كتاب تثقيفي. وإن وُجد عنف أو خطر فاطلب الأمان والمساعدة المتخصصة فوراً.","<b>Note:</b> Educational. If there is violence or danger, seek safety and specialist help at once."]),{id:'fam1',cat:'family',icon:'💞'});
const KS=JSON.parse(rd('kids_src.json'));
const para=(t)=>t.split('\n\n').map(x=>x.trim()).filter(Boolean).map(typo);
const kch=[];
['intro','fore'].forEach(k=>kch.push({id:k,t:[KS.ar[k+'_t'],KS.en[k+'_t']],ar:para(KS.ar[k]),en:para(KS.en[k])}));
KS.ar.stories.forEach((s,i)=>{const e=KS.en.stories[i];kch.push({id:'s'+s.id,t:[s.title,e.title],ar:['🎯 '+s.value,...para(s.body),'❓ '+s.q.join(' ')],en:['🎯 '+e.value,...para(e.body),'❓ '+e.q.join(' ')]})});
add(mk(["قصص قصيرة للأطفال","Short Stories for Children"],["حكايات الأمان والأمل والقيم، مع أسئلة تفاعلية (النسخة المصوّرة PDF في مجلد kids)","Tales of safety, hope, and values, with interactive questions (the illustrated PDF is in the kids folder)"],["الأسرة والتربية","Family and Upbringing"],kch,["<b>تنبيه:</b> قصص تربوية للأطفال. النسخة المصوّرة بصيغة PDF.","<b>Note:</b> Educational stories for children. The illustrated version is a PDF."]),{id:'kids',cat:'family',icon:'📚'});
const G=new Function(rd('more1.js')+rd('more2.js')+rd('more3.js')+';return G')();
G.forEach(g=>add(mk(g.t,g.s,['دليل Lifex-AI','Lifex-AI Guide'],g.ch,NOTE),{id:g.id,cat:g.cat,icon:g.icon}));
const lib={title:["الموسوعة الصحية العالمية · مكتبة Lifex-AI","The Global Health Encyclopedia · Lifex-AI Library"],
 sub:["مكتبة وموسوعات صحية وتربوية ثنائية اللغة، ببيانات JSON قابلة للتوسع وبحث شامل","Bilingual health and educational library and encyclopedias, with expandable JSON data and global search"],
 note:["<b>تنبيه:</b> محتوى تثقيفي لا يغني عن الطبيب أو الصيدلاني، ولم يُراجَع طبياً بعد، فلا يُعتمد في قرار علاجي دون مختص. في الحالات الخطرة اتصل بالطوارئ فوراً.","<b>Note:</b> Educational content that does not replace a doctor or pharmacist and has not yet been medically reviewed, so it must not be relied on for treatment decisions without a specialist. In dangerous cases call emergency services at once."],
 cr:base.cr,foot:base.foot,logo:'data/logo.webp',
 cats:[{id:'enc',name:['الموسوعات','Encyclopedias']},{id:'health',name:['سلسلة الكتب الصحية','Health Book Series']},{id:'clin',name:['الأدلة الطبية والعلاجية','Medical and Treatment Guides']},{id:'hosp',name:['إدارة المستشفيات والوحدات','Hospital and Unit Management']},{id:'safe',name:['السلامة والوقاية والبيئة','Safety, Prevention, and Environment']},{id:'food',name:['الغذاء والتغذية','Food and Nutrition']},{id:'life',name:['نمط الحياة والعادات','Lifestyle and Habits']},{id:'family',name:['الأسرة والتربية','Family and Upbringing']}],
 books};
fs.writeFileSync(O+'library.json',JSON.stringify(lib));
const EXT=new Function(rd('more1.js')+rd('ext1.js')+';return EXT')();
const E2=new Function(rd('more1.js')+rd('ext2.js')+';return EXT2')();
Object.entries(E2).forEach(([k,v])=>{EXT[k]=(EXT[k]||[]).concat(v)});
Object.entries(EXT).forEach(([id,chs])=>{const f=O+'books/'+id+'.json';if(!fs.existsSync(f))return;const b=JSON.parse(fs.readFileSync(f,'utf8'));chs.forEach((c,i)=>{c.id='x'+(i+1);b.ch=b.ch.filter(z=>z.id!=c.id);b.ch.push(c)});fs.writeFileSync(f,JSON.stringify(b))});
const FAQ=new Function(rd('faq.js')+';return FAQ')();
Object.entries(FAQ).forEach(([id,s])=>{const f=O+'books/'+id+'.json';if(!fs.existsSync(f))return;const b=JSON.parse(fs.readFileSync(f,'utf8'));b.ch=b.ch.filter(c=>c.id!='faq');const ar=[],en=[];s.split('\n').forEach(q=>{const p=q.split('|');ar.push('❓ '+p[0]+' — '+p[1]);en.push('❓ '+p[2]+' — '+p[3])});b.ch.push({id:'faq',t:['❓ أسئلة شائعة','❓ Frequently Asked Questions'],ar,en});fs.writeFileSync(f,JSON.stringify(b))});
const CHK=new Function(rd('more4.js')+';return CHK')();
Object.entries(CHK).forEach(([id,s])=>{const f=O+'books/'+id+'.json';if(!fs.existsSync(f))return;const b=JSON.parse(fs.readFileSync(f,'utf8'));b.ch=b.ch.filter(c=>c.id!='chk');b.ch.push({id:'chk',t:['✅ قائمة التحقق العملية','✅ Practical Checklist'],ar:['علّم ما أنجزته، وتُحفظ علاماتك على هذا الجهاز.'],en:['Tick what you have done; your ticks are saved on this device.'],check:s.split('|').map(x=>x.split('¦').slice(0,2))});fs.writeFileSync(f,JSON.stringify(b));const m=books.find(z=>z.id==id);m.chapters=b.ch.length});
fs.copyFileSync(H+'logo.webp',O+'logo.webp');
fs.writeFileSync(O+'library.json',JSON.stringify(lib));
const bundle={library:lib,books:Object.fromEntries(books.map(b=>[b.id,JSON.parse(fs.readFileSync(O+b.file,'utf8'))]))};
fs.writeFileSync(O+'bundle.js','window.__DATA='+JSON.stringify(bundle)+';\n');
console.log(books.map(b=>b.id+':'+b.chapters+'/'+b.entries).join(' '));
console.log('bundle KB',fs.statSync(O+'bundle.js').size>>10);
