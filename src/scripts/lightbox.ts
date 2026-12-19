// Lightbox compartilhado (<dialog> nativo: foco preso, Esc fecha, foco volta ao botão de origem).
// Cada botão `[data-lightbox="grupo"]` pertence a um grupo; a navegação nunca atravessa grupos.
// `data-lb-label` nomeia o diálogo e `data-lb-caption` (opcional) substitui o alt na legenda.
const buttons = [...document.querySelectorAll<HTMLButtonElement>('[data-lightbox]')];
if (buttons.length) {
  const groups = new Map<string, HTMLButtonElement[]>();
  buttons.forEach((b) => { const g = b.dataset.lightbox || 'galeria'; groups.set(g, [...(groups.get(g) ?? []), b]); });

  let d: HTMLDialogElement | undefined;
  let img: HTMLImageElement, cap: HTMLElement;
  let items: HTMLButtonElement[] = [];
  let i = 0;

  const build = () => {
    d = document.createElement('dialog');
    d.className = 'lb';
    d.innerHTML = '<button type="button" data-x aria-label="Fechar">×</button><button type="button" data-p aria-label="Imagem anterior">‹</button><figure><img alt=""><figcaption aria-live="polite"></figcaption></figure><button type="button" data-n aria-label="Próxima imagem">›</button>';
    document.body.append(d);
    img = d.querySelector('img')!;
    cap = d.querySelector('figcaption')!;
    d.addEventListener('close', () => { document.documentElement.style.overflow = ''; });
    d.addEventListener('click', (e) => {
      const t = e.target as HTMLElement;
      if (t === d || t.closest('[data-x]')) d!.close();
      else if (t.closest('[data-p]')) show(i - 1);
      else if (t.closest('[data-n]')) show(i + 1);
    });
    d.addEventListener('keydown', (e) => { if (e.key === 'ArrowLeft') show(i - 1); if (e.key === 'ArrowRight') show(i + 1); });
    let x0 = 0;
    d.addEventListener('touchstart', (e) => { x0 = e.touches[0].clientX; }, { passive: true });
    d.addEventListener('touchend', (e) => { const dx = e.changedTouches[0].clientX - x0; if (Math.abs(dx) > 50) show(i + (dx < 0 ? 1 : -1)); });
  };

  const show = (k: number) => {
    i = (k + items.length) % items.length;
    const b = items[i], s = b.querySelector('img')!;
    img.srcset = s.srcset; img.sizes = '100vw'; img.src = s.currentSrc || s.src; img.alt = s.alt;
    cap.textContent = `${i + 1} / ${items.length} · ${b.dataset.lbCaption || s.alt}`;
  };

  buttons.forEach((b) => b.addEventListener('click', () => {
    if (!d) build();
    items = groups.get(b.dataset.lightbox || 'galeria')!;
    d!.setAttribute('aria-label', b.dataset.lbLabel || 'Galeria de imagens');
    d!.classList.toggle('lb--single', items.length < 2);
    show(items.indexOf(b));
    d!.showModal();
    document.documentElement.style.overflow = 'hidden';
  }));
}
