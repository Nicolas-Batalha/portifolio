// Abas do editor da abertura. Sem JavaScript, os três arquivos aparecem um embaixo do outro.
const abas = [...document.querySelectorAll('.abas [role="tab"]')];

function abrir(aba) {
  for (const outra of abas) {
    const ativa = outra === aba;
    outra.setAttribute('aria-selected', String(ativa));
    outra.tabIndex = ativa ? 0 : -1;
    document.getElementById(outra.getAttribute('aria-controls')).hidden = !ativa;
  }
}

abas.forEach((aba, i) => {
  aba.addEventListener('click', () => abrir(aba));
  aba.addEventListener('keydown', (evento) => {
    const passo = { ArrowRight: 1, ArrowLeft: -1 }[evento.key];
    if (!passo) return;
    const proxima = abas[(i + passo + abas.length) % abas.length];
    abrir(proxima);
    proxima.focus();
  });
});

abrir(abas[0]);
