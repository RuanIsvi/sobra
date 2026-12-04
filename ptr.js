// Puxar para atualizar, igual em todas as páginas (o gesto do navegador não funciona em telas que não rolam).
// Só vale no menu e nas telas de início dos jogos: no meio de uma partida, atualizar apagaria o jogo.
// Cada página pode definir window.ptrOk() (pode puxar agora?) e window.ptrScroller() (o que rola).
(function(){
  const LIM = 70, MAX = 110;
  const st = document.createElement('style');
  st.textContent = `html,body,.overlay{overscroll-behavior-y:contain}
#ptr{position:fixed;left:50%;top:0;z-index:200;width:44px;height:44px;margin-left:-22px;margin-top:-52px;border-radius:50%;
  background:var(--panel,#241d33);border:1px solid var(--line,#3a2f52);box-shadow:0 4px 14px rgba(0,0,0,.3);
  display:flex;align-items:center;justify-content:center;font-size:24px;font-weight:900;color:var(--muted,#a99fbd);pointer-events:none;opacity:0}
#ptr.ready{color:var(--accent,#ff218c)}
#ptr.spin span{animation:ptrspin .6s linear infinite}
@keyframes ptrspin{to{transform:rotate(360deg)}}`;
  document.head.appendChild(st);
  const ind = document.createElement('div');
  ind.id = 'ptr'; ind.innerHTML = '<span>↻</span>';
  document.addEventListener('DOMContentLoaded', () => document.body.appendChild(ind));
  if (document.body) document.body.appendChild(ind);

  let y0 = null, x0 = 0, d = 0;
  const pode = () => typeof window.ptrOk === 'function' ? window.ptrOk() : true;
  const rolador = () => typeof window.ptrScroller === 'function' ? window.ptrScroller() : document.scrollingElement;
  function mostra(px, girar){
    ind.style.transition = girar ? 'transform .2s, opacity .2s' : 'none';
    ind.style.transform = `translateY(${px}px)`;
    ind.style.opacity = Math.min(px / LIM, 1);
    ind.firstChild.style.transform = `rotate(${px * 4}deg)`;
  }
  addEventListener('touchstart', e => {
    y0 = null;
    if (e.touches.length !== 1 || !pode()) return;
    const sc = rolador();
    if (sc && sc.scrollTop > 0) return;
    y0 = e.touches[0].clientY; x0 = e.touches[0].clientX; d = 0;
  }, {passive: true});
  addEventListener('touchmove', e => {
    if (y0 === null) return;
    const dy = e.touches[0].clientY - y0, dx = Math.abs(e.touches[0].clientX - x0);
    if (dy <= 0 || dx > dy){ d = 0; mostra(0, true); return; }
    d = Math.min(dy * .5, MAX);
    ind.classList.toggle('ready', d >= LIM);
    mostra(d);
  }, {passive: true});
  addEventListener('touchend', () => {
    if (y0 === null) return;
    y0 = null;
    if (d >= LIM){
      ind.classList.add('spin'); mostra(LIM, true);
      setTimeout(() => location.reload(), 250);
    } else { mostra(0, true); ind.classList.remove('ready'); }
    d = 0;
  });
  addEventListener('touchcancel', () => { y0 = null; d = 0; mostra(0, true); });
})();
