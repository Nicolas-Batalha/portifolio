// A mesma conta do Juntinhos (src/domain/plan.ts), ligada aos controles da página. Valores em centavos.
const suggestContributions = (incomes, total) => {
  const sum = incomes.reduce((s, x) => s + Math.max(0, x.income), 0);
  const weights = incomes.map((x) => (sum > 0 ? Math.max(0, x.income) / sum : 1 / incomes.length));
  const base = weights.map((w) => Math.floor(total * w));
  let leftover = total - base.reduce((s, v) => s + v, 0);
  const passos = { sum, weights, base: [...base], leftover };
  const order = incomes
    .map((x, i) => ({ i, frac: total * weights[i] - base[i], income: x.income }))
    .sort((a, b) => b.frac - a.frac || b.income - a.income || a.i - b.i);
  for (const { i } of order) {
    if (leftover <= 0) break;
    base[i] += 1;
    leftover -= 1;
  }
  return { partes: base, passos };
};

const dinheiro = (centavos) => (centavos / 100).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
const campo = (id) => document.querySelector(`#${id}`);
const conta = document.querySelector('.conta');

const dividir = () => {
  const [ana, beto, valor] = ['r-ana', 'r-beto', 'r-total'].map((id) => Number(campo(id).value) * 100);
  const { partes, passos } = suggestContributions([{ income: ana }, { income: beto }], valor);
  campo('v-ana').textContent = dinheiro(ana);
  campo('v-beto').textContent = dinheiro(beto);
  campo('v-total').textContent = dinheiro(valor);
  campo('d-ana').style.flexGrow = partes[0];
  campo('d-beto').style.flexGrow = partes[1];
  campo('resposta').textContent = `Ana paga ${dinheiro(partes[0])} e Beto paga ${dinheiro(partes[1])}.`;
  const agora = {
    soma: dinheiro(passos.sum),
    peso: passos.weights.map((w) => `${Math.round(w * 100)}%`).join(' e '),
    base: passos.base.map(dinheiro).join(' e '),
    sobra: `${passos.leftover} centavo${passos.leftover === 1 ? '' : 's'}`,
  };
  document.querySelectorAll('[data-valor]').forEach((linha) => { linha.dataset.agora = agora[linha.dataset.valor]; });
};
conta.addEventListener('input', dividir);
dividir();
