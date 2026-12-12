(function(){
var NJ=window.NJ,t=NJ.t,L=NJ.L,esc=NJ.esc,$=NJ.$,$$=NJ.$$;
NJ.cart=NJ.store.rd('nj.cart',[]);NJ.wish=NJ.store.rd('nj.wish',[]);NJ.user=null;
try{var lg=localStorage.getItem('nj.lang');if(lg==='en'||lg==='ar')NJ.lang=lg}catch(e){}
var view=$('#view'),pend=0;

/* ---------- chrome (header, footer, drawers) ---------- */
function chrome(){
 var d=NJ.data,s=d.settings,ar=NJ.lang==='ar';
 document.documentElement.lang=NJ.lang;document.documentElement.dir=ar?'rtl':'ltr';
 $('#skip').textContent=t('skip');
 $('#ann').innerHTML='<div class="ann-in"><span>'+esc(L(s.announcement))+'</span></div>';
 var nav=d.categories.map(function(c){return '<a href="#/c/'+c.id+'">'+esc(L(c.name))+'</a>'}).join('');
 $('#hd').innerHTML='<div class="wrap hd-top"><button class="ib burger" type="button" data-act="menu" aria-label="'+t('menu')+'">'+NJ.ico('menu')+'</button><a class="logo" href="#/">'+esc(L(s.brand))+'</a><div class="tools"><button class="ib" type="button" data-act="search" aria-label="'+t('search')+'">'+NJ.ico('search')+'</button><a class="ib u" href="#/account" aria-label="'+t('account')+'">'+NJ.ico('user')+'</a><a class="ib" href="#/wishlist" aria-label="'+t('wish')+'">'+NJ.ico('heart')+'<span class="cnt" id="wishCnt" hidden></span></a><button class="ib" id="bagBtn" type="button" data-act="cart" aria-label="'+t('bag')+'">'+NJ.ico('bag')+'<span class="cnt" id="bagCnt" hidden></span></button></div></div><nav class="nav wrap" aria-label="'+t('menu')+'">'+nav+'</nav>';
 var links=['about','shipping','returns','privacy','terms'].map(function(k){return '<a href="#/page/'+k+'">'+esc(L(d.pages[k].title))+'</a>'}).join('');
 $('#ft').innerHTML='<div class="wrap ft-in"><div><a class="logo" href="#/">'+esc(L(s.brand))+'</a><p>'+t('aboutP')+'</p></div><div><h4>'+t('shopCol')+'</h4>'+nav+'</div><div><h4>'+t('info')+'</h4>'+links+'</div><div><h4>'+t('customerService')+'</h4><p dir="ltr" class="ph">'+esc(s.phone)+'</p><div class="btns"><a class="btn red sm" href="tel:'+esc(s.phone)+'">'+NJ.ico('phone')+t('call')+'</a><a class="btn wa sm" href="https://wa.me/'+esc(s.whatsapp)+'" target="_blank" rel="noopener">'+NJ.ico('wa')+t('whatsapp')+'</a></div>'+(s.email?'<p dir="ltr">'+esc(s.email)+'</p>':'')+'<button class="lang" type="button" data-act="lang">'+t('lang')+'</button></div></div><p class="copy wrap">© '+esc(L(s.brand))+(s.showSampleBadge?' · '+t('sample'):'')+'</p>';
 $('#wa').setAttribute('href','https://wa.me/'+s.whatsapp);$('#wa').setAttribute('aria-label',t('whatsapp'));$('#wa').innerHTML=NJ.ico('wa');
 $('#drawers').innerHTML='<div class="back" id="back" data-act="closeAll"></div>'
  +'<aside class="drawer start" id="menuD" aria-label="'+t('menu')+'"><div class="dr-h"><b>'+t('menu')+'</b><button class="ib" type="button" data-act="closeAll" aria-label="'+t('close')+'">'+NJ.ico('close')+'</button></div><nav class="mnav">'+['<a href="#/c/all">'+t('all')+'</a>'].concat(d.categories.map(function(c){return '<a href="#/c/'+c.id+'">'+esc(L(c.name))+'</a>'})).concat(['<a href="#/account">'+t('account')+'</a>','<a href="#/contact">'+t('contact')+'</a>']).join('')+'</nav><button class="lang" type="button" data-act="lang">'+t('lang')+'</button></aside>'
  +'<aside class="drawer end" id="cartD" aria-label="'+t('cart')+'"></aside>'
  +'<div class="sheet" id="searchS" aria-label="'+t('search')+'"><div class="wrap"><div class="sh-in"><input id="sq" type="search" placeholder="'+t('searchPh')+'" autocomplete="off" aria-label="'+t('search')+'"><button class="ib" type="button" data-act="closeAll" aria-label="'+t('close')+'">'+NJ.ico('close')+'</button></div><div id="sres" class="sres"></div></div></div>';
 $('#sq').addEventListener('input',liveSearch);
 $('#sq').addEventListener('keydown',function(e){if(e.key==='Enter'&&e.target.value.trim()){closeAll();location.hash='#/search?q='+encodeURIComponent(e.target.value.trim())}});
 cartRender();badges();
}
function badges(){
 var n=NJ.cartCount(),c=$('#bagCnt');c.hidden=!n;if(c.textContent!==String(n)){c.textContent=n;NJ.bump(c)}
 var w=$('#wishCnt');w.hidden=!NJ.wish.length;w.textContent=NJ.wish.length;
}
function liveSearch(){
 var q=$('#sq').value.trim().toLowerCase(),box=$('#sres');
 if(!q){box.innerHTML='';return}
 var r=NJ.data.products.filter(function(p){return (p.name.en+' '+p.name.ar).toLowerCase().indexOf(q)>-1}).slice(0,6);
 box.innerHTML=r.length?r.map(function(p){return '<a class="sr" href="#/p/'+p.id+'" data-act="closeAll"><div class="mini">'+NJ.art(p)+'</div><b>'+esc(L(p.name))+'</b><span>'+NJ.price(p.sale||p.price)+'</span></a>'}).join(''):'<p class="note">'+t('noRes')+'</p>';
}
function openD(id){closeAll(true);$('#'+id).classList.add('open');$('#back').classList.add('on');document.body.classList.add('lock');if(id==='cartD')cartRender();var f=$('#'+id+' button, #'+id+' a');if(f)f.focus({preventScroll:true})}
function closeAll(keep){$$('.drawer,.sheet').forEach(function(e){e.classList.remove('open')});$('#back').classList.remove('on');document.body.classList.remove('lock')}
function cartRender(){
 var el=$('#cartD');if(!el)return;
 var lines=NJ.cart.map(function(l,i){var p=NJ.prod(l.id);if(!p)return '';var hex=l.shade!=null&&p.shades&&p.shades[l.shade]?p.shades[l.shade].hex:null;
  return '<li style="--d:'+Math.min(i,6)*50+'ms"><div class="mini">'+NJ.art(p,hex)+'</div><div class="li-t"><b>'+esc(L(p.name))+'</b><small>'+NJ.lineMeta(l,p)+'</small><div class="qty sm"><button type="button" data-act="cq" data-i="'+i+'" data-d="-1" aria-label="-">'+NJ.ico('minus')+'</button><output>'+l.qty+'</output><button type="button" data-act="cq" data-i="'+i+'" data-d="1" aria-label="+">'+NJ.ico('plus')+'</button></div></div><div class="li-p"><span>'+NJ.price(NJ.unit(l)*l.qty)+'</span><button class="ibtn" type="button" data-act="crm" data-i="'+i+'" aria-label="'+t('remove')+'">'+NJ.ico('trash')+'</button></div></li>'}).join('');
 el.innerHTML='<div class="dr-h"><b>'+t('cart')+'</b><button class="ib" type="button" data-act="closeAll" aria-label="'+t('close')+'">'+NJ.ico('close')+'</button></div>'
  +(NJ.cart.length?'<ul class="lines cl">'+lines+'</ul><div class="dr-f"><div class="tot"><span>'+t('subtotal')+'</span><b id="cSub" data-v="'+NJ.cartTotal()+'">'+NJ.price(NJ.cartTotal())+'</b></div><small>'+t('shipTbd')+'</small><a class="btn red lg" href="#/checkout" data-act="closeAll">'+t('checkout')+'</a></div>'
   :'<div class="empty"><div class="empty-art">'+NJ.art('jar')+'</div><h2>'+t('cartEmpty')+'</h2><p>'+t('cartEmptySub')+'</p><a class="btn red" href="#/c/all" data-act="closeAll">'+t('shop')+'</a></div>');
}
function addLine(id,shade,size,qty,srcEl){
 var p=NJ.prod(id);if(!p||p.stock<=0)return;
 var l=NJ.cart.filter(function(x){return x.id===id&&x.shade===shade&&x.size===size})[0];
 if(l)l.qty=Math.min(p.stock,l.qty+qty);else NJ.cart.push({id:id,shade:shade,size:size,qty:Math.min(p.stock,qty)});
 NJ.saveCart();cartRender();badges();NJ.fly(srcEl);NJ.toast(t('added'));
}

/* ---------- router ---------- */
function parse(){
 var h=location.hash.replace(/^#/,'')||'/',qi=h.indexOf('?'),path=qi>-1?h.slice(0,qi):h,q={};
 if(qi>-1)h.slice(qi+1).split('&').forEach(function(kv){var a=kv.split('=');q[a[0]]=decodeURIComponent((a[1]||'').replace(/\+/g,' '))});
 return {parts:path.split('/').filter(Boolean),q:q};
}
function progress(){var p=$('#progress');if(NJ.RM)return;p.classList.remove('go');void p.offsetWidth;p.classList.add('go')}
function route(){
 if(!NJ.data)return;var r=parse(),p=r.parts,key=++pend,res;
 try{
  if(!p.length)res=NJ.views.home();
  else if(p[0]==='c')res=NJ.views.category(p[1]||'all',r.q);
  else if(p[0]==='search')res=NJ.views.category('search',r.q);
  else if(p[0]==='p')res=NJ.views.product(p[1]);
  else if(p[0]==='checkout')res=NJ.views.checkout();
  else if(p[0]==='order')res=NJ.views.order(p[1]);
  else if(p[0]==='account')res=NJ.views.account(r.q);
  else if(p[0]==='login')res=NJ.views.login(r.q);
  else if(p[0]==='wishlist')res=NJ.views.wishlist();
  else if(p[0]==='page')res=NJ.views.page(p[1]);
  else if(p[0]==='contact')res=NJ.views.contact();
  else res=NJ.views.nf();
 }catch(e){console.error(e);res=null}
 Promise.resolve(res).then(function(v){
  if(key!==pend)return;
  if(!v){view.innerHTML='<div class="wrap"><div class="empty"><h2>'+t('err')+'</h2><button class="btn red" type="button" data-act="retry">'+t('retry')+'</button></div></div>';return}
  document.body.classList.toggle('on-pdp',p[0]==='p');progress();view.classList.remove('vin');void view.offsetWidth;view.classList.add('vin');
  view.innerHTML=v.html;document.title=(v.title?v.title+' | ':'')+L(NJ.data.settings.brand);
  if(!r.q.keep)window.scrollTo(0,0);
  NJ.stagger(view);NJ.reveal(view);if(v.after)v.after();
  $$('.nav a').forEach(function(a){a.classList.toggle('on',a.getAttribute('href')==='#/'+p.join('/'))});
 });
}
window.addEventListener('hashchange',function(){closeAll();route()});

/* ---------- events ---------- */
function rerender(){chrome();route()}
document.addEventListener('click',function(e){
 var a=e.target.closest('[data-act]'),sc=e.target.closest('[data-scroll]');
 if(sc){e.preventDefault();var el=document.getElementById(sc.dataset.scroll);if(el)el.scrollIntoView({behavior:NJ.RM?'auto':'smooth'});return}
 if(!a)return;var act=a.dataset.act,id=a.dataset.id,i=+a.dataset.i,d=+a.dataset.d;
 if(act==='closeAll'){closeAll();return}
 if(act==='menu')openD('menuD');
 else if(act==='cart')openD('cartD');
 else if(act==='search'){closeAll();$('#searchS').classList.add('open');$('#back').classList.add('on');document.body.classList.add('lock');setTimeout(function(){$('#sq').focus()},50)}
 else if(act==='lang'){NJ.lang=NJ.lang==='ar'?'en':'ar';try{localStorage.setItem('nj.lang',NJ.lang)}catch(x){}closeAll();rerender()}
 else if(act==='fav'){var k=NJ.wish.indexOf(id);if(k>-1)NJ.wish.splice(k,1);else NJ.wish.push(id);NJ.saveWish();badges();
  $$('.fav[data-id="'+id+'"]').forEach(function(b){b.setAttribute('aria-pressed',k<0);if(k<0)NJ.bump(b)});if(parse().parts[0]==='wishlist'&&k>-1)route()}
 else if(act==='quick'){var m=a.closest('.pc').querySelector('.pc-media svg');addLine(id,null,null,1,m)}
 else if(act==='cq'){var l=NJ.cart[i],p=NJ.prod(l.id);l.qty=Math.max(0,Math.min(p.stock,l.qty+d));if(!l.qty)NJ.cart.splice(i,1);NJ.saveCart();cartRender();badges()}
 else if(act==='crm'){NJ.cart.splice(i,1);NJ.saveCart();cartRender();badges()}
 else if(act==='rail'){var r=$('.rail');var w=r.querySelector('.pc').getBoundingClientRect().width+16;r.scrollBy({left:d*(NJ.lang==='ar'?-1:1)*w,behavior:NJ.RM?'auto':'smooth'})}
 else if(act==='reset'){NJ.resetFilters&&NJ.resetFilters()}
 else if(act==='retry'){boot()}
 else if(act==='logout'){NJ.api.logout().then(function(){NJ.user=null;location.hash='#/'})}
 else if(act==='deladdr'){var ad=(NJ.user.addresses||[]).slice();ad.splice(i,1);NJ.api.updateUser({addresses:ad}).then(function(u){NJ.user=u;route()})}
 else pdp(act,a);
});
function pdp(act,a){
 var P=$('#pdp');if(!P)return;var p=NJ.prod(P.dataset.id);
 var sh=P.dataset.shade===''?null:+P.dataset.shade,sz=P.dataset.size===''?null:+P.dataset.size;
 function paint(){
  var hex=sh!=null?p.shades[sh].hex:null,vi=+($('.th.on')||{dataset:{v:0}}).dataset.v;
  $('#galImg').innerHTML=NJ.art(p,hex,vi);
  $$('.th',P).forEach(function(b,k){b.innerHTML=NJ.art(p,hex,k)});
  if(sz!=null&&p.sizes){$('#pdpP b').textContent=NJ.price(p.sizes[sz].p);$('#sbP').textContent=NJ.price(p.sizes[sz].p)}
 }
 if(act==='shade'){sh=+a.dataset.i;P.dataset.shade=sh;$$('.swb',P).forEach(function(b,k){b.classList.toggle('on',k===sh);b.setAttribute('aria-pressed',k===sh)});$('#shN').textContent=L(p.shades[sh].n);paint();if(!NJ.RM){var g=$('#galImg');g.classList.remove('swap');void g.offsetWidth;g.classList.add('swap')}}
 else if(act==='size'){sz=+a.dataset.i;P.dataset.size=sz;$$('.szb',P).forEach(function(b,k){b.classList.toggle('on',k===sz);b.setAttribute('aria-pressed',k===sz)});paint()}
 else if(act==='view'){$$('.th',P).forEach(function(b){b.classList.toggle('on',b===a)});var hex=sh!=null?p.shades[sh].hex:null;var g=$('#galImg');g.innerHTML=NJ.art(p,hex,+a.dataset.v);if(!NJ.RM){g.classList.remove('swap');void g.offsetWidth;g.classList.add('swap')}}
 else if(act==='pq'){var o=$('#pq'),n=Math.max(1,Math.min(p.stock,(+o.textContent)+(+a.dataset.d)));o.textContent=n;NJ.bump(o)}
 else if(act==='pdpadd'){addLine(p.id,sh,sz,+$('#pq').textContent,$('#galImg svg'))}
}
document.addEventListener('keydown',function(e){if(e.key==='Escape')closeAll()});
var lastY=0;window.addEventListener('scroll',function(){var y=window.scrollY;$('#hd').classList.toggle('sc',y>20);
 var hero=$('#hero');if(hero&&!NJ.RM&&y<900)requestAnimationFrame(function(){hero.style.setProperty('--py',(y*.08).toFixed(1))})},{passive:true});

/* ---------- forms ---------- */
function validate(form,rules){
 var ok=true;$$('.f',form).forEach(function(f){
  var i=f.querySelector('input,select'),err=f.querySelector('.err'),v=i.value.trim(),m='';
  if(i.required&&!v)m=t('errReq');
  else if(i.name==='phone'&&v&&!NJ.normPhone(v))m=t('errPhone');
  else if(i.name==='password'&&form.dataset.m==='signup'&&v.length<8)m=t('errPw');
  err.textContent=m;f.classList.toggle('bad',!!m);if(m)ok=false});
 if(!ok){var b=$('.bad input,.bad select',form);if(b)b.focus()}
 return ok;
}
function data(form){var o={};$$('input,select',form).forEach(function(i){o[i.name]=i.value.trim()});return o}
document.addEventListener('submit',function(e){
 var f=e.target;e.preventDefault();
 if(f.id==='coForm'){
  if(!validate(f))return;var v=data(f);
  var items=NJ.cart.map(function(l){var p=NJ.prod(l.id);return {id:l.id,name:p.name,kind:p.kind,hex:l.shade!=null&&p.shades[l.shade]?p.shades[l.shade].hex:null,meta:NJ.lineMeta(l,p).replace(/&middot;/g,'·'),qty:l.qty,total:NJ.unit(l)*l.qty}});
  NJ.api.placeOrder({name:v.name,phone:NJ.normPhone(v.phone),emirate:v.emirate,area:v.area,street:v.street,building:v.building,notes:v.notes,items:items,subtotal:NJ.cartTotal(),shipping:null}).then(function(o){
   NJ.cart=[];NJ.saveCart();cartRender();badges();location.hash='#/order/'+o.no});
 }else if(f.id==='authForm'){
  if(!validate(f))return;var v=data(f),m=f.dataset.m;
  NJ.api[m](v).then(function(u){NJ.user=u;location.hash='#/account'}).catch(function(er){$('#formErr').textContent=t(er.message)||t('err')});
 }else if(f.id==='addrForm'){
  if(!validate(f))return;var a=data(f),ad=(NJ.user.addresses||[]).concat([a]);
  NJ.api.updateUser({addresses:ad}).then(function(u){NJ.user=u;NJ.toast(t('saved'));route()});
 }else if(f.id==='profForm'){
  if(!validate(f))return;var p=data(f);p.phone=NJ.normPhone(p.phone);NJ.api.updateUser(p).then(function(u){NJ.user=u;NJ.toast(t('saved'))});
 }
});

/* ---------- boot ---------- */
function boot(){
 view.innerHTML=NJ.views.skeleton?NJ.views.skeleton():'';
 NJ.api.catalog().then(function(d){NJ.data=d;return NJ.api.me()}).then(function(u){NJ.user=u;chrome();route()}).catch(function(e){console.error(e);view.innerHTML='<div class="wrap"><div class="empty"><h2>'+t('err')+'</h2><button class="btn red" type="button" data-act="retry">'+t('retry')+'</button></div></div>'});
}
boot();
})();
