// Soma o orçamento e escreve a mensagem do WhatsApp. Os valores ficam no data-preco de cada opção.
const numero = document.body.dataset.whatsapp;
const pedido = document.querySelector('#pedido');
const total = document.querySelector('#total');
const rotulo = document.querySelector('#rotulo-total');
const porMes = document.querySelector('#por-mes');
const previa = document.querySelector('#previa');

const preco = (campo) => Number(campo.dataset.preco);
const reais = (valor) => `R$ ${valor.toLocaleString('pt-BR')}`;

const calcular = () => {
  const tipo = pedido.querySelector('[name=tipo]:checked');
  const extras = [...pedido.querySelectorAll('[name=extra]:checked')];
  const mensal = pedido.querySelector('[name=mensal]:checked');
  return { tipo, extras, mensal, soma: [tipo, ...extras].reduce((s, campo) => s + preco(campo), 0) };
};

const escreverMensagem = () => {
  const { tipo, extras, mensal, soma } = calcular();
  const { antes, minimo } = tipo.dataset;
  const partir = minimo === undefined ? '' : 'a partir de ';
  const nome = pedido.elements.nome.value.trim();
  const negocio = pedido.elements.negocio.value.trim();
  const texto = pedido.elements.texto.value.trim();
  const linhas = [
    `Oi, Nicolas! ${nome ? `Aqui é ${nome}. ` : ''}Vi seu portfólio e quero fazer um projeto com você.`,
    '',
    ...(negocio ? [`Negócio: ${negocio}`] : []),
    `Projeto: ${tipo.value} (${antes ? `de ${reais(Number(antes))} por ` : partir}${reais(preco(tipo))})`,
    ...extras.map((extra) => `Incluir: ${extra.value} (${reais(preco(extra))})`),
    `Total: ${partir}${reais(soma)}`,
  ];
  if (mensal) linhas.push(`Manutenção: ${reais(preco(mensal))} por mês`);
  if (texto) linhas.push('', `Sobre o projeto: ${texto}`);
  linhas.push('', 'Podemos conversar?');
  return linhas.join('\n');
};

const atualizar = () => {
  const { tipo, mensal, soma } = calcular();
  rotulo.textContent = tipo.dataset.minimo === undefined ? 'Total' : 'A partir de';
  total.textContent = reais(soma);
  porMes.textContent = mensal ? `mais ${reais(preco(mensal))} por mês` : '';
  previa.textContent = escreverMensagem();
};

pedido.addEventListener('input', atualizar);
pedido.addEventListener('submit', (e) => {
  e.preventDefault();
  location.href = `https://wa.me/${numero}?text=${encodeURIComponent(escreverMensagem())}`;
});
atualizar();

// "Montar orçamento" nos serviços já chega com a opção marcada
document.querySelectorAll('[data-escolher]').forEach((link) => link.addEventListener('click', () => {
  [...pedido.elements.tipo].find((campo) => campo.value === link.dataset.escolher).checked = true;
  atualizar();
}));

// Botões que abrem a conversa direto. Sem número, eles levam ao orçamento.
if (numero) {
  document.querySelectorAll('[data-zap]').forEach((botao) => { botao.href = `https://wa.me/${numero}`; });
}
