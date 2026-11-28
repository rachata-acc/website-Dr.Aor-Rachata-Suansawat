(function(){
  var h=document.querySelector('header'),bar=h&&h.querySelector('.bar');
  if(bar){
    var b=document.createElement('button');b.type='button';b.className='menu-btn';b.setAttribute('aria-label','Menu');b.setAttribute('aria-expanded','false');
    b.innerHTML='<svg viewBox="0 0 24 24"><path d="M4 7h16M4 12h16M4 17h16"/></svg>';
    bar.insertBefore(b,bar.querySelector('nav'));
    b.addEventListener('click',function(){var o=h.classList.toggle('open');b.setAttribute('aria-expanded',o)});
    h.querySelectorAll('nav a').forEach(function(a){a.addEventListener('click',function(){h.classList.remove('open');b.setAttribute('aria-expanded','false')})});
  }
  var t=document.createElement('button');t.type='button';t.className='to-top';t.setAttribute('aria-label','Back to top');
  t.innerHTML='<svg viewBox="0 0 24 24"><path d="M12 19V5M5 12l7-7 7 7"/></svg>';
  document.body.appendChild(t);
  t.addEventListener('click',function(){window.scrollTo({top:0,behavior:'smooth'})});
  function chk(){t.classList.toggle('show',window.scrollY>500)}
  window.addEventListener('scroll',chk,{passive:true});chk();
})();
