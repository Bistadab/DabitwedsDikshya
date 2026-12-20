'use strict';
const $=id=>document.getElementById(id);
let lang='en',page=0;
const events=[
{en:{day:'FRIDAY · 15 JANUARY 2027',title:'Wedding Ceremony',bs:'१ माघ २०८३',time:'12:00 PM onwards',venue:'Galaxy Garden Resort, Bharatpur',label:'Wedding'},ne:{day:'शुक्रबार · १ माघ २०८३',title:'शुभ विवाह',bs:'१५ जनवरी २०२७',time:'दिउँसो १२ बजेदेखि',venue:'ग्यालेक्सी गार्डेन रिसोर्ट, भरतपुर',label:'विवाह'},query:'Galaxy Garden Resort, Bharatpur, Nepal',symbol:'✿'},
{en:{day:'SATURDAY · 16 JANUARY 2027',title:'Wedding Reception',bs:'२ माघ २०८३',time:'4:00 PM – 7:00 PM',venue:'Panaroma Garden, Bharatpur',label:'Reception'},ne:{day:'शनिबार · २ माघ २०८३',title:'स्वागत समारोह',bs:'१६ जनवरी २०२७',time:'साँझ ४ बजेदेखि ७ बजेसम्म',venue:'Panaroma Garden, भरतपुर',label:'स्वागत'},query:'Panaroma Garden, Bharatpur, Nepal',symbol:'❋'}];
function renderEvent(){const ev=events[page],v=ev[lang];for(const [id,key] of Object.entries({eventDay:'day',eventTitle:'title',eventBS:'bs',eventTime:'time',eventVenue:'venue'}))$(id).textContent=v[key];$('eventSymbol').textContent=ev.symbol;$('eventMap').href='https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(ev.query);$('pageCount').textContent=lang==='en'?v.label+' · '+(page+1)+' of 2':v.label+' · '+(page+1)+'/2';['weddingTab','receptionTab'].forEach((id,i)=>{$(id).classList.toggle('active',i===page);$(id).setAttribute('aria-selected',String(i===page));});$('prev').disabled=page===0;$('next').disabled=page===1;}
function setLang(value){lang=value;document.documentElement.lang=value;document.querySelectorAll('[data-en][data-ne]').forEach(el=>el.textContent=el.dataset[value]);['en','ne'].forEach(v=>{$(v).classList.toggle('active',v===value);$(v).setAttribute('aria-pressed',String(v===value));});renderEvent();}
$('en').onclick=()=>setLang('en');$('ne').onclick=()=>setLang('ne');$('weddingTab').onclick=()=>{page=0;renderEvent();};$('receptionTab').onclick=()=>{page=1;renderEvent();};$('prev').onclick=()=>{page=0;renderEvent();};$('next').onclick=()=>{page=1;renderEvent();};
function openLetter(){if($('intro').classList.contains('unsealing'))return;$('intro').classList.add('unsealing');setTimeout(()=>{$('intro').classList.add('opened');$('intro').setAttribute('aria-hidden','true');$('intro').inert=true;document.querySelector('.monogram').focus({preventScroll:true});},800);}
$('open').onclick=openLetter;$('openText').onclick=openLetter;
const target=Date.parse('2027-01-15T12:00:00+05:45');function tick(){let x=Math.max(0,Math.floor((target-Date.now())/1000));for(const [id,n] of [['days',Math.floor(x/86400)],['hours',Math.floor(x/3600)%24],['minutes',Math.floor(x/60)%60],['seconds',x%60]])$(id).textContent=String(n).padStart(2,'0');}tick();setInterval(tick,1000);
if(!matchMedia('(prefers-reduced-motion: reduce)').matches){for(let i=0;i<18;i++){const p=document.createElement('span');p.className='petal';p.style.left=(Math.random()*100)+'%';p.style.animationDuration=(9+Math.random()*12)+'s';p.style.animationDelay=(-Math.random()*20)+'s';$('petals').append(p);}}
if('IntersectionObserver' in window){document.documentElement.classList.add('js');const obs=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('show');obs.unobserve(entry.target);}}),{threshold:.08});document.querySelectorAll('.reveal').forEach(el=>obs.observe(el));}
function setMusic(open){$('musicPanel').hidden=!open;$('musicToggle').setAttribute('aria-expanded',String(open));if(open){const iframe=document.createElement('iframe');iframe.src='https://www.youtube-nocookie.com/embed/3qpxJEp4Ec4?autoplay=1&playsinline=1';iframe.title='Kudmayi (Film Version) – Saregama Music';iframe.allow='autoplay; encrypted-media; picture-in-picture';iframe.allowFullscreen=true;$('player').replaceChildren(iframe);}else $('player').replaceChildren();}
$('musicToggle').onclick=()=>setMusic($('musicPanel').hidden);$('musicClose').onclick=()=>setMusic(false);
$('share').onclick=async()=>{try{if(navigator.share){await navigator.share({title:'Dabit weds Dikshya',text:'Join us in celebrating our wedding, January 15–16, 2027.',url:location.href});}else if(navigator.clipboard){await navigator.clipboard.writeText(location.href);$('shareStatus').textContent=lang==='en'?'Invitation link copied.':'निमन्त्रणा लिंक प्रतिलिपि भयो।';}else{$('shareStatus').textContent=location.href;}}catch(e){if(e.name!=='AbortError')$('shareStatus').textContent=location.href;}};
renderEvent();
/* Open the unaltered, full photo in a keyboard-accessible gallery. */
const memoryButtons=[...document.querySelectorAll('.memory-photo')];
const memoryDialog=$('memoryDialog');
let memoryIndex=0;
function showMemory(index){memoryIndex=(index+memoryButtons.length)%memoryButtons.length;const img=memoryButtons[memoryIndex].querySelector('img');$('memoryLarge').src=img.src;$('memoryLarge').alt=img.alt;$('memoryCount').textContent=(memoryIndex+1)+' / '+memoryButtons.length;}
memoryButtons.forEach((button,index)=>button.addEventListener('click',()=>{showMemory(index);memoryDialog.showModal();$('memoryClose').focus();}));
$('memoryClose').onclick=()=>memoryDialog.close();
$('memoryPrev').onclick=()=>showMemory(memoryIndex-1);$('memoryNext').onclick=()=>showMemory(memoryIndex+1);
memoryDialog.addEventListener('keydown',event=>{if(event.key==='ArrowLeft'){event.preventDefault();showMemory(memoryIndex-1);}if(event.key==='ArrowRight'){event.preventDefault();showMemory(memoryIndex+1);}});
memoryDialog.addEventListener('click',event=>{if(event.target===memoryDialog){const bounds=memoryDialog.getBoundingClientRect();if(event.clientX<bounds.left||event.clientX>bounds.right||event.clientY<bounds.top||event.clientY>bounds.bottom)memoryDialog.close();}});


