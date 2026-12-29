// Letreiro de LED do topo: escreve o nome do negócio em pontos de luz
{
  const LINHAS = 16;
  const COLUNAS_POR_SEGUNDO = 16;
  const letreiro = document.querySelector('.letreiro');
  const tela = letreiro.querySelector('canvas');
  const pausa = letreiro.querySelector('.pausa');
  const nome = document.querySelector('#amostra-nome');
  const ctx = tela.getContext('2d');
  const reduzir = matchMedia('(prefers-reduced-motion: reduce)');
  let acesos = [];
  let largura = 0;
  let deslocado = 0;
  let parado = false;
  let naTela = true;
  let antes = 0;

  // desenha a frase pequena e guarda quais pontos ficam acesos
  const lerFrase = () => {
    const frase = `${nome.value.trim() || 'Seu negócio'} no ar`.toLocaleUpperCase('pt-BR');
    const rascunho = document.createElement('canvas');
    const r = rascunho.getContext('2d', { willReadFrequently: true });
    const letra = '700 14px Geist, sans-serif';
    r.font = letra;
    rascunho.width = Math.ceil(r.measureText(frase).width) + 14;
    rascunho.height = LINHAS;
    r.font = letra;
    r.textBaseline = 'alphabetic';
    r.fillText(frase, 0, 15);
    const { data } = r.getImageData(0, 0, rascunho.width, LINHAS);
    largura = rascunho.width;
    acesos = Array.from({ length: largura }, (_, x) => (
      Array.from({ length: LINHAS }, (_, y) => y).filter((y) => data[(y * largura + x) * 4 + 3] > 120)
    ));
  };

  const desenhar = () => {
    const { width, height } = tela;
    const passo = height / LINHAS;
    const raio = passo * 0.36;
    ctx.clearRect(0, 0, width, height);
    const pontos = { apagado: new Path2D(), aceso: new Path2D() };
    for (let c = 0; c * passo < width; c += 1) {
      const coluna = acesos[(c + deslocado) % largura];
      for (let y = 0; y < LINHAS; y += 1) {
        const x = (c + 0.5) * passo;
        const alvo = coluna.includes(y) ? pontos.aceso : pontos.apagado;
        alvo.moveTo(x + raio, (y + 0.5) * passo);
        alvo.arc(x, (y + 0.5) * passo, raio, 0, Math.PI * 2);
      }
    }
    ctx.fillStyle = '#1a2347';
    ctx.fill(pontos.apagado);
    ctx.fillStyle = '#ffc933';
    ctx.fill(pontos.aceso);
  };

  let quadro = 0;
  const andar = (agora) => {
    if (parado || !naTela || reduzir.matches) return;
    if (agora - antes >= 1000 / COLUNAS_POR_SEGUNDO) {
      antes = agora;
      deslocado = (deslocado + 1) % largura;
      desenhar();
    }
    quadro = requestAnimationFrame(andar);
  };
  const tocar = () => {
    cancelAnimationFrame(quadro);
    pausa.hidden = reduzir.matches;
    quadro = requestAnimationFrame(andar);
  };

  const medir = () => {
    const escala = Math.min(2, devicePixelRatio);
    tela.width = tela.clientWidth * escala;
    tela.height = tela.clientHeight * escala;
    desenhar();
  };
  const reescrever = () => {
    lerFrase();
    deslocado = 0;
    desenhar();
  };

  lerFrase();
  medir();
  tocar();
  document.fonts.ready.then(reescrever);
  nome.addEventListener('input', reescrever);
  new ResizeObserver(medir).observe(tela);
  new IntersectionObserver(([entrada]) => {
    naTela = entrada.isIntersecting;
    if (naTela) tocar();
  }).observe(letreiro);
  reduzir.addEventListener('change', tocar);
  pausa.addEventListener('click', () => {
    parado = !parado;
    pausa.classList.toggle('parada', parado);
    pausa.setAttribute('aria-label', parado ? 'Continuar o letreiro' : 'Pausar o letreiro');
    if (!parado) tocar();
  });
}
