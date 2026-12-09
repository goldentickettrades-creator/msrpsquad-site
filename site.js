(function(){
"use strict";
var D=document,root=D.documentElement;
var reduce=matchMedia("(prefers-reduced-motion: reduce)").matches;
var hoverable=matchMedia("(hover:hover) and (pointer:fine)").matches;
function $(s,c){return (c||D).querySelector(s)}function $$(s,c){return Array.prototype.slice.call((c||D).querySelectorAll(s))}

/* characters */
var LIB=window.MSRP_CHARS||{};
$$(".chr[data-c]").forEach(function(el){var s=LIB[el.dataset.c];if(s)el.innerHTML=s;});

/* marquee: duplicate for a seamless loop */
$$(".mq-t").forEach(function(t){t.innerHTML+=t.innerHTML;});

/* scroll progress + nav + parallax */
var prog=$("#progress"),nav=$("#nav"),pars=$$("[data-par]"),ticking=false;
function onScroll(){
  var y=scrollY,h=root.scrollHeight-innerHeight;
  prog.style.transform="scaleX("+(h>0?y/h:0)+")";
  nav.classList.toggle("s",y>20);
  if(!reduce)pars.forEach(function(p){p.style.transform="translate3d(0,"+(y*parseFloat(p.dataset.par)*-3)+"px,0)"});
  ticking=false;
}
addEventListener("scroll",function(){if(!ticking){ticking=true;requestAnimationFrame(onScroll)}},{passive:true});onScroll();

/* reveal on scroll */
var io="IntersectionObserver" in window?new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add("in");io.unobserve(e.target);}})},{threshold:.15,rootMargin:"0px 0px -6% 0px"}):null;
$$("[data-r]").forEach(function(e){io?io.observe(e):e.classList.add("in")});
$$(".crew-grid").forEach(function(g){$$("[data-pop]",g).forEach(function(c,i){c.style.transitionDelay=(i*90)+"ms"});});
var pio="IntersectionObserver" in window?new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add("in");pio.unobserve(e.target);setTimeout(function(){e.target.style.transitionDelay="0ms"},1400)}})},{threshold:.3}):null;
$$("[data-pop]").forEach(function(e){pio?pio.observe(e):e.classList.add("in")});

/* floating particles */
(function(){var box=$("#particles");if(!box||reduce)return;var g=["⚡","✦","◆","✧"];
 for(var i=0;i<(innerWidth<700?10:18);i++){var s=D.createElement("span");s.className="pt";s.textContent=g[i%g.length];
  s.style.left=(Math.random()*100)+"%";s.style.fontSize=(10+Math.random()*16)+"px";s.style.animationDuration=(9+Math.random()*10)+"s";s.style.animationDelay=(-Math.random()*14)+"s";
  s.style.color=i%3==0?"#8fa4ff":"#FFC700";box.appendChild(s);}
})();

/* tilt + shine (mouse, touch and phone tilt) */
$$("[data-tilt]").forEach(function(el){
  function set(px,py){var r=el.getBoundingClientRect(),x=(px-r.left)/r.width,y=(py-r.top)/r.height;
    el.style.setProperty("--ry",((x-.5)*14).toFixed(2)+"deg");el.style.setProperty("--rx",((.5-y)*14).toFixed(2)+"deg");
    el.style.setProperty("--mx",(x*100)+"%");el.style.setProperty("--my",(y*100)+"%");el.classList.add("act");}
  el.addEventListener("pointermove",function(e){if(!reduce)set(e.clientX,e.clientY)});
  el.addEventListener("pointerleave",function(){el.style.setProperty("--rx","0deg");el.style.setProperty("--ry","0deg");el.classList.remove("act")});
});

/* magnetic buttons */
if(hoverable&&!reduce)$$(".mag").forEach(function(b){
  b.addEventListener("pointermove",function(e){var r=b.getBoundingClientRect();b.style.transform="translate("+((e.clientX-r.left-r.width/2)*.18)+"px,"+((e.clientY-r.top-r.height/2)*.28)+"px)"});
  b.addEventListener("pointerleave",function(){b.style.transform=""});
});

