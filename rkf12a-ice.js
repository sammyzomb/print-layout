/* RKF12A 冰島 行程特色（#ice-rkf）頁面程式。放在 GitHub：sammyzomb/print-layout → rkf12a-ice.js */
(function(){var R=document.getElementById("ice-rkf");if(!R)return;R.classList.add("is-js");
function vw(){R.style.setProperty("--ice-vw",document.documentElement.clientWidth+"px")}vw();addEventListener("resize",vw);addEventListener("load",vw);
var sb=[].slice.call(document.querySelectorAll("#header,.top")).filter(function(e){return!R.contains(e)});
function so(){var m=0;sb.forEach(function(e){var c=getComputedStyle(e);if(c.position==="fixed"&&c.display!=="none"){var r=e.getBoundingClientRect();if(r.top<130&&r.bottom>0&&r.width>=innerWidth*.8)m=Math.max(m,r.bottom)}});R.style.setProperty("--ice-top",Math.round(m)+"px")}
so();addEventListener("load",so);addEventListener("resize",so);
var reduce=matchMedia("(prefers-reduced-motion:reduce)").matches,rv=[].slice.call(R.querySelectorAll(".ice-rv")),links=[].slice.call(R.querySelectorAll(".ice-nav__a")),secs=links.map(function(a){return R.querySelector(a.getAttribute("href"))}),prog=document.getElementById("ice-prog"),ya=[].slice.call(R.querySelectorAll(".ice-yt[data-auto]"));
var vs=[].slice.call(R.querySelectorAll("video")).map(function(v){return{v:v,b:v.parentNode,id:v.getAttribute("data-vm"),f:null}});
function fit(o){var w=o.b.offsetWidth,h=o.b.offsetHeight,W=Math.max(w,h*16/9),H=W*9/16;if(H<h){H=h;W=h*16/9}var s=o.f.style;s.width=W+"px";s.height=H+"px";s.left=w/2+"px";s.top=h/2+"px"}
function tick(rs){var h=innerHeight;so();if(mb)mapT(rs===1);
rv=rv.filter(function(e){if(e.getBoundingClientRect().top<.9*h){e.classList.add("is-in");return false}return true});
var k=-1;secs.forEach(function(s,i){if(s&&s.getBoundingClientRect().top<.35*h)k=i});links.forEach(function(a,i){a.classList.toggle("is-on",i===k)});
var r=R.getBoundingClientRect(),t=R.offsetHeight-h;if(prog)prog.style.width=Math.min(100,Math.max(0,-r.top/t*100))+"%";
if(reduce)return;
ya.forEach(function(b){var r=b.getBoundingClientRect(),f=b.querySelector("iframe");if(r.bottom>0&&r.top<h)yt(b,1);else if(f)b.removeChild(f)});
vs.forEach(function(o){var b=o.b.getBoundingClientRect(),on=b.bottom>-120&&b.top<h+120&&b.width>0;
if(o.id){if(on&&!o.f){var f=document.createElement("iframe");f.tabIndex=-1;f.setAttribute("aria-hidden","true");f.setAttribute("allow","autoplay; fullscreen; picture-in-picture");f.src="https://player.vimeo.com/video/"+o.id+"?background=1&autoplay=1&loop=1&muted=1&dnt=1";f.onload=function(){setTimeout(function(){f.classList.add("on")},800)};o.b.appendChild(f);o.f=f;fit(o)}else if(!on&&o.f){o.b.removeChild(o.f);o.f=null}}})}
var mb=R.querySelector(".ice-map__box");if(mb){var cam=mb.firstElementChild,svg=cam.firstElementChild,me=svg.querySelector(".ice-map__me"),legs=[].slice.call(R.querySelectorAll(".ice-map__leg")),VW=603,VH=439,cur=null,tw=0,act=-2,
L=[].slice.call(svg.querySelectorAll(".ice-map__ln")).map(function(p,i){var n=p.getTotalLength(),S=[],j;for(j=0;j<=120;j++)S.push(p.getPointAtLength(n*j/120));
var st=[].slice.call(svg.querySelectorAll('.ice-map__st[data-g="'+(i+1)+'"]')).map(function(e){var c=e.getAttribute("transform").match(/[-\d.]+/g),b=0,bd=1e9;S.forEach(function(q,h){var d=(q.x-c[0])*(q.x-c[0])+(q.y-c[1])*(q.y-c[1]);if(d<bd){bd=d;b=h}});return{e:e,f:b/120}}),
xs=S.map(function(q){return q.x}),ys=S.map(function(q){return q.y});p.style.strokeDasharray=n;
return{p:p,n:n,S:S,st:st,bb:[Math.min.apply(0,xs),Math.min.apply(0,ys),Math.max.apply(0,xs),Math.max.apply(0,ys)]}});
function view(i){var b=i<0?[0,0,VW,VH]:L[i].bb,w=mb.clientWidth,h=mb.clientHeight,P=i<0?0:Math.min(70,w*.14),s0=Math.min(w/VW,h/VH),z=Math.max(s0,Math.min(w/(b[2]-b[0]+P*2),h/(b[3]-b[1]+P*2),s0*4.5));return{z:z,x:w/2-z*(b[0]+b[2])/2,y:h/2-z*(b[1]+b[3])/2}}
function put(v){cam.style.transform="translate("+v.x.toFixed(1)+"px,"+v.y.toFixed(1)+"px) scale("+v.z.toFixed(4)+")";cam.style.setProperty("--z",v.z.toFixed(4));L.forEach(function(o){o.p.style.strokeWidth=2.4/v.z})}
function go(v){if(!cur||reduce){cur=v;put(v);return}var a=cur,t0=performance.now();cancelAnimationFrame(tw);(function f(t){var k=Math.min(1,(t-t0)/1000),e=k<.5?4*k*k*k:1-Math.pow(-2*k+2,3)/2;cur={x:a.x+(v.x-a.x)*e,y:a.y+(v.y-a.y)*e,z:Math.exp(Math.log(a.z)+(Math.log(v.z)-Math.log(a.z))*e)};put(cur);if(k<1)tw=requestAnimationFrame(f)})(t0)}
var mapT=function(rs){var h=innerHeight,a=-1,tip=null;
legs.forEach(function(l,i){var r=l.getBoundingClientRect(),f=Math.min(1,Math.max(0,(h*.75-r.top)/Math.max(200,r.height*.8)));if(f>0)a=i;var o=L[i];o.f=f;o.p.style.strokeDashoffset=o.n*(1-f)});
legs.forEach(function(l,i){l.classList.toggle("is-on",i===a);var o=L[i];o.st.forEach(function(s){var lit=o.f>=s.f-.001&&o.f>0;s.e.classList.toggle("is-on",lit);s.e.classList.toggle("is-lb",lit&&(i===a||s.e.classList.contains("k")))});if(i===a)tip=o.S[Math.round(o.f*120)]});
if(tip){me.style.display="";me.setAttribute("transform","translate("+tip.x.toFixed(1)+" "+tip.y.toFixed(1)+")")}else me.style.display="none";
if(a!==act||rs){act=a;go(view(a))}};
}
var q=0;function onS(){if(!q){q=1;requestAnimationFrame(function(){q=0;tick()})}}
addEventListener("scroll",onS,{passive:true});addEventListener("resize",function(){vs.forEach(function(o){if(o.f)fit(o)});tick(1)});addEventListener("load",tick);tick();
function yt(b,a){var f=b.querySelector("iframe"),id=b.getAttribute("data-yt");if(f){if(a)return;b.removeChild(f)}f=document.createElement("iframe");f.src="https://www.youtube.com/embed/"+id+"?autoplay=1&rel=0&modestbranding=1&playsinline=1&loop=1&playlist="+id+(a?"&mute=1":"");f.title=b.getAttribute("aria-label");f.setAttribute("allow","autoplay; encrypted-media; picture-in-picture; fullscreen");f.setAttribute("allowfullscreen","");b.appendChild(f)}
function eager(){[].forEach.call(R.querySelectorAll('img[loading="lazy"]'),function(i){i.loading="eager"})}
if(/action=print/.test(location.search)||document.getElementById("travel-print"))eager();else addEventListener("load",function(){setTimeout(eager,3000)});
R.addEventListener("click",function(e){var b=e.target.closest(".ice-yt");if(b&&!(b.querySelector("iframe")&&!b.hasAttribute("data-auto")))yt(b)});
})();
