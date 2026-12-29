// Os traços de código dos lados deslizam para fora conforme a página rola
if (window.gsap && window.ScrollTrigger) {
  gsap.registerPlugin(ScrollTrigger);
  gsap.matchMedia().add('(prefers-reduced-motion: no-preference)', () => {
    gsap.fromTo('.abertura', { '--anda': '0px' }, {
      '--anda': '-160px',
      ease: 'none',
      scrollTrigger: { trigger: '.abertura', start: 'top top', end: 'bottom top', scrub: 1 },
    });
    gsap.fromTo('.contato', { '--anda': '-160px' }, {
      '--anda': '0px',
      ease: 'none',
      scrollTrigger: { trigger: '.contato', start: 'top bottom', end: 'bottom bottom', scrub: 1 },
    });
  });
}
