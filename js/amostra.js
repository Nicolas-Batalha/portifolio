// Site de exemplo do topo: muda com o nome e o ramo que a pessoa escolhe
const ramos = {
  clinica: { titulo: 'Sorria sem medo do dentista', acao: 'Marcar consulta', servicos: ['Limpeza', 'Clareamento', 'Implante'] },
  restaurante: { titulo: 'Comida caseira, do fogão para a sua mesa', acao: 'Fazer pedido', servicos: ['Prato do dia', 'Marmita', 'Encomendas'] },
  salao: { titulo: 'Seu horário marcado, sem espera', acao: 'Agendar horário', servicos: ['Corte', 'Coloração', 'Unhas'] },
  obras: { titulo: 'Sua reforma com o valor combinado antes', acao: 'Pedir visita', servicos: ['Pintura', 'Elétrica', 'Pisos'] },
  advocacia: { titulo: 'Entenda os seus direitos antes de decidir', acao: 'Tirar uma dúvida', servicos: ['Família', 'Trabalho', 'Consumidor'] },
  loja: { titulo: 'Escolha em casa e retire na loja', acao: 'Ver novidades', servicos: ['Novidades', 'Promoções', 'Entrega'] },
};
const amostra = document.querySelector('#amostra');
// o do topo, o que se monta nos passos e o do celular
const minis = document.querySelectorAll('.mini');
const campoNome = document.querySelector('#amostra-nome');
const campoNegocio = document.querySelector('#pedido').elements.negocio;

const endereco = (nome) => nome.normalize('NFD').replace(/[^a-z0-9]/gi, '').toLowerCase() || 'seunegocio';
const escrever = (seletor, texto) => document.querySelectorAll(seletor).forEach((el) => { el.textContent = texto; });

const mostrarNome = () => {
  const nome = campoNome.value.trim();
  escrever('[data-nome]', nome || 'Seu negócio');
  // no letreiro da lojinha, nome comprido usa letra menor
  const letreiro = document.querySelector('[data-letreiro]');
  letreiro.style.fontSize = `${Math.min(46, 740 / letreiro.textContent.length)}px`;
  escrever('[data-endereco]', `${endereco(nome)}.com.br`);
};

const mostrarRamo = () => {
  const ramo = amostra.querySelector('[name=ramo]:checked').value;
  const { titulo, acao, servicos } = ramos[ramo];
  escrever('[data-titulo]', titulo);
  escrever('.mini [data-acao]', acao);
  minis.forEach((mini) => {
    mini.dataset.ramo = ramo;
    mini.querySelector('.mini-figura use').setAttribute('href', `#i-${ramo}`);
    mini.querySelector('[data-servicos]').replaceChildren(...servicos.map((servico) => {
      const item = document.createElement('li');
      item.textContent = servico;
      return item;
    }));
  });
};

campoNome.addEventListener('input', () => {
  mostrarNome();
  // leva o nome para o orçamento
  campoNegocio.value = campoNome.value;
  campoNegocio.dispatchEvent(new Event('input', { bubbles: true }));
});
amostra.querySelector('.ramos').addEventListener('change', () => {
  mostrarRamo();
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  minis[0].animate([{ clipPath: 'inset(0 100% 0 0)' }, { clipPath: 'inset(0)' }], { duration: 450, easing: 'cubic-bezier(.23, 1, .32, 1)' });
});
mostrarNome();
mostrarRamo();
