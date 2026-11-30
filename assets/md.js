/* Tiny markdown renderer: headings, paragraphs, bold/italic, links, code,
   tables, nested lists, blockquotes, hr. No external dependencies. */
(function(){
  function esc(s){return s.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;')}
  function inline(s){
    s=esc(s);
    s=s.replace(/`([^`]+)`/g,'<code>$1</code>');
    s=s.replace(/\[([^\]]+)\]\((https?:[^)\s]+)\)/g,'<a href="$2" target="_blank" rel="noopener">$1</a>');
    s=s.replace(/\*\*([^*]+?)\*\*/g,'<strong>$1</strong>');
    s=s.replace(/(^|[^*\w])\*([^*\s][^*]*?)\*(?![*\w])/g,'$1<em>$2</em>');
    s=s.replace(/(^|[^\w])_([^_\s][^_]*?)_(?![\w])/g,'$1<em>$2</em>');
    s=s.replace(/\\([*_|#\-.~])/g,'$1');
    return s;
  }
  function slug(t,used){
    var b=t.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g,'').replace(/<[^>]+>/g,'')
      .replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'')||'s';
    var s=b,i=2;while(used[s]){s=b+'-'+i++}used[s]=1;return s;
  }
  function splitRow(l){
    l=l.trim().replace(/^\|/,'').replace(/\|$/,'');
    var out=[],cur='';for(var i=0;i<l.length;i++){var c=l[i];
      if(c==='\\'&&l[i+1]==='|'){cur+='|';i++;continue}
      if(c==='|'){out.push(cur.trim());cur='';continue}cur+=c}
    out.push(cur.trim());return out;
  }
  function render(md,prefix){
    var lines=md.replace(/\r/g,'').split('\n'),html=[],toc=[],used={},i=0;
    function para(buf){
      if(!buf.length)return;var t=buf.join(' ');var cls='';
      if(/^\*\*[^*]{0,40}(Macete|Mnemonic|Truco)/i.test(t))cls=' class="tip"';
      else if(/^\*\*(Cai na prova|On the test|Cae en el examen)/i.test(t))cls=' class="exam"';
      html.push('<p'+cls+'>'+inline(t)+'</p>');
    }
    function list(start){
      // parse list block starting at i; returns html
      var items=[],stack=[];var out='';
      var re=/^(\s*)([-*+]|\d+[.)])\s+(.*)$/;
      var openTags=[];
      while(i<lines.length){
        var m=lines[i].match(re);
        if(!m){
          if(/^\s{2,}\S/.test(lines[i])&&openTags.length){out+=' '+inline(lines[i].trim());i++;continue}
          break;
        }
        var ind=m[1].replace(/\t/g,'    ').length,tag=/\d/.test(m[2])?'ol':'ul';
        if(!openTags.length||ind>openTags[openTags.length-1].ind){
          out+='<'+tag+'>';openTags.push({ind:ind,tag:tag});
        }else{
          while(openTags.length&&ind<openTags[openTags.length-1].ind){out+='</li></'+openTags.pop().tag+'>'}
          out+='</li>';
        }
        out+='<li>'+inline(m[3]);i++;
      }
      while(openTags.length){out+='</li></'+openTags.pop().tag+'>'}
      return out;
    }
    var buf=[];
    while(i<lines.length){
      var l=lines[i];
      if(!l.trim()){para(buf);buf=[];i++;continue}
      var h=l.match(/^(#{1,4})\s+(.*)$/);
      if(h){para(buf);buf=[];var lv=h[1].length,txt=inline(h[2]);var id=(prefix?prefix+'-':'')+slug(h[2],used);
        html.push('<h'+lv+' id="'+id+'">'+txt+'</h'+lv+'>');
        if(lv<=3)toc.push({lv:lv,id:id,text:txt.replace(/<[^>]+>/g,'')});i++;continue}
      if(/^\s*(---|\*\*\*)\s*$/.test(l)){para(buf);buf=[];html.push('<hr>');i++;continue}
      if(/^\s*\|/.test(l)&&i+1<lines.length&&/^\s*\|?\s*:?-{2,}/.test(lines[i+1])){
        para(buf);buf=[];var head=splitRow(l);i+=2;var rows=[];
        while(i<lines.length&&/^\s*\|/.test(lines[i])){rows.push(splitRow(lines[i]));i++}
        var t='<div class="tbl"><table><thead><tr>'+head.map(function(c){return '<th>'+inline(c)+'</th>'}).join('')+'</tr></thead><tbody>';
        rows.forEach(function(r){t+='<tr>'+r.map(function(c){return '<td>'+inline(c)+'</td>'}).join('')+'</tr>'});
        html.push(t+'</tbody></table></div>');continue}
      if(/^\s*([-*+]|\d+[.)])\s+/.test(l)){para(buf);buf=[];html.push(list());continue}
      if(/^>\s?/.test(l)){para(buf);buf=[];var q=[];while(i<lines.length&&/^>\s?/.test(lines[i])){q.push(lines[i].replace(/^>\s?/,''));i++}
        html.push('<blockquote>'+render(q.join('\n')).html+'</blockquote>');continue}
      buf.push(l.trim());i++;
    }
    para(buf);
    return {html:html.join('\n'),toc:toc};
  }
  window.MD={render:render,inline:inline};
})();
