/* ============================================================
   INSTAGRAM — 3 últimas postagens (posts, reels e carrosséis)
   Cole aqui o link do feed JSON gerado no Behold (behold.so),
   ex.: 'https://feeds.behold.so/XXXXXXXXXXXX'
   Enquanto estiver vazio (ou se o feed falhar), a seção mostra
   os 3 posts de exemplo que já estão no HTML.
   ============================================================ */
var IG_FEED_URL = '';
var IG_QTD = 3;

(function(){
  var grid=document.getElementById('igGrid'), follow=document.getElementById('igFollow');
  if(!IG_FEED_URL||!grid||!window.fetch)return;
  var L={
    pt:{IMAGE:'Post',VIDEO:'Vídeo',REEL:'Reel',CAROUSEL_ALBUM:'Carrossel',ver:'Ver no Instagram',loc:'pt-BR'},
    en:{IMAGE:'Post',VIDEO:'Video',REEL:'Reel',CAROUSEL_ALBUM:'Carousel',ver:'View on Instagram',loc:'en-US'},
    zh:{IMAGE:'帖子',VIDEO:'视频',REEL:'Reels',CAROUSEL_ALBUM:'轮播',ver:'在 Instagram 查看',loc:'zh-CN'}
  };
  var ICON={
    REEL:'<svg viewBox="0 0 16 16" fill="currentColor"><path d="M4 2.5v11L13 8z"/></svg>',
    CAROUSEL_ALBUM:'<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.4"><rect x="4.5" y="4.5" width="9" height="9"/><path d="M2.5 11V2.5H11"/></svg>'
  };
  var posts=null;
  function lang(){var l=(document.documentElement.lang||'pt').slice(0,2);return L[l]?l:'pt'}
  function esc(s){return String(s||'').replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
  function img(p){
    var s=p.sizes||{};
    return (s.medium&&s.medium.mediaUrl)||(s.large&&s.large.mediaUrl)||p.thumbnailUrl||p.mediaUrl||'';
  }
  function render(){
    var t=L[lang()];
    grid.innerHTML=posts.map(function(p){
      var tipo=p.isReel?'REEL':p.mediaType, cap=(p.prunedCaption||p.caption||'').trim();
      if(cap.length>150)cap=cap.slice(0,147).replace(/\s+\S*$/,'')+'…';
      var data='';try{data=new Date(p.timestamp).toLocaleDateString(t.loc,{day:'2-digit',month:'short',year:'numeric'})}catch(e){}
      return '<a class="post" href="'+esc(p.permalink)+'" target="_blank" rel="noopener">'+
        '<img src="'+esc(img(p))+'" alt="'+esc(p.altText||cap||'Instagram')+'" loading="lazy">'+
        (ICON[tipo]?'<span class="post__type">'+ICON[tipo]+t[tipo]+'</span>':'')+
        '<div class="post__ov"><span>'+esc(data)+' · '+esc(t.ver)+'</span><p>'+esc(cap)+'</p></div></a>';
    }).join('');
  }
  fetch(IG_FEED_URL).then(function(r){if(!r.ok)throw r.status;return r.json()}).then(function(d){
    if(!d||!d.posts||!d.posts.length)return;
    posts=d.posts.slice(0,IG_QTD); render();
    if(d.username&&follow)follow.href='https://www.instagram.com/'+encodeURIComponent(d.username)+'/';
    document.querySelectorAll('.lang button').forEach(function(b){b.addEventListener('click',render)});
  }).catch(function(e){console.warn('Instagram: feed indisponível, mantendo posts de exemplo.',e)});
})();
