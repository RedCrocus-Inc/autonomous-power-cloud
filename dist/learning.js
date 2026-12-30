'use strict';
const glossary=document.querySelector('#gloss-search'), terms=[...document.querySelectorAll('.gloss-entry')], status=document.querySelector('#gloss-status');
glossary.addEventListener('input',()=>{const q=glossary.value.trim().toLowerCase();let n=0;for(const term of terms){const show=term.textContent.toLowerCase().includes(q);term.hidden=!show;if(show)n++}status.textContent=n+' '+(n===1?'term':'terms')+(q?' found':'')});
const links=[...document.querySelectorAll('.lesson-sidebar nav a')];
if('IntersectionObserver' in window){const observer=new IntersectionObserver(entries=>{const active=entries.filter(x=>x.isIntersecting).sort((a,b)=>a.boundingClientRect.top-b.boundingClientRect.top)[0];if(active){links.forEach(a=>{if(a.hash==='#'+active.target.id)a.setAttribute('aria-current','location');else a.removeAttribute('aria-current')})}},{rootMargin:'-105px 0px -60% 0px'});document.querySelectorAll('.chapter').forEach(n=>observer.observe(n));}
