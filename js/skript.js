
(function(){var d=document,$=function(s,r){return(r||d).querySelector(s)},$$=function(s,r){return[].slice.call((r||d).querySelectorAll(s))};
function g(k){try{return localStorage.getItem(k)}catch(e){return null}}function s(k,v){try{localStorage.setItem(k,v)}catch(e){}}
var th=g('th')||(matchMedia('(prefers-color-scheme:dark)').matches?'dark':'light'),tb=$('#theme');
function ap(){d.documentElement.setAttribute('data-th',th);tb.textContent=th=='dark'?'Svetlý režim':'Tmavý režim'}ap();
tb.onclick=function(){th=th=='dark'?'light':'dark';s('th',th);ap()};
$('#menuBtn').onclick=function(){var o=$('#nav').classList.toggle('open');this.setAttribute('aria-expanded',o)};
var pr=$('#progress'),up=$('#up');function sc(){var h=d.documentElement,m=h.scrollHeight-h.clientHeight;pr.style.width=(m>0?h.scrollTop/m*100:0)+'%';up.classList.toggle('v',h.scrollTop>400)}
addEventListener('scroll',sc);sc();up.onclick=function(){scrollTo({top:0})};
var toc=$('#toc'),hs=$$('article h2');if(toc&&hs.length){toc.innerHTML='<b>Na tejto stránke</b>';hs.forEach(function(h,i){h.id=h.id||'h'+i;var a=d.createElement('a');a.href='#'+h.id;a.textContent=h.textContent;toc.appendChild(a)});
addEventListener('scroll',function(){var cur=0;hs.forEach(function(h,i){if(h.getBoundingClientRect().top<140)cur=i});$$('a',toc).forEach(function(a,i){a.classList.toggle('on',i==cur)})})}
var lb=$('#lb');$$('[data-zoom]').forEach(function(i){i.onclick=function(){$('img',lb).src=i.src;$('p',lb).textContent=i.alt;lb.hidden=false}});lb.onclick=function(){lb.hidden=true};d.onkeydown=function(e){if(e.key=='Escape')lb.hidden=true};
var t=$('#tbl');if(t){var rs=$$('tbody tr',t);
$$('th',t).forEach(function(h,i){h.tabIndex=0;function so(){var asc=!h.classList.contains('s')||h.classList.contains('d');$$('th',t).forEach(function(x){x.classList.remove('s','d')});h.classList.add('s');if(!asc)h.classList.add('d');var b=$('tbody',t);rs.slice().sort(function(a,z){return a.cells[i].textContent.localeCompare(z.cells[i].textContent,'sk')*(asc?1:-1)}).forEach(function(r){b.appendChild(r)})}h.onclick=so;h.onkeydown=function(e){if(e.key=='Enter')so()}})}
$$('.tabs button').forEach(function(b){b.onclick=function(){$$('.tabs button').forEach(function(x){x.classList.toggle('on',x==b)});$$('.panel').forEach(function(p){p.hidden=p.id!=b.dataset.t})}});
var cf=$('#cf');if(cf)cf.onsubmit=function(e){e.preventDefault();var ok=true;$$('input,textarea',cf).forEach(function(i){var b=!i.value.trim()||(i.type=='email'&&!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(i.value));i.classList.toggle('bad',b);if(b)ok=false});var m=$('#fm');
if(!ok){m.textContent='Vyplňte všetky polia a zadajte platný e-mail.';return}m.textContent='Otvára sa váš e-mailový program…';location.href='mailto:'+cf.dataset.to+'?subject='+encodeURIComponent('Správa z webu BI od '+cf.n.value)+'&body='+encodeURIComponent(cf.m.value+'\n\n'+cf.n.value+' ('+cf.e.value+')')}
})();
