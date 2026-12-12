(function(){
var NJ=window.NJ=window.NJ||{};var t=NJ.t,L=NJ.L,esc=NJ.esc;
function sec(id,title,body,more,cls){return '<section class="sec '+(cls||'')+'" id="'+id+'"><div class="wrap"><div class="sec-h" data-r><h2>'+title+'</h2>'+(more||'')+'</div>'+body+'</div></section>'}
function grid(list){return '<div class="grid" data-stg>'+list.map(function(p,i){return NJ.card(p,i)}).join('')+'</div>'}
function head(title,sub){return '<div class="page-h wrap"><h1 data-r>'+title+'</h1>'+(sub?'<p data-r>'+sub+'</p>':'')+'</div>'}
function empty(title,sub,btn){return '<div class="empty" data-r><div class="empty-art">'+NJ.art('jar')+'</div><h2>'+title+'</h2><p>'+sub+'</p>'+(btn||'')+'</div>'}
function words(s){return s.split(' ').map(function(w,k){return '<span class="w" style="--k:'+k+'">'+esc(w)+'</span>'}).join(' ')}
function stars(n){var s='';for(var i=0;i<n;i++)s+=NJ.ico('star');return '<span class="stars" role="img" aria-label="'+n+'/5">'+s+'</span>'}
var V=NJ.views={};

V.home=function(){
 var d=NJ.data,P=d.products,fe=P.filter(function(p){return p.badge==='new'})[0]||P[0];
 var news=P.filter(function(p){return p.badge==='new'}),best=P.filter(function(p){return p.badge==='best'}).slice(0,4),offers=P.filter(function(p){return p.sale});
 var mq=d.categories.map(function(c){return '<span>'+esc(L(c.name))+'</span>'}).join('');
 var h='<section class="hero spot" id="hero"><div class="wrap hero-in"><div class="hero-copy"><p class="eyebrow" data-r>'+t('eyebrow')+'</p><h1>'+words(t('h1'))+'</h1><p class="lede" data-r style="--d:300ms">'+t('lede')+'</p><div class="btns" data-r style="--d:420ms"><a class="btn red" href="#/c/all">'+t('shop')+'</a><a class="btn ghost" href="#/" data-scroll="cats">'+t('browse')+'</a></div></div>'
  +'<a class="hero-art" href="#/p/'+fe.id+'" aria-label="'+esc(L(fe.name))+'"><div class="hero-art-in">'+NJ.art(fe)+'</div></a></div></section>'
  +'<div class="mq" aria-hidden="true"><div class="mq-t">'+mq+mq+mq+mq+'</div></div>';
 h+=sec('new',t('secNew'),'<div class="rail-wrap"><div class="rail" data-stg>'+news.map(function(p,i){return NJ.card(p,i)}).join('')+'</div></div>','<div class="arrows"><button type="button" data-act="rail" data-dir="-1" aria-label="'+t('prev')+'">'+NJ.ico('chev')+'</button><button type="button" data-act="rail" data-dir="1" aria-label="'+t('next')+'">'+NJ.ico('chev')+'</button></div>','rail-sec');
 h+=sec('best',t('secBest'),grid(best),'<a class="more" href="#/c/all">'+t('viewAll')+'</a>');
 if(offers.length)h+=sec('offers',t('secOffers'),'<div class="offers" data-stg>'+offers.map(function(p){var pct=Math.round((1-p.sale/p.price)*100);
  return '<a class="offer spot" data-r href="#/p/'+p.id+'"><div class="offer-art">'+NJ.art(p)+'</div><div class="offer-t"><span class="bdg sale">'+t('saleB')+' '+pct+'%</span><h3>'+esc(L(p.name))+'</h3><p class="price"><s>'+NJ.price(p.price)+'</s> '+NJ.price(p.sale)+'</p><span class="btn ghost sm">'+t('shop')+'</span></div></a>'}).join('')+'</div>');
 h+=sec('cats',t('secCats'),'<div class="tiles" data-stg>'+d.categories.map(function(c){return '<a class="tile spot" data-r href="#/c/'+c.id+'"><div class="tile-art">'+NJ.art({kind:c.kind,shades:[]})+'</div><span>'+esc(L(c.name))+'</span></a>'}).join('')+'</div>');
 h+='<section class="sec" id="reviews"><div class="wrap"><div class="sec-h" data-r><h2>'+t('secReviews')+'</h2><span class="note">'+t('sampleB')+'</span></div><div class="rev" id="rev">'+d.settings.reviews.map(function(r,i){return '<figure class="rv'+(i?'':' on')+'">'+stars(r.stars)+'<blockquote>'+esc(L(r.text))+'</blockquote><figcaption>'+esc(L(r.name))+'</figcaption></figure>'}).join('')+'<div class="rev-bar"><i></i></div></div><div class="dots-nav">'+d.settings.reviews.map(function(r,i){return '<button type="button" class="dn'+(i?'':' on')+'" data-i="'+i+'" aria-label="'+t('revN')+' '+(i+1)+'"></button>'}).join('')+'</div></div></section>';
 h+='<section class="sec about" id="about"><div class="wrap about-in"><div data-r><h2>'+t('secAbout')+'</h2><p>'+t('aboutP')+'</p><a class="btn ghost" href="#/contact">'+t('contact')+'</a></div><div class="about-art" data-r style="--d:150ms">'+NJ.art('perfume')+'</div></div></section>';
 return {html:h,title:L(d.settings.brand),after:function(){
  var rv=NJ.$$('#rev .rv'),dn=NJ.$$('.dn'),bar=NJ.$('#rev .rev-bar i'),box=NJ.$('#rev'),i=0,tm,hold=false;
  function show(n){i=n;rv.forEach(function(e,k){e.classList.toggle('on',k===n)});dn.forEach(function(e,k){e.classList.toggle('on',k===n);e.setAttribute('aria-current',k===n)});if(bar&&!NJ.RM){bar.style.animation='none';void bar.offsetWidth;bar.style.animation=''}}
  dn.forEach(function(b){b.addEventListener('click',function(){show(+b.dataset.i)})});
  if(rv.length>1&&!NJ.RM){
   ['pointerenter','focusin'].forEach(function(ev){box.parentNode.addEventListener(ev,function(){hold=true;box.classList.add('hold')})});
   ['pointerleave','focusout'].forEach(function(ev){box.parentNode.addEventListener(ev,function(){hold=false;box.classList.remove('hold')})});
   tm=setInterval(function(){if(!document.contains(rv[0])){clearInterval(tm);return}if(hold||document.hidden)return;show((i+1)%rv.length)},6000)}
 }};
};

V.category=function(id,q){
 var d=NJ.data,all=id==='all'||id==='search',cat=all?null:NJ.cat(id);
 if(!all&&!cat)return V.nf();
 var st={q:(q&&q.q)||'',sort:'new',max:0,stock:false,cat:cat?cat.id:''},hi=Math.max.apply(null,d.products.map(function(p){return p.price}));st.max=hi;
 var rawTitle=id==='search'?t('search')+(st.q?': '+st.q:''):(cat?L(cat.name):t('all')),title=esc(rawTitle);
 var catChips=all?'<div class="chips" data-r>'+['<button type="button" class="on" data-f="">'+t('all')+'</button>'].concat(d.categories.map(function(c){return '<button type="button" data-f="'+c.id+'">'+esc(L(c.name))+'</button>'})).join('')+'</div>':'';
 var h=head(title,'<span id="cnt"></span>')+'<div class="wrap"><div class="bar" data-r><label class="fld"><span class="vh">'+t('search')+'</span><input id="fq" type="search" placeholder="'+t('searchPh')+'" value="'+esc(st.q)+'"></label>'
  +'<label class="fld"><span class="vh">'+t('sort')+'</span><select id="fs"><option value="new">'+t('sortNew')+'</option><option value="pa">'+t('sortPA')+'</option><option value="pd">'+t('sortPD')+'</option><option value="n">'+t('sortName')+'</option></select></label>'
  +'<label class="fld rng"><span>'+t('maxPrice')+' <b id="mv">'+NJ.price(hi)+'</b></span><input id="fm" type="range" min="20" max="'+hi+'" step="5" value="'+hi+'"></label>'
  +'<label class="chk"><input id="fk" type="checkbox"><span>'+t('inStock')+'</span></label></div>'+catChips+'<h2 class="vh">'+t('results')+'</h2><div id="lst"></div></div>';
 return {html:h,title:rawTitle,after:function(){
  var lst=NJ.$('#lst');
  function run(){
   var l=d.products.filter(function(p){
    if(st.cat&&p.cat!==st.cat)return false;if(st.stock&&p.stock<=0)return false;
    var pr=p.sizes?Math.min.apply(null,p.sizes.map(function(s){return s.p})):(p.sale||p.price);if(pr>st.max)return false;
    if(st.q){var s=(L(p.name)+' '+p.name.en+' '+p.name.ar+' '+L(NJ.cat(p.cat).name)).toLowerCase();if(s.indexOf(st.q.toLowerCase())<0)return false}
    return true});
   var pv=function(p){return p.sale||p.price};
   if(st.sort==='pa')l.sort(function(a,b){return pv(a)-pv(b)});else if(st.sort==='pd')l.sort(function(a,b){return pv(b)-pv(a)});else if(st.sort==='n')l.sort(function(a,b){return L(a.name).localeCompare(L(b.name),NJ.lang)});
   NJ.$('#cnt').textContent=l.length+' '+t('results');
   lst.innerHTML=l.length?grid(l):empty(t('noRes'),t('noResSub'),'<button class="btn ghost" type="button" data-act="reset">'+t('clear')+'</button>');
   NJ.reveal(lst);
  }
  var tm;NJ.$('#fq').addEventListener('input',function(e){st.q=e.target.value;clearTimeout(tm);tm=setTimeout(run,120)});
  NJ.$('#fs').addEventListener('change',function(e){st.sort=e.target.value;run()});
  NJ.$('#fm').addEventListener('input',function(e){st.max=+e.target.value;NJ.$('#mv').textContent=NJ.price(st.max);run()});
  NJ.$('#fk').addEventListener('change',function(e){st.stock=e.target.checked;run()});
  NJ.$$('.chips [data-f]').forEach(function(b){b.addEventListener('click',function(){st.cat=b.dataset.f;NJ.$$('.chips [data-f]').forEach(function(x){x.classList.toggle('on',x===b)});run()})});
  NJ.resetFilters=function(){st.q='';st.cat='';st.stock=false;st.max=hi;st.sort='new';NJ.$('#fq').value='';NJ.$('#fs').value='new';NJ.$('#fm').value=hi;NJ.$('#mv').textContent=NJ.price(hi);NJ.$('#fk').checked=false;NJ.$$('.chips [data-f]').forEach(function(x){x.classList.toggle('on',x.dataset.f==='')});run()};
  run();
 }};
};

V.product=function(id){
 var p=NJ.prod(id);if(!p)return V.nf();var cat=NJ.cat(p.cat),sh=p.shades||[],sz=p.sizes||[],fav=NJ.wish.indexOf(p.id)>-1;
 var views=[0,1,2];
 var thumbs=views.map(function(v){return '<button type="button" class="th'+(v?'':' on')+'" data-act="view" data-v="'+v+'" aria-label="'+t('gal')+' '+(v+1)+'">'+NJ.art(p,sh[0]&&sh[0].hex,v)+'</button>'}).join('');
 var oos=p.stock<=0,stockT=oos?t('out'):(p.stock<=5?t('only')+' '+p.stock+' '+t('left'):t('in'));
 var price=p.sale?'<s>'+NJ.price(p.price)+'</s> <b>'+NJ.price(p.sale)+'</b>':'<b>'+NJ.price(sz.length?sz[0].p:p.price)+'</b>';
 var det=function(k,body){return body?'<details open><summary>'+t(k)+'</summary><p>'+esc(L(body))+'</p></details>':''};
 var h='<div class="wrap pdp" id="pdp" data-id="'+p.id+'" data-shade="'+(sh.length?0:'')+'" data-size="'+(sz.length?0:'')+'">'
  +'<nav class="crumb" data-r><a href="#/">'+t('home')+'</a><span>/</span><a href="#/c/'+cat.id+'">'+esc(L(cat.name))+'</a></nav>'
  +'<div class="pdp-g"><div class="gal" data-r><div class="gal-main spot" id="galMain"><div class="gal-img" id="galImg">'+NJ.art(p,sh[0]&&sh[0].hex,0)+'</div></div><div class="ths">'+thumbs+'</div></div>'
  +'<div class="pdp-i" data-r style="--d:120ms"><h1>'+esc(L(p.name))+'</h1><p class="pdp-p" id="pdpP">'+price+'</p>'
  +(NJ.data.settings.showSampleBadge?'<p class="note">'+t('sampleNote')+'</p>':'')
  +'<p class="stock '+(oos?'no':p.stock<=5?'lo':'ok')+'">'+stockT+'</p>'
  +(sh.length?'<div class="opt"><div class="opt-l">'+t('shade')+': <b id="shN">'+esc(L(sh[0].n))+'</b></div><div class="sw">'+sh.map(function(s,i){return '<button type="button" class="swb'+(i?'':' on')+'" data-act="shade" data-i="'+i+'" style="--c:'+NJ.hex(s.hex)+'" aria-label="'+esc(L(s.n))+'" aria-pressed="'+(i===0)+'"></button>'}).join('')+'</div></div>':'')
  +(sz.length?'<div class="opt"><div class="opt-l">'+t('size')+'</div><div class="szs">'+sz.map(function(s,i){return '<button type="button" class="szb'+(i?'':' on')+'" data-act="size" data-i="'+i+'" aria-pressed="'+(i===0)+'">'+esc(s.l)+'</button>'}).join('')+'</div></div>':'')
  +'<div class="opt"><div class="opt-l">'+t('qty')+'</div><div class="qty"><button type="button" data-act="pq" data-d="-1" aria-label="'+t('dec')+'">'+NJ.ico('minus')+'</button><output id="pq">1</output><button type="button" data-act="pq" data-d="1" aria-label="'+t('inc')+'">'+NJ.ico('plus')+'</button></div></div>'
  +'<div class="buy" id="buy"><button class="btn red lg" type="button" data-act="pdpadd"'+(oos?' disabled':'')+'>'+NJ.ico('bag')+'<span>'+(oos?t('out'):t('add'))+'</span></button><button class="fav big" type="button" data-act="fav" data-id="'+p.id+'" aria-pressed="'+fav+'" aria-label="'+t('wish')+': '+esc(L(p.name))+'">'+NJ.ico('heart')+'</button></div>'
  +'<div class="det">'+det('desc',p.desc)+det('ingr',p.ingredients)+det('usage',p.usage)+'</div></div></div></div>'
  +'<section class="sec"><div class="wrap"><div class="sec-h" data-r><h2>'+t('secRelated')+'</h2></div>'+grid(NJ.data.products.filter(function(x){return x.id!==p.id&&x.cat===p.cat}).concat(NJ.data.products.filter(function(x){return x.id!==p.id&&x.cat!==p.cat})).slice(0,4))+'</div></section>'
  +'<div class="sticky-buy" id="sbuy"><div><b>'+esc(L(p.name))+'</b><span id="sbP"></span></div><button class="btn red" type="button" data-act="pdpadd"'+(oos?' disabled':'')+'>'+t('add')+'</button></div>';
 return {html:h,title:L(p.name),after:function(){
  var buy=NJ.$('#buy'),sb=NJ.$('#sbuy');NJ.$('#sbP').textContent=NJ.$('#pdpP b').textContent;
  if('IntersectionObserver' in window&&buy){var o=new IntersectionObserver(function(e){sb.classList.toggle('on',!e[0].isIntersecting&&e[0].boundingClientRect.top<0)});o.observe(buy)}
 }};
};

V.wishlist=function(){
 var l=NJ.data.products.filter(function(p){return NJ.wish.indexOf(p.id)>-1});
 return {html:head(t('wish'))+'<div class="wrap">'+(l.length?'<h2 class="vh">'+t('wish')+'</h2>'+grid(l):empty(t('wishEmpty'),t('wishEmptySub'),'<a class="btn red" href="#/c/all">'+t('shop')+'</a>'))+'</div>',title:t('wish')};
};

V.page=function(slug){
 var pg=Object.prototype.hasOwnProperty.call(NJ.data.pages,slug)?NJ.data.pages[slug]:null;if(!pg||!Array.isArray(pg.body))return V.nf();
 return {html:head(esc(L(pg.title)))+'<div class="wrap prose" data-r>'+pg.body.map(function(b){return '<p>'+esc(L(b))+'</p>'}).join('')+'</div>',title:L(pg.title)};
};

V.contact=function(){
 var s=NJ.data.settings;
 return {html:head(t('contact'),t('customerService'))+'<div class="wrap contact" data-r><p class="phone-big" dir="ltr">'+esc(s.phone)+'</p><div class="btns"><a class="btn red lg" href="tel:'+esc(s.phone)+'">'+NJ.ico('phone')+t('call')+'</a><a class="btn wa lg" href="https://wa.me/'+esc(s.whatsapp)+'" target="_blank" rel="noopener">'+NJ.ico('wa')+t('whatsapp')+'</a></div>'+(s.email?'<p class="mail" dir="ltr">'+esc(s.email)+'</p>':'')+'</div>',title:t('contact')};
};

function fld(name,label,o){o=o||{};return '<label class="f"><span>'+label+'</span><input name="'+name+'" maxlength="'+(name==='notes'?300:(name==='password'?100:120))+'" '+(o.type?'type="'+o.type+'"':'')+(o.ac?' autocomplete="'+o.ac+'"':'')+(o.inp?' inputmode="'+o.inp+'"':'')+(o.req===false?'':' required')+(o.val?' value="'+esc(o.val)+'"':'')+'><em class="err" aria-live="polite"></em></label>'}
function emSel(val){return '<label class="f"><span>'+t('emirate')+'</span><select name="emirate" required><option value="">'+t('pick')+'</option>'+NJ.data.settings.emirates.map(function(e){return '<option value="'+e.id+'"'+(val===e.id?' selected':'')+'>'+esc(L(e))+'</option>'}).join('')+'</select><em class="err" aria-live="polite"></em></label>'}
NJ.fld=fld;NJ.emSel=emSel;

function sumInner(){
 var lines=NJ.cart.map(function(l){var p=NJ.prod(l.id);return '<li><div class="mini">'+NJ.art(p,l.shade!=null&&p.shades&&p.shades[l.shade]?p.shades[l.shade].hex:null)+'</div><div><b>'+esc(L(p.name))+'</b><small>'+esc(lineMeta(l,p))+' × '+l.qty+'</small></div><span>'+NJ.price(NJ.unit(l)*l.qty)+'</span></li>'}).join('');
 return '<h2>'+t('cart')+'</h2><ul class="lines">'+lines+'</ul><div class="tot"><span>'+t('subtotal')+'</span><b>'+NJ.price(NJ.cartTotal())+'</b></div><div class="tot"><span>'+t('shipping')+'</span><small>'+t('shipTbd')+'</small></div>';
}
NJ.sumInner=sumInner;
V.checkout=function(){
 if(!NJ.cart.length)return {html:head(t('checkout'))+'<div class="wrap">'+empty(t('cartEmpty'),t('cartEmptySub'),'<a class="btn red" href="#/c/all">'+t('shop')+'</a>')+'</div>',title:t('checkout')};
 var u=NJ.user||{},a=(u.addresses&&u.addresses[0])||{};
 var h=head(t('checkout'))+'<div class="wrap co"><form id="coForm" novalidate data-r><h2>'+t('delivery')+'</h2><div class="fg">'+fld('name',t('fullName'),{ac:'name',val:u.name})+fld('phone',t('phone'),{type:'tel',ac:'tel',inp:'tel',val:u.phone})+emSel(a.emirate)+fld('area',t('area'),{val:a.area})+fld('street',t('street'),{ac:'street-address',val:a.street})+fld('building',t('building'),{val:a.building})+'</div>'+fld('notes',t('notes'),{req:false})
  +'<h2>'+t('payment')+'</h2><p class="note box">'+t('payTbd')+'</p><button class="btn red lg" type="submit">'+t('placeOrder')+'</button><p class="note">'+t('demoOrder')+'</p></form>'
  +'<aside class="sum" id="coSum" data-r style="--d:120ms">'+sumInner()+'</aside></div>';
 return {html:h,title:t('checkout')};
};
function lineMeta(l,p){var m=[];if(l.shade!=null&&p.shades&&p.shades[l.shade])m.push(L(p.shades[l.shade].n));if(l.size!=null&&p.sizes&&p.sizes[l.size])m.push(p.sizes[l.size].l);return m.join(' · ')}
NJ.lineMeta=lineMeta;

V.order=function(no){return NJ.api.order(no).then(function(o){
 if(!o)return V.nf();
 return {html:'<div class="wrap done" data-r><div class="done-ic">'+NJ.ico('check')+'</div><h1>'+t('orderOk')+'</h1><p class="phone-big">'+t('orderNo')+': <b dir="ltr">'+esc(o.no)+'</b></p><p class="note box">'+t('demoOrder')+'</p><div class="sum"><ul class="lines">'+o.items.map(function(l){return '<li><div class="mini">'+NJ.art({kind:l.kind},l.hex)+'</div><div><b>'+esc(L(l.name))+'</b><small>'+esc(l.meta)+' × '+l.qty+'</small></div><span>'+NJ.price(l.total)+'</span></li>'}).join('')+'</ul><div class="tot"><span>'+t('total')+'</span><b>'+NJ.price(o.subtotal)+'</b></div></div><a class="btn ghost" href="#/c/all">'+t('continue')+'</a></div>',title:t('orderOk')};
})};

V.login=function(q){
 if(NJ.user){NJ.go('#/account');return {html:'',title:''}}
 var su=q&&q.m==='signup';
 return {html:head(su?t('signup'):t('login'))+'<div class="wrap auth" data-r><form id="authForm" data-m="'+(su?'signup':'login')+'" novalidate>'+(su?fld('name',t('fullName'),{ac:'name'}):'')+fld('phone',t('phone'),{type:'tel',ac:'tel',inp:'tel'})+(su?fld('email',t('emailOpt'),{type:'email',ac:'email',req:false}):'')+fld('password',t('password'),{type:'password',ac:su?'new-password':'current-password'})+'<em class="err form-err" id="formErr" aria-live="polite"></em><button class="btn red lg" type="submit">'+(su?t('signup'):t('login'))+'</button></form><p class="alt">'+(su?t('haveAcc'):t('noAcc'))+' <a href="#/login'+(su?'':'?m=signup')+'">'+(su?t('login'):t('signup'))+'</a></p><p class="note">'+t('demoAuth')+'</p></div>',title:t('login')};
};

V.account=function(q){
 if(!NJ.user){NJ.go('#/login');return {html:'',title:''}}
 var tab=(q&&q.tab)||'profile',u=NJ.user;
 var tabs=['profile','addresses','orders'].map(function(k){return '<a class="tab'+(k===tab?' on':'')+'" href="#/account?tab='+k+'">'+t(k)+'</a>'}).join('');
 var wrapT=function(b){return {html:head(t('account'),esc(u.name))+'<div class="wrap acc"><div class="tabs" data-r>'+tabs+'<button class="tab out" type="button" data-act="logout">'+t('logout')+'</button></div><div class="acc-b" data-r>'+b+'</div></div>',title:t('account')}};
 if(tab==='addresses'){
  var as=(u.addresses||[]).map(function(a,i){return '<li><div><b>'+esc(a.street)+'</b><small>'+esc(a.building||'')+' · '+esc(a.area)+' · '+esc(L(NJ.data.settings.emirates.filter(function(e){return e.id===a.emirate})[0]||{}))+'</small></div><button class="ibtn" type="button" data-act="deladdr" data-i="'+i+'" aria-label="'+t('remove')+'">'+NJ.ico('trash')+'</button></li>'}).join('');
  return wrapT((as?'<ul class="lines addr">'+as+'</ul>':'<p class="note">'+t('noAddr')+'</p>')+'<form id="addrForm" novalidate><h2>'+t('addAddr')+'</h2><div class="fg">'+emSel('')+fld('area',t('area'))+fld('street',t('street'))+fld('building',t('building'))+'</div><button class="btn ghost" type="submit">'+t('addAddr')+'</button></form>');
 }
 if(tab==='orders')return NJ.api.orders().then(function(os){
  return wrapT(os.length?'<ul class="lines ords">'+os.map(function(o){return '<li><div><b dir="ltr">'+esc(o.no)+'</b><small>'+new Date(o.date).toLocaleDateString(NJ.lang==='ar'?'ar-AE':'en-GB')+' · '+t('stDemo')+'</small></div><span>'+NJ.price(o.subtotal)+'</span></li>'}).join('')+'</ul>':'<p class="note">'+t('noOrders')+'</p>');
 });
 return wrapT('<form id="profForm" novalidate><div class="fg">'+fld('name',t('fullName'),{val:u.name,ac:'name'})+fld('phone',t('phone'),{type:'tel',val:u.phone})+fld('email',t('emailOpt'),{type:'email',val:u.email,req:false})+'</div><button class="btn ghost" type="submit">'+t('save')+'</button></form>');
};

V.nf=function(){return {html:'<div class="wrap">'+empty('404',t('nf'),'<a class="btn red" href="#/">'+t('home')+'</a>')+'</div>',title:t('nf')}};
V.skeleton=function(){return '<div class="wrap"><div class="grid">'+[1,2,3,4].map(function(){return '<div class="sk"></div>'}).join('')+'</div></div>'};
})();
