// Fila de projetos: setas para andar e janela com o vídeo de cada um
const fila = document.querySelector('.fila');
const setas = document.querySelectorAll('[data-anda]');
const calmo = matchMedia('(prefers-reduced-motion: reduce)');

const acertarSetas = () => {
  const fim = fila.scrollWidth - fila.clientWidth;
  setas[0].disabled = fila.scrollLeft < 8;
  setas[1].disabled = fila.scrollLeft > fim - 8;
};
setas.forEach((seta) => seta.addEventListener('click', () => {
  const passo = fila.children[1].offsetLeft - fila.children[0].offsetLeft;
  const quantos = Math.max(1, Math.floor(fila.clientWidth / passo) - 1);
  fila.scrollBy({ left: seta.dataset.anda * passo * quantos, behavior: calmo.matches ? 'auto' : 'smooth' });
}));
fila.addEventListener('scroll', acertarSetas, { passive: true });
addEventListener('resize', acertarSetas);
acertarSetas();

const janela = document.querySelector('#janela');
const video = janela.querySelector('video');
fila.addEventListener('click', (e) => {
  const capa = e.target.closest('.capa');
  if (!capa) return;
  const projeto = capa.parentElement;
  janela.querySelector('h2').textContent = projeto.querySelector('h3').textContent;
  janela.querySelector('p').textContent = projeto.querySelector('p').textContent;
  janela.querySelector('.destino').replaceChildren(projeto.lastElementChild.cloneNode(true));
  video.src = `assets/videos/${capa.dataset.video}.mp4`;
  janela.showModal();
  if (!calmo.matches) video.play().catch(() => {});
});
janela.querySelector('.fecha').addEventListener('click', () => janela.close());
janela.addEventListener('click', (e) => { if (e.target === janela) janela.close(); });
janela.addEventListener('close', () => { video.removeAttribute('src'); video.load(); });

const menu = document.querySelector('#menu-celular');
menu.addEventListener('click', (e) => { if (e.target.closest('a')) menu.hidePopover(); });

const cena = document.querySelector('.cena');
const pausa = document.querySelector('.pausa');
pausa.addEventListener('click', () => {
  const parada = cena.classList.toggle('parada');
  pausa.setAttribute('aria-pressed', parada);
});
