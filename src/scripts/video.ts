// Vídeo sem peso no início: o arquivo só é pedido depois do load, quando há permissão (movimento, economia de dados)
// e sempre com fallback para a imagem. Nada aqui esconde conteúdo; sem JS, fica só o poster.
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const conn = (navigator as unknown as { connection?: { saveData?: boolean; effectiveType?: string } }).connection;
const saver = !!conn?.saveData || /(^|-)2g$/.test(conn?.effectiveType ?? '');
const setState = (el: Element, s: string) => el.setAttribute('data-state', s);

/** Escolhe o arquivo: versão mobile se houver; MP4 (H.264) se o navegador toca, senão WebM. */
function choose(v: HTMLVideoElement): string | null {
  const d = v.dataset; const mobile = matchMedia('(max-width: 767px)').matches && !!d.msrc;
  const mp4 = mobile ? d.msrc : d.src; const webm = mobile ? d.mwebm : d.webm;
  if (mp4 && v.canPlayType('video/mp4; codecs="avc1.42E01E"')) return mp4;
  if (webm && v.canPlayType('video/webm')) return webm;
  return mp4 && v.canPlayType('video/mp4') ? mp4 : null;
}

document.querySelectorAll<HTMLElement>('[data-vbg]').forEach((box) => {
  const video = box.querySelector<HTMLVideoElement>('video[data-bg-video]')!;
  const toggle = box.parentElement?.querySelector<HTMLButtonElement>('[data-vbg-toggle]') ?? null;
  if (reduce) return setState(box, 'reduced');
  if (saver) return setState(box, 'saver');
  let userPaused = false; let visible = true;
  const fallback = () => { setState(box, 'fallback'); video.removeAttribute('src'); video.load(); video.remove(); toggle?.remove(); };
  const sync = () => { if (box.dataset.state === 'idle' || box.dataset.state === 'fallback') return; if (visible && !userPaused) video.play().catch(() => fallback()); else video.pause(); };
  const start = () => {
    const src = choose(video); if (!src) return fallback();
    setState(box, 'loading'); video.src = src; video.load();
    const timer = setTimeout(() => { if (box.dataset.state === 'loading') fallback(); }, 8000);
    video.addEventListener('playing', () => { clearTimeout(timer); setState(box, 'playing'); toggle?.removeAttribute('hidden'); }, { once: true });
    video.addEventListener('error', () => { clearTimeout(timer); fallback(); });
    video.addEventListener('canplay', () => sync(), { once: true });
  };
  new IntersectionObserver(([e]) => { visible = e.isIntersecting; sync(); }, { threshold: 0.2 }).observe(box);
  toggle?.addEventListener('click', () => {
    userPaused = !userPaused; toggle.setAttribute('aria-pressed', String(userPaused));
    toggle.setAttribute('aria-label', userPaused ? 'Reproduzir vídeo de fundo' : 'Pausar vídeo de fundo');
    toggle.querySelector('[data-icon-pause]')?.toggleAttribute('hidden', userPaused); toggle.querySelector('[data-icon-play]')?.toggleAttribute('hidden', !userPaused);
    if (userPaused) setState(box, 'paused'); else if (box.dataset.state === 'paused') setState(box, 'playing');
    sync();
  });
  const go = () => (('requestIdleCallback' in window) ? (window as unknown as { requestIdleCallback: (f: () => void, o: object) => void }).requestIdleCallback(start, { timeout: 2000 }) : setTimeout(start, 300));
  if (document.readyState === 'complete') go(); else addEventListener('load', go, { once: true });
});

// Player em seção: só um vídeo por vez; mensagem se não for possível reproduzir.
const players = [...document.querySelectorAll<HTMLVideoElement>('video[data-player]')];
players.forEach((v) => {
  const msg = v.parentElement?.querySelector<HTMLElement>('[data-player-msg]');
  v.dataset.state = 'idle';
  v.addEventListener('play', () => { v.dataset.state = 'playing'; msg?.setAttribute('hidden', ''); players.filter((o) => o !== v).forEach((o) => o.pause()); });
  v.addEventListener('pause', () => { if (v.dataset.state === 'playing') v.dataset.state = 'paused'; });
  // Erro de <source> não borbulha (captura). Falha de uma fonte só conta se for a ÚLTIMA: o navegador tenta a próxima (ex.: MP4 sem codec → WebM).
  v.addEventListener('error', (e) => {
    const t = e.target as HTMLElement; const srcs = [...v.querySelectorAll('source')];
    if (t instanceof HTMLSourceElement && srcs[srcs.length - 1] !== t) return;
    v.dataset.state = 'error'; msg?.removeAttribute('hidden');
  }, true);
});
