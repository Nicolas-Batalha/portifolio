# Portfólio de Nicolas Batalha

Página única em HTML, CSS e JavaScript, sem etapa de build. Para ver no computador, abra o `index.html`.

- `index.html`: todo o conteúdo
- `css/estilo.css`: visual (cores no `:root`; letra Gabarito)
- `js/amostra.js`: site de exemplo do topo (nomes, frases e serviços de cada ramo)
- `js/projetos.js`: janela do vídeo
- `js/rolagem.js`: portas que sobem nos projetos e o site que se monta nos passos (usa o GSAP, em `js/vendor/`)
- `clinica/`: site de demonstração da clínica fictícia Dente de Leão (usa o GSAP de `js/vendor/`; o WhatsApp do autor fica em `data-autor`)
- `js/orcamento.js`: soma o orçamento e escreve a mensagem do WhatsApp

Sobraram da versão anterior e não são mais usados: `assets/telas/` e `assets/icones/`. Os ícones são do Phosphor e do Simple Icons.

## Ligar o WhatsApp

No `index.html`, ponha o número com 55 e DDD em `data-whatsapp`, no `<body>`. Sem número, o botão abre o WhatsApp para a pessoa escolher o contato.

## Mudar os preços

No `index.html`, na seção `#orcamento`, cada opção tem o valor em dois lugares: em `data-preco` (usado na conta) e no `<b>` (mostrado na tela). Troque os dois. O preço antigo, riscado, fica em `data-antes` e no `<s>`; para tirar a promoção, apague os dois.

## Adicionar um projeto

1. Salve uma imagem de 918 × 468 em `assets/projetos/nome.webp`.
2. Salve um vídeo curto em `assets/videos/nome.mp4` (1120 × 700).
3. Copie um `<li class="projeto">` (com `medio` ou `maior` na classe, ele aparece maior) e troque a imagem, o `data-video`, o `data-link`, o `data-acao`, o nome e o texto.

Para marcar um projeto como em construção, ponha `<span class="obra">Em construção</span>` depois do `<h3>`.

O Convitô, o Ofertas que Valem e o Planejet saíram da página, mas as imagens e os vídeos continuam em `assets/`.

Os vídeos do Mercado Pro Clubs, do Painel de Gestão, do Mãos na Escola e do Juntinhos usam dados de exemplo.
