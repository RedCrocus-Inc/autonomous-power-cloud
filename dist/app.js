'use strict';
let projects=[], activeFilter='all', view='beginner', lastTrigger=null;
const grid=document.querySelector('#project-grid'), dialog=document.querySelector('#project-dialog');
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function render(){
 document.querySelector("#project-count").textContent=projects.length;
 const list=projects.filter(p=>activeFilter==='all'||p.group===activeFilter);
 grid.innerHTML=list.map(p=>`${p.id==='optimize'?'<a class="project-card" href="optimize.html" aria-label="Explore Optimize">':'<button class="project-card" data-project="'+esc(p.id)+'" aria-label="Explore '+esc(p.name)+'">'}<div class="card-top"><span class="tile-icon" aria-hidden="true">${esc(p.icon)}</span><span class="tile-stage ${p.stage==='First focus'?'first':''}">${esc(p.stage)}</span></div><span class="tile-name">APC ${esc(p.name)}</span><h3>${esc(view==='beginner'?p.slug:p.professional)}</h3><p>${esc(p[view])}</p><div class="tile-impact"><strong>${esc(p.goal)}</strong><span>${esc(p.contribution)}</span></div><span class="card-action">Explore project <span aria-hidden="true">+</span></span>${p.id==='optimize'?' </a>':'</button>'}`).join('');
 document.querySelectorAll('.filter').forEach(b=>{const on=b.dataset.filter===activeFilter;b.classList.toggle('active',on);b.setAttribute('aria-pressed',on)});
 document.querySelectorAll('.view').forEach(b=>{const on=b.dataset.view===view;b.classList.toggle('active',on);b.setAttribute('aria-pressed',on)});
}
function showProject(id, trigger){
 const p=projects.find(x=>x.id===id);if(!p)return;
 lastTrigger=trigger||document.activeElement;
 document.querySelector('#dialog-content').innerHTML=`<div class="eyebrow">APC ${esc(p.name.toUpperCase())} · ${esc(p.stage)}</div><h2 id="dialog-title">${esc(p.slug)}</h2><p>${esc(p.beginner)}</p><div class="dialog-impact"><h3>How this advances the vision</h3><strong>${esc(p.goal)}</strong><p>${esc(p.contribution)}</p><h3>How we propose to measure progress</h3><p>${esc(p.measure)}</p></div><h3>Professional focus</h3><p>${esc(p.expert)}</p><h3>What we plan to build</h3><ul>${p.features.map(f=>`<li>${esc(f)}</li>`).join('')}</ul><h3>Who it is for</h3><p>${esc(p.users)}</p><h3>Open and commercial editions</h3><div class="dialog-packages"><div><h3>Open source</h3><p>${esc(p.open)}</p></div><div><h3>Commercial</h3><p>${esc(p.commercial)}</p></div></div><div class="dialog-status"><strong>Development status:</strong> ${esc(p.status)}</div>`;
 dialog.setAttribute('aria-labelledby','dialog-title');dialog.showModal();
}
document.addEventListener('click',e=>{
 const button=e.target.closest('button,a');if(!button)return;
 if(button.dataset.filter){activeFilter=button.dataset.filter;render();}
 if(button.dataset.view){view=button.dataset.view;render();}
 if(button.dataset.filterLink){activeFilter=button.dataset.filterLink;render();}
 if(button.dataset.project){showProject(button.dataset.project,button);}
 if(button.dataset.projectLink){e.preventDefault();showProject(button.dataset.projectLink,button);}
});
dialog.querySelector('.close').addEventListener('click',()=>dialog.close());
dialog.addEventListener('click',e=>{if(e.target===dialog)dialog.close()});
dialog.addEventListener('close',()=>lastTrigger?.focus());
const menu=document.querySelector('.menu'),nav=document.querySelector('#navlinks');
menu.addEventListener('click',()=>{let open=nav.classList.toggle('open');menu.setAttribute('aria-expanded',open)});
nav.addEventListener('click',e=>{if(e.target.closest('a')){nav.classList.remove('open');menu.setAttribute('aria-expanded','false')}});
const power=document.querySelector('#power'),rate=document.querySelector('#rate'),usd=new Intl.NumberFormat('en-US',{style:'currency',currency:'USD',maximumFractionDigits:0});
function calc(){document.querySelector('#power-value').textContent=power.value+' kW';document.querySelector('#rate-value').textContent='$'+rate.value+'/kW';document.querySelector('#savings').textContent=usd.format(Number(power.value)*Number(rate.value));}
power.addEventListener('input',calc);rate.addEventListener('input',calc);calc();
// The bundled data makes the complete homepage work offline and under file://.
// On a web server the editable JSON catalog remains the authoritative source.
const bundled=window.APC_PROJECTS;
if(Array.isArray(bundled)&&bundled.length){projects=bundled;render();}
if(location.protocol==='http:'||location.protocol==='https:'){
 fetch('projects.json').then(r=>{if(!r.ok)throw Error('Cannot load portfolio');return r.json()}).then(data=>{
  if(!Array.isArray(data)||!data.length)throw Error('Invalid catalog');
  if(JSON.stringify(data)!==JSON.stringify(projects)){projects=data;render();}
 }).catch(()=>{if(!projects.length)grid.textContent='The project catalog could not load. Please reload the page.';});
}else if(!projects.length){grid.textContent='The project catalog could not load. Ensure projects-data.js is beside index.html.';}

