// Reveal no scroll. Sem JS ou com prefers-reduced-motion o conteúdo já nasce visível
// (a classe `js` só é posta no <html> quando o movimento é permitido).
// Efeitos extras (ex.: ponteiro no desktop) entram aqui com import() condicional ao seletor.
(window as unknown as { __rv: boolean }).__rv = true;
if (document.documentElement.classList.contains('js')) {
  const io = new IntersectionObserver(
    (entries) => entries.forEach((e) => {
      if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); }
    }),
    { rootMargin: '0px 0px -8% 0px', threshold: 0.08 },
  );
  document.querySelectorAll('[data-reveal]').forEach((el) => io.observe(el));
}
