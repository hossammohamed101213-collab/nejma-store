(function(){
var NJ=window.NJ,t=NJ.t,L=NJ.L,esc=NJ.esc,$=NJ.$,$$=NJ.$$;
NJ.cart=NJ.store.rd('nj.cart',[]);NJ.wish=NJ.store.rd('nj.wish',[]);NJ.user=null;
var pushed=false,cur='',pos={},opener=null;
NJ.go=function(h){pushed=true;location.hash=h};
try{var lg=localStorage.getItem('nj.lang');if(lg==='en'||lg==='ar')NJ.lang=lg}catch(e){}
var view=$('#view'),pend=0;

/* ---------- chrome (header, footer, drawers) ---------- */
function chrome(){
 var d=NJ.data,s=d.settings,ar=NJ.lang==='ar';
 document.documentElement.lang=NJ.lang;document.documentElement.dir=ar?'rtl':'ltr';
 $('#skip').textContent=t('skip');
 $('#ann').setAttribute('role','region');$('#ann').setAttribute('aria-label',L(s.brand));
 $('#ann').innerHTML='<div class="ann-in"><span>'+esc(L(s.announcement))+'</span></div>';
 var nav=d.categories.map(function(c){return '<a href="#/c/'+c.id+'">'+esc(L(c.name))+'</a>'}).join('');
 $('#hd').innerHTML='<div class="wrap hd-top"><button class="ib burger" type="button" data-act="menu" aria-label="'+t('menu')+'">'+NJ.ico('menu')+'</button><a class="logo" href="#/">'+esc(L(s.brand))+'</a><div class="tools"><button class="ib" type="button" data-act="search" aria-label="'+t('search')+'">'+NJ.ico('search')+'</button><a class="ib u" href="#/account" aria-label="'+t('account')+'">'+NJ.ico('user')+'</a><a class="ib" href="#/wishlist" aria-label="'+t('wish')+'" id="wishLnk">'+NJ.ico('heart')+'<span class="cnt" id="wishCnt" hidden></span></a><button class="ib" id="bagBtn" type="button" data-act="cart" aria-label="'+t('bag')+'">'+NJ.ico('bag')+'<span class="cnt" id="bagCnt" hidden></span></button></div></div><nav class="nav wrap" aria-label="'+t('menu')+'">'+nav+'</nav>';
 var links=['about','shipping','returns','privacy','terms'].map(function(k){return '<a href="#/page/'+k+'">'+esc(L(d.pages[k].title))+'</a>'}).join('');
 $('#ft').innerHTML='<div class="wrap ft-in"><div><a class="logo" href="#/">'+esc(L(s.brand))+'</a><p>'+t('aboutP')+'</p></div><div><p class="fh">'+t('shopCol')+'</p>'+nav+'</div><div><p class="fh">'+t('info')+'</p>'+links+'</div><div><p class="fh">'+t('customerService')+'</p><p dir="ltr" class="ph">'+esc(s.phone)+'</p><div class="btns"><a class="btn red sm" href="tel:'+esc(s.phone)+'">'+NJ.ico('phone')+t('call')+'</a><a class="btn wa sm" href="https://wa.me/'+esc(s.whatsapp)+'" target="_blank" rel="noopener">'+NJ.ico('wa')+t('whatsapp')+'</a></div>'+(s.email?'<p dir="ltr">'+esc(s.email)+'</p>':'')+'<button class="lang" type="button" data-act="lang">'+t('lang')+'</button></div></div><p class="copy wrap">© '+esc(L(s.brand))+(s.showSampleBadge?' · '+t('sample'):'')+'</p>';
 $('#wa').setAttribute('href','https://wa.me/'+s.whatsapp);$('#wa').setAttribute('aria-label',t('whatsapp'));$('#wa').innerHTML=NJ.ico('wa');
 $('#drawers').innerHTML='<div class="back" id="back" data-act="closeAll"></div>'
  +'<div class="drawer start" id="menuD" role="dialog" aria-modal="true" aria-label="'+t('menu')+'"><div class="dr-h"><b>'+t('menu')+'</b><button class="ib" type="button" data-act="closeAll" aria-label="'+t('close')+'">'+NJ.ico('close')+'</button></div><nav class="mnav">'+['<a href="#/c/all">'+t('all')+'</a>'].concat(d.categories.map(function(c){return '<a href="#/c/'+c.id+'">'+esc(L(c.name))+'</a>'})).concat(['<a href="#/account">'+t('account')+'</a>','<a href="#/contact">'+t('contact')+'</a>']).join('')+'</nav><button class="lang" type="button" data-act="lang">'+t('lang')+'</button></div>'
  +'<div class="drawer end" id="cartD" role="dialog" aria-modal="true" aria-label="'+t('cart')+'"></div>'
  +'<div class="sheet" id="searchS" role="dialog" aria-modal="true" aria-label="'+t('search')+'"><div class="wrap"><div class="sh-in"><input id="sq" type="search" placeholder="'+t('searchPh')+'" autocomplete="off" aria-label="'+t('search')+'"><button class="ib" type="button" data-act="closeAll" aria-label="'+t('close')+'">'+NJ.ico('close')+'</button></div><div id="sres" class="sres"></div></div></div>';
 $('#sq').addEventListener('input',liveSearch);
 $('#sq').addEventListener('keydown',function(e){if(e.key==='Enter'&&e.target.value.trim()){closeAll();location.hash='#/search?q='+encodeURIComponent(e.target.value.trim())}});
 cartRender();badges();
}
function badges(){
 var n=NJ.cartCount(),c=$('#bagCnt');c.hidden=!n;if(c.textContent!==String(n)){c.textContent=n;NJ.bump(c)}
 $('#bagBtn').setAttribute('aria-label',t('bag')+(n?' '+n:''));
 var w=$('#wishCnt');w.hidden=!NJ.wish.length;w.textContent=NJ.wish.length;
 $('#wishLnk').setAttribute('aria-label',t('wish')+(NJ.wish.length?' '+NJ.wish.length:''));
}
function liveSearch(){
 var q=$('#sq').value.trim().toLowerCase(),box=$('#sres');
 if(!q){box.innerHTML='';return}
 var r=NJ.data.products.filter(function(p){return (p.name.en+' '+p.name.ar).toLowerCase().indexOf(q)>-1}).slice(0,6);
 box.innerHTML=r.length?r.map(function(p){return '<a class="sr" href="#/p/'+p.id+'" data-act="closeAll"><div class="mini">'+NJ.art(p)+'</div><b>'+esc(L(p.name))+'</b><span>'+NJ.price(p.sale||p.price)+'</span></a>'}).join(''):'<p class="note">'+t('noRes')+'</p>';
}
var BG=['#skip','#ann','#hd','#view','#ft','#waBox'];
function setInert(on){BG.forEach(function(s){var e=$(s);if(e){if(on)e.setAttribute('inert','');else e.removeAttribute('inert')}})}
function showLayer(id,focusSel){
 var was=document.body.classList.contains('lock');if(!was)opener=document.activeElement;
 closeAll(true);$('#'+id).classList.add('open');$('#back').classList.add('on');document.body.classList.add('lock');setInert(true);
 var tries=0;(function go(){var f=$(focusSel||('#'+id+' button, #'+id+' a'));if(f)f.focus({preventScroll:true});if(document.activeElement!==f&&++tries<6)setTimeout(go,40)})();
}
function openD(id){if(id==='cartD')cartRender();showLayer(id)}
function closeAll(keep){
 var was=document.body.classList.contains('lock');
 $$('.drawer,.sheet').forEach(function(e){e.classList.remove('open')});$('#back').classList.remove('on');document.body.classList.remove('lock');
 if(keep===true)return;setInert(false);
 if(was&&opener&&document.contains(opener)&&opener!==document.body){try{opener.focus({preventScroll:true})}catch(x){}}opener=null;
}
function cartRender(){
 var el=$('#cartD');if(!el)return;
 var lines=NJ.cart.map(function(l,i){var p=NJ.prod(l.id);if(!p)return '';var hex=l.shade!=null&&p.shades&&p.shades[l.shade]?p.shades[l.shade].hex:null;
  return '<li style="--d:'+Math.min(i,6)*50+'ms"><div class="mini">'+NJ.art(p,hex)+'</div><div class="li-t"><b>'+esc(L(p.name))+'</b><small>'+esc(NJ.lineMeta(l,p))+'</small><div class="qty sm"><button type="button" data-act="cq" data-i="'+i+'" data-d="-1" aria-label="'+t('dec')+': '+esc(L(p.name))+'">'+NJ.ico('minus')+'</button><output>'+l.qty+'</output><button type="button" data-act="cq" data-i="'+i+'" data-d="1" aria-label="'+t('inc')+': '+esc(L(p.name))+'">'+NJ.ico('plus')+'</button></div></div><div class="li-p"><span>'+NJ.price(NJ.unit(l)*l.qty)+'</span><button class="ibtn" type="button" data-act="crm" data-i="'+i+'" aria-label="'+t('remove')+': '+esc(L(p.name))+'">'+NJ.ico('trash')+'</button></div></li>'}).join('');
 el.innerHTML='<div class="dr-h"><b>'+t('cart')+'</b><button class="ib" type="button" data-act="closeAll" aria-label="'+t('close')+'">'+NJ.ico('close')+'</button></div>'
  +(NJ.cart.length?'<ul class="lines cl">'+lines+'</ul><div class="dr-f"><div class="tot"><span>'+t('subtotal')+'</span><b id="cSub" data-v="'+NJ.cartTotal()+'">'+NJ.price(NJ.cartTotal())+'</b></div><small>'+t('shipTbd')+'</small><a class="btn red lg" href="#/checkout" data-act="closeAll">'+t('checkout')+'</a></div>'
   :'<div class="empty"><div class="empty-art">'+NJ.art('jar')+'</div><h2>'+t('cartEmpty')+'</h2><p>'+t('cartEmptySub')+'</p><a class="btn red" href="#/c/all" data-act="closeAll">'+t('shop')+'</a></div>');
}
/* one place for everything that must refresh when the cart changes */
function cartChanged(){
 NJ.saveCart();cartRender();badges();
 var sum=$('#coSum');if(sum){if(!NJ.cart.length)route();else sum.innerHTML=NJ.sumInner()}
}
function addLine(id,shade,size,qty,srcEl){
 var p=NJ.prod(id);if(!p||p.stock<=0)return;
 var l=NJ.cart.filter(function(x){return x.id===id&&x.shade===shade&&x.size===size})[0];
 var cap=Math.min(p.stock,20);qty=Math.max(1,Math.floor(qty)||1);
 if(l)l.qty=Math.min(cap,l.qty+qty);else NJ.cart.push({id:id,shade:shade,size:size,qty:Math.min(cap,qty)});
 cartChanged();NJ.fly(srcEl);NJ.toast(t('added'));
}

/* ---------- router ---------- */
function parse(){
 var h=location.hash.replace(/^#/,'')||'/',qi=h.indexOf('?'),path=qi>-1?h.slice(0,qi):h,q={};
 function dc(s){try{return decodeURIComponent(s)}catch(e){return s}}
 if(qi>-1)h.slice(qi+1).split('&').forEach(function(kv){var a=kv.split('=');q[dc(a[0])]=dc((a[1]||'').replace(/\+/g,' ')).slice(0,100)});
 return {parts:path.split('/').filter(Boolean).map(dc),q:q};
}
function progress(){var p=$('#progress');if(NJ.RM)return;p.classList.remove('go');void p.offsetWidth;p.classList.add('go')}
function route(keep){
 if(!NJ.data)return;var r=parse(),p=r.parts,key=++pend,res,hk=location.hash||'#/',fresh=pushed;pushed=false;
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
  var y0=window.scrollY;view.innerHTML=v.html;document.title=(v.title?v.title+' | ':'')+L(NJ.data.settings.brand);
  if(keep===true)window.scrollTo(0,y0);else if(!fresh&&pos[hk]!=null)window.scrollTo(0,pos[hk]);else window.scrollTo(0,0);
  cur=hk;
  if(fresh&&keep!==true)view.focus({preventScroll:true});
  NJ.stagger(view);NJ.reveal(view);if(v.after)v.after();
  $$('.nav a').forEach(function(a){a.classList.toggle('on',a.getAttribute('href')==='#/'+p.join('/'))});
 });
}
window.addEventListener('hashchange',function(){pos[cur]=window.scrollY;closeAll();route()});

/* ---------- events ---------- */
function rerender(){chrome();route(true)}
document.addEventListener('click',function(e){
 var lk=e.target.closest('a[href^="#/"]');if(lk){pushed=true;if(lk.getAttribute('href')===(location.hash||'#/')){window.scrollTo({top:0,behavior:NJ.RM?'auto':'smooth'})}}
 var a=e.target.closest('[data-act]'),sc=e.target.closest('[data-scroll]');
 if(sc){e.preventDefault();var el=document.getElementById(sc.dataset.scroll);if(el)el.scrollIntoView({behavior:NJ.RM?'auto':'smooth'});return}
 if(!a)return;var act=a.dataset.act,id=a.dataset.id,i=+a.dataset.i,d=+a.dataset.d;
 if(act==='closeAll'){closeAll();return}
 if(act==='menu')openD('menuD');
 else if(act==='cart')openD('cartD');
 else if(act==='search'){showLayer('searchS','#sq')}
 else if(act==='lang'){NJ.lang=NJ.lang==='ar'?'en':'ar';try{localStorage.setItem('nj.lang',NJ.lang)}catch(x){}closeAll();rerender()}
 else if(act==='fav'){var k=NJ.wish.indexOf(id);if(k>-1)NJ.wish.splice(k,1);else NJ.wish.push(id);NJ.saveWish();badges();
  $$('.fav[data-id="'+id+'"]').forEach(function(b){b.setAttribute('aria-pressed',k<0);if(k<0)NJ.bump(b)});if(parse().parts[0]==='wishlist'&&k>-1)route(true)}
 else if(act==='quick'){var m=a.closest('.pc').querySelector('.pc-media svg');addLine(id,null,null,1,m)}
 else if(act==='cq'){var l=NJ.cart[i];if(!l)return;var p=NJ.prod(l.id);l.qty=Math.max(0,Math.min(p.stock,20,l.qty+d));if(!l.qty)NJ.cart.splice(i,1);cartChanged()}
 else if(act==='crm'){if(!NJ.cart[i])return;NJ.cart.splice(i,1);cartChanged()}
 else if(act==='rail'){var r=$('.rail');if(!r)return;var w=r.querySelector('.pc').getBoundingClientRect().width+16;r.scrollBy({left:d*(NJ.lang==='ar'?-1:1)*w,behavior:NJ.RM?'auto':'smooth'})}
 else if(act==='reset'){NJ.resetFilters&&NJ.resetFilters()}
 else if(act==='retry'){boot()}
 else if(act==='logout'){NJ.api.logout().then(function(){NJ.user=null;NJ.go('#/')})}
 else if(act==='deladdr'){var ad=(NJ.user.addresses||[]).slice();ad.splice(i,1);NJ.api.updateUser({addresses:ad}).then(function(u){NJ.user=u;route(true)})}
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
 else if(act==='pq'){var o=$('#pq'),n=Math.max(1,Math.min(p.stock,20,(+o.textContent)+(+a.dataset.d)));o.textContent=n;NJ.bump(o)}
 else if(act==='pdpadd'){addLine(p.id,sh,sz,+$('#pq').textContent,$('#galImg svg'))}
}
document.addEventListener('keydown',function(e){if(e.key==='Escape'&&document.body.classList.contains('lock'))closeAll()});
var tick=false;window.addEventListener('scroll',function(){if(tick)return;tick=true;requestAnimationFrame(function(){tick=false;var y=window.scrollY;$('#hd').classList.toggle('sc',y>20);var hero=$('#hero');if(hero&&!NJ.RM&&y<900)hero.style.setProperty('--py',(y*.08).toFixed(1))})},{passive:true});

/* ---------- forms ---------- */
function validate(form,rules){
 var ok=true;$$('.f',form).forEach(function(f){
  var i=f.querySelector('input,select'),err=f.querySelector('.err'),v=i.value.trim(),m='';
  if(i.required&&!v)m=t('errReq');
  else if(i.name==='phone'&&v&&!NJ.normPhone(v))m=t('errPhone');
  else if(i.name==='email'&&v&&!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v))m=t('errMail');
  else if(i.name==='password'&&form.dataset.m==='signup'&&v.length<8)m=t('errPw');
  err.textContent=m;f.classList.toggle('bad',!!m);if(m){ok=false;i.setAttribute('aria-invalid','true');if(!err.id)err.id='e-'+(i.name||Math.random().toString(36).slice(2,6));i.setAttribute('aria-describedby',err.id)}else{i.removeAttribute('aria-invalid');i.removeAttribute('aria-describedby')}});
 if(!ok){var b=$('.bad input,.bad select',form);if(b)b.focus()}
 return ok;
}
function data(form){var o={};$$('input,select',form).forEach(function(i){o[i.name]=i.value.trim()});return o}
document.addEventListener('submit',function(e){
 var f=e.target;e.preventDefault();
 if(f.id==='coForm'){
  if(f.dataset.busy||!NJ.cart.length)return;if(!validate(f))return;var v=data(f);f.dataset.busy='1';var sb=$('button[type=submit]',f);if(sb)sb.disabled=true;
  var items=NJ.cart.map(function(l){var p=NJ.prod(l.id);return {id:l.id,name:p.name,kind:p.kind,hex:l.shade!=null&&p.shades&&p.shades[l.shade]?p.shades[l.shade].hex:null,meta:NJ.lineMeta(l,p),qty:l.qty,total:NJ.unit(l)*l.qty}});
  NJ.api.placeOrder({name:v.name,phone:NJ.normPhone(v.phone),emirate:v.emirate,area:v.area,street:v.street,building:v.building,notes:v.notes,items:items,subtotal:NJ.cartTotal(),shipping:null}).then(function(o){
   NJ.cart=[];NJ.saveCart();cartRender();badges();NJ.go('#/order/'+o.no)});
 }else if(f.id==='authForm'){
  if(!validate(f))return;var v=data(f),m=f.dataset.m;
  var KE={badLogin:1,phoneUsed:1,errCrypto:1,errPhone:1};var sb=$('button[type=submit]',f);if(f.dataset.busy)return;f.dataset.busy='1';if(sb)sb.disabled=true;
  NJ.api[m](v).then(function(u){NJ.user=u;chrome();NJ.go('#/account')}).catch(function(er){f.dataset.busy='';if(sb)sb.disabled=false;$('#formErr').textContent=KE[er&&er.message]?t(er.message):t('err')});
 }else if(f.id==='addrForm'){
  if(!validate(f))return;var a=data(f),ad=(NJ.user.addresses||[]).concat([a]);
  NJ.api.updateUser({addresses:ad}).then(function(u){NJ.user=u;NJ.toast(t('saved'));route(true)});
 }else if(f.id==='profForm'){
  if(!validate(f))return;var p=data(f);p.phone=NJ.normPhone(p.phone);NJ.api.updateUser(p).then(function(u){NJ.user=u;NJ.toast(t('saved'))}).catch(function(er){NJ.toast(er&&er.message==='phoneUsed'?t('phoneUsed'):t('err'))});
 }
});

/* ---------- boot ---------- */
function boot(){
 view.innerHTML=NJ.views.skeleton?NJ.views.skeleton():'';
 NJ.api.catalog().then(function(d){NJ.data=d;NJ.cleanCart();return NJ.api.me()}).then(function(u){NJ.user=u;chrome();route()}).catch(function(e){console.error(e);view.innerHTML='<div class="wrap"><div class="empty"><h2>'+t('err')+'</h2><button class="btn red" type="button" data-act="retry">'+t('retry')+'</button></div></div>'});
}
boot();
})();
