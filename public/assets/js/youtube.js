/* ============================================================
   YOUTUBE — 3 vídeos mais recentes do canal da Ayres Britto
   Canal: https://www.youtube.com/@ayresbrittoconsultoriajuri8846

   ATUALIZAÇÃO AUTOMÁTICA (opcional):
   Cole em YT_API_KEY uma chave da YouTube Data API v3
   (Google Cloud Console > APIs e serviços > Credenciais).
   Restrinja a chave ao domínio do site (referenciadores HTTP).
   Sem chave, o site mostra a lista fixa YT_VIDEOS abaixo.
   ============================================================ */
var YT_API_KEY = '';
var YT_CHANNEL_ID = 'UCpJz-SkkHVyG1EB_tF-Lo2w';
var YT_CHANNEL_URL = 'https://www.youtube.com/@ayresbrittoconsultoriajuri8846';
var YT_QTD = 3;

/* Lista fixa (3 mais recentes em 24/10/2026). Atualize se não usar a chave. */
var YT_VIDEOS = [
  { id: 'xAYt2ZS85nU', title: 'Sustentação oral - REsp 1908738 - ABCR - Dr. Orlando Magalhães', date: '2026-06-29' },
  { id: 'lRA62qffZ18', title: 'Sustentação oral - REsp 2195061- Marriot - Dr. Orlando Magalhães', date: '2026-06-29' },
  { id: 'qzTJfDSs_Lg', title: 'Sustentação oral - ADI 7634 - ACEL e ABRAFIX', date: '2026-06-19' }
];

