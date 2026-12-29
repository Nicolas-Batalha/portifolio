const respostas = {
  dor: ['Vale olhar logo', 'Dor e sensibilidade podem ter várias causas, de uma cárie a um dente trincado. Quanto antes o dentista vir, mais simples costuma ser resolver.'],
  gengiva: ['Gengiva saudável não costuma sangrar', 'O sangramento muitas vezes vem do acúmulo de placa. A avaliação mostra se uma limpeza resolve ou se a gengiva precisa de tratamento.'],
  falta: ['Dá para repor', 'Existem opções fixas e removíveis. No exame, o dentista explica quais servem para você, quanto tempo levam e quanto custam.'],
  torto: ['Dá para corrigir em qualquer idade', 'O aparelho e os alinhadores resolvem casos diferentes. A avaliação mostra qual combina com a sua mordida e com a sua rotina.'],
  cor: ['Primeiro a saúde, depois a cor', 'O dentista confere se não há cárie ou inflamação e indica o jeito de clarear com menos sensibilidade.'],
  filho: ['No ritmo da criança', 'A primeira visita é para conhecer a sala, a cadeira e o dentista. Se ela quiser só olhar nesse dia, já valeu.'],
  nada: ['Ótimo motivo para vir', 'Uma revisão encontra problemas pequenos antes de virarem dor. Se estiver tudo bem, você sai com a limpeza encaminhada.'],
};
const pedido = document.querySelector('#pedido');
const janela = document.querySelector('#janela');
const escolha = document.querySelector('.escolha');

const responder = () => {
  const queixa = escolha.querySelector(':checked').value;
  const [titulo, texto] = respostas[queixa];
  document.querySelector('#r-titulo').textContent = titulo;
  document.querySelector('#r-texto').textContent = texto;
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

// movimento: os quadradinhos do mosaico descobrem e cobrem as fotos
if (window.gsap && window.ScrollTrigger) {
  gsap.registerPlugin(ScrollTrigger);
  ScrollTrigger.config({ ignoreMobileResize: true });
  gsap.matchMedia().add('(prefers-reduced-motion: no-preference)', () => {
    const quadros = gsap.utils.toArray('.quadros i');
    const final = (i, q) => Number(q.style.getPropertyValue('--a'));
    const espalhado = { amount: 0.8, from: 'random' };
    gsap.fromTo(quadros, { opacity: 1 }, {
      opacity: final, duration: 0.5, ease: 'power1.out', stagger: { amount: 0.9, from: 'random' },
      // só depois da entrada a rolagem assume os quadros
      onComplete: () => gsap.fromTo(quadros, { opacity: final }, {
        opacity: 1, ease: 'none', duration: 0.3, stagger: espalhado,
        scrollTrigger: { trigger: '.mosaico', start: 'top top', end: 'bottom 12%', scrub: 0.5 },
      }),
    });

    const cores = ['#fff', '#fff', '#e6f1f6', '#a9cfdc', '#5ba3bb'];
    const capas = gsap.utils.toArray('[data-revela]').map((foto) => {
      const capa = document.createElement('div');
      capa.className = 'capa-foto';
      for (let i = 0; i < 25; i++) {
        const q = document.createElement('i');
        q.style.background = cores[(i * 7 + (i % 3)) % cores.length];
        capa.append(q);
      }
      foto.append(capa);
      gsap.to(capa.children, {
        opacity: 0, ease: 'none', duration: 0.3, stagger: espalhado,
        scrollTrigger: { trigger: foto, start: 'top 88%', end: 'top 25%', scrub: 0.5 },
      });
      return capa;
    });
    return () => capas.forEach((capa) => capa.remove());
  });
}
