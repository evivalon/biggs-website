/* BIGG's menu gallery — dependency-free add-on. Edit the configuration below. */
(() => {
  'use strict';
  // Replace descriptive labels with owner-approved dish names when supplied.
  const galleries = {
    rustic: { title: 'Rustic Sandwiches', items: [
      { name: 'Toasted sandwich with chips', image: 'assets/sandwich-hd.webp' }
    ] },
    seafood: { title: 'Seafood Specialties', items: [
      { name: 'Seafood platter', image: 'assets/seafood-hd.webp' },
      { name: 'Clams with lemon', image: 'assets/clams-hd.webp' }
    ] },
    land: { title: 'From the Land', items: [
      { name: 'Golden entrée with citrus and capers', image: 'assets/chicken-hd.webp' }
    ] }
  };
  function init() {
    if (document.getElementById('biggs-menu-gallery')) return;
    const style = document.createElement('style');
    style.textContent = `#biggs-menu-gallery{box-sizing:border-box;width:min(960px,92vw);max-height:88vh;max-height:88dvh;padding:clamp(16px,3vw,30px);border:1px solid #c6ad83;border-radius:12px;background:#faf7f0;color:#29231c;overflow:auto;font:inherit}#biggs-menu-gallery::backdrop{background:rgba(0,0,0,.82)}#biggs-menu-gallery [hidden]{display:none!important}#biggs-menu-gallery .bg-head,#biggs-menu-gallery .bg-nav{display:flex;justify-content:space-between;align-items:center;gap:12px}#biggs-menu-gallery h2,#biggs-menu-gallery h3{font-family:Georgia,serif;font-weight:400;color:inherit;margin:0}#biggs-menu-gallery .bg-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,220px),1fr));gap:20px;margin-top:24px}#biggs-menu-gallery button{font:inherit;cursor:pointer}#biggs-menu-gallery .bg-card{border:1px solid #d8cbb9;background:white;padding:0;border-radius:8px;overflow:hidden;text-align:left;color:inherit}#biggs-menu-gallery .bg-card img{display:block;width:100%;aspect-ratio:4/3;object-fit:cover}#biggs-menu-gallery .bg-card h3{padding:15px}#biggs-menu-gallery .bg-close{border:0;background:transparent;color:inherit;font-size:32px;line-height:1;padding:8px}#biggs-menu-gallery .bg-view{text-align:center;margin-top:16px}#biggs-menu-gallery .bg-view img{display:block;width:100%;max-height:55vh;object-fit:contain;margin:16px auto}#biggs-menu-gallery .bg-action{background:#29231c;color:white;border:0;padding:12px 16px;border-radius:5px}#biggs-menu-gallery button:focus-visible,[data-gallery]:focus-visible{outline:3px solid #b88b47;outline-offset:3px}#biggs-menu-gallery .bg-empty{padding:16px 0} [data-gallery]{cursor:pointer}`;
    document.head.append(style);
    const modal = document.createElement('dialog');
    modal.id = 'biggs-menu-gallery';
    modal.setAttribute('aria-labelledby', 'bg-title');
    modal.innerHTML = `<div class="bg-head"><h2 id="bg-title">Menu Gallery</h2><button type="button" class="bg-close" aria-label="Close gallery">&times;</button></div><div class="bg-grid"></div><div class="bg-view" hidden><button type="button" class="bg-action bg-back">Back to gallery</button><img alt=""><h3 class="bg-caption"></h3><p class="bg-description"></p><div class="bg-nav"><button type="button" class="bg-action bg-prev">Previous</button><span class="bg-count" aria-live="polite"></span><button type="button" class="bg-action bg-next">Next</button></div></div>`;
    document.body.append(modal);
    const $ = s => modal.querySelector(s);
    const grid = $('.bg-grid'), view = $('.bg-view'), photo = $('.bg-view img');
    let items = [], index = 0, opener = null, lastCard = null;
    function imageError(img) { img.addEventListener('error', () => { img.alt = 'Photo unavailable: ' + img.alt.replace(/^Photo unavailable: /, ''); }); }
    imageError(photo);
    function show(i) {
      if (!items.length) return;
      index = ((i % items.length) + items.length) % items.length;
      const item = items[index];
      grid.hidden = true; view.hidden = false;
      photo.alt = item.name; photo.src = item.image;
      $('.bg-caption').textContent = item.name;
      $('.bg-description').textContent = item.description || '';
      $('.bg-count').textContent = `${index + 1} / ${items.length}`;
      $('.bg-prev').disabled = $('.bg-next').disabled = items.length < 2;
    }
    function open(key, trigger) {
      const gallery = galleries[key]; if (!gallery) return;
      opener = trigger; lastCard = null;
      items = gallery.items.filter(i => i && i.name && i.image);
      $('#bg-title').textContent = gallery.title;
      grid.replaceChildren(); grid.hidden = false; view.hidden = true;
      if (!items.length) { const p = document.createElement('p'); p.className = 'bg-empty'; p.textContent = 'Food photography coming soon.'; grid.append(p); }
      items.forEach((item, i) => {
        const card = document.createElement('button'); card.type = 'button'; card.className = 'bg-card';
        const img = document.createElement('img'); img.alt = item.name; img.loading = 'lazy'; imageError(img); img.src = item.image;
        const label = document.createElement('h3'); label.textContent = item.name;
        card.append(img, label); card.addEventListener('click', () => { lastCard = card; show(i); $('.bg-back').focus(); }); grid.append(card);
      });
      if (!modal.open) modal.showModal(); $('.bg-close').focus();
    }
    $('.bg-close').addEventListener('click', () => modal.close());
    $('.bg-back').addEventListener('click', () => { view.hidden = true; grid.hidden = false; (lastCard || $('.bg-close')).focus(); });
    $('.bg-prev').addEventListener('click', () => show(index - 1));
    $('.bg-next').addEventListener('click', () => show(index + 1));
    modal.addEventListener('close', () => { if (opener && opener.isConnected) opener.focus(); });
    modal.addEventListener('click', e => { if (e.target === modal) { const r = modal.getBoundingClientRect(); if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) modal.close(); } });
    modal.addEventListener('keydown', e => { if (!view.hidden && ['ArrowLeft','ArrowRight'].includes(e.key)) { e.preventDefault(); show(index + (e.key === 'ArrowRight' ? 1 : -1)); } });
    document.addEventListener('click', e => { const trigger = e.target.closest('[data-gallery]'); if (!trigger || !galleries[trigger.dataset.gallery]) return; e.preventDefault(); open(trigger.dataset.gallery, trigger); });
    document.addEventListener('keydown', e => { const trigger = e.target.closest('[data-gallery]'); if (!trigger || trigger.matches('button,a[href]') || !['Enter',' '].includes(e.key)) return; e.preventDefault(); open(trigger.dataset.gallery, trigger); });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init, {once:true}); else init();
})();
