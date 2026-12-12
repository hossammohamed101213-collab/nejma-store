/* Placeholder product art (drawn in code). Replace with real photos later: see docs/EDITING.md */
(function(){
var NJ=window.NJ=window.NJ||{};var U=0;
var DEF={b:'#1A0A0D',c:'#E0C089',a:'#B5122D',g:'#F3E6CF'};
function inner(k,c,pans){
 U++;var u='g'+U;
 var d='<defs><linearGradient id="'+u+'" x1="0" x2="1"><stop offset="0" stop-color="#fff" stop-opacity=".42"/><stop offset=".4" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".3"/></linearGradient></defs>';
 function R(x,y,w,h,r,f,o){var op=o?' opacity="'+o+'"':'';return '<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+r+'" fill="'+f+'"'+op+'/><rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+r+'" fill="url(#'+u+')"/>'}
 function Pa(p,f){return '<path d="'+p+'" fill="'+f+'"/><path d="'+p+'" fill="url(#'+u+')"/>'}
 function Lb(x,y,w,h){return R(x,y,w,h,3,'#fff',.92)+'<rect x="'+(x+6)+'" y="'+(y+8)+'" width="'+(w-18)+'" height="3" rx="1.5" fill="'+c.b+'" opacity=".55"/><rect x="'+(x+6)+'" y="'+(y+16)+'" width="'+(w*.4)+'" height="3" rx="1.5" fill="'+c.b+'" opacity=".3"/>'}
 var b='<ellipse cx="100" cy="226" rx="46" ry="5" fill="#000" opacity=".25"/>';
 switch(k){
 case 'lipstick':b+=R(70,150,60,74,6,c.b)+R(74,122,52,32,3,c.c)+Pa('M80 122V76L122 54V122Z',c.a)+'<rect x="76" y="158" width="5" height="58" rx="2.5" fill="#fff" opacity=".28"/>';break;
 case 'serum':b+=R(62,100,76,122,14,c.g,.92)+'<rect x="67" y="146" width="66" height="70" rx="10" fill="'+c.a+'" opacity=".85"/>'+Lb(72,164,56,36)+R(86,82,28,20,3,c.c)+R(82,72,36,12,3,c.c)+Pa('M91 72V46a9 9 0 0 1 18 0V72Z',c.b);break;
 case 'tint':b+=R(72,108,56,116,10,c.b)+'<rect x="72" y="168" width="56" height="56" rx="10" fill="'+c.a+'" opacity=".9"/>'+R(90,92,20,18,2,c.c)+R(96,66,8,28,3,c.c)+R(80,56,44,12,5,c.c)+R(120,58,16,7,3,c.c)+Lb(80,126,40,34);break;
 case 'palette':b+=R(24,64,152,24,10,c.b)+R(24,84,152,126,12,c.b);var s=pans&&pans.length?pans:[c.a,c.c,c.g,c.a,c.c,c.g];for(var r=0;r<2;r++)for(var q=0;q<3;q++){b+='<rect x="'+(36+q*45)+'" y="'+(98+r*52)+'" width="38" height="42" rx="7" fill="'+s[(r*3+q)%s.length]+'"/><rect x="'+(36+q*45)+'" y="'+(98+r*52)+'" width="38" height="42" rx="7" fill="url(#'+u+')" opacity=".6"/>'}break;
 case 'oil':b+=R(66,104,68,118,13,c.a,.95)+Lb(74,146,52,46)+R(90,82,20,24,2,c.c)+R(84,58,32,26,6,c.b);break;
 case 'powder':b+='<circle cx="100" cy="134" r="68" fill="'+c.b+'"/><circle cx="100" cy="134" r="68" fill="url(#'+u+')"/><circle cx="100" cy="134" r="54" fill="'+c.c+'"/><circle cx="100" cy="134" r="40" fill="'+c.a+'"/><circle cx="100" cy="134" r="40" fill="url(#'+u+')" opacity=".5"/><rect x="88" y="62" width="24" height="10" rx="3" fill="'+c.b+'"/>';break;
 case 'perfume':b+=R(58,112,84,110,10,c.g,.92)+'<rect x="63" y="152" width="74" height="64" rx="7" fill="'+c.a+'" opacity=".8"/>'+Lb(72,168,56,34)+R(90,96,20,18,2,c.c)+R(76,50,48,48,5,c.b);break;
 case 'brush':b+=Pa('M92 118H108L104 222H96Z',c.b)+R(88,84,24,36,4,c.c)+Pa('M88 86C82 52 100 26 100 26C100 26 118 52 112 86Z',c.a);break;
 case 'pencil':b+=R(91,72,18,150,3,c.b)+R(91,72,18,12,2,c.c)+Pa('M91 72L109 72L100 40Z',c.a);break;
 case 'mascara':b+=R(84,100,32,122,8,c.b)+R(88,40,24,62,4,c.c)+'<rect x="84" y="150" width="32" height="8" fill="'+c.a+'"/>';break;
 case 'jar':b+=R(50,150,100,72,10,c.g,.92)+'<rect x="55" y="180" width="90" height="36" rx="7" fill="'+c.a+'" opacity=".55"/>'+R(46,116,108,38,8,c.c)+Lb(68,162,64,34);break;
 default:b+='<ellipse cx="100" cy="150" rx="54" ry="66" fill="'+c.a+'"/><ellipse cx="100" cy="150" rx="54" ry="66" fill="url(#'+u+')"/><ellipse cx="82" cy="120" rx="14" ry="26" fill="#fff" opacity=".25"/>';}
 return d+b;
}
/* view 0 = front, 1 = close-up, 2 = lineup of shades */
NJ.art=function(p,accent,view){
 var KINDS={lipstick:1,serum:1,tint:1,palette:1,oil:1,powder:1,perfume:1,brush:1,pencil:1,mascara:1,jar:1,sponge:1};
 if(typeof p==='string')p={kind:p};if(!p||!KINDS[p.kind])p={kind:'jar'};
 var hx=function(v,f){return typeof v==='string'&&/^#[0-9a-fA-F]{3,8}$/.test(v)?v:f};accent=hx(accent,null);var c={b:DEF.b,c:DEF.c,a:accent||DEF.a,g:DEF.g},k=p.kind;
 if(typeof p==='string')p={kind:p};
 if(!accent&&p.shades&&p.shades[0])c.a=hx(p.shades[0].hex,DEF.a);
 view=view||0;
 if(view===1)return '<svg viewBox="40 30 120 140" aria-hidden="true">'+inner(p.kind,c,p.pans)+'</svg>';
 if(view===2){var sh=(p.shades&&p.shades.length?p.shades:[{hex:c.a},{hex:c.a},{hex:c.a}]).slice(0,3),o='';
  sh.forEach(function(s,i){var cc={b:c.b,c:c.c,a:hx(s.hex,DEF.a),g:c.g};o+='<g transform="translate('+(i*130-10)+' '+(i===1?0:14)+') scale('+(i===1?1:.9)+')">'+inner(p.kind,cc,p.pans)+'</g>'});
  return '<svg viewBox="0 0 400 240" aria-hidden="true">'+o+'</svg>';}
 return '<svg viewBox="0 0 200 240" aria-hidden="true">'+inner(p.kind,c,p.pans)+'</svg>';
};
})();
