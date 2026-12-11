const videos = {
  beauty: [
    { views: '826.8K', title: 'ChatGPT for Lab Results', url: 'https://www.tiktok.com/@thekrissbeauty/video/7480322387376885035' },
    { views: '496.6K', title: 'Beauty/Skin Review', url: 'https://www.tiktok.com/@thekrissbeauty/video/7496653826561281322' },
    { views: '186.0K', title: 'AI Content Breakdown', url: 'https://www.tiktok.com/@thekrissbeauty/video/7486194272933268782' },
    { views: '157.9K', title: 'AI Tool Review', url: 'https://www.tiktok.com/@thekrissbeauty/video/7481020091216186667' },
    { views: '72.6K', title: 'ACV Shots Review', url: 'https://www.tiktok.com/@thekrissbeauty/video/7236376322619002158' },
    { views: '45.2K', title: 'ACV Shots Pt 2', url: 'https://www.tiktok.com/@thekrissbeauty/video/7237571108680027435' },
  ],
  skincare: [
    { views: '280.0K', title: 'Skincare Review', url: 'https://www.tiktok.com/@thekrissbeauty/video/7496653826561281322' },
    { views: '198.3K', title: 'Supplement Routine', url: 'https://www.tiktok.com/@thekrissbeauty/video/7277992710127013162' },
    { views: '134.5K', title: 'Supplement Review', url: 'https://www.tiktok.com/@thekrissbeauty/video/7335240175016021290' },
    { views: '89.1K', title: 'Supplement Collab', url: 'https://www.tiktok.com/@thekrissbeauty/video/7335596289683459374' },
    { views: '62.4K', title: 'Health Supplement', url: 'https://www.tiktok.com/@thekrissbeauty/video/7436789982448127263' },
    { views: '41.0K', title: 'Hair Review', url: 'https://www.tiktok.com/@thekrissbeauty/video/7265813373323922730' },
  ],
  health: [
    { views: '3.7M', title: 'Shapewear POV', url: 'https://www.tiktok.com/@thekrissbeauty/video/7270176297089862955' },
    { views: '296.6K', title: 'Weight Loss Journey', url: 'https://www.tiktok.com/@thekrissbeauty/video/7312489386925477162' },
    { views: '212.0K', title: 'Chronic Illness', url: 'https://www.tiktok.com/@thekrissbeauty/video/7315063354882673966' },
    { views: '186.0K', title: 'GLP-1 Review', url: 'https://www.tiktok.com/@thekrissbeauty/video/7361175634455924011' },
    { views: '98.7K', title: 'Health Journey', url: 'https://www.tiktok.com/@thekrissbeauty/video/7404644655922515231' },
    { views: '67.3K', title: 'Wellness Routine', url: 'https://www.tiktok.com/@thekrissbeauty/video/7411612862348528926' },
    { views: '58.2K', title: 'Fertility & Hormones', url: 'https://www.tiktok.com/@thekrissbeauty/video/7191914359671639339' },
    { views: '44.1K', title: 'Hormone Health', url: 'https://www.tiktok.com/@thekrissbeauty/video/7210190761118207274' },
  ],
  fashion: [
    { views: '280.0K', title: 'Plus-Size Fashion Haul', url: 'https://www.tiktok.com/@thekrissbeauty/video/7280559170074578219' },
    { views: '178.4K', title: 'Fashion Try-On', url: 'https://www.tiktok.com/@thekrissbeauty/video/7295768521072479519' },
    { views: '145.2K', title: 'Fashion Review', url: 'https://www.tiktok.com/@thekrissbeauty/video/7334733362877222187' },
    { views: '93.6K', title: 'OOTD Video', url: 'https://www.tiktok.com/@thekrissbeauty/video/7343694865626156330' },
    { views: '71.1K', title: 'Style Video', url: 'https://www.tiktok.com/@thekrissbeauty/video/7348576526784302382' },
    { views: '52.8K', title: 'Fashion Collab', url: 'https://www.tiktok.com/@thekrissbeauty/video/7371523484679228715' },
    { views: '48.3K', title: 'Outfit Review', url: 'https://www.tiktok.com/@thekrissbeauty/video/7381577562822020395' },
    { views: '39.7K', title: 'Fashion Haul', url: 'https://www.tiktok.com/@thekrissbeauty/video/7416831956412894495' },
  ],
  lifestyle: [
    { views: '240.0K', title: 'Travel Vlog', url: 'https://www.tiktok.com/@thekrissbeauty/video/7262343799920135466' },
    { views: '167.3K', title: 'Travel Content', url: 'https://www.tiktok.com/@thekrissbeauty/video/7288348172252957982' },
    { views: '119.8K', title: 'Travel Review', url: 'https://www.tiktok.com/@thekrissbeauty/video/7294737016468540702' },
    { views: '88.4K', title: 'Home & Furniture', url: 'https://www.tiktok.com/@thekrissbeauty/video/7330987233299795246' },
    { views: '61.2K', title: 'Home Review', url: 'https://www.tiktok.com/@thekrissbeauty/video/7331328369914694955' },
    { views: '43.9K', title: 'Home Haul', url: 'https://www.tiktok.com/@thekrissbeauty/video/7355231133434514731' },
    { views: '38.1K', title: 'Jewelry Review', url: 'https://www.tiktok.com/@thekrissbeauty/video/7312521104743075114' },
    { views: '29.4K', title: 'App Review', url: 'https://www.tiktok.com/@thekrissbeauty/video/7263095277819645230' },
  ],
  wellness: [
    { views: '310.5K', title: 'Wellness Journey', url: 'https://www.tiktok.com/@thekrissbeauty/video/7412323810537377054' },
    { views: '198.7K', title: 'Health & Wellness', url: 'https://www.tiktok.com/@thekrissbeauty/video/7416071155817254174' },
    { views: '142.1K', title: 'Healing Out Loud', url: 'https://www.tiktok.com/@thekrissbeauty/video/7420953967976287519' },
    { views: '96.3K', title: 'Wellness Routine', url: 'https://www.tiktok.com/@thekrissbeauty/video/7423557218592656671' },
    { views: '74.8K', title: 'Health Update', url: 'https://www.tiktok.com/@thekrissbeauty/video/7429756277422705951' },
    { views: '51.6K', title: 'Soft Life Content', url: 'https://www.tiktok.com/@thekrissbeauty/video/7434166548702547231' },
    { views: '44.2K', title: 'Hair Care Review', url: 'https://www.tiktok.com/@thekrissbeauty/video/7315935731300502830' },
    { views: '33.8K', title: 'Hair Tutorial', url: 'https://www.tiktok.com/@thekrissbeauty/video/7510386263808314670' },
  ]
};

