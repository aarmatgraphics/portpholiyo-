// ===== EDIT YOUR DETAILS HERE =====
const PHONE = '919328554852';   // WhatsApp number with country code
const EMAIL = '';               // e.g. 'you@example.com' (email link appears once filled)
const PROFILE = '';             // Behance / LinkedIn URL

// cat: packaging | logos | posters.  images: first one is the card thumbnail.
const PROJECTS = [
 {cat:'packaging',title:'Gokul Poha',client:'Gokul Mamra Pvt. Ltd., Bavla',spec:'30 kg · 610 × 1050 mm',images:['gokul'],
  about:'A flattened rice bag in deep green and gold, with a temple arch, flute and peacock feather around the wordmark.',d:{'Plates':'Black, Cyan, Yellow, Magenta + 2 SP'}},
 {cat:'packaging',title:'FeedMan Champ series',client:'FeedMan AgroVet, Modasa',spec:'50 kg · cattle feed',images:['champ-10000','champ-8000','champ-6000','nidhi'],
  about:'One Gujarati bag system across three grades, told apart by colour: orange, purple and maroon. Mockups plus the Champ 8000 layout.',d:{'Layout':'670 × 1055 mm'}},
 {cat:'packaging',title:'Rajbhog Gold Suji and Rawa',client:'Vishwachandra Agro Industries, Jalgaon',spec:'30 kg · 500 × 850 mm · Glossy BOPP',images:['suji','rawa'],
  about:'Two products on one structure, with green for suji and orange for rawa.',d:{'Width':'10 + 100 + 380 + 10 mm','Height':'100 + 650 + 100 mm'}},
 {cat:'packaging',title:'Roff NSA T02 adhesive',client:'Roff, Pidilite',spec:'30 kg · 500 × 670 mm',images:['roff-front','roff-back'],
  about:'Front and back layout for a tile adhesive bag, with a twelve-step usage guide.',d:{'Plates':'Black, Cyan, Yellow, Magenta, SP'}},
 {cat:'packaging',title:'Apple Brand Sortex Rice',client:'Shree Ganesh Rice Mill, Kalol',spec:'30 kg',images:['apple'],
  about:'A red and yellow rice bag, shown as a mockup.',d:{'View':'Bag mockup'}},
 {cat:'posters',title:'Ganesh Chaturthi poster',client:'Kotak Polypack Industries',spec:'Square social post',images:['ganesh'],
  about:'Festival greeting with the company lockup and contact strip.',d:{}},
 {cat:'posters',title:'Janmashtami posters',client:'Kotak Polypack Industries',spec:'2 square social posts',images:['janmashtami-red','janmashtami-cream'],
  about:'Two Janmashtami greetings, one bold red and one soft cream.',d:{}},
 {cat:'packaging',title:'Rajbhog Gold Kesari Sooji',client:'Vishwachandra Agro Industries, Jalgaon',spec:'30 kg · 370 mm face · CMYK + 1 spot',
  images:['rajbhog-green','rajbhog-orange','rajbhog-flat'],
  about:'A sooji bag layout in two colourways, green and orange, on one shared structure.',
  d:{'Panels':'370 mm front, 55 mm sides, 10 mm edge allowance','Height':'100 + 650 + 100 mm','Plates':'Black, Cyan, Yellow, Magenta, SP'}},
 {cat:'packaging',title:'Labharsh Whole Wheat Atta',client:'Flour packaging',spec:'30 kg · 570 × 900 mm',images:['labharsh','labharsh-flat'],
  about:'A wholesale atta bag with a ribbon-led brand lockup, product photography and a side panel that repeats the name.',
  d:{'Width':'470 mm face + 100 mm side','Height':'100 + 700 + 100 mm'}},
 {cat:'packaging',title:'Sudhama Agri Product',client:'Leela Udhyog, Kheda',spec:'30 kg · 500 × 850 mm',images:['sudhama','sudhama-flat'],
  about:'A pulses bag in red, gold and green with a nine-bowl product display.',
  d:{'Width':'10 + 100 + 380 + 10 mm','Height':'100 + 650 + 100 mm'}},
 {cat:'packaging',title:'Ganga 1121 Basmati Rice',client:'ShreeNathji Overseas, Kadi',spec:'30 kg bag',images:['ganga'],
  about:'A deep green and gold rice bag that puts the Ganga wordmark above a serving shot.',
  d:{'Pack':'Front artwork with nutrition and batch panel'}},
 {cat:'packaging',title:'Navadeep Cattle Feed',client:'Patel Traders',spec:'620 × 1055 mm · CMYK + 1 spot',images:['navadeep','navadeep-flat'],
  about:'A Gujarati cattle feed bag in maroon and yellow, with a village dairy illustration and three benefit badges.',
  d:{'Width':'10 + 100 + 500 + 10 mm','Height':'100 + 855 + 100 mm','Plates':'Black, Cyan, Yellow, Magenta, SP'}},
 {cat:'packaging',title:'Gorinandan Binola Khal',client:'Swarnim Agrovet, Kadi',spec:'50 kg · cottonseed cake',images:['gorinandan'],
  about:'A Hindi cattle feed bag in white and mustard, shown as a mockup.',d:{'View':'Bag mockup'}},
 {cat:'packaging',title:'Vantara Super Fine Rice',client:'Shree Santoshi Food, Bavla',spec:'30 kg · 500 × 850 mm · Glossy BOPP',images:['vantara','vantara-flat','vantara-mock'],
  about:'A green rice bag layout with proof sheet, followed by an alternate concept mockup.',
  d:{'Width':'10 + 100 + 380 + 10 mm','Height':'100 + 650 + 100 mm','Colours':'CMYK + Pantone 355 C'}},
 {cat:'packaging',title:'Aarav Super Fine Rice',client:'Shree Santoshi Food, Bavla',spec:'30 kg · 500 × 850 mm · Glossy BOPP',images:['aarav','aarav-flat','aarav-mock'],
  about:'The blue companion layout with proof sheet, followed by an alternate concept mockup.',
  d:{'Width':'10 + 100 + 380 + 10 mm','Height':'100 + 650 + 100 mm','Colours':'Pantone 2370 C shown on the proof'}},
 {cat:'packaging',title:'Klayora Clay Bottle Box',client:'Klayora',spec:'12 × 12 × 31 cm carton',images:['klayora','klayora-flat'],
  about:'A folding carton for a clay water bottle, with gold and green leaf artwork across all panels.',
  d:{'Flat width':'48 cm (4 × 12) + 1.5 cm glue flap','Height':'12 cm top + 31 cm body + 6 cm bottom'}},
 {cat:'logos',title:'Shree Ram Children’s Wear',client:'Kids’ clothing',spec:'3 concepts',images:['shreeram-2','shreeram-1','shreeram-3'],
  about:'Three directions for one brand: an SR monogram with a child’s face, a crowned hanger with a heart, and a hanger letterform.',
  d:{'Deliverable':'Logo concepts in a circular gold frame'}},
 {cat:'logos',title:'K Play Mark',client:'Video / media identity',spec:'Symbol mark',images:['k-mark'],
  about:'A letter K built around a play button, with antenna and signal details.',d:{'Colours':'Teal and orange'}},
 {cat:'posters',title:'Diwali greeting poster',client:'Kotak Polypack Industries',spec:'Festive promotional poster',images:['diwali'],
  about:'A Diwali greeting with the company logo, lantern framing and contact strip.',d:{'Use':'Social and promotional greeting'}}
];
// ==================================
const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const src = n => (window.IMG && window.IMG[n]) || `images/${n}.webp`;
const el = (tag, props={}, ...kids) => { const e = Object.assign(document.createElement(tag), props); e.append(...kids); return e; };
$$('[data-img]').forEach(i => i.src = src(i.dataset.img));

