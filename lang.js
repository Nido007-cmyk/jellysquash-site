/* English or Spanish: the one you chose, or the one your browser speaks. Without this file both are shown. */
(function(){var d=document.documentElement,h=location.hash,l;try{l=localStorage.getItem('jsq-lang')}catch(e){}
var casa=/^\/(es\/?)?(index\.html)?$/.test(location.pathname);if(casa&&/^\/es/.test(location.pathname)){l='es';try{localStorage.setItem('jsq-lang','es')}catch(e){}}if(h==='#es'||h==='#en')l=h.slice(1);var q=/[?&]lang=(en|es)/.exec(location.search);if(q)l=q[1];if(l!=='en'&&l!=='es')l=/^es/i.test(navigator.language||'')?'es':'en';
function pon(x,g){d.lang=x;d.setAttribute('data-l',x);if(g)try{localStorage.setItem('jsq-lang',x)}catch(e){}
var t=document.querySelector('title');if(t){if(!t.dataset.en)t.dataset.en=t.textContent;t.textContent=t.dataset[x]}
document.querySelectorAll('[data-lang]').forEach(function(b){b.setAttribute('aria-pressed',b.dataset.lang===x)});
document.querySelectorAll('img[data-alt-es]').forEach(function(i){if(!i.dataset.altEn)i.dataset.altEn=i.alt;i.alt=x==='es'?i.dataset.altEs:i.dataset.altEn});
var b=document.getElementById('tab');if(b){if(!b.dataset.en)b.dataset.en=b.getAttribute('aria-label');b.setAttribute('aria-label',b.dataset[x])}}
pon(l);document.addEventListener('DOMContentLoaded',function(){pon(d.lang);document.querySelectorAll('[data-lang]').forEach(function(b){b.addEventListener('click',function(){pon(b.dataset.lang,1);if(casa)try{history.replaceState(null,'',(b.dataset.lang==='es'?'/es/':'/')+location.hash)}catch(e){}})})});
addEventListener('hashchange',function(){if(location.hash==='#es'||location.hash==='#en')pon(location.hash.slice(1))})})();