const gradients = [
  'linear-gradient(160deg,#3a1a2a,#5a2840)',
  'linear-gradient(160deg,#2a1830,#3d2248)',
  'linear-gradient(160deg,#1a2230,#243040)',
  'linear-gradient(160deg,#2a1a18,#4a2820)',
  'linear-gradient(160deg,#1a2218,#243020)',
  'linear-gradient(160deg,#1c1828,#2a2240)',
];

function renderVideos(cat) {
  const grid = document.getElementById('videoGrid');
  const items = videos[cat] || [];
  grid.innerHTML = items.map((v, i) => `
    <a class="vid-card" href="${v.url}" target="_blank" rel="noopener" style="background:${gradients[i % gradients.length]}">
      <div class="vid-overlay"></div>
      <div style="position:absolute;top:10px;left:10px;right:10px;z-index:1;">
        <div style="font-size:10px;color:rgba(255,255,255,0.6);line-height:1.4;">${v.title}</div>
      </div>
      <div class="vid-meta">
        <div class="vid-views">▶ ${v.views}</div>
        <div class="vid-cat">${cat} - tap to watch</div>
      </div>
    </a>
  `).join('');
}

document.querySelectorAll('.vtab').forEach(tab => {
  tab.addEventListener('click', () => {
    document.querySelectorAll('.vtab').forEach(t => t.classList.remove('active'));
    tab.classList.add('active');
    renderVideos(tab.dataset.cat);
  });
});
renderVideos('beauty');


const $=id=>document.getElementById(id), money=n=>'$'+n.toLocaleString('en-US'); let selection='';
function update(){const n=Number($('tier').value), t=Number($('term').value), a=Number($('activation').value), base={3:1700,5:2700,10:5000}[n], usage={1:'90 days',3:'6 months',6:'12 months'}[t]; $('monthly').textContent=money(base+a); $('summary').textContent=`${n} concepts / ${n*2} variations monthly · ${usage} paid usage per batch`; $('total').textContent=`${t}-month base: ${money(base*t)} · with selected activations: ${money((base+a)*t)}`; selection=`${n} concepts / ${n*2} variations monthly; ${t} months; ${usage} paid usage per batch; activation: ${$('activation').selectedOptions[0].text}; estimated ${money(base+a)}/month`; }
['tier','term','activation'].forEach(id=>$(id).addEventListener('change',update)); document.querySelectorAll('.choose').forEach(b=>b.addEventListener('click',()=>{$('tier').value=b.dataset.tier;update()})); $('inquire').addEventListener('click',()=>{$('selection').value=selection}); update(); $('contactForm').addEventListener('submit',e=>{e.preventDefault();const f=new FormData(e.currentTarget); const body=Array.from(f.entries()).map(([k,v])=>`${k}: ${v}`).join('\n'); location.href='mailto:thekrissbeauty@gmail.com?subject='+encodeURIComponent('Creative partnership inquiry: '+f.get('company'))+'&body='+encodeURIComponent(body); $('status').textContent='Your email draft is ready to send in your email app. If it did not open, email me directly.';});

