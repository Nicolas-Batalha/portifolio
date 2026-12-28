// As cartas do Galerê se abrem em leque conforme a página rola.
// Sem este arquivo, ou com "reduzir movimento" ligado no aparelho, elas já aparecem abertas.
gsap.registerPlugin(ScrollTrigger);

gsap.matchMedia().add('(prefers-reduced-motion: no-preference)', () => {
  const leque = gsap.timeline({
    defaults: { ease: 'none', svgOrigin: '200 330' },
    scrollTrigger: { trigger: '#cartas', start: 'top 90%', end: 'center 55%', scrub: 0.5 },
  });
  leque.from('#carta-esquerda', { rotation: 12, x: 66 }, 0);
  leque.from('#carta-direita', { rotation: -12, x: -66 }, 0);
});

// As letras chegam depois e mudam a altura da página
document.fonts.ready.then(() => ScrollTrigger.refresh());
