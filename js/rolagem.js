// Movimento ligado à rolagem. Sem GSAP, com movimento reduzido ou em tela baixa, a página fica completa e parada.
if (window.gsap && window.ScrollTrigger) {
  gsap.registerPlugin(ScrollTrigger);

  // O menu acompanha a seção que está na tela
  document.querySelectorAll('.topo nav a').forEach((link) => {
    ScrollTrigger.create({
      trigger: link.hash,
      start: 'top 50%',
      end: 'bottom 50%',
      onToggle: ({ isActive }) => (isActive ? link.setAttribute('aria-current', 'true') : link.removeAttribute('aria-current')),
    });
  });

  const semReduzir = '(prefers-reduced-motion: no-preference)';
  const mm = gsap.matchMedia();

  mm.add(semReduzir, () => {
    // Os traços de código dos lados abrem caminho
    gsap.fromTo('.abertura', { '--anda': '0px' }, {
      '--anda': '-160px', ease: 'none',
      scrollTrigger: { trigger: '.abertura', start: 'top top', end: 'bottom top', scrub: 1 },
    });
    gsap.fromTo('.contato', { '--anda': '-160px' }, {
      '--anda': '0px', ease: 'none',
      scrollTrigger: { trigger: '.contato', start: 'top bottom', end: 'bottom bottom', scrub: 1 },
    });
  });

  // Do código ao site: cada linha terminada muda a página ao lado
  mm.add(`${semReduzir} and (min-height: 600px) and (min-width: 861px), ${semReduzir} and (min-height: 700px)`, () => {
    const obra = document.querySelector('.obra');
    const pagina = obra.querySelector('.pagina');
    const navegador = obra.querySelector('.navegador');
    const etapas = [...obra.querySelectorAll('.etapas li')];
    const abas = [...obra.querySelectorAll('.abas span')];
    const folhas = [...obra.querySelectorAll('.folha')].map((el) => ({
      el,
      linhas: [...el.querySelectorAll('.l')].map((l) => ({ l, tamanho: l.textContent.length })),
    }));
    const parte = (nome) => obra.querySelector(`.pg-${nome}`);
    const mostra = (el) => (pronta) => el.classList.toggle('falta', !pronta);
    const estilo = (classe) => (pronta) => pagina.classList.toggle(classe, pronta);
    // [folha, linha, o que acontece quando ela termina]
    const efeitos = [
      [0, 0, mostra(parte('marca'))],
      [0, 2, mostra(parte('nome'))],
      [0, 4, mostra(parte('texto'))],
      [0, 5, mostra(parte('botao'))],
      [0, 6, mostra(obra.querySelector('.pg img'))],
      [1, 0, estilo('e-cor')],
      [1, 1, estilo('e-foto')],
      [1, 2, estilo('e-marca')],
      [1, 3, estilo('e-nome')],
      [1, 5, estilo('e-botao')],
      [2, 1, estilo('e-cel1')],
      [2, 2, estilo('e-cel2')],
      [3, 3, (pronta) => navegador.classList.toggle('no-ar', pronta)],
    ];

    obra.classList.add('viva');
    pagina.classList.remove('feita');

    const desenhar = (p) => {
      const etapa = Math.min(3, Math.floor(p * 4));
      [etapas, abas, folhas.map((f) => f.el)].forEach((lista) => lista.forEach((el, i) => el.classList.toggle('ativa', i === etapa)));
      navegador.classList.toggle('estreito', etapa === 2);
      const prontas = folhas.map(({ linhas }, i) => {
        // escreve em 75% da etapa e deixa o resto para olhar o resultado
        let letras = gsap.utils.clamp(0, 1, (p * 4 - i) / 0.75) * linhas.reduce((s, x) => s + x.tamanho, 0);
        return linhas.map(({ l, tamanho }) => {
          const n = gsap.utils.clamp(0, tamanho, Math.floor(letras));
          letras -= tamanho;
          l.style.setProperty('--n', n);
          return n === tamanho;
        });
      });
      efeitos.forEach(([folha, linha, aplica]) => aplica(prontas[folha][linha]));
    };

    const passo = { p: 0 };
    desenhar(0);
    gsap.to(passo, {
      p: 1, ease: 'none', onUpdate: () => desenhar(passo.p),
      scrollTrigger: { trigger: obra, start: 'top 64px', end: 'bottom bottom', scrub: 0.5 },
    });

    return () => {
      obra.classList.remove('viva');
      navegador.classList.remove('estreito');
      pagina.className = 'pagina feita';
      obra.querySelectorAll('.falta').forEach((el) => el.classList.remove('falta'));
    };
  });

  document.fonts.ready.then(() => ScrollTrigger.refresh());
}
