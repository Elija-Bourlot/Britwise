(function(){
  var I=window.I18N,lang=I.getLang(),T=I.S[lang],BANK=window.QUESTIONS||[];
  var app=document.getElementById('app'),$=function(id){return document.getElementById(id)};
  var CH=[2,3,4,5,6],SEC={2:'c123',3:'c123',4:'c4',5:'c56',6:'c56'};
  var cfg=I.store('cfg')||{mode:'practice',ch:[],n:24};
  var mistakes=I.store('mistakes')||{};
  var S=null,timerId=null,shownAt=0;

  function esc(s){return String(s).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
  function shuffle(a){a=a.slice();for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1)),t=a[i];a[i]=a[j];a[j]=t}return a}
  function expl(q){return q.e[lang]||q.e.pt||''}
  function mix(q){
    var idx=q.o.map(function(_,i){return i});
    if(!(q.o.length===2&&/^true$/i.test(q.o[0])))idx=shuffle(idx);
    return {id:q.id,c:q.c,q:q.q,o:idx.map(function(i){return q.o[i]}),a:q.a.map(function(k){return idx.indexOf(k)}),src:q};
  }
  function chrome(){
    document.documentElement.lang=I.htmlLang[lang];document.title='Britwise – '+T.menuQuiz;
    $('pageTitle').textContent=T.menuQuiz;$('menuTxt').textContent=T.back;
    $('menuBtn').href='index.html?lang='+lang;
    $('themeBtn').setAttribute('aria-label',T.theme);
  }
  function redraw(){if(!S)home();else if(S.done)results();else question()}
  function pool(){
    var ch=cfg.ch.length?cfg.ch:CH;
    var p=BANK.filter(function(q){return ch.indexOf(q.c)>-1});
    if(cfg.mode==='mistakes')p=p.filter(function(q){return mistakes[q.id]});
    return p;
  }

  /* ---------- Home ---------- */
  function home(){
    stopTimer();S=null;
    var nMis=Object.keys(mistakes).length,p=pool();
    var h='<section class="card"><h2>'+T.qTitle+'</h2><p class="note">'+T.qIntro+'</p>';
    h+='<h3>'+T.mode+'</h3><div class="modes">';
    [['practice',T.practice,T.practiceD],['exam',T.exam,T.examD],['mistakes',T.mistakes,T.mistakesD+' ('+nMis+')']].forEach(function(m){
      h+='<button class="mode" data-mode="'+m[0]+'" aria-pressed="'+(cfg.mode===m[0])+'"'+(m[0]==='mistakes'&&!nMis?' disabled':'')+'><b>'+m[1]+'</b><span>'+m[2]+'</span></button>'});
    h+='</div><h3>'+T.chooseCh+'</h3><div class="row">';
    h+='<button class="chip" data-ch="all" aria-pressed="'+(!cfg.ch.length)+'">'+T.all+'</button>';
    CH.forEach(function(c){var n=BANK.filter(function(q){return q.c===c}).length;
      h+='<button class="chip" data-ch="'+c+'" aria-pressed="'+(cfg.ch.indexOf(c)>-1)+'">'+T.chap+' '+c+' <span class="note">'+n+'</span></button>'});
    h+='</div>';
    if(cfg.mode!=='exam'){
      h+='<h3>'+T.count+'</h3><div class="row">';
      [10,24,50,0].forEach(function(n){h+='<button class="chip" data-n="'+n+'" aria-pressed="'+(cfg.n===n)+'">'+(n||T.all)+'</button>'});
      h+='</div>';
    }
    h+='<p class="note">'+p.length+' '+T.questions+' '+T.available+'</p>';
    h+='<div class="row"><button class="btn primary" id="go"'+(p.length?'':' disabled')+'>'+T.start+' →</button>';
    if(nMis)h+='<button class="btn" id="clr">'+T.clearMistakes+'</button>';
    h+='</div></section>';
    var hist=I.store('hist')||[];
    h+='<section class="card"><h3 style="margin-top:0">'+T.history+'</h3>';
    h+=hist.length?'<div class="hist">'+hist.slice(-10).reverse().map(function(r){
      return new Date(r.t).toLocaleDateString(I.htmlLang[lang],{day:'2-digit',month:'short'})+' · <b class="'+(r.s/r.n>=.75?'pass':'fail')+'">'+r.s+'/'+r.n+'</b>'}).join('<br>')+'</div>':'<p class="note">'+T.noHistory+'</p>';
    h+='</section>';
    app.innerHTML=h;
    app.querySelectorAll('[data-mode]').forEach(function(b){b.onclick=function(){cfg.mode=b.dataset.mode;save();home()}});
    app.querySelectorAll('[data-ch]').forEach(function(b){b.onclick=function(){
      var v=b.dataset.ch;if(v==='all')cfg.ch=[];else{v=+v;var k=cfg.ch.indexOf(v);if(k>-1)cfg.ch.splice(k,1);else cfg.ch.push(v);if(cfg.ch.length===CH.length)cfg.ch=[]}
      save();home()}});
    app.querySelectorAll('[data-n]').forEach(function(b){b.onclick=function(){cfg.n=+b.dataset.n;save();home()}});
    $('go').onclick=start;
    if($('clr'))$('clr').onclick=function(){mistakes={};I.store('mistakes',mistakes);if(cfg.mode==='mistakes')cfg.mode='practice';home()};
  }
  function save(){I.store('cfg',cfg)}

  /* ---------- Session ---------- */
  function start(){
    var p=shuffle(pool()),exam=cfg.mode==='exam';
    var n=exam?24:(cfg.n||p.length);
    if(exam&&!cfg.ch.length)p=balanced();
    var qs=p.slice(0,n).map(mix);
    S={exam:exam,qs:qs,cur:0,ans:qs.map(function(){return []}),checked:qs.map(function(){return false}),flags:{},done:false,
       end:exam?Date.now()+45*60000:0};
    if(exam)startTimer();
    question();window.scrollTo(0,0);
  }
  function balanced(){
    // Mock test across all chapters: roughly the real mix, weighted to ch. 4–6.
    var want={2:2,3:3,4:7,5:6,6:6},out=[];
    CH.forEach(function(c){out=out.concat(shuffle(BANK.filter(function(q){return q.c===c})).slice(0,want[c]))});
    return shuffle(out);
  }
  function startTimer(){stopTimer();timerId=setInterval(function(){
    var el=$('timer');var left=S.end-Date.now();
    if(left<=0){stopTimer();alertTimeUp();return}
    if(el){el.textContent=fmt(left);el.classList.toggle('low',left<5*60000)}},1000)}
  function stopTimer(){if(timerId)clearInterval(timerId);timerId=null}
  function fmt(ms){var s=Math.max(0,Math.round(ms/1000));return Math.floor(s/60)+':'+('0'+s%60).slice(-2)}
  function alertTimeUp(){S.timeUp=true;finish()}

  function isRight(q,ans){return ans.length===q.a.length&&q.a.every(function(k){return ans.indexOf(k)>-1})}

  function question(){
    var q=S.qs[S.cur],ans=S.ans[S.cur],need=q.a.length,checked=S.checked[S.cur];
    if(S._shown!==S.cur){S._shown=S.cur;shownAt=Date.now();if(document.activeElement&&document.activeElement.blur)document.activeElement.blur()}
    var h='<section class="card"><div class="qhead"><span class="tag">'+T.chap+' '+q.c+' · '+(S.cur+1)+' / '+S.qs.length+'</span>';
    if(S.exam)h+='<span class="timer" id="timer">'+fmt(S.end-Date.now())+'</span>';
    else h+='<span class="tag">'+score()+' '+T.score+'</span>';
    h+='</div><div class="bar"><i style="width:'+((S.cur+(checked?1:0))/S.qs.length*100)+'%"></i></div>';
    h+='<p class="qtext" lang="en">'+esc(q.q)+'</p>';
    if(need>1)h+='<p class="multi">'+T.selectTwo+'</p>';
    h+='<div class="opts">';
    q.o.forEach(function(o,i){
      var cls='opt';
      if(checked){if(q.a.indexOf(i)>-1)cls+=' right';else if(ans.indexOf(i)>-1)cls+=' wrong'}
      else if(ans.indexOf(i)>-1)cls+=' sel';
      h+='<button class="'+cls+'" data-i="'+i+'" lang="en"'+(checked?' disabled':'')+'><span class="k">'+'ABCD'[i]+'</span><span>'+esc(o)+'</span></button>'});
    h+='</div>';
    if(checked){
      var ok=isRight(q,ans);
      h+='<div class="expl '+(ok?'ok':'no')+'"><b>'+(ok?T.correct:T.wrong)+' '+T.answer+': <span lang="en">'+esc(q.a.map(function(k){return q.o[k]}).join(' + '))+'</span></b>'+esc(expl(q.src))+
        ' <button class="linkbtn" data-ex="'+S.cur+'">📖 '+T.learnMore+'</button></div>';
    }
    h+='<div class="nav">';
    if(S.exam){
      h+='<button class="btn" id="prev"'+(S.cur?'':' disabled')+'>← '+T.prevQ+'</button>';
      h+='<button class="btn flag" id="flag" aria-pressed="'+!!S.flags[S.cur]+'" title="'+T.flag+'">⚑<span class="lbl"> '+T.flag+'</span></button>';
      h+=S.cur<S.qs.length-1?'<button class="btn primary" id="next">'+T.nextQ+' →</button>':'<button class="btn primary" id="fin">'+T.finish+'</button>';
    }else{
      h+='<button class="btn" id="quit">'+T.quit+'</button>';
      if(checked)h+=S.cur<S.qs.length-1?'<button class="btn primary" id="next">'+T.nextQ+' →</button>':'<button class="btn primary" id="fin">'+T.finish+'</button>';
    }
    h+='</div>';
    if(S.exam){
      h+='<div class="dots">'+S.qs.map(function(_,i){var c=[];if(S.ans[i].length)c.push('ans');if(S.flags[i])c.push('fl');if(i===S.cur)c.push('cur');
        return '<button data-j="'+i+'" class="'+c.join(' ')+'">'+(i+1)+'</button>'}).join('')+'</div>';
      h+='<div class="row"><button class="btn" id="quit">'+T.quit+'</button><button class="btn" id="fin2">'+T.finish+'</button></div>';
    }
    h+='<p class="kbd">'+T.keys+'</p></section>';
    app.innerHTML=h;
    app.querySelectorAll('.opt').forEach(function(b){b.onclick=function(){choose(+b.dataset.i)}});
    app.querySelectorAll('[data-j]').forEach(function(b){b.onclick=function(){S.cur=+b.dataset.j;question()}});
    on('prev',function(){S.cur--;question()});on('next',next);on('fin',tryFinish);on('fin2',tryFinish);
    on('flag',function(){S.flags[S.cur]=!S.flags[S.cur];question()});
    on('quit',function(){if(confirm(T.confirmQuit))home()});
  }
  function on(id,f){var e=$(id);if(e)e.onclick=f}
  function score(){var s=0;S.qs.forEach(function(q,i){if(S.checked[i]&&isRight(q,S.ans[i]))s++});return s}
  function choose(i){
    if(!S.exam&&Date.now()-shownAt<600)return;   // ignore ghost taps right after a new question appears
    var q=S.qs[S.cur],ans=S.ans[S.cur];if(S.checked[S.cur])return;
    var k=ans.indexOf(i);
    if(k>-1)ans.splice(k,1);
    else{if(q.a.length===1)ans.length=0;else if(ans.length>=q.a.length)ans.shift();ans.push(i)}
    if(!S.exam&&ans.length===q.a.length){S.checked[S.cur]=true;record(q,isRight(q,ans))}
    question();
  }
  function record(q,ok){if(ok)delete mistakes[q.id];else mistakes[q.id]=1;I.store('mistakes',mistakes)}
  function next(){if(S.cur<S.qs.length-1){S.cur++;question();window.scrollTo(0,0)}}
  function tryFinish(){
    if(S.exam&&S.ans.some(function(a,i){return a.length<S.qs[i].a.length})&&!confirm(T.confirmFinish))return;
    finish();
  }
  function finish(){
    stopTimer();S.done=true;
    if(S.exam){S.qs.forEach(function(q,i){S.checked[i]=true;record(q,isRight(q,S.ans[i]))});
      var h=I.store('hist')||[];h.push({t:Date.now(),s:score(),n:S.qs.length});I.store('hist',h.slice(-50))}
    S.onlyWrong=false;results();window.scrollTo(0,0);
  }

  /* ---------- Results ---------- */
  function results(){
    var n=S.qs.filter(function(_,i){return S.checked[i]}).length,s=score(),pct=n?Math.round(s/n*100):0,pass=pct>=75;
    var h='<section class="card"><h2>'+T.result+'</h2>';
    if(S.timeUp)h+='<p class="fail">'+T.timeUp+'</p>';
    h+='<div class="score">'+s+' / '+n+'</div><p><span class="'+(pass?'pass':'fail')+'">'+pct+'% · '+(pass?T.passed:T.failed)+'</span><br><span class="note">'+T.need+'</span></p>';
    h+='<h3>'+T.byCh+'</h3><div class="breakdown">';
    CH.forEach(function(c){var t=0,r=0;S.qs.forEach(function(q,i){if(q.c===c&&S.checked[i]){t++;if(isRight(q,S.ans[i]))r++}});
      if(t)h+='<div><span>'+T.chap+' '+c+'</span><div class="bar" style="margin:0"><i style="width:'+(r/t*100)+'%;background:'+(r/t>=.75?'var(--ok)':'var(--bad)')+'"></i></div><span>'+r+'/'+t+'</span></div>'});
    h+='</div><div class="row"><button class="btn primary" id="again">'+T.again+'</button><button class="btn" id="home">'+T.home+'</button></div></section>';
    h+='<section class="card review"><div class="qhead"><h3 style="margin:0">'+T.review+'</h3><button class="chip" id="tw" aria-pressed="'+S.onlyWrong+'">'+T.onlyWrong+'</button></div>';
    S.qs.forEach(function(q,i){if(!S.checked[i])return;var ok=isRight(q,S.ans[i]);if(S.onlyWrong&&ok)return;
      h+='<div class="item'+(ok?' okk':'')+'"><p class="q" lang="en">'+(i+1)+'. '+esc(q.q)+'</p>'+
        (ok?'':'<p>'+T.yourAns+': <span lang="en">'+(S.ans[i].length?esc(S.ans[i].map(function(k){return q.o[k]}).join(' + ')):T.none)+'</span></p>')+
        '<p><b>'+T.answer+': <span lang="en">'+esc(q.a.map(function(k){return q.o[k]}).join(' + '))+'</span></b><br>'+esc(expl(q.src))+' <button class="linkbtn" data-ex="'+i+'">📖 '+T.learnMore+'</button></p></div>'});
    h+='</section>';
    app.innerHTML=h;
    on('again',start);on('home',home);on('tw',function(){S.onlyWrong=!S.onlyWrong;results()});
  }

  /* ---------- Keyboard ---------- */
  addEventListener('keydown',function(e){
    if(e.key==='Escape'){closeEx();return}
    if(exOpen()||!S||S.done||e.target.tagName==='INPUT')return;
    var k=e.key;
    if(/^[1-4]$/.test(k)||/^[a-dA-D]$/.test(k)){var i=/\d/.test(k)?+k-1:'abcd'.indexOf(k.toLowerCase());
      if(i<S.qs[S.cur].o.length){shownAt=0;choose(i)}}
    else if(k==='Enter'||k==='ArrowRight'){var b=$('next')||$('fin');if(b&&(S.exam||S.checked[S.cur]))b.click()}
    else if(k==='ArrowLeft'&&S.exam&&S.cur){S.cur--;question()}
  });


  /* ---------- "See in the notes": excerpt window ---------- */
  var ORDERS=['c123','c4','c56','extra','cult'],blocks={},exLoading=false;
  function exOpen(){return $('exModal').classList.contains('open')}
  function closeEx(){var m=$('exModal');if(!m.classList.contains('open'))return;m.classList.remove('open');document.body.style.overflow='';if(m._ret)m._ret.focus()}
  function need(src,ok){var s=document.createElement('script');s.src=src;s.onload=ok;document.head.appendChild(s)}
  function ensure(cb){
    window.CONTENT=window.CONTENT||{};
    var go=function(){if(window.CONTENT[lang])cb();else need('content/'+lang+'.js',cb)};
    if(window.MD)go();else need('assets/md.js',go);
  }
  function nrm(s){return s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g,'').replace(/[’'`]/g,"'")}
  function getBlocks(){
    if(blocks[lang])return blocks[lang];
    var out=[];
    ORDERS.forEach(function(sec){
      var div=document.createElement('div');div.innerHTML=MD.render(window.CONTENT[lang][sec]||'',sec).html;
      var b=null,h2='';
      Array.prototype.forEach.call(div.children,function(el){
        if(/^H[123]$/.test(el.tagName)){
          if(el.tagName!=='H3')h2=el.textContent;
          b={sec:sec,id:el.id,title:el.textContent,parent:el.tagName==='H3'?h2:'',html:[el.outerHTML],text:''};out.push(b);return}
        if(!b){b={sec:sec,id:'',title:I.S[lang].sec[sec],parent:'',html:[],text:''};out.push(b)}
        b.html.push(el.outerHTML);b.text+=' '+el.textContent;
      });
    });
    out.forEach(function(b){b.n=nrm(b.title+' '+b.text)});
    return blocks[lang]=out;
  }
  var STOP={'and':1,'for':1,'its':1,'not':1,'all':1,'any':1,'can':1,'may':1,'why':1,'his':1,'her':1,'she':1,'him':1,'you':1,'your':1,'our':1,'out':1,'off':1,'own':1,'one':1,'new':1,'old':1,'per':1,'but':1,'which':1,'what':1,'when':1,'where':1,'who':1,'whom':1,'how':1,'the':1,'this':1,'that':1,'these':1,'those':1,'true':1,'false':1,'select':1,'two':1,'following':1,'statement':1,'correct':1,'answer':1,'from':1,'with':1,'were':1,'was':1,'are':1,'is':1,'did':1,'does':1,'have':1,'has':1,'had':1,'they':1,'their':1,'there':1,'about':1,'into':1,'many':1,'most':1,'people':1,'known':1,'called':1,'famous':1,'united':1,'kingdom':1,'britain':1,'british':1,'england':1,'english':1,'year':1,'years':1,'became':1,'first':1,'name':1,'type':1,'part':1,'also':1,'only':1,'each':1,'every':1,'should':1,'would':1,'could':1,'will':1,'been':1,'other':1,'than':1,'more':1,'what\'s':1};
  function terms(q){
    var t=[],seen={};
    function add(w,wt){w=nrm(w).replace(/^[^a-z0-9]+|[^a-z0-9]+$/g,'');if((w.length<3&&!/^\d\d$/.test(w))||STOP[w]||seen[w])return;seen[w]=1;t.push([w,wt])}
    q.a.forEach(function(k){var o=q.o[k];if(/^(true|false)$/i.test(o))return;
      var full=nrm(o).replace(/[.]$/,'');if(full.length>3&&!STOP[full]){seen[full]=1;t.push([full,8])}
      o.split(/[\s,()\/–-]+/).forEach(function(w){if(/^[A-Z0-9]/.test(w))add(w,4);else if(w.length>=4)add(w,1.5)})});
    q.q.split(/[\s,?()\/–'’"-]+/).forEach(function(w,i){if(/^\d{3,4}$/.test(w))add(w,3);else if(i>0&&/^[A-Z]/.test(w))add(w,2.5);else if(w.length>=4)add(w,1)});
    (expl(q.src||q)||'').split(/(?:Macete|Truco|Mnemonic|Pegadinha|Trampa|Trap)\b/)[0].split(/[\s,.;:?!()\/–'’"«»“”-]+/).forEach(function(w){
      if(/^\d{2,4}$/.test(w))add(w,2);else if(w.length>=5&&!XS[nrm(w)])add(w,/^[A-Z]/.test(w)?1.8:1.2)});
    return t;
  }
  var XS={};('quando sobre depois antes tambem porque entao sempre entre desde cuando despues tambien entonces about after before because which their there where these those other outra outro outras outros otras otros mesmo misma mismo pessoas personas people para hacia ainda todavia todos todas tiene temos foram fueron eram eran estava estaba nunca muito mucho muita mucha maior mayor menos mais depuis pelo pela por mientras enquanto cada does dont isnt only also livro libro handbook oficial official reino unido kingdom united britain grande gran great').split(' ').forEach(function(w){XS[w]=1});
  function count(h,w){var n=0,i=h.indexOf(w);while(i>-1&&n<6){var a=h.charAt(i-1),z=h.charAt(i+w.length);if(!/[a-z0-9]/.test(a)&&!/[a-z0-9]/.test(z))n++;i=h.indexOf(w,i+w.length)}return n}
  function best(q){
    var bl=getBlocks(),tt=terms(q),N=bl.length,want=SEC[q.c],res=null,bs=0;
    var df=tt.map(function(x){var d=0;bl.forEach(function(b){if(count(b.n,x[0]))d++});return d});
    bl.forEach(function(b){
      var s=0;tt.forEach(function(x,j){var c=count(b.n,x[0]);if(c)s+=x[1]*Math.log(1+N/(1+df[j]))*(1+Math.log(c))});
      if(b.sec===want)s*=1.35;else if(b.sec==='extra'||b.sec==='cult')s*=1.1;
      s/=Math.pow(1+b.n.length/2500,.35);
      if(s>bs){bs=s;res=b}
    });
    return {b:bs>1?res:null,tt:tt};
  }
  function mark(root,words){
    words=words.filter(function(w){return w.length>=3}).sort(function(a,b){return b.length-a.length});
    if(!words.length)return;
    var re=new RegExp(words.map(function(w){return w.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')}).join('|'),'g');
    var w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT),nodes=[];while(w.nextNode())nodes.push(w.currentNode);
    nodes.forEach(function(n){
      var t=n.nodeValue,nt=nrm(t);if(nt.length!==t.length)return;
      var m,last=0,frag=null;re.lastIndex=0;
      while((m=re.exec(nt))){var a=nt.charAt(m.index-1),z=nt.charAt(m.index+m[0].length);
        if(/[a-z0-9]/.test(a)||/[a-z0-9]/.test(z))continue;
        frag=frag||document.createDocumentFragment();frag.appendChild(document.createTextNode(t.slice(last,m.index)));
        var mk=document.createElement('mark');mk.textContent=t.slice(m.index,m.index+m[0].length);frag.appendChild(mk);last=m.index+m[0].length}
      if(frag){frag.appendChild(document.createTextNode(t.slice(last)));n.parentNode.replaceChild(frag,n)}
    });
  }
  function openEx(qi,btn){
    var q=S.qs[qi];
    ensure(function(){
      var r=best(q),b=r.b,m=$('exModal'),T2=I.S[lang];
      var sec=b?b.sec:SEC[q.c];
      $('exCrumb').textContent=T2.inMaterial+' · '+T2.short[sec]+(b&&b.parent?' › '+b.parent:'');
      $('exTitle').textContent=b?b.title:T2.sec[sec];
      var body=$('exBody');
      if(b){body.innerHTML=b.html.join('')}
      else{body.innerHTML='<p class="mnote">'+T2.noExcerpt+'</p>'+MD.render(window.CONTENT[lang][sec],sec).html}
      mark(body,r.tt.filter(function(x){return x[1]>=4}).map(function(x){return x[0]}));
      $('exFull').href='material.html?lang='+lang+'#'+sec+(b&&b.id?'/'+b.id:'');
      $('exFull').textContent=T2.openFull+' ↗';$('exClose2').textContent=T2.close;
      m._ret=btn;m.classList.add('open');document.body.style.overflow='hidden';
      body.scrollTop=0;var mk=body.querySelector('mark');if(mk)mk.scrollIntoView({block:'center'});
      $('exClose').focus();
    });
  }
  app.addEventListener('click',function(e){var b=e.target.closest('[data-ex]');if(b&&S)openEx(+b.dataset.ex,b)});
  $('exModal').addEventListener('click',function(e){if(e.target===this)closeEx()});
  $('exClose').onclick=closeEx;$('exClose2').onclick=closeEx;

  $('themeBtn').onclick=I.toggleTheme;
  chrome();home();
})();
