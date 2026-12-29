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

    return () => {
      pedido.removeEventListener('input', pular);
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
