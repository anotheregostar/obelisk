
for(const group of document.querySelectorAll('[data-quest-filter-group]')){
 for(const button of group.querySelectorAll('[data-quest-filter]'))button.addEventListener('click',()=>{
  for(const b of group.querySelectorAll('[data-quest-filter]'))b.setAttribute('aria-pressed',String(b===button));
  for(const row of group.querySelectorAll('[data-quest-key]'))row.hidden=button.dataset.questFilter!=='all'&&!row.dataset.questKey.split(' ').includes(button.dataset.questFilter);
 });
}

for(const timeline of document.querySelectorAll('[data-character-timeline]')){
 for(const b of timeline.querySelectorAll('[data-timeline-filter]'))b.addEventListener('click',()=>{
  for(const x of timeline.querySelectorAll('[data-timeline-filter]'))x.setAttribute('aria-pressed',String(x===b));
  for(const d of timeline.querySelectorAll('[data-timeline-date]'))d.hidden=b.dataset.timelineFilter!=='all'&&d.dataset.timelineDate!==b.dataset.timelineFilter;
 });
 for(const b of timeline.querySelectorAll('[data-timeline-expand],[data-timeline-collapse]'))b.addEventListener('click',event=>{
  event.preventDefault();event.stopPropagation();
  const scope=b.closest('.pc-session-group,.character-timeline-day')||timeline;
  const expand=b.hasAttribute('data-timeline-expand');
  if(expand&&scope.matches('details'))scope.open=true;
  for(const d of scope.querySelectorAll('.character-scene'))if(!d.closest('[hidden]'))d.open=expand;
 });
}
