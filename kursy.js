let activeFilter = 'all';
  function toggleMenu(){
    var m=document.getElementById('mobMenu');
    var b=document.getElementById('burger');
    var open=m.classList.toggle('open');
    if(b)b.setAttribute('aria-expanded',open?'true':'false');
  }

  function setFilter(cat, btn){
    activeFilter = cat;
    document.querySelectorAll('.f-btn').forEach(b => b.classList.remove('active'));
    if(btn) btn.classList.add('active');
    doFilter();
    document.getElementById('cardsGrid').scrollIntoView({behavior:'smooth', block:'start'});
  }

  function doFilter(){
    const q = document.getElementById('searchInput').value.toLowerCase().trim();
    const sort = document.getElementById('sortSel').value;
    const cards = Array.from(document.querySelectorAll('.pcard[data-cat]'));

    let visible = cards.filter(card => {
      const matchCat = activeFilter === 'all' || card.dataset.cat === activeFilter;
      const matchQ = !q || card.dataset.name.toLowerCase().includes(q)
        || card.querySelector('.pcard-name').textContent.toLowerCase().includes(q)
        || card.querySelector('.pcard-desc').textContent.toLowerCase().includes(q);
      return matchCat && matchQ;
    });

    if(sort === 'price-asc') visible.sort((a,b) => +a.dataset.price - +b.dataset.price);
    if(sort === 'price-desc') visible.sort((a,b) => +b.dataset.price - +a.dataset.price);

    cards.forEach(c => { c.style.display = 'none'; });
    const grid = document.getElementById('cardsGrid');
    visible.forEach(c => { c.style.display = 'flex'; grid.appendChild(c); });

    const empty = document.getElementById('emptyState');
    empty.classList.toggle('show', visible.length === 0);
    document.getElementById('shownCount').textContent = visible.length;
  }

  window.addEventListener('scroll', () => {
    document.getElementById('scrollTop').classList.toggle('show', window.scrollY > 400);
  });
