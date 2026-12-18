(()=>{
const top=document.querySelector('.top'),nav=top?.querySelector('nav');
if(nav){
 const b=document.createElement('button');b.type='button';b.className='kam-nav-toggle';
 const tr=document.documentElement.lang.startsWith('tr');
 b.textContent=tr?'Menü':'Menu';b.setAttribute('aria-expanded','false');
 nav.id=nav.id||'site-navigation';b.setAttribute('aria-controls',nav.id);
 nav.before(b);
 const close=()=>{top.classList.remove('kam-nav-open');b.setAttribute('aria-expanded','false')};
 b.addEventListener('click',()=>{const open=top.classList.toggle('kam-nav-open');b.setAttribute('aria-expanded',String(open))});
 nav.addEventListener('click',e=>{if(e.target.closest('a'))close()});
 document.addEventListener('keydown',e=>{if(e.key==='Escape'&&top.classList.contains('kam-nav-open')){close();b.focus()}});
 document.addEventListener('click',e=>{if(!top.contains(e.target))close()});
 matchMedia('(min-width:861px)').addEventListener('change',close);
}
const bar=document.createElement('div');bar.className='kam-progress';bar.setAttribute('aria-hidden','true');document.body.append(bar);
let pending=false;
const update=()=>{pending=false;const h=document.documentElement.scrollHeight-innerHeight;bar.style.transform='scaleX('+ (h>0?Math.min(1,Math.max(0,scrollY/h)):0)+')'};
addEventListener('scroll',()=>{if(!pending){pending=true;requestAnimationFrame(update)}},{passive:true});addEventListener('resize',update);update();
if('IntersectionObserver'in window&&!matchMedia('(prefers-reduced-motion: reduce)').matches){
 const observer=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('kam-visible');observer.unobserve(e.target)}}),{threshold:0.08});
 document.querySelectorAll('main > section').forEach(el=>{el.classList.add('kam-reveal');observer.observe(el)});
}
})();
(()=>{
 const labels=[...document.querySelectorAll('.rail b')], floors=[...document.querySelectorAll('.floor')];
 if(!labels.length||!floors.length)return;
 const update=()=>{
   let current=0;
   floors.slice(0,labels.length-1).forEach((floor,i)=>{if(floor.getBoundingClientRect().top<=innerHeight*.5)current=i+1});
   labels.forEach((label,i)=>label.classList.toggle('kam-current',i===current));
 };
 addEventListener('scroll',update,{passive:true});addEventListener('resize',update);update();
})();
