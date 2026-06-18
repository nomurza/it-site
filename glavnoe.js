function toggleMenu(){
    var m=document.getElementById('mobMenu');
    var b=document.getElementById('burger');
    var open=m.classList.toggle('open');
    if(b)b.setAttribute('aria-expanded',open?'true':'false');
  }

  window.addEventListener('scroll', () => {
    document.getElementById('scrollTop').classList.toggle('show', window.scrollY > 400);
  });

  document.addEventListener('click', (e) => {
    const menu = document.getElementById('mobMenu');
    const burger = document.getElementById('burger');
    if (menu.classList.contains('open') && !menu.contains(e.target) && !burger.contains(e.target)) {
      menu.classList.remove('open'); if(typeof burger!=='undefined'&&burger)burger.setAttribute('aria-expanded','false');
    }
  });
