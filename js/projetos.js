// Janela com o vídeo de cada projeto
const calmo = matchMedia('(prefers-reduced-motion: reduce)');
const janela = document.querySelector('#janela');
const video = janela.querySelector('video');

document.querySelector('.grade').addEventListener('click', (e) => {
  const capa = e.target.closest('.capa');
  if (!capa) return;
  const { video: nome, link, acao } = capa.dataset;
  const cartao = capa.parentElement;
  janela.querySelector('h2').textContent = cartao.querySelector('h3').textContent;
  janela.querySelector('p').textContent = cartao.querySelector('p').textContent;
  const destino = document.createElement(link ? 'a' : 'span');
  destino.textContent = acao;
  if (link) destino.href = link;
  janela.querySelector('.destino').replaceChildren(destino);
  video.src = `assets/videos/${nome}.mp4`;
  janela.showModal();
  if (!calmo.matches) video.play().catch(() => {});
});
janela.querySelector('.fecha').addEventListener('click', () => janela.close());
janela.addEventListener('click', (e) => { if (e.target === janela) janela.close(); });
janela.addEventListener('close', () => { video.removeAttribute('src'); video.load(); });

const giro = document.querySelector('.giro');
const pausa = document.querySelector('.pausa');
pausa.addEventListener('click', () => {
  pausa.setAttribute('aria-pressed', giro.classList.toggle('parada'));
});
