const respostas = {
  dor: ['Vale olhar logo', 'Dor e sensibilidade podem ter várias causas, de uma cárie a um dente trincado. Quanto antes o dentista vir, mais simples costuma ser resolver.'],
  gengiva: ['Gengiva saudável não costuma sangrar', 'O sangramento muitas vezes vem do acúmulo de placa. A avaliação mostra se uma limpeza resolve ou se a gengiva precisa de tratamento.'],
  falta: ['Dá para repor', 'Existem opções fixas e removíveis. No exame, o dentista explica quais servem para você, quanto tempo levam e quanto custam.'],
  torto: ['Dá para corrigir em qualquer idade', 'O aparelho e os alinhadores resolvem casos diferentes. A avaliação mostra qual combina com a sua mordida e com a sua rotina.'],
  cor: ['Primeiro a saúde, depois a cor', 'O dentista confere se não há cárie ou inflamação e indica o jeito de clarear com menos sensibilidade.'],
  filho: ['No ritmo da criança', 'A primeira visita é para conhecer a sala, a cadeira e o dentista. Se ela quiser só olhar nesse dia, já valeu.'],
  nada: ['Ótimo motivo para vir', 'Uma revisão encontra problemas pequenos antes de virarem dor. Se estiver tudo bem, você sai com a limpeza encaminhada.'],
};
const itens = { dor: 'restauracao', gengiva: 'limpeza', falta: 'implante', torto: 'aparelho', cor: 'clareamento', filho: 'crianca' };
// guarda os desenhos prontos antes de a animação mexer neles
const prontos = {};
document.querySelectorAll('dl .desenho').forEach((d) => { prontos[d.dataset.desenho] = d.cloneNode(true); });
prontos.nada = document.querySelector('#d-nada').content.firstElementChild;
const pedido = document.querySelector('#pedido');
const janela = document.querySelector('#janela');
const escolha = document.querySelector('.escolha');

const responder = () => {
  const queixa = escolha.querySelector(':checked').value;
  const [titulo, texto] = respostas[queixa];
  document.querySelector('#r-titulo').textContent = titulo;
  document.querySelector('#r-texto').textContent = texto;
  document.querySelector('#r-item').replaceChildren(prontos[itens[queixa] || 'nada'].cloneNode(true));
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

// cada peça do desenho entra de um jeito (data-a) e na sua vez (data-o)
const entradas = {
  risca: { strokeDashoffset: 1, autoAlpha: 0 },
  enche: { scaleY: 0, transformOrigin: '50% 100%' },
  cresce: { scale: 0, transformOrigin: '50% 50%' },
  sobe: { y: 70, autoAlpha: 0 },
  desce: { y: -70, autoAlpha: 0 },
  dir: { x: 150, y: -30, rotation: 12, autoAlpha: 0 },
  encaixa: { x: 46, y: -46, rotation: 28, transformOrigin: '50% 50%', autoAlpha: 0 },
};
const montar = (desenho, opcoes) => {
  const linha = gsap.timeline({ defaults: { duration: 1.2, ease: 'power2.out' }, ...opcoes });
  desenho.querySelectorAll('[data-a]').forEach((peca) => {
    if (peca.dataset.a === 'risca') gsap.set(peca, { strokeDasharray: '1 1' });
    linha.from(peca, entradas[peca.dataset.a], Number(peca.dataset.o));
  });
  return linha;
};

// da segunda dobra para baixo, a página se constrói conforme a pessoa rola
if (window.gsap && window.ScrollTrigger) {
  gsap.registerPlugin(ScrollTrigger);
  ScrollTrigger.config({ ignoreMobileResize: true });
  gsap.matchMedia().add('(prefers-reduced-motion: no-preference)', () => {
    const rola = (trigger, end = 'top 45%', start = 'top 92%') => ({ trigger, start, end, scrub: 0.6 });
    gsap.utils.toArray('dl .desenho, .balao-2d').forEach((d) => montar(d, { scrollTrigger: rola(d) }));

    // o caminho liga os três passos, e cada cartão se abre quando a linha chega
    const passos = gsap.utils.toArray('.primeira li');
    const caminho = gsap.timeline({ scrollTrigger: rola('.primeira ol', 'top 35%', 'top 88%') });
    caminho.fromTo('.primeira ol', { '--linha': 0 }, { '--linha': 1, duration: 3, ease: 'none' }, 0);
    passos.forEach((li, i) => {
      const parte = window.innerWidth > 960 ? caminho : gsap.timeline({ scrollTrigger: rola(li, 'top 62%', 'top 98%') });
      const quando = window.innerWidth > 960 ? i : 0;
      parte.fromTo(li, { '--bola': 0 }, { '--bola': 1, duration: 0.5, ease: 'back.out(2)' }, quando)
        .fromTo(li, { clipPath: 'inset(-40px -40px 100% -40px)' }, { clipPath: 'inset(-40px -40px -40px -40px)', duration: 1, ease: 'none' }, quando + 0.2);
    });

    gsap.fromTo('.resposta', { clipPath: 'inset(-120px 0px 100% 0px)' }, { clipPath: 'inset(-120px 0px 0% 0px)', ease: 'none', scrollTrigger: rola('.resposta', 'top 58%', 'top 98%') });
    montar(document.querySelector('#r-item .desenho'), { scrollTrigger: rola('.resposta', 'top 45%', 'top 90%') });
    gsap.fromTo('.dentista img', { clipPath: 'inset(0% 0% 100% 0% round 14px)' }, { clipPath: 'inset(0% 0% 0% 0% round 14px)', ease: 'none', scrollTrigger: rola('.dentista figure', 'top 50%', 'top 98%') });
    gsap.fromTo('.dentista li', { '--bola': 0 }, { '--bola': 1, stagger: 0.3, ease: 'back.out(2)', scrollTrigger: rola('.dentista ul', 'top 55%') });

    gsap.utils.toArray('.s2 .desenho').forEach((semente, i) => {
      montar(semente, { scrollTrigger: rola('.s2', 'top 45%') });
      gsap.fromTo(semente, { x: 60 + i * 30, y: -90, rotation: 40 }, { x: -40 - i * 30, y: -20, rotation: -10, ease: 'none', scrollTrigger: rola('.s2', 'bottom top', 'top bottom') });
    });

    const mapa = gsap.timeline({ scrollTrigger: rola('.mapa', 'bottom bottom', 'top 90%') });
    gsap.set('.ruas path', { strokeDasharray: '1 1' });
    mapa.from('.ruas path', { strokeDashoffset: 1, duration: 2, stagger: 0.4, ease: 'none' })
      .from('.pino path, .pino circle', { y: -120, autoAlpha: 0, duration: 0.8, ease: 'bounce.out' }, 1.8);

    // ao trocar a queixa, o desenho novo se monta na hora
    let atual;
    const trocar = () => {
      if (atual) atual.kill();
      atual = montar(document.querySelector('#r-item .desenho')).timeScale(4.5);
    };
    escolha.addEventListener('change', trocar);
    return () => escolha.removeEventListener('change', trocar);
  });
}