/* eyes follow the pointer / last tap */
var eyes=[],look=null,lx=innerWidth/2,ly=innerHeight/3,raf=0;
function collect(){eyes=$$(".pp").map(function(p){return{p:p,svg:p.ownerSVGElement}})}
collect();
function aim(){raf=0;eyes.forEach(function(o){var r=o.svg.getBoundingClientRect();if(r.bottom<-50||r.top>innerHeight+50)return;
  var cx=r.left+r.width/2,cy=r.top+r.height*.4,dx=lx-cx,dy=ly-cy,d=Math.sqrt(dx*dx+dy*dy)||1,k=Math.min(1,d/160)*3.2;
  o.p.style.transform="translate("+(dx/d*k).toFixed(2)+"px,"+(dy/d*k).toFixed(2)+"px)";});}
function sched(){if(!raf)raf=requestAnimationFrame(aim)}
if(!reduce){addEventListener("pointermove",function(e){lx=e.clientX;ly=e.clientY;sched()},{passive:true});addEventListener("pointerdown",function(e){lx=e.clientX;ly=e.clientY;sched()},{passive:true});addEventListener("scroll",sched,{passive:true});}

/* tap reactions */
$$(".crew").forEach(function(c){
  var b=D.createElement("span");b.className="bubble";c.appendChild(b);
  c.addEventListener("click",function(){
    b.textContent=c.dataset.say||"";b.classList.remove("on");void b.offsetWidth;b.classList.add("on");
    c.classList.remove("hop");void c.offsetWidth;c.classList.add("hop");
    if(c.dataset.c==="luffy"){c.classList.add("stretch");setTimeout(function(){c.classList.remove("stretch")},650);}
    if(navigator.vibrate)try{navigator.vibrate(12)}catch(_){}
  });
});

/* pokeball */
(function(){var ball=$("#pball"),rev=$("#ballReveal"),hint=$("#ballHint");if(!ball)return;
  function open(){ball.classList.remove("wob");ball.classList.add("open");ball.setAttribute("aria-expanded","true");rev.classList.add("on");hint&&(hint.style.display="none");}
  if(reduce){open();return;}
  var busy=false;
  ball.addEventListener("click",function(){if(busy||ball.classList.contains("open"))return;busy=true;ball.classList.add("wob");setTimeout(function(){open();busy=false},1500);});
  if("IntersectionObserver" in window){var o=new IntersectionObserver(function(es){if(es[0].isIntersecting){o.disconnect();setTimeout(function(){if(!ball.classList.contains("open")&&!busy){ball.classList.add("wob");setTimeout(function(){ball.classList.remove("wob")},1500)}},500)}},{threshold:.6});o.observe(ball)}
})();

/* feed demo (clearly an example) */
(function(){var f=$("#feed");if(!f)return;
  var data=[["Target","Elite Trainer Box","IN STOCK · AT MSRP",""],["Walmart","Booster Bundle","IN STOCK · WITHIN 15% OF MSRP",""],["Pokémon Center","Collection box","QUEUE LIVE","queue"],["Indie hobby shop","Mini tin display","IN STOCK · AT MSRP",""],["Target","Booster box","DRAWING OPEN","drawing"],["Indie hobby shop","Elite Trainer Box","IN STOCK · AT MSRP",""],["Pokémon Center","Premium collection","IN STOCK · AT MSRP",""],["Target","Booster Bundle","IN STOCK · AT MSRP",""]];
  var i=0;function add(){var d=data[i%data.length];i++;var li=D.createElement("li");if(d[3])li.className=d[3];
    li.innerHTML='<span class="st"></span><span class="pr"></span><span class="lk">Example · direct product link would go here</span>';
    $(".st",li).textContent=d[2];$(".pr",li).textContent=d[0]+" · "+d[1];f.insertBefore(li,f.firstChild);while(f.children.length>4)f.removeChild(f.lastChild);}
  add();add();add();if(!reduce)setInterval(add,2800);
})();

