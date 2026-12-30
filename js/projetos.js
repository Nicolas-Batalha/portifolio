// Os vídeos tocam sozinhos enquanto estão na tela. O botão pausa, e a escolha da pessoa vale mais.
const calmo = matchMedia('(prefers-reduced-motion: reduce)');

const observador = new IntersectionObserver((entradas) => {
  entradas.forEach(({ target: video, isIntersecting }) => {
    if (!isIntersecting) video.pause();
    else if (!calmo.matches && video.dataset.parado === undefined) video.play().catch(() => {});
  });
}, { threshold: 0.5 });

const ligar = (caixa, nome) => {
  const video = caixa.querySelector('video');
  const botao = caixa.querySelector('.tocar');
  const mostrar = () => {
    botao.setAttribute('aria-label', `${video.paused ? 'Tocar' : 'Pausar'} ${nome}`);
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
  mostrar();
};

document.querySelectorAll('.cena').forEach((cena) => {
  ligar(cena, `o vídeo de ${cena.closest('.projeto').querySelector('h3').textContent}`);
});
ligar(document.querySelector('.computador'), 'o notebook girando');
