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

// dente 3D: 30 quadros de uma volta completa, numa folha de 6 por 5
const tela = document.querySelector('.giro');
const folha = new Image();
const giro = { quadro: 0 };
const desenhar = () => {
  const w = folha.naturalWidth / 6;
  const h = folha.naturalHeight / 5;
  const q = ((Math.round(giro.quadro) % 30) + 30) % 30;
  const pincel = tela.getContext('2d');
  pincel.clearRect(0, 0, w, h);
  pincel.drawImage(folha, (q % 6) * w, Math.floor(q / 6) * h, w, h, 0, 0, w, h);
};
folha.onload = () => {
  tela.width = folha.naturalWidth / 6;
  tela.height = folha.naturalHeight / 5;
  desenhar();
};
folha.src = tela.dataset.folha;

// movimento: os objetos 3D giram e sobem, o dente grande enche
if (window.gsap && window.ScrollTrigger) {
  gsap.registerPlugin(ScrollTrigger);
  ScrollTrigger.config({ ignoreMobileResize: true });
  gsap.matchMedia().add('(prefers-reduced-motion: no-preference)', () => {
    gsap.timeline({ defaults: { ease: 'power3.out' } })
      .from('.circulo', { scale: 0, duration: 1.1 })
      .from('.palco .foto', { yPercent: 14, autoAlpha: 0, duration: 0.9 }, 0.35)
      .from('.giro', { yPercent: 60, autoAlpha: 0, duration: 1 }, 0.6)
      .from(giro, { quadro: -30, duration: 1.8, onUpdate: desenhar }, 0.6)
      .from('.brilho', { scale: 0, rotation: -120, duration: 0.8, ease: 'back.out(1.8)' }, 1)
      .from('.b1 img', { scale: 0, duration: 0.7, stagger: 0.08, ease: 'back.out(2)' }, 0.7)
      // só depois da entrada a rolagem assume o giro
      .add(() => gsap.fromTo(giro, { quadro: 0 }, { quadro: 30, ease: 'none', onUpdate: desenhar, scrollTrigger: { trigger: '.palco', start: 'top top', end: 'bottom top', scrub: 0.6 } }));

    const solta = { ease: 'none' };
    gsap.to('.circulo', { ...solta, yPercent: 14, scrollTrigger: { trigger: '.palco', start: 'top top', end: 'bottom top', scrub: 0.6 } });
    gsap.fromTo('.nivel', { y: 450, x: -300 }, { ...solta, y: 0, x: 200, scrollTrigger: { trigger: '.tratamentos', start: 'top 75%', end: 'bottom 85%', scrub: 0.6 } });
    ['.b1', '.b2'].forEach((grupo) => gsap.utils.toArray(`${grupo} img`).forEach((b, i) => {
      gsap.fromTo(b, { y: grupo === '.b1' ? 0 : 160 + i * 34 }, {
        ...solta, y: grupo === '.b1' ? -120 - i * 40 : -20 - i * 12, immediateRender: grupo === '.b2',
        scrollTrigger: { trigger: grupo, start: grupo === '.b1' ? 'top top' : 'top bottom', end: 'bottom top', scrub: 0.4 + (i % 4) * 0.25 },
      });
    }));
    gsap.utils.toArray('dl img, .balao-3d').forEach((item, i) => {
      gsap.fromTo(item, { y: 46, rotation: i % 2 ? 16 : -16 }, { ...solta, y: -6, rotation: 0, scrollTrigger: { trigger: item.parentElement, start: 'top bottom', end: 'top 35%', scrub: 0.6 } });
    });
    const trocar = () => gsap.fromTo('#r-item', { scale: 0.5, rotation: -25 }, { scale: 1, rotation: 0, duration: 0.6, ease: 'back.out(2)', overwrite: true });
    escolha.addEventListener('change', trocar);
    gsap.from('.pino path, .pino circle', { y: -120, autoAlpha: 0, duration: 0.7, ease: 'bounce.out', scrollTrigger: { trigger: '.mapa', start: 'top 65%', once: true } });
    return () => escolha.removeEventListener('change', trocar);
  });
}
