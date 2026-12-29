# Portfólio de Nicolas Batalha

Página única em HTML, CSS e JavaScript, sem etapa de build. Para ver no computador, abra o `index.html`.

- `index.html`: todo o conteúdo
- `css/estilo.css`: visual (cores no `:root`; letra Gabarito)
- `js/amostra.js`: site de exemplo do topo (nomes, frases e serviços de cada ramo)
- `js/filme.js`: vídeo em 3D do topo (toca sozinho, tem botão de pausa)
- `assets/3d/`: esse vídeo, feito no Blender, com 6 s que se repetem sem emenda; `topo` é o largo e `topo-celular` é o em pé. O site de exemplo é HTML por cima dele, encaixado na janela pela classe `.site`
- `js/projetos.js`: janela do vídeo
- `js/rolagem.js`: portas que sobem nos projetos, o site que se monta nos passos e os desenhos em 2D do orçamento, das dúvidas e da lojinha do final (usa o GSAP, em `js/vendor/`). Nos desenhos, `data-a` diz como cada peça entra e `data-o`, a ordem; o letreiro da lojinha leva o nome digitado no topo
- `clinica/`: site de demonstração da clínica fictícia Dente de Leão (usa o GSAP de `js/vendor/`; o WhatsApp do autor fica em `data-autor`)
  - visual inspirado na segunda referência enviada (modelo de clínica em azul, com círculo no topo e galeria); a versão anterior, em mosaico, está no commit `585c74a`; a versão com foto no topo e bolhas, no commit `4942d6a`; o dente girando na rolagem, no commit `e5accd8`; com objetos 3D na página toda, no commit `7c19a28`
  - identidade: títulos em Unbounded, textos em Onest, logo do dente com a flor; resumo em `clinica/marca.html`
  - desenhos em 2D dentro do `index.html`: cada peça tem `data-a` (como entra) e `data-o` (a ordem), e o `clinica.js` monta na rolagem
  - `clinica/3d/`: só para o topo e a página da marca, renderizado no Blender; `topo.mp4` é o vídeo do topo (8 s, repete sem emenda, toca sozinho e tem botão de pausa) e `topo.webp` é a imagem parada dele
  - fotos gratuitas do Unsplash (`https://images.unsplash.com/photo-<código>`): dentista `1594824476967-48c8b964273f` (cortada acima do nome bordado no uniforme), clinica-1 `1629909615184-74f495363b67`, clinica-2 `1629909613654-28e377c37b09`, clinica-3 `1643660526741-094639fbe53a`, clinica-4 `1609207825181-52d3214556dd`, clinica-5 `1445527815219-ecbfec67492e`
- `js/orcamento.js`: soma o orçamento e escreve a mensagem do WhatsApp

Sobraram da versão anterior e não são mais usados: `assets/telas/` e `assets/icones/`. Os ícones são do Phosphor e do Simple Icons.

A versão do portfólio sem 3D está no commit `3bab433`.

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