/* race demo */
(function(){var go=$("#raceGo");if(!go)return;
  var cp=$("#cardPro"),cf=$("#cardFree"),bp=$("#barPro"),bf=$("#barFree"),kp=$("#clkPro"),kf=$("#clkFree"),run=false;
  function fmt(s){var m=Math.floor(s/60),x=Math.floor(s%60);return m+":"+(x<10?"0":"")+x}
  go.addEventListener("click",function(){if(run)return;run=true;go.textContent="Sending…";
    cp.classList.remove("on");cf.classList.remove("on");bp.style.transition=bf.style.transition="none";bp.style.width=bf.style.width="0";kp.textContent=kf.textContent="0:00";
    void bp.offsetWidth;var dur=reduce?200:4200,t0=performance.now();
    bp.style.transition="none";bp.style.width="100%";cp.classList.add("on");
    (function tick(now){var p=Math.min(1,(now-t0)/dur);kf.textContent=fmt(p*120);bf.style.width=(p*100)+"%";
      if(p<1)requestAnimationFrame(tick);else{cf.classList.add("on");go.textContent="Send it again";run=false}})(t0);
  });
})();

/* pricing toggle (prices and terms exactly as before) */
(function(){var btns=$$(".toggle button");if(!btns.length)return;
  var num=$("#priceNum"),unit=$("#priceUnit"),trial=$("#proTrial"),cta=$("#proCta"),fine=$("#proFine"),price=$("#proPrice");
  var M={n:"$7.99",u:"/mo",t:"5-day free trial on monthly plans",c:"Start $7.99/mo trial",h:"https://whop.com/checkout/plan_wRdUoSanqycct"};
  var A={n:"$69",u:"/yr",t:"Billed yearly, no free trial",c:"Go annual $69/yr",h:"https://whop.com/checkout/plan_GebG6GXobo9KQ"};
  btns.forEach(function(b){b.addEventListener("click",function(){var a=b.dataset.period==="annual"?A:M;
    btns.forEach(function(x){var on=x===b;x.classList.toggle("on",on);x.setAttribute("aria-pressed",on)});
    num.textContent=a.n;unit.textContent=a.u;trial.textContent=a.t;cta.textContent=a.c;cta.href=a.h;
    price.classList.add("flip");setTimeout(function(){price.classList.remove("flip")},260);});});
})();

/* faq */
$$(".q").forEach(function(q){q.addEventListener("click",function(){var qa=q.parentNode,open=!qa.classList.contains("open");
  $$(".qa.open").forEach(function(o){if(o!==qa){o.classList.remove("open");$(".q",o).setAttribute("aria-expanded","false")}});
  qa.classList.toggle("open",open);q.setAttribute("aria-expanded",open);});});

/* gold spark trail on desktop */
(function(){if(!hoverable||reduce)return;var cv=$("#trail"),cx=cv.getContext("2d"),pts=[],W,H,dpr=Math.min(2,devicePixelRatio||1);
  function size(){W=innerWidth;H=innerHeight;cv.width=W*dpr;cv.height=H*dpr;cx.setTransform(dpr,0,0,dpr,0,0)}size();addEventListener("resize",size);
  addEventListener("pointermove",function(e){for(var i=0;i<2;i++)pts.push({x:e.clientX+(Math.random()-.5)*6,y:e.clientY+(Math.random()-.5)*6,vx:(Math.random()-.5)*1.2,vy:(Math.random()-.5)*1.2-.3,l:1,s:2+Math.random()*3})},{passive:true});
  (function loop(){cx.clearRect(0,0,W,H);for(var i=pts.length-1;i>=0;i--){var p=pts[i];p.x+=p.vx;p.y+=p.vy;p.l-=.035;if(p.l<=0){pts.splice(i,1);continue}
    cx.globalAlpha=p.l*.8;cx.fillStyle=i%2?"#FFC700":"#8fa4ff";cx.beginPath();cx.arc(p.x,p.y,p.s*p.l,0,6.283);cx.fill()}requestAnimationFrame(loop)})();
})();
})();