// One-shot editorial motion, with static fallback and reduced-motion support.
(()=>{
 if(!('IntersectionObserver' in window)||matchMedia('(prefers-reduced-motion: reduce)').matches)return;
 const type=document.querySelector('.hero-type');
 const phrase=type.textContent;
 type.setAttribute('aria-label',phrase);
 type.textContent='';
 // Keep each word together and reserve its final width to avoid layout shifts.
 const chars=[];
 phrase.split(' ').forEach((word,i)=>{
   if(i)type.append(document.createTextNode(' '));
   const group=document.createElement('span');group.style.whiteSpace='nowrap';group.setAttribute('aria-hidden','true');
   for(const letter of word){const c=document.createElement('span');c.className='type-char';c.textContent=letter;group.append(c);chars.push(c)}
   type.append(group);
 });
 document.body.classList.add('motion-ready');
 setTimeout(()=>{let i=0;const timer=setInterval(()=>{if(i)chars[i-1].classList.remove('cursor');if(i===chars.length){clearInterval(timer);return}chars[i].classList.add('shown','cursor');i++},65)},780);
 function roll(el,group){
   const target=el.textContent;el.setAttribute('aria-label',target);
   if(!Element.prototype.animate)return;
   const visual=document.createElement('span');visual.className='reel-value';visual.setAttribute('aria-hidden','true');
   [...target].forEach((char,i)=>{
     if(!/\d/.test(char)){visual.append(document.createTextNode(char));return;}
     const win=document.createElement('span');win.className='reel-window';
     const strip=document.createElement('span');strip.className='reel-strip';
     const digits=Array.from({length:24+i*3},(_,j)=>(j+3*i)%10).concat(Number(char));
     digits.forEach(d=>{const cell=document.createElement('span');cell.textContent=d;strip.append(cell)});
     win.append(strip);visual.append(win);
     strip.animate([{transform:'translateY(0)'},{transform:`translateY(-${(digits.length-1)*1.25}em)`}],{duration:1900+i*180+group*170,delay:group*100,easing:'cubic-bezier(.12,.65,.18,1)',fill:'forwards'});
   });
   el.replaceChildren(visual);
 }
 function typeScale(el){
   const target=el.textContent;el.setAttribute('aria-label',target);
   const visual=document.createElement('span');visual.setAttribute('aria-hidden','true');visual.className='scale-typing';
   const chars=[...target].map(c=>{const span=document.createElement('span');span.textContent=c;visual.append(span);return span});
   el.replaceChildren(visual);el.classList.add('arrived');
   chars.forEach((c,i)=>setTimeout(()=>{if(i)chars[i-1].classList.remove('typing-cursor');c.classList.add('typed','typing-cursor');if(i===chars.length-1)setTimeout(()=>c.classList.remove('typing-cursor'),450)},i*135));
 }

 const observer=new IntersectionObserver(entries=>{for(const e of entries){if(!e.isIntersecting)continue;const el=e.target;observer.unobserve(el);if(el.matches('.drop-heading'))el.classList.add('arrived');else if(el.matches('.metrics strong'))roll(el,[...document.querySelectorAll('.metrics strong')].indexOf(el));else{const words=el.children;setTimeout(()=>words[0].classList.add('arrived'),150);setTimeout(()=>words[1].classList.add('arrived'),650);setTimeout(()=>typeScale(words[2]),1200)}}},{threshold:.2});
 document.querySelectorAll('.drop-heading,.metrics strong,.sequence-heading').forEach(el=>observer.observe(el));
})();

const testerLicense=$('tester-license'); function updateTester(){ $('tester-price').textContent=money(1000+Number(testerLicense.value)); } testerLicense.addEventListener('change',updateTester); $('tester-inquire').addEventListener('click',()=>{$('selection').value=`Creative Tester: 3 concepts / 6 variations; unlimited organic brand social usage; ${testerLicense.selectedOptions[0].text}; ${$('tester-price').textContent} one-time`;}); document.querySelectorAll('.shop-inquire').forEach(a=>a.addEventListener('click',()=>{$('selection').value=a.dataset.offer+'; commission and Spark Ads terms to be agreed';})); updateTester();
