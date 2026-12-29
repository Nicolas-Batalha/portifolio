# Portfólio de Nicolas Batalha

Página única em HTML, CSS e JavaScript, sem etapa de build. Para ver no computador, abra o `index.html`.

- `index.html`: todo o conteúdo
- `css/estilo.css`: visual (cores no `:root`; letras Exo e Orbitron)
- `js/projetos.js`: fila de projetos, janela do vídeo, menu do celular e pausa do giro
- `js/contato.js`: formulário que abre o WhatsApp
- `js/rolagem.js`: movimento do código no fundo (usa o GSAP, em `js/vendor/`)

As telas que giram na abertura ficam em `assets/hero/` (600 × 1298), e o fundo é `assets/hero/codigo.webp`.

## Ligar o WhatsApp

No `index.html`, ponha o número com 55 e DDD em `data-whatsapp` do formulário `#pedido`. Ele aparece sozinho.

## Adicionar um projeto

1. Salve uma imagem quadrada de 720 × 720 em `assets/projetos/nome.webp`.
2. Salve um vídeo curto em `assets/videos/nome.mp4` (1120 × 700).
3. Copie um `<li class="projeto">` e troque a imagem, o `data-video`, o nome, o texto e o link.

Os vídeos do Painel de Gestão, do Mãos na Escola, do Juntinhos e do Planejet usam dados de exemplo.
