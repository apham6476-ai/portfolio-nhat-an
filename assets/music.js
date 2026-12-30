(()=>{'use strict';
/* Trình duyệt chặn tiếng trước khi người xem chạm trang, nên nhạc bật ở lần bấm/chạm/phím đầu tiên. */
const KEY='an-music';
let wanted=true;try{wanted=localStorage.getItem(KEY)!=='off'}catch(e){}
const EV=['pointerup','touchend','keydown','click'];
const stop=()=>EV.forEach(n=>document.removeEventListener(n,first,true));
function first(e){
 if(e.type==='keydown'&&e.key==='Escape')return;
 if(e.target.closest&&e.target.closest('.an-snd,.ni-sound')){stop();return}
 const b=document.getElementById('ni-snd')||document.getElementById('an-snd');
 stop();
 if(b&&!b.disabled&&!b.hasAttribute('data-on'))b.click();
}
if(wanted)EV.forEach(n=>document.addEventListener(n,first,true));
/* nhớ lựa chọn khi người xem tự tắt/bật */
document.addEventListener('click',e=>{const b=e.isTrusted&&e.target.closest&&e.target.closest('.an-snd,.ni-sound');
 if(b)setTimeout(()=>{try{localStorage.setItem(KEY,b.hasAttribute('data-on')?'on':'off')}catch(x){}},0)});
})();
/* phát video có tiếng thì tạm tắt nhạc nền, dừng video khác; xong thì bật lại */
(()=>{let resume=false;
const btn=()=>document.getElementById('an-snd');
document.addEventListener('play',e=>{const v=e.target;if(v.tagName!=='VIDEO'||v.muted)return;
 document.querySelectorAll('video').forEach(o=>{if(o!==v&&!o.paused)o.pause()});
 const b=btn();if(b&&b.hasAttribute('data-on')){resume=true;b.click()}},true);
const back=e=>{if(e.target.tagName!=='VIDEO'||!resume)return;setTimeout(()=>{
 if([...document.querySelectorAll('video')].some(v=>!v.paused&&!v.muted))return;
 const b=btn();if(resume&&b&&!b.hasAttribute('data-on'))b.click();resume=false},400)};
document.addEventListener('pause',back,true);document.addEventListener('ended',back,true);
})();
