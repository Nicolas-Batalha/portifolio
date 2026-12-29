# Portfólio de Nicolas Batalha

Página única em HTML, CSS e JavaScript, sem etapa de build. Para ver no computador, abra o `index.html`.

- `index.html`: todo o conteúdo
- `css/estilo.css`: visual (cores no `:root`; letras Asap, Inconsolata e Maven Pro)
- `js/projetos.js`: janela do vídeo e pausa do giro
- `js/orcamento.js`: soma o orçamento e escreve a mensagem do WhatsApp
- `js/rolagem.js`: a cena "Do código ao site no ar", o menu e os traços do fundo (usa o GSAP, em `js/vendor/`)
- `js/divisao.js`: a conta do Juntinhos que funciona na página
- `robots.txt` e `sitemap.xml`: ajudam o Google a encontrar a página

As telas que giram na abertura ficam em `assets/telas/` (800 × 500). Os ícones são do Phosphor e do Simple Icons.

## Ligar o WhatsApp

No `index.html`, ponha o número com 55 e DDD em `data-whatsapp`, no `<body>`. Sem número, o botão abre o WhatsApp para a pessoa escolher o contato.

## Mudar os preços

No `index.html`, na seção `#orcamento`, cada opção tem o valor em dois lugares: em `data-preco` (usado na conta) e no `<b>` (mostrado na tela). Troque os dois. Os preços também aparecem na seção `#duvidas` e no bloco `application/ld+json`, no `<head>`, que o Google lê: mude lá também. O preço antigo, riscado, fica em `data-antes` e no `<s>`; para tirar a promoção, apague os dois.

## Adicionar um projeto

1. Salve uma imagem de 918 × 468 em `assets/projetos/nome.webp`.
2. Salve um vídeo curto em `assets/videos/nome.mp4` (1120 × 700).
3. Copie um `<li class="projeto">` e troque a imagem, o `data-video`, o `data-link`, o `data-acao`, o nome e o texto.

Os vídeos do Mercado Pro Clubs, do Painel de Gestão, do Mãos na Escola, do Juntinhos e do Planejet usam dados de exemplo.

## Trocar de endereço

Se o site ganhar um domínio próprio, troque `https://portifolio-eight-orcin.vercel.app/` no `<head>` do `index.html`, no `robots.txt` e no `sitemap.xml`.
