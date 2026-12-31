/* Comments under the videos. Stored by the league-comments service on Cloudflare. */
(function(){
  var API="https://league-comments.tballen08.workers.dev/c",PAGE="itjf:press-2026";
  var NAMES=["Bill_Buttlicker","Cavemanfsu","ChuckJ10","ClaytonBigsbi","DuvalTiliFall","GeorigaGoocher","Hing1eMcCring13berry","Marco_Polo","RedDevil904","Shootyeah","tballsmccall","YourMomsDildo"];
  var list=null,draft="",timer=0,mine={},me="";
  try{mine=JSON.parse(localStorage.getItem("itjf-c-mine")||"{}");me=localStorage.getItem("itjf-c-name")||"";}catch(e){}
  function keep(){try{localStorage.setItem("itjf-c-mine",JSON.stringify(mine));localStorage.setItem("itjf-c-name",me);}catch(e){}}
  function el(t,c,x){var e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e;}
  function ago(t){var s=Math.max(0,(Date.now()-t)/1000);return s<60?"just now":s<3600?Math.floor(s/60)+"m ago":s<86400?Math.floor(s/3600)+"h ago":s<604800?Math.floor(s/86400)+"d ago":new Date(t).toLocaleDateString();}
  function send(method,body){return fetch(API,{method:method,headers:{"Content-Type":"application/json"},body:JSON.stringify(body)}).then(function(r){return r.json().then(function(j){if(!r.ok)throw new Error(j.error||"Something broke. Try again");return j;});});}
  function msg(t){var m=document.querySelector("#press-c .pc-msg");if(m)m.textContent=t;}
  function why(e){return e instanceof TypeError?"Couldn't connect. Check your signal and try again.":e.message;}
  function draw(){
    var box=document.querySelector("#press-c .pc-list"),h=document.querySelector("#press-c h3");if(!box||!list)return;
    h.textContent=list.length?"Comments ("+list.length+")":"Comments";box.textContent="";
    if(!list.length){box.appendChild(el("li","pc-none","Nobody's said anything yet. Go first."));return;}
    list.forEach(function(c){
      var li=el("li"),top=el("div","pc-top");top.appendChild(el("b",null,c.name));top.appendChild(el("span",null,ago(c.at)));
      if(mine[c.id]){var d=el("button","pc-del","Delete");d.type="button";d.onclick=function(){
        if(d.dataset.sure!=="1"){d.dataset.sure="1";d.textContent="Tap again to delete";setTimeout(function(){d.dataset.sure="";d.textContent="Delete";},3000);return;}
        d.disabled=true;send("DELETE",{id:c.id,del:mine[c.id]}).then(function(){delete mine[c.id];keep();list=list.filter(function(x){return x.id!==c.id;});draw();msg("Deleted.");},function(e){d.disabled=false;msg(why(e));});};top.appendChild(d);}
      li.appendChild(top);li.appendChild(el("p",null,c.body));box.appendChild(li);});
  }
  function load(){
    fetch(API+"?p="+encodeURIComponent(PAGE)).then(function(r){if(!r.ok)throw 0;return r.json();}).then(function(j){list=j.comments;draw();},function(){
      if(list)return;var box=document.querySelector("#press-c .pc-list");if(box){box.textContent="";box.appendChild(el("li","pc-none","Comments didn't load. Refresh to try again."));}});
  }
  function mount(){
    var root=document.getElementById("press-c");if(!root||root.firstChild)return;
    root.appendChild(el("h3",null,"Comments"));
    var f=el("form","pc-form"),s=el("select"),t=el("textarea"),hp=el("input","pc-hp"),row=el("div","pc-row"),n=el("span","pc-n"),b=el("button","pc-send","Post");
    s.setAttribute("aria-label","Your name");s.appendChild(new Option("Who are you?",""));NAMES.forEach(function(x){s.appendChild(new Option(x,x));});s.value=NAMES.indexOf(me)<0?"":me;
    t.setAttribute("aria-label","Your comment");t.maxLength=500;t.rows=3;t.placeholder="Watched it? Say something.";t.value=draft;
    hp.name="site";hp.tabIndex=-1;hp.autocomplete="off";hp.setAttribute("aria-hidden","true");b.type="submit";
    var count=function(){draft=t.value;n.textContent=t.value.length>400?500-t.value.length+" left":"";};t.oninput=count;count();
    s.onchange=function(){me=s.value;keep();};
    row.appendChild(n);row.appendChild(b);[s,t,hp,row].forEach(function(x){f.appendChild(x);});root.appendChild(f);
    var m=el("p","pc-msg");m.setAttribute("role","status");root.appendChild(m);var ul=el("ul","pc-list");ul.appendChild(el("li","pc-none","Loading comments…"));root.appendChild(ul);
    f.onsubmit=function(e){e.preventDefault();
      if(!s.value){msg("Pick your name first.");s.focus();return;}if(!t.value.trim()){msg("Write something first.");t.focus();return;}
      b.disabled=true;msg("Posting…");
      send("POST",{p:PAGE,name:s.value,body:t.value,site:hp.value}).then(function(j){b.disabled=false;if(j.comment){mine[j.comment.id]=j.del;keep();list=[j.comment].concat(list||[]);}t.value="";count();draw();msg("Posted.");},function(e){b.disabled=false;msg(why(e));});};
    draw();load();
  }
  var home=document.getElementById("p-home");new MutationObserver(mount).observe(home,{childList:true});mount();
  setInterval(function(){if(!document.hidden&&!home.hidden&&document.getElementById("press-c")&&!document.querySelector(".pc-del[data-sure='1']"))load();},45000);
})();
