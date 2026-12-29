// Movimento ligado à rolagem. Sem GSAP ou com "reduzir movimento", a página aparece pronta.
if (window.gsap && window.ScrollTrigger) {
  gsap.registerPlugin(ScrollTrigger);
  ScrollTrigger.config({ ignoreMobileResize: true });
  const mm = gsap.matchMedia();

  const porPorta = (dentro) => {
    const porta = document.createElement('div');
    porta.className = 'porta';
    dentro.append(porta);
    return porta;
  };

  // desenhos em 2D: cada peça entra de um jeito (data-a) e na sua vez (data-o)
  const entradas = {
    risca: { strokeDashoffset: 1, autoAlpha: 0 },
    enche: { scaleY: 0, transformOrigin: '50% 100%' },
    abre: { scaleY: 7, transformOrigin: '50% 0%' },
    cresce: { scale: 0, transformOrigin: '50% 50%' },
    sobe: { y: 60, autoAlpha: 0 },
    desce: { y: -60, autoAlpha: 0 },
    esq: { x: 80, autoAlpha: 0 },
    dir: { x: -80, autoAlpha: 0 },
  };
  const montar = (desenho, opcoes) => {
    const linha = gsap.timeline({ defaults: { duration: 1, ease: 'power2.out' }, ...opcoes });
    desenho.querySelectorAll('[data-a]').forEach((peca) => {
      if (peca.dataset.a === 'risca') gsap.set(peca, { strokeDasharray: '1 1' });
      linha.from(peca, entradas[peca.dataset.a], Number(peca.dataset.o));
    });
    return linha;
  };
  const rola = (trigger, start, end) => ({ trigger, start, end, scrub: 0.6 });

  mm.add('(prefers-reduced-motion: no-preference)', () => {
    // topo: a porta do site de exemplo abre uma vez, ao carregar
    const entrada = porPorta(document.querySelector('.amostra .mini'));
    gsap.to(entrada, { yPercent: -101, duration: 1.1, delay: 0.25, ease: 'power3.inOut' });

    // projetos: cada porta sobe junto com a rolagem
    const portas = [...document.querySelectorAll('.capa')].map((capa) => {
      const porta = porPorta(capa);
      gsap.to(porta, {
        yPercent: -101,
        ease: 'none',
        scrollTrigger: { trigger: capa, start: 'top 88%', end: 'top 42%', scrub: 0.4 },
      });
      return porta;
    });

    // orçamento: o total dá um pulo quando muda
    const total = document.querySelector('#total');
    let valor = total.textContent;
    const pular = () => {
      if (total.textContent === valor) return;
      valor = total.textContent;
      gsap.fromTo(total, { scale: 1.14 }, { scale: 1, duration: 0.45, ease: 'back.out(3)', transformOrigin: '100% 60%', overwrite: true });
    };
    const pedido = document.querySelector('#pedido');
    pedido.addEventListener('input', pular);

    // orçamento: o desenho do projeto escolhido se monta na rolagem e de novo a cada troca
    const tipo = document.querySelector('.tipo');
    let desenhando = montar(tipo.querySelector('.desenho:not([hidden])'), { scrollTrigger: rola(tipo, 'top 88%', 'top 38%') });
    const trocar = (e) => {
      if (e.target.name !== 'tipo') return;
      desenhando.scrollTrigger?.kill();
      desenhando.progress(1).kill();
      desenhando = montar(tipo.querySelector('.desenho:not([hidden])')).timeScale(3.5);
    };
    pedido.addEventListener('change', trocar);

    // dúvidas: a conversa aparece e as linhas se traçam
    const conversa = document.querySelector('.conversa');
    montar(conversa, { scrollTrigger: rola(conversa, 'top 90%', 'top 38%') });
    gsap.utils.toArray('.duvidas details').forEach((duvida) => {
      gsap.fromTo(duvida, { '--traco': 0 }, { '--traco': 1, ease: 'none', scrollTrigger: rola(duvida, 'top 96%', 'top 62%') });
    });

    // final: a lojinha se constrói e abre a porta
    const lojinha = document.querySelector('.lojinha');
    montar(lojinha, { scrollTrigger: rola(lojinha, 'top 92%', 'bottom bottom') });

    return () => {
      pedido.removeEventListener('input', pular);
      pedido.removeEventListener('change', trocar);
      [entrada, ...portas].forEach((porta) => porta.remove());
    };
  });

  // passos: a seção fica parada enquanto o site se monta
  mm.add('(prefers-reduced-motion: no-preference) and (min-height: 600px)', () => {
    const secao = document.querySelector('.passos');
    const itens = secao.querySelectorAll('ol > li');
    const q = gsap.utils.selector(secao);
    let atual = -1;
    const marcar = (n) => {
      if (n === atual) return;
      atual = n;
      itens.forEach((item, i) => item.classList.toggle('atual', i === n));
    };
    secao.classList.add('anda');
    marcar(0);

    // cada passo ocupa 1 unidade da linha do tempo
    const linha = gsap.timeline({
      defaults: { ease: 'none' },
      scrollTrigger: { trigger: secao, start: 'top top', end: 'bottom bottom', scrub: 0.5 },
      onUpdate() { marcar(Math.min(3, Math.floor(this.time() + 0.05))); },
    });
    linha
      // 1. conversa
      .from(q('.papo p:nth-child(2)'), { autoAlpha: 0, scale: 0.8, transformOrigin: '100% 0', duration: 0.2 }, 0.15)
      .from(q('.papo p:nth-child(3)'), { autoAlpha: 0, scale: 0.8, transformOrigin: '0 0', duration: 0.2 }, 0.45)
      // 2. desenho
      .to(q('.papo'), { autoAlpha: 0, yPercent: -12, duration: 0.2 }, 0.9)
      .from(q('.palco > .navegador'), { autoAlpha: 0, yPercent: 12, duration: 0.25 }, 0.95)
      .from(q('.rascunho i'), { scaleX: 0, transformOrigin: '0 50%', duration: 0.16, stagger: 0.07 }, 1.15)
      // 3. construção
      .fromTo(q('.obra-site .mini'), { clipPath: 'inset(0% 100% 0% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 0.75 }, 2)
      // 4. no ar
      .fromTo(q('.barra span'), { clipPath: 'inset(0% 100% 0% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 0.3 }, 2.95)
      .from(q('.celular'), { autoAlpha: 0, yPercent: 45, duration: 0.3 }, 3.1)
      .from(q('.no-ar'), { autoAlpha: 0, scale: 0.4, duration: 0.18 }, 3.35)
      .to({}, { duration: 0.47 });

    return () => {
      secao.classList.remove('anda');
      itens.forEach((item) => item.classList.remove('atual'));
    };
  });
}
