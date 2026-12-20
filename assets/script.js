'use strict';
const $=id=>document.getElementById(id);
let lang='en',page=0;
const events=[
{en:{day:'FRIDAY · 15 JANUARY 2027',title:'Wedding Ceremony',bs:'१ माघ २०८३',time:'12:00 PM onwards',venue:'Galaxy Garden Resort, Bharatpur',label:'Wedding'},ne:{day:'शुक्रबार · १ माघ २०८३',title:'शुभ विवाह',bs:'१५ जनवरी २०२७',time:'दिउँसो १२ बजेदेखि',venue:'ग्यालेक्सी गार्डेन रिसोर्ट, भरतपुर',label:'विवाह'},query:'Galaxy Garden Resort, Bharatpur, Nepal',symbol:'✿'},
{en:{day:'SATURDAY · 16 JANUARY 2027',title:'Wedding Reception',bs:'२ माघ २०८३',time:'4:00 PM – 7:00 PM',venue:'Panaroma Garden, Bharatpur',label:'Reception'},ne:{day:'शनिबार · २ माघ २०८३',title:'प्रीति भोज',bs:'१६ जनवरी २०२७',time:'साँझ ४ बजेदेखि ७ बजेसम्म',venue:'Panaroma Garden, भरतपुर',label:'प्रीति भोज'},query:'Panaroma Garden, Bharatpur, Nepal',symbol:'❋'}];
function renderEvent(){const ev=events[page],v=ev[lang];for(const [id,key] of Object.entries({eventDay:'day',eventTitle:'title',eventBS:'bs',eventTime:'time',eventVenue:'venue'}))$(id).textContent=v[key];$('eventSymbol').textContent=ev.symbol;$('eventMap').href='https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(ev.query);$('pageCount').textContent=lang==='en'?v.label+' · '+(page+1)+' of 2':v.label+' · '+(page+1)+'/2';['weddingTab','receptionTab'].forEach((id,i)=>{$(id).classList.toggle('active',i===page);$(id).setAttribute('aria-selected',String(i===page));});$('prev').disabled=page===0;$('next').disabled=page===1;}
function setLang(value){lang=value;document.documentElement.lang=value;document.querySelectorAll('[data-en][data-ne]').forEach(el=>el.textContent=el.dataset[value]);['en','ne'].forEach(v=>{$(v).classList.toggle('active',v===value);$(v).setAttribute('aria-pressed',String(v===value));});renderEvent();}
$('en').onclick=()=>setLang('en');$('ne').onclick=()=>setLang('ne');$('weddingTab').onclick=()=>{page=0;renderEvent();};$('receptionTab').onclick=()=>{page=1;renderEvent();};$('prev').onclick=()=>{page=0;renderEvent();};$('next').onclick=()=>{page=1;renderEvent();};
function openLetter(){if($('intro').classList.contains('unsealing'))return;startMusic();$('intro').classList.add('unsealing');setTimeout(()=>{$('intro').classList.add('opened');$('intro').setAttribute('aria-hidden','true');$('intro').inert=true;document.querySelector('.monogram').focus({preventScroll:true});},800);}
$('open').onclick=openLetter;$('openText').onclick=openLetter;
const target=Date.parse('2027-01-15T12:00:00+05:45');function tick(){let x=Math.max(0,Math.floor((target-Date.now())/1000));for(const [id,n] of [['days',Math.floor(x/86400)],['hours',Math.floor(x/3600)%24],['minutes',Math.floor(x/60)%60],['seconds',x%60]])$(id).textContent=String(n).padStart(2,'0');}tick();setInterval(tick,1000);
if(!matchMedia('(prefers-reduced-motion: reduce)').matches){for(let i=0;i<18;i++){const p=document.createElement('span');p.className='petal';p.style.left=(Math.random()*100)+'%';p.style.animationDuration=(9+Math.random()*12)+'s';p.style.animationDelay=(-Math.random()*20)+'s';$('petals').append(p);}}
if('IntersectionObserver' in window){document.documentElement.classList.add('js');const obs=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('show');obs.unobserve(entry.target);}}),{threshold:.08});document.querySelectorAll('.reveal').forEach(el=>obs.observe(el));}
const weddingMusic=$('weddingMusic');
weddingMusic.volume=.7;
function updateMusicState(){
  const playing=!weddingMusic.paused;
  const label=$('musicLabel');
  label.dataset.en=playing?'Pause music':'Play music';
  label.dataset.ne=playing?'सङ्गीत रोक्नुहोस्':'सङ्गीत बजाउनुहोस्';
  label.textContent=label.dataset[lang];
  $('musicToggle').setAttribute('aria-pressed',String(playing));
}
function startMusic(){weddingMusic.play().catch(updateMusicState);}
$('musicToggle').onclick=()=>{if(weddingMusic.paused)startMusic();else weddingMusic.pause();};
['play','pause','ended','error'].forEach(name=>weddingMusic.addEventListener(name,updateMusicState));
$('share').onclick=async()=>{try{if(navigator.share){await navigator.share({title:'Dabit weds Dikshya',text:'Join us in celebrating our wedding, January 15–16, 2027.',url:location.href});}else if(navigator.clipboard){await navigator.clipboard.writeText(location.href);$('shareStatus').textContent=lang==='en'?'Invitation link copied.':'निमन्त्रणा लिंक प्रतिलिपि भयो।';}else{$('shareStatus').textContent=location.href;}}catch(e){if(e.name!=='AbortError')$('shareStatus').textContent=location.href;}};
renderEvent();
/* Swipeable single-photo carousel and full-screen photo viewer. */
const memoryButtons=[...document.querySelectorAll('.memory-track .memory-photo')];
const memoryDialog=$('memoryDialog');
const memoryTrack=$('memoryTrack');
let memoryIndex=0,galleryIndex=0,scrollPending=false;
const reducedGallery=matchMedia('(prefers-reduced-motion: reduce)');
function updateGallery(index){
  galleryIndex=Math.max(0,Math.min(memoryButtons.length-1,index));
  $('galleryCount').textContent=(galleryIndex+1)+' / '+memoryButtons.length;
  $('galleryPrev').disabled=galleryIndex===0;$('galleryNext').disabled=galleryIndex===memoryButtons.length-1;
  memoryButtons.forEach((button,i)=>button.tabIndex=i===galleryIndex?0:-1);
}
function goGallery(index,instant=false){
  const next=Math.max(0,Math.min(memoryButtons.length-1,index));
  memoryTrack.scrollTo({left:next*memoryTrack.clientWidth,behavior:instant||reducedGallery.matches?'instant':'smooth'});
  updateGallery(next);
}
memoryTrack.addEventListener('scroll',()=>{if(!scrollPending){scrollPending=true;requestAnimationFrame(()=>{scrollPending=false;updateGallery(Math.round(memoryTrack.scrollLeft/Math.max(1,memoryTrack.clientWidth)));});}},{passive:true});
$('galleryPrev').onclick=()=>goGallery(galleryIndex-1);
$('galleryNext').onclick=()=>goGallery(galleryIndex+1);
memoryTrack.addEventListener('keydown',event=>{if(event.key==='ArrowLeft'||event.key==='ArrowRight'){event.preventDefault();goGallery(galleryIndex+(event.key==='ArrowLeft'?-1:1));}});
window.addEventListener('resize',()=>goGallery(galleryIndex,true),{passive:true});
function showMemory(index){
  memoryIndex=(index+memoryButtons.length)%memoryButtons.length;
  const img=memoryButtons[memoryIndex].querySelector('img');
  $('memoryLarge').src=img.src;$('memoryLarge').alt=img.alt;
  $('memoryCount').textContent=(memoryIndex+1)+' / '+memoryButtons.length;
}
memoryButtons.forEach((button,index)=>button.addEventListener('click',()=>{showMemory(index);memoryDialog.showModal();$('memoryClose').focus();}));
$('memoryClose').onclick=()=>memoryDialog.close();
$('memoryPrev').onclick=()=>showMemory(memoryIndex-1);$('memoryNext').onclick=()=>showMemory(memoryIndex+1);
memoryDialog.addEventListener('close',()=>goGallery(memoryIndex,true));
memoryDialog.addEventListener('keydown',event=>{if(event.key==='ArrowLeft'){event.preventDefault();showMemory(memoryIndex-1);}if(event.key==='ArrowRight'){event.preventDefault();showMemory(memoryIndex+1);}});
let startX=0,startY=0;
$('memoryLarge').addEventListener('touchstart',event=>{startX=event.changedTouches[0].clientX;startY=event.changedTouches[0].clientY;},{passive:true});
$('memoryLarge').addEventListener('touchend',event=>{const dx=event.changedTouches[0].clientX-startX,dy=event.changedTouches[0].clientY-startY;if(Math.abs(dx)>55&&Math.abs(dx)>Math.abs(dy)*1.3)showMemory(memoryIndex+(dx<0?1:-1));},{passive:true});
memoryDialog.addEventListener('click',event=>{if(event.target===memoryDialog){const bounds=memoryDialog.getBoundingClientRect();if(event.clientX<bounds.left||event.clientX>bounds.right||event.clientY<bounds.top||event.clientY>bounds.bottom)memoryDialog.close();}});
updateGallery(0);

