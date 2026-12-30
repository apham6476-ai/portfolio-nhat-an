(()=>{'use strict';
let off=matchMedia('(prefers-reduced-motion: reduce)').matches;
try{off=off||localStorage.getItem('an-motion')==='off'}catch(e){}
if(off||!('IntersectionObserver' in window)||!Element.prototype.animate)return;
/* [selector, kiểu] — không trùng với các khối đã có hiệu ứng sẵn */
const G=[
['#experience .job-lead h3, #experience .job-lead h4, #experience .job h3, #experience .earlier h3, #experience .job-role','left'],
['#experience .cv-list li, #edtech .do-list li','left'],
['#experience .co-logo, #ai .ai-logos li, #experience .job-thumbs button','pop'],
['#experience .evidence-strip, #edtech .part-goal, #edtech .shot-links a, #edtech .part-links a','up'],
['#ai .kicker, #ai h2, #ai .ai-intro, #ai .ai-grid article, #ai .ai-quote','up'],
['#edtech .kicker, #events .kicker, #videos h2, .profile li, .profile-layout strong','up'],
['#reels .kicker, #reels h2, #reels .reels-intro, #reels figure','up']
];
const K={left:{opacity:0,transform:'translateX(-36px)'},up:{opacity:0,transform:'translateY(40px)'},pop:{opacity:0,transform:'scale(.6)'}};
const io=new IntersectionObserver(es=>{let n=0;es.forEach(e=>{if(!e.isIntersecting)return;const el=e.target;io.unobserve(el);
const paused=document.body.classList.contains('motion-paused');
el.classList.remove('sc-wait');
if(!paused)el.animate([K[el.dataset.sc],{opacity:1,transform:'none'}],{duration:650,delay:Math.min(n++,8)*90,easing:'cubic-bezier(.2,.9,.25,1)',fill:'backwards'});});},{threshold:.05,rootMargin:'0px 0px -8% 0px'});
G.forEach(([s,k])=>document.querySelectorAll(s).forEach(el=>{if(el.dataset.sc)return;el.dataset.sc=k;el.classList.add('sc-wait');io.observe(el)}));
/* thanh tiến độ khi lướt */
const bar=document.createElement('div');bar.className='sc-bar';bar.setAttribute('aria-hidden','true');document.body.appendChild(bar);
let t=false;const upd=()=>{t=false;const max=document.documentElement.scrollHeight-innerHeight;bar.style.transform='scaleX('+(max>0?Math.min(1,scrollY/max):0)+')';
/* cuối trang: hiện hết phần còn lại */
if(max-scrollY<4)document.querySelectorAll('.sc-wait').forEach(el=>el.classList.remove('sc-wait'))};
addEventListener('scroll',()=>{if(!t){t=true;requestAnimationFrame(upd)}},{passive:true});upd();
addEventListener('beforeprint',()=>document.querySelectorAll('.sc-wait').forEach(el=>el.classList.remove('sc-wait')));
})();
