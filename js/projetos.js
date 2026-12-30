// Cada vídeo toca sozinho enquanto está na tela. O botão pausa, e a escolha da pessoa vale mais.
const calmo = matchMedia('(prefers-reduced-motion: reduce)');

const observador = new IntersectionObserver((entradas) => {
  entradas.forEach(({ target: video, isIntersecting }) => {
    if (!isIntersecting) video.pause();
    else if (!calmo.matches && video.dataset.parado === undefined) video.play().catch(() => {});
  });
}, { threshold: 0.5 });

document.querySelectorAll('.cena').forEach((cena) => {
  const video = cena.querySelector('video');
  const botao = cena.querySelector('.tocar');
  const nome = cena.closest('.projeto').querySelector('h3').textContent;
  const mostrar = () => {
    botao.setAttribute('aria-label', `${video.paused ? 'Tocar' : 'Pausar'} o vídeo de ${nome}`);
    botao.querySelector('use').setAttribute('href', video.paused ? '#i-play' : '#i-pausa');
  };
  video.addEventListener('play', mostrar);
  video.addEventListener('pause', mostrar);
  botao.addEventListener('click', () => {
    if (video.paused) {
      delete video.dataset.parado;
      video.play().catch(() => {});
    } else {
      video.dataset.parado = '';
      video.pause();
    }
  });
  observador.observe(video);
});
