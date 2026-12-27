
(() => {
  for (const root of document.querySelectorAll('.wiki-carousel')) {
    const slides = [...root.querySelectorAll('.carousel-slide')];
    const controls = [...root.querySelectorAll('.carousel-controls')];
    const expandButtons = [...root.querySelectorAll('[data-carousel-expand]')];
    let current = 0, touchStart = null, dialog = null, marker = null;
    function show(index) {
      current = (index + slides.length) % slides.length;
      slides.forEach((slide, i) => { slide.hidden = i !== current; });
      for(const count of root.querySelectorAll('.carousel-count'))count.textContent=(current+1)+' / '+slides.length;
    }
    for(const button of root.querySelectorAll('[data-carousel-prev],[data-carousel-next]')){
      button.addEventListener('click',()=>{const selector=button.hasAttribute('data-carousel-prev')?'[data-carousel-prev]':'[data-carousel-next]';show(current+(selector==='[data-carousel-prev]'?-1:1));slides[current].querySelector(selector)?.focus({preventScroll:true});});
      button.hidden=slides.length<2;
    }
    root.addEventListener('keydown', event => {
      // Quartz search also consumes Escape globally; close the modal at its own boundary.
      if (event.key === 'Escape' && dialog) { event.preventDefault(); event.stopPropagation(); dialog.close(); return; }
      const index=event.key==='ArrowLeft'?current-1:event.key==='ArrowRight'?current+1:event.key==='Home'?0:event.key==='End'?slides.length-1:null;
      if(index===null)return;
      event.preventDefault();
      const focused=document.activeElement;
      const control=focused?.hasAttribute('data-carousel-prev')?'[data-carousel-prev]':focused?.hasAttribute('data-carousel-next')?'[data-carousel-next]':focused?.hasAttribute('data-carousel-expand')?'[data-carousel-expand]':null;
      show(index);
      if(control)slides[current].querySelector(control)?.focus({preventScroll:true});
    });
    const frame = root.querySelector('.carousel-slides');
    frame.addEventListener('touchstart', event => {
      touchStart = event.touches.length === 1 ? {x:event.touches[0].clientX,y:event.touches[0].clientY} : null;
    }, {passive:true});
    frame.addEventListener('touchend', event => {
      const end = event.changedTouches[0];
      if (touchStart && end) {
        const x = end.clientX - touchStart.x, y = end.clientY - touchStart.y;
        if (Math.abs(x) >= 40 && Math.abs(x) > Math.abs(y)) show(current + (x < 0 ? 1 : -1));
      }
      touchStart = null;
    }, {passive:true});
    frame.addEventListener('touchcancel', () => { touchStart = null; });
    for(const expand of expandButtons)expand.addEventListener('click', () => {
      if (dialog) { dialog.close(); return; }
      marker = document.createComment('carousel position');
      root.before(marker);
      dialog = document.createElement('dialog');
      dialog.className = 'carousel-dialog';
      dialog.setAttribute('aria-label', 'Portrait fullscreen viewer');
      document.body.append(dialog);
      dialog.append(root);
      for(const button of expandButtons){button.textContent='×';button.setAttribute('aria-label','Close fullscreen viewer');}
      dialog.addEventListener('close', () => {
        marker.replaceWith(root);
        dialog.remove();
        dialog = null;
        marker = null;
        for(const button of expandButtons){button.textContent='⤢';button.setAttribute('aria-label','Open fullscreen viewer');}
        requestAnimationFrame(() => expandButtons[current]?.focus());
      }, {once:true});
      dialog.showModal();
      expand.focus();
    });
    for(const control of controls)control.hidden=false;
    for(const count of root.querySelectorAll('.carousel-count'))count.hidden=slides.length<2;
    show(0);
  }
})();
