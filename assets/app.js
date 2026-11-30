(function(){
  var ORDER=['c123','c4','c56','extra','cult'];
  var ICONS={c123:'🏛️',c4:'📜',c56:'⚖️',extra:'🔍',cult:'🎭'};
  var I=window.I18N,lang=I.getLang(),T=I.S[lang],cur=null,rendered={};
  window.CONTENT=window.CONTENT||{};
  var $=function(id){return document.getElementById(id)};
  var readSet=I.store('read')||{};
  var fs=I.store('fs')||17;document.documentElement.style.setProperty('--fs',fs+'px');

  function norm(s){return s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g,'')}
  function esc(s){return s.replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
  function loadLang(l,cb){
    if(window.CONTENT[l])return cb();
    var s=document.createElement('script');s.src='content/'+l+'.js';s.onload=cb;
    s.onerror=function(){ $('doc').innerHTML='<p class="empty">Could not load content/'+l+'.js</p>'};
    document.head.appendChild(s);
  }
  function ui(){
    document.documentElement.lang=I.htmlLang[lang];
    document.title='Britwise – '+T.menuMaterial;
    $('pageTitle').textContent=T.menuMaterial;$('menuTxt').textContent=T.back;
    $('menuBtn').href='index.html?lang='+lang;
    $('themeBtn').setAttribute('aria-label',T.theme);
    $('fontBtn').title=T.font;$('printBtn').textContent='⎙ '+T.print;$('allBtn').textContent='▦ '+T.chapters;
    $('q').placeholder=T.search;$('chSum').querySelector('span').textContent=T.chapters;
    $('chHead').textContent=T.chapters;$('progHead').textContent=T.progress;
  }
  function getR(id){
    if(!rendered[id])rendered[id]=MD.render(window.CONTENT[lang][id]||'',id);
    return rendered[id];
  }
  function progress(){
    var n=ORDER.filter(function(i){return readSet[i]}).length;
    $('progBar').style.width=(n/ORDER.length*100)+'%';$('progTxt').textContent=n+' / '+ORDER.length;
    return n;
  }
  function sidebar(){
    var h='';ORDER.forEach(function(id){
      var r=getR(id);
      h+='<button class="chap" data-id="'+id+'"'+(id===cur?' aria-current="true"':'')+'><span aria-hidden="true">'+ICONS[id]+'</span> '+T.sec[id]+
        (readSet[id]?'<span class="tick" title="'+T.read+'">✓</span>':'')+'</button>';
      if(id===cur){h+='<ul class="toc">'+r.toc.filter(function(t,k){return t.lv===2||(t.lv===1&&k>0)}).map(function(t){
        return '<li><a href="#'+id+'/'+t.id+'">'+esc(t.text)+'</a></li>'}).join('')+'</ul>'}
    });
    $('chapters').innerHTML=h;progress();
  }
  function mode(ov){
    document.body.classList.toggle('ov',ov);
    $('overview').hidden=!ov;$('doc').hidden=ov;$('endnav').hidden=ov;
    $('readBtn').hidden=ov;$('allBtn').hidden=ov;
  }
  /* Overview: the menu of chapters */
  function overview(){
    cur=null;mode(true);
    var n=progress();
    $('overview').innerHTML='<p class="ovhead">'+T.chooseChapter+' <span>'+n+' / 5 '+T.read5+'</span></p><div class="ovgrid">'+
      ORDER.map(function(id){return '<a class="ovcard'+(readSet[id]?' done':'')+'" href="#'+id+'"><i>'+ICONS[id]+'</i><div><b>'+T.sec[id]+'</b><span>'+T.desc[id]+'</span></div>'+
        (readSet[id]?'<em title="'+T.read+'">✓</em>':'<em>›</em>')+'</a>'}).join('')+'</div>';
    if(location.hash)history.replaceState(null,'',location.pathname+location.search);
    window.scrollTo(0,0);
  }
  function show(id,anchor,term){
    if(ORDER.indexOf(id)<0)return overview();
    cur=id;mode(false);
    var r=getR(id);$('doc').innerHTML=r.html;
    if(term)highlight($('doc'),term);
    $('readBtn').textContent=readSet[id]?'✓ '+T.markUnread:'○ '+T.markRead;
    $('readBtn').setAttribute('aria-pressed',!!readSet[id]);
    var k=ORDER.indexOf(id),nav='';
    nav+=k>0?'<button class="btn" data-go="'+ORDER[k-1]+'">← '+T.short[ORDER[k-1]]+'</button>':'<button class="btn" data-go="ov">▦ '+T.chapters+'</button>';
    nav+=k<ORDER.length-1?'<button class="btn primary" data-go="'+ORDER[k+1]+'">'+T.short[ORDER[k+1]]+' →</button>':
      '<a class="cta" href="quiz.html?lang='+lang+'">✎ '+T.openQuiz+'</a>';
    $('endnav').innerHTML=nav;
    sidebar();
    var target=anchor&&document.getElementById(anchor);
    if(target){target.scrollIntoView()}else if(term){var m=$('doc').querySelector('mark');if(m)m.scrollIntoView({block:'center'})}
    else window.scrollTo(0,0);
    var h='#'+id+(anchor?'/'+anchor:'');if(location.hash!==h)history.replaceState(null,'',h);
  }
  function highlight(root,term){
    var nt=norm(term);if(nt.length<2)return;
    var w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT),nodes=[];while(w.nextNode())nodes.push(w.currentNode);
    nodes.forEach(function(n){
      var t=n.nodeValue,nt2=norm(t),idx=nt2.indexOf(nt);if(idx<0)return;
      var frag=document.createDocumentFragment(),pos=0;
      while(idx>=0){frag.appendChild(document.createTextNode(t.slice(pos,idx)));
        var m=document.createElement('mark');m.textContent=t.slice(idx,idx+nt.length);frag.appendChild(m);
        pos=idx+nt.length;idx=nt2.indexOf(nt,pos)}
      frag.appendChild(document.createTextNode(t.slice(pos)));n.parentNode.replaceChild(frag,n);
    });
  }
  function search(term){
    var nt=norm(term.trim());
    if(nt.length<2){cur?show(cur):overview();return}
    mode(false);$('readBtn').hidden=true;
    var res=[];
    ORDER.forEach(function(id){
      var div=document.createElement('div');div.innerHTML=getR(id).html;var head=null,headTxt=T.sec[id];
      div.querySelectorAll('h1,h2,h3,h4,p,li,tr').forEach(function(el){
        if(/^H/.test(el.tagName)){head=el.id;headTxt=el.textContent;return}
        if(el.tagName==='LI'&&el.querySelector('ul,ol'))return;
        var t=el.textContent;if(norm(t).indexOf(nt)>-1)res.push({id:id,h:head,ht:headTxt,t:t});
      });
    });
    var d=$('doc');
    if(!res.length){d.innerHTML='<p class="empty">'+T.noResults+' “'+esc(term)+'”.</p>';$('endnav').innerHTML='';return}
    d.innerHTML='<h2 style="border:0;margin-top:0">'+res.length+' '+T.results+'</h2>'+res.slice(0,80).map(function(r){
      return '<p><a href="#'+r.id+(r.h?'/'+r.h:'')+'" data-term="1"><strong>'+T.short[r.id]+' › '+esc(r.ht)+'</strong></a><br>'+esc(snip(r.t,nt))+'</p>'}).join('');
    highlight(d,term);$('endnav').innerHTML='';
  }
  function snip(t,nt){var i=norm(t).indexOf(nt);if(t.length<220)return t;var s=Math.max(0,i-90);return (s?'… ':'')+t.slice(s,s+220)+' …'}

  document.addEventListener('click',function(e){
    var c=e.target.closest('.chap');if(c){$('q').value='';show(c.dataset.id);closeOnMobile();return}
    var g=e.target.closest('[data-go]');if(g){g.dataset.go==='ov'?overview():show(g.dataset.go);return}
    var a=e.target.closest('a[href^="#"]');
    if(a){e.preventDefault();var p=a.getAttribute('href').slice(1).split('/');
      var term=a.dataset.term?$('q').value:null;if(term)$('q').value='';show(p[0],p[1],term);closeOnMobile()}
  });
  function closeOnMobile(){if(innerWidth<900)$('sideDet').open=false}
  var tmr;$('q').addEventListener('input',function(){clearTimeout(tmr);var v=this.value;tmr=setTimeout(function(){search(v)},200)});
  $('allBtn').onclick=function(){$('q').value='';overview()};
  $('readBtn').onclick=function(){if(readSet[cur])delete readSet[cur];else readSet[cur]=1;I.store('read',readSet);show(cur,null)};
  $('fontBtn').onclick=function(){fs=fs>=21?15:fs+2;I.store('fs',fs);document.documentElement.style.setProperty('--fs',fs+'px')};
  $('printBtn').onclick=function(){print()};
  $('themeBtn').onclick=I.toggleTheme;
  $('totop').onclick=function(){scrollTo(0,0)};
  addEventListener('scroll',function(){$('totop').classList.toggle('show',scrollY>600)},{passive:true});
  addEventListener('keydown',function(e){if(e.key==='/'&&document.activeElement!==$('q')){e.preventDefault();$('q').focus()}});
  if(innerWidth<900)$('sideDet').open=false;
  addEventListener('hashchange',function(){var p=location.hash.slice(1).split('/');if(ORDER.indexOf(p[0])>-1&&(p[0]!==cur||p[1]))show(p[0],p[1])});

  var h=location.hash.slice(1).split('/');
  loadLang(lang,function(){ui();ORDER.indexOf(h[0])>-1?show(h[0],h[1]):overview();});
})();
