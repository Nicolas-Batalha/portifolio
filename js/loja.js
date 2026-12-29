// Troca o site que aparece na fachada da loja do topo
{
  const site = document.querySelector('#site');
  const endereco = document.querySelector('#endereco');
  const botoes = [...document.querySelectorAll('[data-tela]')];
  const semMovimento = matchMedia('(prefers-reduced-motion: reduce)');
  let espera = 0;

  const trocar = (botao) => {
    botoes.forEach((outro) => outro.setAttribute('aria-pressed', outro === botao));
    site.classList.add('fora');
    clearTimeout(espera);
    espera = setTimeout(() => {
      site.setAttribute('href', `assets/telas/${botao.dataset.tela}.webp`);
      endereco.textContent = botao.textContent;
      site.classList.remove('fora');
    }, semMovimento.matches ? 0 : 300);
  };
  botoes.forEach((botao) => botao.addEventListener('click', () => trocar(botao)));
}