let filter = 'all', showAll = false;
const cards = PROJECTS.map(p => {
  const card = el('button',{className:'card',type:'button'},
    el('img',{src:src(p.images[0]),alt:p.title,loading:'lazy'}),
    el('span',{className:'info'}, el('b',{textContent:p.title}), el('span',{textContent:p.spec})));
  card.onclick = () => openCase(p);
  $('#grid').append(card);
  return {card,p};
});
function render(){
  const match = cards.filter(c => filter === 'all' || c.p.cat === filter);
  cards.forEach(c => c.card.hidden = true);
  match.slice(0, showAll ? match.length : 6).forEach(c => c.card.hidden = false);
  $('#more').hidden = showAll || match.length <= 6;
}
$('#more').onclick = () => { showAll = true; render(); };
$$('[data-filter]').forEach(b => b.onclick = () => {
  filter = b.dataset.filter; showAll = false;
  $$('[data-filter]').forEach(x => x.setAttribute('aria-pressed', x === b)); render();
});
render();

function openCase(p){
  $('#c-title').textContent = p.title;
  $('#c-about').textContent = p.about;
  $('#c-shots').replaceChildren(...p.images.map((n,i) => el('img',{src:src(n),alt:`${p.title}, view ${i+1}`})));
  $('#c-specs').replaceChildren(...Object.entries({Client:p.client,Spec:p.spec,...p.d}).flatMap(([k,v]) => [el('dt',{textContent:k}), el('dd',{textContent:v})]));
  $('#case').showModal(); $('#case').scrollTop = 0;
}
$('#close').onclick = () => $('#case').close();
$('#case').onclick = e => { if (e.target === $('#case')) $('#case').close(); };

const setMenu = open => { $('#nav').classList.toggle('open', open); $('#menu').setAttribute('aria-expanded', open); };
$('#menu').onclick = () => setMenu(!$('#nav').classList.contains('open'));
$$('#nav a').forEach(a => a.onclick = () => setMenu(false));

