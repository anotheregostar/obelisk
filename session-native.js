
for(const widget of document.querySelectorAll('[data-session-widget]')){
 const rows=()=>[...widget.querySelectorAll('.session-native-row')].filter(r=>r.closest('[data-session-widget]')===widget);
 const filtered=()=>rows().filter(r=>!r.hidden);
 function setFilter(key){for(const b of widget.querySelectorAll('[data-session-filter]'))b.setAttribute('aria-pressed',String(b.dataset.sessionFilter===key));for(const row of rows())row.hidden=key!=='all'&&row.dataset.sessionKind!==key;}
 for(const b of widget.querySelectorAll('[data-session-filter]'))b.addEventListener('click',()=>setFilter(b.dataset.sessionFilter));
 for(const b of widget.querySelectorAll('[data-session-more]')){
  const limit=Number(b.dataset.sessionMore);if(!Number.isSafeInteger(limit)||limit<1)continue;
  const paint=all=>{rows().forEach((r,i)=>r.hidden=!all&&i>=limit);b.setAttribute('aria-expanded',String(all));b.textContent=all?'Show fewer moments':'Show more ('+(rows().length-limit)+' more)';};
  // The sanitized server HTML can omit boolean hidden attributes. Apply the
  // declared initial state at startup, not only after the first click.
  paint(false);b.addEventListener('click',()=>paint(b.getAttribute('aria-expanded')!=='true'));
 }
 for(const b of widget.querySelectorAll('[data-session-expand],[data-session-collapse]'))b.addEventListener('click',()=>{for(const row of filtered())row.open=b.hasAttribute('data-session-expand');});
 widget.addEventListener('click',event=>{
  const btn=event.target.closest('[data-session-jump]');if(!btn)return;
  const scene=[...document.querySelectorAll('[data-session-scene]')].filter(x=>x.dataset.sessionScene===btn.dataset.sessionJump);
  if(scene.length!==1)return;
  scene[0].closest('[data-session-widget]')?.querySelector('[data-session-filter="all"]')?.click();
  scene[0].open=true;scene[0].scrollIntoView({block:'center',behavior:'smooth'});scene[0].querySelector('summary')?.focus({preventScroll:true});
 });
}
