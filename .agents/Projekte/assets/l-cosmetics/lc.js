/* L-Cosmetics – gemeinsames Verhalten (Startseite + Über Lisa) */
(function(){
  var d=document, b=d.body, w=window;
  var reduce=w.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var saveData=!!(navigator.connection&&navigator.connection.saveData);
  b.classList.remove('no-js');
  var yr=d.getElementById('yr'); if(yr) yr.textContent=new Date().getFullYear();

  /* Fit-Text: Schriftzug exakt auf Containerbreite skalieren */
  var fits=[].slice.call(d.querySelectorAll('[data-fit]'));
  function fitAll(){
    fits.forEach(function(el){
      var inner=el.firstElementChild; if(!inner) return;
      el.style.fontSize='100px';
      var iw=inner.getBoundingClientRect().width, cw=el.clientWidth;
      if(!iw||!cw) return;
      var fs=Math.min(100*cw/iw, parseFloat(el.getAttribute('data-fit-max')||'400'));
      el.style.fontSize=fs+'px';
      var scope=el.closest('[data-fit-scope]'); if(scope) scope.style.setProperty('--mfs',fs+'px');
    });
  }
  if(fits.length){
    fitAll();
    if(d.fonts&&d.fonts.ready) d.fonts.ready.then(fitAll);
    var rt; w.addEventListener('resize',function(){cancelAnimationFrame(rt);rt=requestAnimationFrame(fitAll)});
  }
  requestAnimationFrame(function(){requestAnimationFrame(function(){b.classList.add('loaded')})});

  /* Header + mobile Aktionsleiste */
  var header=d.getElementById('header'), mbar=d.getElementById('mbar'), hideZones=0;
  function onScroll(){
    var y=w.scrollY;
    if(header) header.classList.toggle('scrolled',y>10);
    if(mbar) mbar.classList.toggle('show',y>320 && hideZones===0);
  }
  w.addEventListener('scroll',onScroll,{passive:true}); onScroll();
  if('IntersectionObserver' in w){
    var zio=new IntersectionObserver(function(es){es.forEach(function(e){
      var was=e.target._in; e.target._in=e.isIntersecting;
      if(e.isIntersecting&&!was) hideZones++; else if(!e.isIntersecting&&was) hideZones--;
    });onScroll()},{threshold:.12});
    d.querySelectorAll('[data-hide-mbar]').forEach(function(z){zio.observe(z)});
  }

  /* Mobiles Menü */
  var burger=d.getElementById('burger'), mm=d.getElementById('mobileMenu');
  function setMenu(o){
    b.classList.toggle('menu-open',o);
    burger.setAttribute('aria-expanded',o);
    burger.setAttribute('aria-label',o?'Menü schließen':'Menü öffnen');
    mm.setAttribute('aria-hidden',!o);
    b.style.overflow=o?'hidden':'';
  }
  if(burger&&mm){
    burger.addEventListener('click',function(){setMenu(!b.classList.contains('menu-open'))});
    mm.querySelectorAll('a').forEach(function(a){a.addEventListener('click',function(){setMenu(false)})});
  }

  /* Scroll-Reveal */
  var els=d.querySelectorAll('.rv,.clip');
  if('IntersectionObserver' in w){
    var io=new IntersectionObserver(function(en){en.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{rootMargin:'0px 0px -8% 0px',threshold:.06});
    els.forEach(function(el){io.observe(el)});
  } else els.forEach(function(el){el.classList.add('in')});

  /* Videos: erst laden & abspielen, wenn sichtbar (kein Autoplay bei reduzierter Bewegung / Datensparmodus) */
  var vids=[].slice.call(d.querySelectorAll('video[data-src]'));
  if(vids.length && !reduce && !saveData && 'IntersectionObserver' in w){
    var vio=new IntersectionObserver(function(en){en.forEach(function(e){
      var v=e.target;
      if(e.isIntersecting){
        if(!v.src){v.src=v.getAttribute('data-src');v.load();}
        var p=v.play(); if(p&&p.catch) p.catch(function(){});
      } else if(!v.paused) v.pause();
    })},{threshold:.3});
    vids.forEach(function(v){v.muted=true;v.setAttribute('muted','');vio.observe(v)});
  }

  /* Kostenloses Beratungsgespräch: Calendly erst nach Klick laden (Zwei-Klick-Lösung) */
  d.querySelectorAll('[data-cal-load]').forEach(function(btn){
    btn.addEventListener('click',function(){
      var card=btn.closest('.booking'); if(!card) return;
      var holder=card.querySelector('.cal-frame');
      if(holder && !holder.querySelector('iframe')){
        var f=d.createElement('iframe');
        f.src=card.getAttribute('data-cal-url');
        f.title='Kostenloses Beratungsgespräch buchen (Calendly)';
        f.loading='eager';
        f.setAttribute('allow','payment');
        f.addEventListener('load',function(){var l=card.querySelector('.cal-loading');if(l)l.remove()});
        holder.appendChild(f);
      }
      card.classList.add('is-loaded');
      var top=card.getBoundingClientRect().top+w.scrollY-(parseInt(getComputedStyle(d.documentElement).scrollPaddingTop)||76)-12;
      w.scrollTo({top:top,behavior:reduce?'auto':'smooth'});
    });
  });

  /* Behandlung angeklickt → WhatsApp-/Mail-Text personalisieren */
  var wa=d.getElementById('waBtn'), mail=d.getElementById('mailBtn');
  d.querySelectorAll('[data-service]').forEach(function(c){
    c.addEventListener('click',function(){
      var s=c.getAttribute('data-service');
      if(wa) wa.href='https://wa.me/4917681222688?text='+encodeURIComponent('Hallo Lisa, ich interessiere mich für '+s+' und möchte gerne einen Termin anfragen.');
      if(mail) mail.href='mailto:info@l-cosmetics.de?subject='+encodeURIComponent('Terminanfrage: '+s);
    });
  });

  /* Rechtliches (Modals) */
  function closeModals(){d.querySelectorAll('.modal.open').forEach(function(m){m.classList.remove('open')});b.style.overflow=''}
  d.querySelectorAll('[data-modal]').forEach(function(btn){btn.addEventListener('click',function(){
    var m=d.getElementById('m-'+btn.getAttribute('data-modal')); if(!m) return;
    m.classList.add('open'); b.style.overflow='hidden'; var x=m.querySelector('[data-close]'); if(x) x.focus();
  })});
  d.querySelectorAll('.modal').forEach(function(m){m.addEventListener('click',function(e){if(e.target===m||e.target.closest('[data-close]'))closeModals()})});
  d.addEventListener('keydown',function(e){
    if(e.key!=='Escape') return;
    closeModals();
    if(b.classList.contains('menu-open')) setMenu(false);
  });

  w.LC={reduce:reduce};
})();