const I18N = {brands:'મારા કામની બ્રાન્ડ',about:'મારા વિશે',skills:'કૌશલ્ય',portfolio:'પોર્ટફોલિયો',contact:'સંપર્ક',hire:'કામ આપો',hi:'નમસ્તે, હું છું',headline:'હું ડિઝાઇનર છું',
sub:'બાવળા, અમદાવાદના ગ્રાફિક અને પેકેજિંગ ડિઝાઇનર.',svcT:'ડિઝાઇન સેવાઓ',svc:'બેગ અને કાર્ટન આર્ટવર્ક, લોગો અને પોસ્ટર, પ્રિન્ટ માટે સાઇઝ અને કલર પ્લેટ સાથે.',view:'કામ જુઓ',
bio:'હું જાદવ હિંમતભાઈ વિષ્ણુભાઈ, એક વર્ષનો અનુભવ ધરાવતો ગ્રાફિક ડિઝાઇનર છું. મને એવી ડિઝાઇન ગમે છે જે દુકાનમાં નજર ખેંચે અને પ્રિન્ટમાં પણ બરાબર આવે. હું ગુજરાત યુનિવર્સિટીમાં ઇતિહાસ સાથે બી.એ. પણ કરું છું.',
h1:'ડિઝાઇન',h1p:'સ્પષ્ટ અક્ષરો અને તેજ રંગો સાથે બેગ લેઆઉટ, લોગો અને પોસ્ટર.',h2:'પ્રિપ્રેસ',h2p:'મિલીમીટરમાં ડાઇ-લાઇન, CMYK અને સ્પોટ કલર પ્લેટ.',h3:'પ્રિન્ટ-રેડી ફાઇલ',h3p:'પ્રિન્ટરને ફાઇલ મોકલતા પહેલાં કટ-આઉટ અને લેઆઉટની તપાસ.',
using:'હાલમાં વાપરું છું',learning:'શીખી રહ્યો છું',other:'અન્ય કૌશલ્ય',all:'બધું',pack:'પેકેજિંગ',post:'પોસ્ટર',logos:'લોગો',more:'બધું કામ જુઓ',soon:'હજુ ઘણું આવવાનું છે!',
cline:'પ્રોડક્ટ, બેગની સાઇઝ અને કલરની સંખ્યા જણાવો.',name:'નામ',email:'ઇમેઇલ',phone:'ફોન',message:'સંદેશ',submit:'મોકલવા તૈયાર કરો',ready:'તમારો સંદેશ તૈયાર છે. WhatsApp માં Send કરશો ત્યારે જ જશે.',openwa:'WhatsApp ખોલો',back:'ઉપર જાઓ ↑'};
const EN = Object.fromEntries($$('[data-i18n]').map(e => [e.dataset.i18n, e.textContent]));
function setLang(l){
  document.documentElement.lang = l;
  $$('[data-i18n]').forEach(e => e.textContent = (l === 'gu' ? I18N : EN)[e.dataset.i18n]);
  $$('[data-lang]').forEach(b => b.setAttribute('aria-pressed', b.dataset.lang === l));
  try { localStorage.setItem('lang', l); } catch {}
}
$$('[data-lang]').forEach(b => b.onclick = () => setLang(b.dataset.lang));
try { if (localStorage.getItem('lang') === 'gu') setLang('gu'); } catch {}

$('#form').onsubmit = e => {
  e.preventDefault();
  const f = new FormData(e.target);
  const msg = `Hello Himmat,\nName: ${f.get('name')}\nEmail: ${f.get('email')}\nPhone: ${f.get('phone') || '-'}\n\n${f.get('message')}`;
  $('#msg').value = msg;
  $('#wa').href = `https://wa.me/${PHONE}?text=${encodeURIComponent(msg)}`;
  $('#result').hidden = false; $('#wa').focus();
};
$('#copy').onclick = async () => {
  try { await navigator.clipboard.writeText($('#msg').value); $('#copy').textContent = 'Copied'; }
  catch { $('#msg').select(); }
};

const root = document.documentElement, dq = matchMedia('(prefers-color-scheme: dark)');
const isDark = () => root.dataset.theme ? root.dataset.theme === 'dark' : dq.matches;
function paint(){ const d = isDark(); $('#theme').textContent = d ? 'Light' : 'Dark'; $('#theme').setAttribute('aria-label', d ? 'Light mode' : 'Dark mode'); $('#theme').setAttribute('aria-pressed', d); }
try { const t = localStorage.getItem('theme'); if (t) root.dataset.theme = t; } catch {}
$('#theme').onclick = () => { root.dataset.theme = isDark() ? 'light' : 'dark'; try { localStorage.setItem('theme', root.dataset.theme); } catch {} paint(); };
dq.addEventListener('change', paint);
new MutationObserver(paint).observe(root, {attributeFilter:['data-theme']});
paint();
