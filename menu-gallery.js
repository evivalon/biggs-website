/* BIGG's menu gallery — dependency-free add-on. Edit the configuration below. */
(() => {
  'use strict';
  // Preview content: owner must approve names, photos, descriptions and optional prices before launch.
  // Each item may include a price string, e.g. "$12", and a description; omit until approved.
  const galleries = {
  "land": {
    "title": "From the Land",
    "items": [
      {
        "name": "Braised Oxtail Stroganoff",
        "image": "assets/food/braised-oxtail-stroganoff.webp",
        "thumb": "assets/food/braised-oxtail-stroganoff-thumb.webp",
        "description": "",
        "reviewNote": ""
      },
      {
        "name": "Holiday Pappardelle al Ragù Bianco",
        "image": "assets/food/holiday-pappardelle.webp",
        "thumb": "assets/food/holiday-pappardelle-thumb.webp",
        "description": "",
        "reviewNote": ""
      },
      {
        "name": "Brandied Cognac Chicken Livers",
        "image": "assets/food/cognac-chicken-livers.webp",
        "thumb": "assets/food/cognac-chicken-livers-thumb.webp",
        "description": "",
        "reviewNote": ""
      }
    ]
  },
  "rustic": {
    "title": "Rustic Sandwiches",
    "items": [
      {
        "name": "Award-Winning Italian Sandwich",
        "image": "assets/food/award-winning-italian.webp",
        "thumb": "assets/food/award-winning-italian-thumb.webp",
        "description": "",
        "reviewNote": ""
      },
      {
        "name": "Rustic Sandwich with Chips",
        "image": "assets/food/rustic-sandwich-chips.webp",
        "thumb": "assets/food/rustic-sandwich-chips-thumb.webp",
        "description": "",
        "reviewNote": "Name pending owner confirmation."
      },
      {
        "name": "Sauced Sandwich on a Toasted Bun",
        "image": "assets/food/sauced-bun-sandwich.webp",
        "thumb": "assets/food/sauced-bun-sandwich-thumb.webp",
        "description": "",
        "reviewNote": "Name pending owner confirmation."
      },
      {
        "name": "Powdered Bun Sandwich with Chips",
        "image": "assets/food/powdered-bun-sandwich.webp",
        "thumb": "assets/food/powdered-bun-sandwich-thumb.webp",
        "description": "",
        "reviewNote": "Name pending owner confirmation."
      }
    ]
  },
  "seafood": {
    "title": "Seafood Specialties",
    "items": [
      {
        "name": "Pan-Seared Fresh Halibut",
        "image": "assets/food/pan-seared-halibut.webp",
        "thumb": "assets/food/pan-seared-halibut-thumb.webp",
        "description": "",
        "reviewNote": ""
      },
      {
        "name": "Fall Scallops",
        "image": "assets/food/fall-scallops.webp",
        "thumb": "assets/food/fall-scallops-thumb.webp",
        "description": "",
        "reviewNote": ""
      },
      {
        "name": "Shrimp Fra Diavolo",
        "image": "assets/food/shrimp-fra-diavolo.webp",
        "thumb": "assets/food/shrimp-fra-diavolo-thumb.webp",
        "description": "",
        "reviewNote": ""
      },
      {
        "name": "Pan-Seared Sea Scallops & Local Shrimp",
        "image": "assets/food/scallops-local-shrimp.webp",
        "thumb": "assets/food/scallops-local-shrimp-thumb.webp",
        "description": "",
        "reviewNote": ""
      }
    ]
  },
  "all": {
    "title": "From the BIGG’s Kitchen",
    "items": [
      {
        "name": "Seared entrée with pan sauce and vegetables",
        "image": "assets/food/seared-entree.webp",
        "thumb": "assets/food/seared-entree-thumb.webp",
        "description": "",
        "reviewNote": "Name pending owner confirmation."
      },
      {
        "name": "Pan-Seared Fresh Halibut",
        "image": "assets/food/pan-seared-halibut.webp",
        "thumb": "assets/food/pan-seared-halibut-thumb.webp",
        "description": "",
        "reviewNote": ""
      },
      {
        "name": "Award-Winning Italian Sandwich",
        "image": "assets/food/award-winning-italian.webp",
        "thumb": "assets/food/award-winning-italian-thumb.webp",
        "description": "",
        "reviewNote": ""
      },
      {
        "name": "Winter Charcuterie Board",
        "image": "assets/food/winter-charcuterie-board.webp",
        "thumb": "assets/food/winter-charcuterie-board-thumb.webp",
        "description": "",
        "reviewNote": ""
      },
      {
        "name": "Holiday Pappardelle al Ragù Bianco",
        "image": "assets/food/holiday-pappardelle.webp",
        "thumb": "assets/food/holiday-pappardelle-thumb.webp",
        "description": "",
        "reviewNote": ""
      },
      {
        "name": "Fall Scallops",
        "image": "assets/food/fall-scallops.webp",
        "thumb": "assets/food/fall-scallops-thumb.webp",
        "description": "",
        "reviewNote": ""
      },
      {
        "name": "Pumpkin Pot de Crème",
        "image": "assets/food/pumpkin-pot-de-creme.webp",
        "thumb": "assets/food/pumpkin-pot-de-creme-thumb.webp",
        "description": "",
        "reviewNote": ""
      },
      {
        "name": "Wild Venison Chili",
        "image": "assets/food/wild-venison-chili.webp",
        "thumb": "assets/food/wild-venison-chili-thumb.webp",
        "description": "",
        "reviewNote": ""
      },
      {
        "name": "Braised Oxtail Stroganoff",
        "image": "assets/food/braised-oxtail-stroganoff.webp",
        "thumb": "assets/food/braised-oxtail-stroganoff-thumb.webp",
        "description": "",
        "reviewNote": ""
      },
      {
        "name": "Brandied Cognac Chicken Livers",
        "image": "assets/food/cognac-chicken-livers.webp",
        "thumb": "assets/food/cognac-chicken-livers-thumb.webp",
        "description": "",
        "reviewNote": ""
      },
      {
        "name": "BIGG’s Meatballs Pomodoro",
        "image": "assets/food/meatballs-pomodoro.webp",
        "thumb": "assets/food/meatballs-pomodoro-thumb.webp",
        "description": "",
        "reviewNote": ""
      },
      {
        "name": "Shrimp Fra Diavolo",
        "image": "assets/food/shrimp-fra-diavolo.webp",
        "thumb": "assets/food/shrimp-fra-diavolo-thumb.webp",
        "description": "",
        "reviewNote": ""
      },
      {
        "name": "Pan-Seared Sea Scallops & Local Shrimp",
        "image": "assets/food/scallops-local-shrimp.webp",
        "thumb": "assets/food/scallops-local-shrimp-thumb.webp",
        "description": "",
        "reviewNote": ""
      },
      {
        "name": "Roasted Butternut Squash Soup",
        "image": "assets/food/butternut-squash-soup.webp",
        "thumb": "assets/food/butternut-squash-soup-thumb.webp",
        "description": "",
        "reviewNote": ""
      },
      {
        "name": "Crawfish Étouffée",
        "image": "assets/food/crawfish-etouffee.webp",
        "thumb": "assets/food/crawfish-etouffee-thumb.webp",
        "description": "Illustrative image from BIGG’s Facebook post.",
        "reviewNote": "Illustrative image; the original Facebook post was labeled AI content. Owner approval pending."
      },
      {
        "name": "Rustic Sandwich with Chips",
        "image": "assets/food/rustic-sandwich-chips.webp",
        "thumb": "assets/food/rustic-sandwich-chips-thumb.webp",
        "description": "",
        "reviewNote": "Name pending owner confirmation."
      },
      {
        "name": "Sauced Sandwich on a Toasted Bun",
        "image": "assets/food/sauced-bun-sandwich.webp",
        "thumb": "assets/food/sauced-bun-sandwich-thumb.webp",
        "description": "",
        "reviewNote": "Name pending owner confirmation."
      },
      {
        "name": "Powdered Bun Sandwich with Chips",
        "image": "assets/food/powdered-bun-sandwich.webp",
        "thumb": "assets/food/powdered-bun-sandwich-thumb.webp",
        "description": "",
        "reviewNote": "Name pending owner confirmation."
      },
      {
        "name": "Sliced Meat over Rustic Pasta",
        "image": "assets/food/sliced-meat-pasta.webp",
        "thumb": "assets/food/sliced-meat-pasta-thumb.webp",
        "description": "",
        "reviewNote": "Name pending owner confirmation."
      },
      {
        "name": "Herbed Meat Entrée",
        "image": "assets/food/herbed-meat-entree.webp",
        "thumb": "assets/food/herbed-meat-entree-thumb.webp",
        "description": "",
        "reviewNote": "Name pending owner confirmation."
      },
      {
        "name": "Golden Entrée over Risotto",
        "image": "assets/food/golden-entree-risotto.webp",
        "thumb": "assets/food/golden-entree-risotto-thumb.webp",
        "description": "",
        "reviewNote": "Name pending owner confirmation."
      },
      {
        "name": "Three Plated Bites",
        "image": "assets/food/plated-bites.webp",
        "thumb": "assets/food/plated-bites-thumb.webp",
        "description": "",
        "reviewNote": "Name pending owner confirmation."
      },
      {
        "name": "Garden Salad",
        "image": "assets/food/garden-salad.webp",
        "thumb": "assets/food/garden-salad-thumb.webp",
        "description": "",
        "reviewNote": "Name pending owner confirmation."
      },
      {
        "name": "Tart with Strawberry and Cream",
        "image": "assets/food/strawberry-tart.webp",
        "thumb": "assets/food/strawberry-tart-thumb.webp",
        "description": "",
        "reviewNote": "Name pending owner confirmation."
      }
    ]
  }
};
  function init() {
    if (document.getElementById('biggs-menu-gallery')) return;
    const style = document.createElement('style');
    style.textContent = `#biggs-menu-gallery{box-sizing:border-box;width:min(960px,92vw);max-height:88vh;max-height:88dvh;padding:clamp(16px,3vw,30px);border:1px solid #c6ad83;border-radius:12px;background:#faf7f0;color:#29231c;overflow:auto;font:inherit}#biggs-menu-gallery::backdrop{background:rgba(0,0,0,.82)}#biggs-menu-gallery [hidden]{display:none!important}#biggs-menu-gallery .bg-head,#biggs-menu-gallery .bg-nav{display:flex;justify-content:space-between;align-items:center;gap:12px}#biggs-menu-gallery h2,#biggs-menu-gallery h3{font-family:Georgia,serif;font-weight:400;color:inherit;margin:0}#biggs-menu-gallery .bg-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,220px),1fr));gap:20px;margin-top:24px}#biggs-menu-gallery button{font:inherit;cursor:pointer}#biggs-menu-gallery .bg-card{border:1px solid #d8cbb9;background:white;padding:0;border-radius:8px;overflow:hidden;text-align:left;color:inherit}#biggs-menu-gallery .bg-card img{display:block;width:100%;aspect-ratio:4/3;object-fit:cover}#biggs-menu-gallery .bg-card h3{padding:15px}#biggs-menu-gallery .bg-close{border:0;background:transparent;color:inherit;font-size:32px;line-height:1;padding:8px}#biggs-menu-gallery .bg-view{text-align:center;margin-top:16px}#biggs-menu-gallery .bg-view img{display:block;width:100%;max-height:55vh;object-fit:contain;margin:16px auto}#biggs-menu-gallery .bg-action{background:#29231c;color:white;border:0;padding:12px 16px;border-radius:5px}#biggs-menu-gallery button:focus-visible,[data-gallery]:focus-visible{outline:3px solid #b88b47;outline-offset:3px}#biggs-menu-gallery .bg-empty{padding:16px 0} [data-gallery]{cursor:pointer}`;
    document.head.append(style);
    const modal = document.createElement('dialog');
    modal.id = 'biggs-menu-gallery';
    modal.setAttribute('aria-labelledby', 'bg-title');
    modal.innerHTML = `<div class="bg-head"><h2 id="bg-title">Menu Gallery</h2><button type="button" class="bg-close" aria-label="Close gallery">&times;</button></div><div class="bg-grid"></div><div class="bg-view" hidden><button type="button" class="bg-action bg-back">Back to gallery</button><img alt=""><h3 class="bg-caption"></h3><p class="bg-description" hidden></p><p class="bg-price" hidden></p><p class="bg-review" hidden></p><div class="bg-nav"><button type="button" class="bg-action bg-prev">Previous</button><span class="bg-count" aria-live="polite"></span><button type="button" class="bg-action bg-next">Next</button></div></div>`;
    document.body.append(modal);
    const $ = s => modal.querySelector(s);
    const grid = $('.bg-grid'), view = $('.bg-view'), photo = $('.bg-view img');
    let items = [], index = 0, opener = null, lastCard = null;
    function imageError(img) { img.addEventListener('error', () => { img.alt = 'Photo unavailable: ' + img.alt.replace(/^Photo unavailable: /, ''); }); }
    imageError(photo);
    function show(i) {
      if (!items.length) return;
      index = ((i % items.length) + items.length) % items.length;
      lastCard = grid.children[index] || lastCard;
      const item = items[index];
      grid.hidden = true; view.hidden = false;
      photo.alt = item.name; photo.src = item.image;
      $('.bg-caption').textContent = item.name;
      for (const [selector, value] of [['.bg-description',item.description],['.bg-price',item.price],['.bg-review',item.reviewNote]]) { const el=$(selector); el.textContent=typeof value==='string'?value:''; el.hidden=!el.textContent; }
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
        const img = document.createElement('img'); img.alt = item.name; img.loading = 'lazy'; imageError(img); img.src = item.thumb || item.image;
        const label = document.createElement('h3'); label.textContent = item.name;
        card.append(img, label);
        if (typeof item.price === 'string' && item.price.trim()) { const price=document.createElement('p');price.className='bg-card-price';price.textContent=item.price;card.append(price); }
        if (item.reviewNote) {const note=document.createElement('p');note.className='bg-card-note';note.textContent=item.reviewNote;card.append(note);}
        card.addEventListener('click', () => { lastCard = card; show(i); $('.bg-back').focus(); }); grid.append(card);
      });
      if (!modal.open) modal.showModal();
      if (trigger.dataset.galleryIndex !== undefined) { const selected = Number(trigger.dataset.galleryIndex); if (Number.isInteger(selected) && selected >= 0 && selected < items.length) { lastCard = grid.children[selected]; show(selected); } }
      $('.bg-close').focus();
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
