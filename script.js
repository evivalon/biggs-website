const toggle=document.querySelector('.nav-toggle');const nav=document.querySelector('#main-nav');toggle.addEventListener('click',()=>{const isOpen=nav.classList.toggle('open');toggle.setAttribute('aria-expanded',String(isOpen));toggle.setAttribute('aria-label',isOpen?'Close navigation':'Open navigation');toggle.textContent=isOpen?'✕':'☰'});nav.querySelectorAll('a').forEach(link=>link.addEventListener('click',()=>{nav.classList.remove('open');toggle.setAttribute('aria-expanded','false');toggle.setAttribute('aria-label','Open navigation');toggle.textContent='☰'}));document.querySelector('#year').textContent=new Date().getFullYear();

// Accessible tap-to-enlarge gallery; closes with Escape, backdrop, or button.
const lightbox=document.querySelector('.gallery-lightbox');
if(lightbox&&typeof lightbox.showModal==='function'){
 const image=lightbox.querySelector('img');const caption=lightbox.querySelector('p');
 document.querySelectorAll('.gallery-grid img').forEach(item=>{
  const open=()=>{image.src=item.currentSrc||item.src;image.alt=item.alt;caption.textContent=item.alt;lightbox.showModal()};
  item.addEventListener('click',open);
  item.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();open()}});
 });
 lightbox.querySelector('.lightbox-close').addEventListener('click',()=>lightbox.close());
 lightbox.addEventListener('click',e=>{if(e.target===lightbox)lightbox.close()});
}

// V7: dismiss mobile navigation when tapping outside or pressing Escape.
document.addEventListener('keydown',event=>{if(event.key==='Escape'&&nav.classList.contains('open')){nav.classList.remove('open');toggle.setAttribute('aria-expanded','false');toggle.setAttribute('aria-label','Open navigation');toggle.textContent='☰';toggle.focus()}});
document.addEventListener('click',event=>{if(nav.classList.contains('open')&&!nav.contains(event.target)&&!toggle.contains(event.target)){nav.classList.remove('open');toggle.setAttribute('aria-expanded','false');toggle.setAttribute('aria-label','Open navigation');toggle.textContent='☰'}});

// Chef’s Features — safe text rendering, scheduled visibility, hard cap of four.
(function(){
 const section=document.getElementById('specials'), grid=document.getElementById('chef-features-grid'), empty=document.getElementById('chef-features-empty');
 if(!section||!grid||!empty)return;
 const config=window.BIGGS_FEATURES||{};
 const parts=new Intl.DateTimeFormat('en-US',{timeZone:'America/New_York',year:'numeric',month:'2-digit',day:'2-digit'}).formatToParts(new Date());
 const date=Object.fromEntries(parts.map(p=>[p.type,p.value]));const today=`${date.year}-${date.month}-${date.day}`;
 const validDate=v=>!v||(typeof v==='string'&&/^\d{4}-\d{2}-\d{2}$/.test(v));
 const max=Number.isInteger(config.maxFeatures)?Math.max(1,Math.min(4,config.maxFeatures)):4;
 const items=(Array.isArray(config.items)?config.items:[]).filter(x=>x&&x.active===true&&typeof x.name==='string'&&x.name.trim()&&validDate(x.start)&&validDate(x.end)&&(!x.start||x.start<=today)&&(!x.end||x.end>=today)).slice(0,max);
 const make=(tag,cls,value)=>{const el=document.createElement(tag);if(cls)el.className=cls;if(value)el.textContent=value;return el};
 grid.dataset.count=String(items.length);
 for(const item of items){
  const card=make('article','special-card feature-card');
  if(typeof item.image==='string'&&/^assets\/[\w./-]+\.(webp|png|jpe?g|avif)$/i.test(item.image)&&!item.image.includes('..')){const img=make('img','feature-image');img.src=item.image;img.alt=item.imageAlt||item.name;img.loading='lazy';img.addEventListener('error',()=>img.remove());card.append(img)}
  const body=make('div','feature-body');body.append(make('span','eyebrow',item.type||'Chef’s selection'),make('h3','',item.name));
  if(item.description)body.append(make('p','',item.description));if(item.price)body.append(make('p','feature-price',item.price));card.append(body);grid.append(card);
 }
 empty.hidden=items.length>0;grid.hidden=items.length===0;
 if(!items.length&&config.hideWhenEmpty===true){section.hidden=true;document.querySelectorAll('a[href="#specials"]').forEach(a=>a.hidden=true)}
})();
