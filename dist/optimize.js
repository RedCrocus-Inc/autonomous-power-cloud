'use strict';
const menu=document.querySelector('.menu'),nav=document.querySelector('#navlinks');
menu.addEventListener('click',()=>{const open=nav.classList.toggle('open');menu.setAttribute('aria-expanded',String(open));});
nav.addEventListener('click',e=>{if(e.target.closest('a')){nav.classList.remove('open');menu.setAttribute('aria-expanded','false')}});
const form=document.querySelector('#pilot-form'),status=document.querySelector('#pilot-status');
const names={bill:'Bill Intelligence',rate:'Rate Optimization',incentive:'Incentive Navigator'};
document.querySelectorAll('[data-service]').forEach(a=>a.addEventListener('click',()=>{form.querySelectorAll('[name=service]').forEach(c=>c.checked=c.value===a.dataset.service);}));
function draft(){
 if(!form.reportValidity())return null;
 const services=[...form.querySelectorAll('[name=service]:checked')].map(c=>names[c.value]);
 if(!services.length){status.textContent='Please choose at least one service.';form.querySelector('[name=service]').focus();return null;}
 const town=document.querySelector('#town').value.trim()||'Not specified';
 return ['Hello APC Optimize,','', 'I am interested in a Massachusetts pilot review.','Services: '+services.join(', '),'Electric utility: '+document.querySelector('#utility').value,'Customer type: '+document.querySelector('#customer').value,'Municipality: '+town,'','Please let me know the scope, eligibility, next steps and any applicable costs. I can discuss an appropriate way to share redacted bill data.','Thank you.'].join('\n');
}
form.addEventListener('submit',e=>{e.preventDefault();const body=draft();if(!body)return;status.textContent='Email draft prepared. Review it in your email app before sending, or use Copy inquiry if your email app does not open.';location.href='mailto:info@redcrocus.com?subject='+encodeURIComponent('APC Optimize Massachusetts pilot inquiry')+'&body='+encodeURIComponent(body);});
document.querySelector('#copy-inquiry').addEventListener('click',async()=>{const body=draft();if(!body)return;try{await navigator.clipboard.writeText(body);status.textContent='Inquiry copied. Paste into an email to info@redcrocus.com when ready.'}catch{status.textContent='Copy was not available. Use Open email draft instead.'}});
