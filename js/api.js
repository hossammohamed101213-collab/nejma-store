/* Data layer. Today: JSON files + this browser's storage (demo).
   Later: replace the functions in NJ.api with calls to the server API (see docs/ARCHITECTURE.md). Views never touch storage directly. */
(function(){
var NJ=window.NJ=window.NJ||{};
function rd(k,d){try{var v=localStorage.getItem(k);if(!v)return d;v=JSON.parse(v);if(Array.isArray(d)&&!Array.isArray(v))return d;return v==null?d:v}catch(e){return d}}
function wr(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}
function j(u){return fetch(u).then(function(r){if(!r.ok)throw new Error(u);return r.json()})}
var enc=function(s){return new TextEncoder().encode(s)};
function hash(pw,salt){
 try{if(!(window.crypto&&crypto.subtle))return Promise.reject(new Error('errCrypto'));return crypto.subtle.importKey('raw',enc(pw),'PBKDF2',false,['deriveBits']).then(function(k){return crypto.subtle.deriveBits({name:'PBKDF2',salt:enc(salt),iterations:100000,hash:'SHA-256'},k,256)}).then(function(b){return Array.prototype.map.call(new Uint8Array(b),function(x){return('0'+x.toString(16)).slice(-2)}).join('')})}
 catch(e){return Promise.reject(new Error('errCrypto'))}
}
function normPhone(p){p=String(p).replace(/[\s\-()]/g,'');var m=/^(?:\+?971|0)?(5\d{8})$/.exec(p);return m?'+971'+m[1]:null}
NJ.normPhone=normPhone;
var cache=null;
NJ.api={
 catalog:function(){
  if(!cache&&window.NJ_DATA)cache=window.NJ_DATA; /* single-file preview build embeds the data */
  if(cache)return Promise.resolve(cache);
  return Promise.all([j('data/products.json'),j('data/categories.json'),j('data/settings.json'),j('data/pages.json')]).then(function(r){cache={products:r[0],categories:r[1],settings:r[2],pages:r[3]};return cache});
 },
 me:function(){var s=rd('nj.session',null);if(!s)return Promise.resolve(null);var u=rd('nj.users',[]).filter(function(x){return x.id===s})[0];return Promise.resolve(u?strip(u):null)},
 signup:function(f){
  var users=rd('nj.users',[]),ph=normPhone(f.phone);if(!ph)return Promise.reject(new Error('errPhone'));
  if(users.some(function(u){return u.phone===ph}))return Promise.reject(new Error('phoneUsed'));
  var salt=Math.random().toString(36).slice(2);
  return hash(f.password,salt).then(function(h){var u={id:'u'+Date.now().toString(36),name:String(f.name||'').slice(0,80),phone:ph,email:String(f.email||'').slice(0,120),salt:salt,hash:h,addresses:[]};users.push(u);wr('nj.users',users);wr('nj.session',u.id);return strip(u)});
 },
 login:function(f){
  var ph=normPhone(f.phone),u=rd('nj.users',[]).filter(function(x){return x.phone===ph})[0];
  if(!u)return Promise.reject(new Error('badLogin'));
  return hash(f.password,u.salt).then(function(h){if(h!==u.hash)throw new Error('badLogin');wr('nj.session',u.id);return strip(u)});
 },
 logout:function(){try{localStorage.removeItem('nj.session')}catch(e){}return Promise.resolve()},
 updateUser:function(patch){
  var s=rd('nj.session',null),users=rd('nj.users',[]);
  if(patch.phone&&users.some(function(u){return u.id!==s&&u.phone===patch.phone}))return Promise.reject(new Error('phoneUsed'));
 var ok=['name','phone','email','addresses'];
 users.forEach(function(u){if(u.id===s)ok.forEach(function(k){if(patch[k]!==undefined)u[k]=patch[k]})});wr('nj.users',users);return NJ.api.me();
 },
 placeOrder:function(o){
  var s=rd('nj.session',null),list=rd('nj.orders',[]);
  o.no='NJ-'+Date.now().toString(36).toUpperCase();o.date=new Date().toISOString();o.user=s;o.status='demo';
  list.unshift(o);wr('nj.orders',list);return Promise.resolve(o);
 },
 orders:function(){var s=rd('nj.session',null);return Promise.resolve(rd('nj.orders',[]).filter(function(o){return o.user===s}))},
 order:function(no){return Promise.resolve(rd('nj.orders',[]).filter(function(o){return o.no===no})[0]||null)}
};
function strip(u){var c=JSON.parse(JSON.stringify(u));delete c.salt;delete c.hash;return c}
NJ.store={rd:rd,wr:wr};
})();