/* Scroll-linked parchment: the leading edge sits above the viewport's bottom,
   revealing a little less paper than each gesture scrolls on a tall screen. */
(function initParchment(){
  const track=document.querySelector('.scroll-track');
  if(!track)return;
  const shell=track.querySelector('.scroll-shell');
  const sheet=shell.querySelector('.scroll-sheet');
  const upper=shell.querySelector('.top-roller');
  const reduced=matchMedia('(prefers-reduced-motion: reduce)');
  const supportsPin=typeof CSS!=='undefined'&&CSS.supports('overflow','clip');
  let pending=false,fullyOpened=false;
  function draw(){
    pending=false;
    if(reduced.matches){
      track.classList.remove('scroll-unroll','scroll-fit');
      shell.classList.remove('scroll-driven');return;
    }
    const viewport=window.innerHeight;
    const height=sheet.offsetHeight;
    const shellHeight=shell.offsetHeight;
    if(!height||!viewport)return;
    // Pin only when the COMPLETE parchment fits with generous breathing space.
    const fits=supportsPin&&shellHeight<=viewport-108;
    const extra=fits?Math.max(100,Math.min(height*.38,viewport*.34)):0;
    const pinTop=fits?Math.max(44,(viewport-shellHeight)/2):0;
    track.style.setProperty('--extra-scroll',extra.toFixed(2)+'px');
    track.style.setProperty('--sticky-top',pinTop.toFixed(2)+'px');
    track.classList.add('scroll-unroll');
    track.classList.toggle('scroll-fit',fits);
    // Wait until the rolled parchment reaches roughly three quarters of
    // the screen. Keep the leading roller away from the bottom edge.
    const startEdge=viewport*.74;
    const start=startEdge-upper.offsetHeight;
    const trackTop=track.getBoundingClientRect().top;
    const sheetTop=sheet.getBoundingClientRect().top;
    // Finish before a pinned card leaves its sticky travel. On tall phones,
    // add a small amount of scroll travel so the paper unfurls more slowly.
    const end=fits?pinTop-extra+Math.min(36,extra*.15):0;
    const travel=fits?Math.max(1,start-end):height+Math.min(100,viewport*.13);
    const distance=fits?start-trackTop:startEdge-sheetTop;
    const fraction=Math.max(0,Math.min(1,distance/travel));
    if(fraction>=.999)fullyOpened=true;
    const rolled=fullyOpened?0:height*(1-fraction);
    shell.style.setProperty('--rolled-length',Math.max(0,rolled).toFixed(2)+'px');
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
