// As etapas passam sozinhas: quando a linha da etapa termina de encher, vem a próxima.
const etapas = document.querySelector('.etapas');
const passos = [...etapas.querySelectorAll('li')];
const quadros = [...etapas.querySelectorAll('.quadro')];
const pausar = etapas.querySelector('.tocar');
let atual = 0;
let parada = false;
let visivel = false;

const mostrarEtapa = (nova) => {
  if (nova === atual) return;
  quadros.forEach((quadro, i) => {
    quadro.classList.toggle('saindo', i === atual);
    quadro.classList.toggle('ativa', i === nova);
  });
  passos.forEach((passo, i) => {
    passo.classList.toggle('ativa', i === nova);
    passo.firstElementChild.toggleAttribute('aria-current', i === nova);
    if (i === nova) passo.firstElementChild.setAttribute('aria-current', 'step');
  });
  atual = nova;
};

const atualizarPausa = () => {
  etapas.classList.toggle('pausada', parada || !visivel);
  pausar.setAttribute('aria-label', `${parada ? 'Continuar' : 'Pausar'} as etapas`);
  pausar.querySelector('use').setAttribute('href', parada ? '#i-play' : '#i-pausa');
};

passos.forEach((passo, i) => {
  passo.addEventListener('animationend', () => mostrarEtapa((i + 1) % passos.length));
  passo.firstElementChild.addEventListener('click', () => mostrarEtapa(i));
});
pausar.addEventListener('click', () => { parada = !parada; atualizarPausa(); });
new IntersectionObserver(([entrada]) => { visivel = entrada.isIntersecting; atualizarPausa(); }, { threshold: 0.35 }).observe(etapas);
