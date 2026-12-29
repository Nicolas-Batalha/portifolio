const respostas = {
  dor: ['Vale olhar logo', 'Dor e sensibilidade podem ter várias causas, de uma cárie a um dente trincado. Quanto antes o dentista vir, mais simples costuma ser resolver.'],
  gengiva: ['Gengiva saudável não costuma sangrar', 'O sangramento muitas vezes vem do acúmulo de placa. A avaliação mostra se uma limpeza resolve ou se a gengiva precisa de tratamento.'],
  falta: ['Dá para repor', 'Existem opções fixas e removíveis. No exame, o dentista explica quais servem para você, quanto tempo levam e quanto custam.'],
  torto: ['Dá para corrigir em qualquer idade', 'O aparelho e os alinhadores resolvem casos diferentes. A avaliação mostra qual combina com a sua mordida e com a sua rotina.'],
  cor: ['Primeiro a saúde, depois a cor', 'O dentista confere se não há cárie ou inflamação e indica o jeito de clarear com menos sensibilidade.'],
  filho: ['No ritmo da criança', 'A primeira visita é para conhecer a sala, a cadeira e o dentista. Se ela quiser só olhar nesse dia, já valeu.'],
  nada: ['Ótimo motivo para vir', 'Uma revisão encontra problemas pequenos antes de virarem dor. Se estiver tudo bem, você sai com a limpeza encaminhada.'],
};
const itens = { dor: 'restauracao', gengiva: 'escova', falta: 'implante', torto: 'aparelho', cor: 'estrela', filho: 'crianca', nada: 'dente' };
const pedido = document.querySelector('#pedido');
const janela = document.querySelector('#janela');
const escolha = document.querySelector('.escolha');

const responder = () => {
  const queixa = escolha.querySelector(':checked').value;
  const [titulo, texto] = respostas[queixa];
  document.querySelector('#r-titulo').textContent = titulo;
  document.querySelector('#r-texto').textContent = texto;
  document.querySelector('#r-item').src = `../clinica/3d/${itens[queixa]}.webp`;
  // leva a escolha para o formulário
  pedido.elements.motivo.value = queixa;
};
escolha.addEventListener('change', responder);
responder();

pedido.addEventListener('submit', (e) => {
  e.preventDefault();
  const { nome, motivo, hora, medo } = pedido.elements;
  document.querySelector('#mensagem').textContent = [
    `Oi! Aqui é ${nome.value.trim()}. Quero marcar uma consulta ${hora.value}.`,
    `Motivo: ${motivo.selectedOptions[0].textContent}`,
    ...(medo.checked ? ['Tenho medo de dentista, queria ir com calma.'] : []),
  ].join('\n');
  janela.showModal();
});
document.querySelector('#fechar').addEventListener('click', () => janela.close());
janela.addEventListener('click', (e) => { if (e.target === janela) janela.close(); });

const convite = encodeURIComponent('Oi, Nicolas! Vi o site de demonstração da clínica Dente de Leão e quero um assim para o meu negócio.');
document.querySelectorAll('[data-falar]').forEach((a) => { a.href = `https://wa.me/${document.body.dataset.autor}?text=${convite}`; });

// aberto ou fechado agora, no horário do Rio
const horarios = { Sun: null, Sat: [8, 13] };
const partes = Object.fromEntries(new Intl.DateTimeFormat('en-US', { timeZone: 'America/Sao_Paulo', weekday: 'short', hour: 'numeric', hourCycle: 'h23' })
  .formatToParts(new Date()).map(({ type, value }) => [type, value]));
const hoje = partes.weekday in horarios ? horarios[partes.weekday] : [8, 19];
const aberta = hoje && Number(partes.hour) >= hoje[0] && Number(partes.hour) < hoje[1];
document.querySelector('#aberto').textContent = aberta ? `Aberta agora, até as ${hoje[1]}h` : 'Fechada agora. Mande mensagem e respondemos na abertura';

// menu do celular fecha ao escolher; galeria anda uma foto por vez
const menu = document.querySelector('.menu');
menu.addEventListener('click', (e) => { if (e.target.closest('a')) menu.open = false; });
const galeria = document.querySelector('.galeria');
document.querySelectorAll('[data-anda]').forEach((b) => b.addEventListener('click', () => {
  const [a, c] = galeria.children;
  galeria.scrollBy({ left: b.dataset.anda * (c.offsetLeft - a.offsetLeft), behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
}));

// vídeo do topo: toca sozinho; fica parado para quem pediu menos movimento
const filme = document.querySelector('.filme');
const pausa = document.querySelector('.pausa');
const marcarPausa = () => {
  pausa.classList.toggle('parado', filme.paused);
  pausa.setAttribute('aria-label', filme.paused ? 'Tocar o vídeo' : 'Pausar o vídeo');
};
filme.addEventListener('play', marcarPausa);
filme.addEventListener('pause', marcarPausa);
pausa.addEventListener('click', () => (filme.paused ? filme.play() : filme.pause()));
if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
  filme.autoplay = false;
  filme.pause();
}
marcarPausa();

// movimento na rolagem, do meio da página para baixo
if (window.gsap && window.ScrollTrigger) {
  gsap.registerPlugin(ScrollTrigger);
  ScrollTrigger.config({ ignoreMobileResize: true });
  gsap.matchMedia().add('(prefers-reduced-motion: no-preference)', () => {
    const solta = { ease: 'none' };
    const estreita = window.innerWidth <= 960;
    gsap.utils.toArray('.s2 img').forEach((semente, i) => {
      gsap.fromTo(semente, { x: 90 + i * 40, y: -150, rotation: 35 }, { ...solta, x: -60 - i * 30, y: estreita ? -60 : -10, rotation: -35, scrollTrigger: { trigger: '.s2', start: 'top bottom', end: 'bottom top', scrub: 0.5 + i * 0.25 } });
    });
    gsap.utils.toArray('dl img, .balao-3d').forEach((item, i) => {
      gsap.fromTo(item, { y: 46, rotation: i % 2 ? 16 : -16 }, { ...solta, y: -6, rotation: 0, scrollTrigger: { trigger: item.parentElement, start: 'top bottom', end: 'top 35%', scrub: 0.6 } });
    });
    const trocar = () => gsap.fromTo('#r-item', { scale: 0.5, rotation: -25 }, { scale: 1, rotation: 0, duration: 0.6, ease: 'back.out(2)', overwrite: true });
    escolha.addEventListener('change', trocar);
    gsap.from('.pino path, .pino circle', { y: -120, autoAlpha: 0, duration: 0.7, ease: 'bounce.out', scrollTrigger: { trigger: '.mapa', start: 'top 65%', once: true } });
    return () => escolha.removeEventListener('change', trocar);
  });
}
