// Vídeo em 3D do topo: uma versão larga e outra em pé, para celular
const filme = document.querySelector('.filme');
const pausa = document.querySelector('.pausa');
const estreita = matchMedia('(max-width: 600px)');
const semMovimento = matchMedia('(prefers-reduced-motion: reduce)');

const tocar = () => {
  const arquivo = estreita.matches ? filme.dataset.celular : filme.dataset.largo;
  if (filme.getAttribute('src') !== arquivo) filme.src = arquivo;
  filme.play().catch(() => {});
};
const marcarPausa = () => {
  pausa.classList.toggle('parado', filme.paused);
  pausa.setAttribute('aria-label', filme.paused ? 'Tocar o vídeo' : 'Pausar o vídeo');
};
filme.addEventListener('play', marcarPausa);
filme.addEventListener('pause', marcarPausa);
pausa.addEventListener('click', () => (filme.paused ? tocar() : filme.pause()));
estreita.addEventListener('change', () => {
  const tocando = !filme.paused;
  filme.removeAttribute('src');
  filme.load();
  if (tocando) tocar();
  marcarPausa();
});
if (!semMovimento.matches) tocar();
