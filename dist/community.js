(() => {
 const $=id=>document.getElementById(id);
 const config=window.APC_COMMUNITY||{};
 let forum='';
 try {const u=new URL(config.discussionsUrl);if(u.protocol==='https:'&&u.hostname==='github.com'&&/^\/[^/]+\/[^/]+\/discussions\/?$/.test(u.pathname))forum=u.href;}catch{}
 if(forum){document.querySelectorAll('.forum-live').forEach(e=>e.hidden=false);document.querySelectorAll('.forum-pending').forEach(e=>e.hidden=true);document.querySelectorAll('.forum-link').forEach(e=>e.href=forum);}
 const email=config.contactEmail||'info@redcrocus.com';
 const mail=(subject,body,status)=>{const url='mailto:'+email+'?subject='+encodeURIComponent(subject)+'&body='+encodeURIComponent(body); window.location.href=url;status.textContent='Email draft requested. Review and send it in your email app. If it did not open, copy the message instead.';};
 const copy=async (value,status)=>{try{await navigator.clipboard.writeText(value);status.textContent='Copied to clipboard.';}catch{const t=document.createElement('textarea');t.value=value;document.body.append(t);t.select();const ok=document.execCommand('copy');t.remove();status.textContent=ok?'Copied to clipboard.':'Copy was unavailable. Select your message and copy it manually.';}};
 const topicForm=$('topic-form');
 if(topicForm){
  const search=$('topic-search'),topics=[...document.querySelectorAll('[data-topic]')];
  search.addEventListener('input',()=>{let n=0;topics.forEach(t=>{t.hidden=!t.textContent.toLowerCase().includes(search.value.trim().toLowerCase());if(!t.hidden)n++});$('topic-count').textContent=n+' '+(n===1?'prompt':'prompts');$('no-topics').hidden=n!==0;});
  document.querySelectorAll('.category-start,.topic-start').forEach(b=>b.addEventListener('click',()=>{$('topic-category').value=b.dataset.category;if(b.dataset.title)$('topic-title').value=b.dataset.title;$('start-topic').scrollIntoView({behavior:'smooth'});$('topic-title').focus({preventScroll:true});}));
  const title=()=>$('topic-title').value.trim();const draft=()=>('Category: '+$('topic-category').value+'\n\nTitle: '+title()+'\n\n'+$('topic-body').value.trim());
  topicForm.addEventListener('submit',e=>{e.preventDefault();mail('APC discussion: '+title(),draft(),$('topic-status'));});
  $('copy-topic').addEventListener('click',()=>{if(topicForm.reportValidity())copy(draft(),$('topic-status'));});
  $('open-forum').addEventListener('click',()=>{if(topicForm.reportValidity()&&forum){copy(draft(),$('topic-status'));window.open(forum,'_blank','noopener,noreferrer');}});
 }
 const contactForm=$('contact-form');
 if(contactForm){const draft=()=>('Name: '+$('contact-name').value.trim()+'\nEmail: '+$('contact-email').value.trim()+'\nOrganization: '+($('contact-org').value.trim()||'Not specified')+'\nReason: '+$('contact-reason').value+'\n\n'+$('contact-message').value.trim());
  contactForm.addEventListener('submit',e=>{e.preventDefault();mail('APC inquiry: '+$('contact-reason').value,draft(),$('contact-status'));});
  $('copy-contact').addEventListener('click',()=>{if(contactForm.reportValidity())copy(draft(),$('contact-status'));});
 }
})();
