(function(){
var NJ=window.NJ=window.NJ||{};
NJ.RM=false;try{NJ.RM=matchMedia('(prefers-reduced-motion: reduce)').matches}catch(e){}
NJ.$=function(s,r){return(r||document).querySelector(s)};
NJ.$$=function(s,r){return Array.prototype.slice.call((r||document).querySelectorAll(s))};
NJ.esc=function(s){return String(s==null?'':s).replace(/[&<>"']/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})};
var IC={search:'<circle cx="11" cy="11" r="6.5"/><path d="M16 16l4.5 4.5"/>',user:'<circle cx="12" cy="8" r="3.5"/><path d="M5 20c0-4 3-6 7-6s7 2 7 6"/>',heart:'<path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z"/>',bag:'<path d="M5 8h14l-1 12H6L5 8z"/><path d="M9 8V6a3 3 0 0 1 6 0v2"/>',menu:'<path d="M4 7h16M4 12h16M4 17h10"/>',close:'<path d="M6 6l12 12M18 6L6 18"/>',plus:'<path d="M12 5v14M5 12h14"/>',minus:'<path d="M5 12h14"/>',chev:'<path d="M9 5l7 7-7 7"/>',trash:'<path d="M5 7h14M10 7V5h4v2M7 7l1 13h8l1-13"/>',check:'<path d="M5 12.5l4.5 4.5L19 7.5"/>',phone:'<path d="M6 4h3l1.5 4-2 1.5a11 11 0 0 0 6 6L16 13.5l4 1.5v3a2 2 0 0 1-2 2A14 14 0 0 1 4 6a2 2 0 0 1 2-2z"/>',wa:'<path d="M4 20l1.3-4.2A8 8 0 1 1 8.4 18.8L4 20z"/><path d="M9 9c0 3 3 6 6 6l1-1.5-2-1-1 .7c-1-.4-2-1.4-2.4-2.4l.7-1-1-2L9 9z"/>',star:'<path d="M12 4l2.4 5 5.4.7-4 3.8 1 5.4L12 16.3 7.2 18.9l1-5.4-4-3.8 5.4-.7L12 4z"/>'};
NJ.ico=function(n,cls){return '<svg class="ic'+(cls?' '+cls:'')+'" viewBox="0 0 24 24" aria-hidden="true">'+IC[n]+'</svg>'};

/* ---- catalogue helpers ---- */
NJ.prod=function(id){return NJ.data.products.filter(function(p){return p.id===id})[0]};
NJ.cat=function(id){return NJ.data.categories.filter(function(c){return c.id===id})[0]};
NJ.unit=function(l){var p=NJ.prod(l.id);if(!p)return 0;if(l.size!=null&&p.sizes&&p.sizes[l.size])return p.sizes[l.size].p;return p.sale||p.price};
NJ.hex=function(v){return typeof v==='string'&&/^#[0-9a-fA-F]{3,8}$/.test(v)?v:'#888'};
/* cart/wishlist come from browser storage, which can be edited or corrupted: keep only valid lines */
NJ.cleanCart=function(){
 var out=[];(Array.isArray(NJ.cart)?NJ.cart:[]).forEach(function(l){
  if(!l||typeof l!=='object')return;var p=NJ.prod(l.id);if(!p||p.stock<=0)return;
  var sh=(l.shade!=null&&p.shades&&p.shades[l.shade])?+l.shade:null,sz=(l.size!=null&&p.sizes&&p.sizes[l.size])?+l.size:null,q=Math.floor(+l.qty);
  if(!(q>0))return;q=Math.min(q,p.stock,20);
  var m=out.filter(function(x){return x.id===p.id&&x.shade===sh&&x.size===sz})[0];if(m)m.qty=Math.min(p.stock,20,m.qty+q);else out.push({id:p.id,shade:sh,size:sz,qty:q})});
 NJ.cart=out;NJ.saveCart();
 NJ.wish=(Array.isArray(NJ.wish)?NJ.wish:[]).filter(function(id,i,a){return typeof id==='string'&&NJ.prod(id)&&a.indexOf(id)===i});NJ.saveWish();
};
NJ.cartCount=function(){return NJ.cart.reduce(function(n,l){return n+l.qty},0)};
NJ.cartTotal=function(){return NJ.cart.reduce(function(n,l){return n+NJ.unit(l)*l.qty},0)};
NJ.saveCart=function(){NJ.store.wr('nj.cart',NJ.cart)};
NJ.saveWish=function(){NJ.store.wr('nj.wish',NJ.wish)};

/* ---- toast ---- */
NJ.toast=function(msg){
 var box=NJ.$('#toasts'),el=document.createElement('div');el.className='toast';el.textContent=msg;box.appendChild(el);
 setTimeout(function(){el.classList.add('out');setTimeout(function(){el.remove()},300)},2200);
};

/* ---- motion helpers (all skip when the device asks for reduced motion) ---- */
var io=null;
NJ.reveal=function(root){
 var els=NJ.$$('[data-r]:not(.in)',root||document);
 if(NJ.RM||!('IntersectionObserver' in window)){els.forEach(function(e){e.classList.add('in')});return}
 if(!io)io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{rootMargin:'0px 0px -6% 0px',threshold:.05});
 els.forEach(function(e){io.observe(e)});
};
NJ.stagger=function(root){NJ.$$('[data-stg]',root).forEach(function(box){NJ.$$('[data-r]',box).forEach(function(e,i){e.style.setProperty('--d',Math.min(i,6)*60+'ms')})})};
NJ.bump=function(el){if(!el||NJ.RM)return;el.classList.remove('bump');void el.offsetWidth;el.classList.add('bump')};
NJ.fly=function(fromEl){
 var bag=NJ.$('#bagBtn');if(!fromEl||!bag||NJ.RM||!fromEl.animate)return;
 var a=fromEl.getBoundingClientRect(),b=bag.getBoundingClientRect();
 var c=document.createElement('div');c.className='fly';c.setAttribute('aria-hidden','true');c.style.cssText='left:'+a.left+'px;top:'+a.top+'px;width:'+a.width+'px;height:'+a.height+'px';var cl=fromEl.cloneNode(true);cl.removeAttribute('id');cl.setAttribute('width','100%');cl.setAttribute('height','100%');c.appendChild(cl);document.body.appendChild(c);
 var dx=b.left+b.width/2-(a.left+a.width/2),dy=b.top+b.height/2-(a.top+a.height/2);
 var an=c.animate([{transform:'translate(0,0) scale(1)',opacity:1},{transform:'translate('+dx*.6+'px,'+(dy*.6-60)+'px) scale(.5)',opacity:1,offset:.55},{transform:'translate('+dx+'px,'+dy+'px) scale(.08)',opacity:.2}],{duration:650,easing:'cubic-bezier(.5,0,.3,1)'});
 an.onfinish=function(){c.remove();NJ.bump(NJ.$('#bagCnt'));NJ.bump(bag)};
};
NJ.countTo=function(el,to){
 if(!el)return;var from=+el.dataset.v||0;el.dataset.v=to;
 if(NJ.RM||from===to){el.textContent=NJ.price(to);return}
 var t0=performance.now();(function f(t){var k=Math.min(1,(t-t0)/350),v=Math.round(from+(to-from)*(1-Math.pow(1-k,3)));el.textContent=NJ.price(v);if(k<1)requestAnimationFrame(f)})(t0);
};
/* spotlight follows the pointer on any .spot element */
document.addEventListener('pointermove',function(e){
 if(NJ.RM||e.pointerType==='touch')return;
 var s=e.target.closest&&e.target.closest('.spot');if(!s)return;
 var r=s.getBoundingClientRect();s.style.setProperty('--mx',(e.clientX-r.left)+'px');s.style.setProperty('--my',(e.clientY-r.top)+'px');
},{passive:true});

/* ---- product card ---- */
NJ.card=function(p,i){
 var fav=NJ.wish.indexOf(p.id)>-1,cat=NJ.cat(p.cat),hasVar=(p.shades&&p.shades.length)||(p.sizes&&p.sizes.length),oos=p.stock<=0;
 var dots=(p.shades||[]).slice(0,5).map(function(s){return '<i style="background:'+NJ.hex(s.hex)+'"></i>'}).join('');
 var badge=p.sale?'<span class="bdg sale">'+NJ.t('saleB')+'</span>':(p.badge==='new'?'<span class="bdg">'+NJ.t('newB')+'</span>':'');
 var price=p.sizes&&p.sizes.length?(NJ.lang==='ar'?'من ':'From ')+NJ.price(Math.min.apply(null,p.sizes.map(function(s){return s.p}))):(p.sale?'<s>'+NJ.price(p.price)+'</s> '+NJ.price(p.sale):NJ.price(p.price));
 var btn=oos?'<span class="oos">'+NJ.t('out')+'</span>':(hasVar?'<a class="add" href="#/p/'+p.id+'">'+NJ.t('choose')+'</a>':'<button class="add" type="button" data-act="quick" data-id="'+p.id+'" aria-label="'+NJ.t('add')+': '+NJ.esc(NJ.L(p.name))+'">'+NJ.ico('plus')+'<span>'+NJ.t('add')+'</span></button>');
 return '<article class="pc spot" data-r style="--d:'+Math.min(i||0,6)*60+'ms">'
  +'<a class="pc-media" href="#/p/'+p.id+'" tabindex="-1" aria-hidden="true">'+NJ.art(p)+badge+'</a>'
  +'<button class="fav" type="button" data-act="fav" data-id="'+p.id+'" aria-pressed="'+fav+'" aria-label="'+NJ.t('wish')+': '+NJ.esc(NJ.L(p.name))+'">'+NJ.ico('heart')+'</button>'
  +'<div class="pc-info"><h3><a href="#/p/'+p.id+'">'+NJ.esc(NJ.L(p.name))+'</a></h3><p class="sub">'+NJ.esc(NJ.L(cat.name))+'</p>'+(dots?'<div class="dots" aria-hidden="true">'+dots+'</div>':'')
  +'<div class="pc-row"><span class="price">'+price+'</span>'+btn+'</div></div></article>';
};
})();