/* Unroll the parchment at the visitor's own pace, using the viewport as the moving edge. */
(function initParchment(){
  const shell=document.querySelector('.scroll-shell');
  if(!shell)return;
  const sheet=shell.querySelector('.scroll-sheet');
  const reduced=matchMedia('(prefers-reduced-motion: reduce)');
  let pending=false;
  function draw(){
    pending=false;
    if(reduced.matches){shell.classList.remove('scroll-driven');return;}
    const bounds=sheet.getBoundingClientRect();
    const viewport=window.innerHeight;
    const revealed=Math.max(0,Math.min(bounds.height,viewport*.82-bounds.top));
    const rolled=Math.max(0,bounds.height-revealed);
    shell.style.setProperty('--rolled-length',rolled.toFixed(2)+'px');
    shell.classList.add('scroll-driven');
  }
  function schedule(){if(!pending){pending=true;requestAnimationFrame(draw);}}
  window.addEventListener('scroll',schedule,{passive:true});
  window.addEventListener('resize',schedule,{passive:true});
  window.addEventListener('pageshow',schedule);
  if(reduced.addEventListener)reduced.addEventListener('change',schedule);
  if('ResizeObserver' in window)new ResizeObserver(schedule).observe(sheet);
  if(document.fonts)document.fonts.ready.then(schedule);
  draw();
})();
