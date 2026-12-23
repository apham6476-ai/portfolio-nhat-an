(()=>{const on=()=>!document.body.classList.contains('motion-paused');
const all=[...document.querySelectorAll('.chapters li,.chapters,.event-grid figure,.ed-grid article,.shot-grid figure,.section-title')];
document.querySelectorAll('.ed-grid article').forEach(e=>e.classList.add('lift'));
const io=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;const el=e.target;io.unobserve(el);el.classList.add('in');
/* drop the helper class afterwards so hover effects work */
setTimeout(()=>el.classList.remove('rise'),1400)}),{threshold:.1});
all.forEach(el=>{if(on()&&!el.classList.contains('chapters')){el.classList.add('rise');el.style.transitionDelay=([...el.parentElement.children].indexOf(el)%5*90)+'ms'}io.observe(el)});
const v=document.getElementById('journey-video');
if(v){let stopped=false;v.addEventListener('pause',()=>{if(v.dataset.auto!=='1')stopped=true;v.dataset.auto=''});
new IntersectionObserver(es=>es.forEach(e=>{if(e.intersectionRatio>.5){if(on()&&!stopped)v.play().catch(()=>{})}else if(!v.paused){v.dataset.auto='1';v.pause()}}),{threshold:[0,.5,.9]}).observe(v)}
const nums=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;nums.unobserve(e.target);const el=e.target,end=el.textContent,m=end.match(/^([\d.,]+)(.*)$/);if(!m||!on())return;const sep=m[1].match(/[.,]/),n=+m[1].replace(/[.,]/g,''),t0=performance.now();
const step=t=>{const p=Math.min(1,(t-t0)/1100),x=Math.round(n*(1-Math.pow(1-p,3)));el.textContent=p<1?(sep?String(x).replace(/\B(?=(\d{3})+$)/g,sep[0]):x)+m[2]:el.getAttribute(document.documentElement.lang==='en'&&el.dataset.en?'data-en':'data-vi')||end;if(p<1)requestAnimationFrame(step)};requestAnimationFrame(step)}),{threshold:.6});
document.querySelectorAll('.stats strong').forEach(e=>nums.observe(e));})();
