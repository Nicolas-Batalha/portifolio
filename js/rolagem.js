// Os ramos atrás dos projetos se desenham conforme a página rola
if (window.gsap && window.ScrollTrigger) {
  gsap.registerPlugin(ScrollTrigger);
  gsap.matchMedia().add('(prefers-reduced-motion: no-preference)', () => {
    const linha = gsap.timeline({
      defaults: { ease: 'none' },
      scrollTrigger: { trigger: '.projetos', start: 'top 85%', end: 'top 5%', scrub: 1 },
    });
    document.querySelectorAll('.ramos path').forEach((ramo, i) => {
      const tamanho = ramo.getTotalLength();
      linha.fromTo(ramo, { strokeDasharray: tamanho, strokeDashoffset: tamanho }, { strokeDashoffset: 0, duration: 1 }, i * 0.25);
    });
    linha.from('.ramos circle', { opacity: 0, duration: 0.1, stagger: 0.2 }, 0.3);
  });
}