(function(){
  var box = document.getElementById('ytBox');
  if (!box) return;

  var L = {
    pt: { loc:'pt-BR', oral:'Sustentação oral', video:'Vídeo', close:'Fechar vídeo', ext:'Assistir no YouTube ↗' },
    en: { loc:'en-US', oral:'Oral argument',    video:'Video', close:'Close video', ext:'Watch on YouTube ↗' },
    zh: { loc:'zh-CN', oral:'庭审陈述',          video:'视频',   close:'关闭视频', ext:'在 YouTube 观看 ↗' }
  };
  var PLAY = '<span class="play"><svg viewBox="0 0 16 16" fill="currentColor"><path d="M3 1.5v13L14 8z"/></svg></span>';
  var videos = YT_VIDEOS.slice(0, YT_QTD);

  function lang(){ var l=(document.documentElement.lang||'pt').slice(0,2); return L[l]?l:'pt'; }
  function esc(s){ return String(s||'').replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]}); }
  function parts(v){
    var t = (v.title||'').trim(), m = t.match(/^sustenta[çc][ãa]o oral\s*[-–:]\s*/i);
    return m ? { oral:true, title:t.slice(m[0].length) } : { oral:false, title:t };
  }
  function fmt(d, loc){
    try { return new Date(d.length===10 ? d+'T12:00:00' : d).toLocaleDateString(loc,{day:'2-digit',month:'short',year:'numeric'}); }
    catch(e){ return ''; }
  }
  function thumb(id){ return 'https://i.ytimg.com/vi/'+id+'/sddefault.jpg'; }
  function url(id){ return 'https://www.youtube.com/watch?v='+id; }

  function render(){
    if (!videos.length) return;
    var t = L[lang()];
    var html = videos.map(function(v, i){
      var p = parts(v), tag = p.oral ? t.oral : t.video, date = fmt(v.date, t.loc);
      if (i === 0) {
        return '<a class="feat" href="'+url(v.id)+'" target="_blank" rel="noopener" data-yt="'+esc(v.id)+'">'+
          '<div class="thumb thumb--yt"><img src="'+thumb(v.id)+'" alt="" loading="lazy">'+PLAY+'</div>'+
          '<div class="meta"><span class="tag">'+esc(tag)+'</span><span>'+esc(date)+'</span></div>'+
          '<h4>'+esc(p.title)+'</h4></a>';
      }
      return (i===1?'<div class="vids">':'')+
        '<a class="vid" href="'+url(v.id)+'" target="_blank" rel="noopener" data-yt="'+esc(v.id)+'">'+
          '<div class="thumb thumb--yt"><img src="'+thumb(v.id)+'" alt="" loading="lazy">'+PLAY+'</div>'+
          '<h4>'+esc(p.title)+'</h4><span class="meta">'+esc(tag)+' · '+esc(date)+'</span></a>'+
        (i===videos.length-1?'</div>':'');
    }).join('');
    box.innerHTML = html;
  }

  /* Player em janela (modal) */
  var modal = document.createElement('div');
  modal.className = 'ytm'; modal.hidden = true;
  modal.innerHTML = '<div class="ytm__box"><button type="button" class="ytm__x" aria-label="Fechar">&times;</button><div class="ytm__frame"></div><a class="ytm__ext" target="_blank" rel="noopener"></a></div>';
  document.body.appendChild(modal);
  var frame = modal.querySelector('.ytm__frame'), xbtn = modal.querySelector('.ytm__x'), ext = modal.querySelector('.ytm__ext');
  function open(id){
    /* O YouTube exige saber de qual site vem o vídeo (referrer + origin).
       Sem isso o player mostra "Erro 153". */
    var origin = /^https?:$/.test(location.protocol) ? '&origin='+encodeURIComponent(location.origin) : '';
    frame.innerHTML = '<iframe src="https://www.youtube-nocookie.com/embed/'+encodeURIComponent(id)+'?autoplay=1&rel=0&playsinline=1'+origin+'" title="YouTube" referrerpolicy="strict-origin-when-cross-origin" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen></iframe>';
    ext.href = url(id); ext.textContent = L[lang()].ext;
    xbtn.setAttribute('aria-label', L[lang()].close);
    modal.hidden = false; document.body.style.overflow = 'hidden'; xbtn.focus();
  }
  function close(){ modal.hidden = true; frame.innerHTML = ''; document.body.style.overflow = ''; }
  box.addEventListener('click', function(e){
    var a = e.target.closest('[data-yt]'); if (!a) return;
    /* Aberto direto do computador (file://) o YouTube recusa o player:
       nesse caso o link segue normal e abre o vídeo no YouTube. */
    if (!/^https?:$/.test(location.protocol)) return;
    e.preventDefault(); open(a.getAttribute('data-yt'));
  });
  modal.addEventListener('click', function(e){ if (e.target === modal || e.target === xbtn) close(); });
  document.addEventListener('keydown', function(e){ if (e.key === 'Escape' && !modal.hidden) close(); });

  document.querySelectorAll('.yt-channel').forEach(function(a){ a.href = YT_CHANNEL_URL; });
  document.querySelectorAll('.lang button').forEach(function(b){ b.addEventListener('click', render); });
  render();

  /* Busca automática pela API (se houver chave) */
  if (YT_API_KEY && window.fetch) {
    var pl = 'UU' + YT_CHANNEL_ID.slice(2);
    fetch('https://www.googleapis.com/youtube/v3/playlistItems?part=snippet&maxResults='+YT_QTD+'&playlistId='+pl+'&key='+encodeURIComponent(YT_API_KEY))
      .then(function(r){ if(!r.ok) throw r.status; return r.json(); })
      .then(function(d){
        var list = (d.items||[]).map(function(it){ var s = it.snippet||{}; return { id:(s.resourceId||{}).videoId, title:s.title, date:s.publishedAt }; })
          .filter(function(v){ return v.id && v.title !== 'Private video' && v.title !== 'Deleted video'; });
        if (list.length) { videos = list.slice(0, YT_QTD); render(); }
      })
      .catch(function(e){ console.warn('YouTube: API indisponível, mantendo a lista fixa.', e); });
  }
})();
