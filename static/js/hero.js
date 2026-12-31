/* CTPENN hero carousel — CTPVerse-style rotating banner over 10 slides:
   the 5 original CTPETEAMS hero images, byte-for-byte unaltered
   (true sizes, no re-framing), plus 5 LinkedIn node graphics scaled to
   the matching hero sizes (never resized heroes). True dissolve: the incoming
   slide goes fully opaque UNDERNEATH, the outgoing slide melts away on top
   over 1s. RANDOM auto-advance every 5 seconds, like CTPETEAMS: a random
   slide is shown first on load, then a random different slide every 5s.
   Prev/next arrows and swipe step linearly through DOM order.
   Includes the FIN-DSP fix: a leaving slide's link is untabbable and
   unclickable, and the leaving layer is retired once its dissolve ends,
   so no stale slide can sit on top and steal clicks from the held slide. */
(function(){
  var banner=document.getElementById('hero-banner');
  if(!banner) return;
  var captions=[
    'The thirteen foundational entities — Resofactor and Translator activate the CE entities.',
    'Where higher advanced CTP minds meet — information-based nodal networking.',
    'C-NODAL \u2014 nodes connecting to nodes.',
    'The conscious network.',
    'Consciousness \u2014 a luminous mind, connected.',
    'Energy flowing through a team.',
    'The welcome hub \u2014 one central node, the network radiating outward.',
    'C-NODAL \u2014 concentric rings around a bright central hub.',
    'The manifesto \u2014 one figure as the central node.',
    'Calling all community builders.',
    'The city portal \u2014 figures as nodes in a night city.'
  ];
  var slides=[].slice.call(banner.querySelectorAll('.hero-slide'));
  var captionEl=document.getElementById('heroCaption');
  var countEl=document.getElementById('heroCount');
  var prevBtn=document.getElementById('heroPrev');
  var nextBtn=document.getElementById('heroNext');
  if(!slides.length) return;
  var heroIdx=0, timer=null;
  var reduceMotion=false;
  try{ reduceMotion=window.matchMedia('(prefers-reduced-motion: reduce)').matches; }catch(e){}
  /* Mobile delivery: hidden slides carry no src — only data-src/data-srcset —
     so the browser downloads just the visible slide on load. Hydrate a slide
     (move its data attributes onto the real ones, <source> first so the phone
     picks the -800 file) right before it is shown. */
  function hydrateSlide(s){
    var pic=s.querySelector('picture');
    var img=s.querySelector('img');
    if(!img) return null;
    if(img.hasAttribute('data-src')){
      if(pic){
        var srcEl=pic.querySelector('source');
        if(srcEl && srcEl.hasAttribute('data-srcset')){ srcEl.setAttribute('srcset',srcEl.getAttribute('data-srcset')); srcEl.removeAttribute('data-srcset'); }
      }
      if(img.hasAttribute('data-srcset')){ img.setAttribute('srcset',img.getAttribute('data-srcset')); img.removeAttribute('data-srcset'); }
      img.setAttribute('src',img.getAttribute('data-src'));
      img.removeAttribute('data-src');
    }
    return img;
  }
  function showHero(idx,manual){
    var prevSlide=slides[heroIdx];
    heroIdx=(idx+slides.length)%slides.length;
    var nextSlide=slides[heroIdx];
    hydrateSlide(nextSlide);
    slides.forEach(function(s){
      var link=s.querySelector('a');
      if(s===nextSlide){
        /* Incoming slide goes fully opaque UNDERNEATH at once; the outgoing
           one dissolves away on top of it (see .is-leaving in the CSS). */
        s.classList.remove('is-leaving');
        s.classList.add('is-active');
        s.removeAttribute('aria-hidden');
        if(link){ link.removeAttribute('tabindex'); link.style.pointerEvents='auto'; }
      } else if(s===prevSlide){
        s.classList.remove('is-active');
        s.classList.add('is-leaving');
        s.setAttribute('aria-hidden','true');
        if(link){ link.setAttribute('tabindex','-1'); link.style.pointerEvents='none'; }
        /* Retire the leaving layer once its dissolve ends, so no stale
           slide can sit on top and steal clicks from the held slide. */
        setTimeout(function(){
          if(s.classList.contains('is-leaving') && !s.classList.contains('is-active')){
            s.classList.remove('is-leaving');
          }
        }, 1100);
      } else {
        s.classList.remove('is-active');
        s.classList.remove('is-leaving');
        s.setAttribute('aria-hidden','true');
        if(link){ link.setAttribute('tabindex','-1'); link.style.pointerEvents='none'; }
      }
    });
    if(captionEl) captionEl.textContent=captions[heroIdx]||'';
    if(countEl) countEl.textContent='Hero '+(heroIdx+1)+' of '+slides.length;
    if(manual) restart();
  }
  /* Auto-advance is RANDOM, like CTPETEAMS: each automatic step picks a
     random slide other than the current one, so the rotation never walks
     in DOM order. The Hero X of 10 counter shows whichever slide is
     current. The prev / next arrows and swipes step linearly through DOM
     order.
     Mobile load: the rotation STARTS on slide 1, the one eager in markup
     with fetchpriority=high, so the stage is never black on slow data —
     the random pick only starts from the first 5s advance. (Same rule as
     the CTPETEAMS mobile pass.) */
  /* Hydrate the target, then wait for it to decode before dissolving in
     (an image that has not decoded yet pops in mid-fade and reads as a chop)
     — but never stall the rotation on a slow image: 600ms at most. */
  function showWhenReady(idx,manual){
    var target=(idx+slides.length)%slides.length;
    var img=hydrateSlide(slides[target]);
    var done=false;
    function go(){ if(!done){ done=true; showHero(target,manual); } }
    if(img && img.decode){
      var p=null;
      try{ p=img.decode(); }catch(e){}
      if(p && p.then){ p.then(go,go); setTimeout(go,600); } else { go(); }
    } else { go(); }
  }
  function nextHero(){
    var target=heroIdx;
    while(target===heroIdx && slides.length>1){
      target=Math.floor(Math.random()*slides.length);
    }
    showWhenReady(target,false);
  }
  function stop(){ if(timer){ clearInterval(timer); timer=null; } }
  function start(){
    stop();
    if(reduceMotion || slides.length<2) return;
    timer=setInterval(nextHero,5000);
  }
  function restart(){ start(); }
  if(prevBtn) prevBtn.addEventListener('click',function(){ showHero(heroIdx-1,true); });
  if(nextBtn) nextBtn.addEventListener('click',function(){ showHero(heroIdx+1,true); });
  /* Touch swipe — swipe left for the next hero, swipe right for the previous one.
     Works alongside the prev / next arrows, the caption and the Hero X of 10 counter. */
  var swipeX=null, swipeY=null;
  function swipeStart(x,y){ swipeX=x; swipeY=y; }
  function swipeEnd(x,y){
    if(swipeX===null || x===null) { swipeX=null; swipeY=null; return; }
    var dx=x-swipeX, dy=y-swipeY;
    swipeX=null; swipeY=null;
    if(Math.abs(dx)>=40 && Math.abs(dx)>Math.abs(dy)*1.4){
      if(dx<0){ showHero(heroIdx+1,true); } else { showHero(heroIdx-1,true); }
    }
  }
  banner.addEventListener('touchstart',function(e){
    if(e.touches && e.touches.length===1){ swipeStart(e.touches[0].clientX,e.touches[0].clientY); stop(); }
  },{passive:true});
  var lastTouchNav=0;
  banner.addEventListener('touchend',function(e){
    var t=e.changedTouches && e.changedTouches[0];
    lastTouchNav=Date.now();
    swipeEnd(t?t.clientX:null, t?t.clientY:null);
    start();
  },{passive:true});
  banner.addEventListener('touchcancel',function(){ swipeX=null; swipeY=null; start(); },{passive:true});
  /* Pointer Events fallback for browsers / webviews that report swipes as pointer drags */
  var ptrDown=false;
  banner.addEventListener('pointerdown',function(e){
    if(e.pointerType==='mouse') return;
    if(Date.now()-lastTouchNav<700) return; /* same gesture already handled as a touch */
    ptrDown=true; swipeStart(e.clientX,e.clientY);
  });
  banner.addEventListener('pointerup',function(e){
    if(!ptrDown) return;
    ptrDown=false;
    if(Date.now()-lastTouchNav<700) { swipeX=null; swipeY=null; return; }
    swipeEnd(e.clientX,e.clientY);
  });
  banner.addEventListener('pointercancel',function(){ ptrDown=false; swipeX=null; swipeY=null; });
  banner.addEventListener('mouseenter',stop);
  banner.addEventListener('mouseleave',start);
  banner.addEventListener('focusin',stop);
  banner.addEventListener('focusout',start);
  document.addEventListener('visibilitychange',function(){ if(document.hidden){ stop(); } else { start(); } });
  showWhenReady(0,false);
  start();
})();
