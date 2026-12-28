# Portfólio de Nicolas Batalha

Página única em HTML, CSS e JavaScript, sem etapa de build. Para ver no computador, abra o `index.html`.

- `index.html`: todo o conteúdo
- `css/estilo.css`: identidade visual (cores e letras ficam no `:root`)
- `js/editor.js`: abas do editor da abertura
- `js/rolagem.js`: as cartas do Galerê, que se abrem com a rolagem (usa o GSAP, em `js/vendor/`)
- `assets/projetos/`: um desenho por projeto (o do Galerê fica dentro do `index.html`, para poder se mexer)

## Adicionar um projeto

1. Salve um desenho de 400 × 240 em `assets/projetos/`.
2. Copie um `<li class="projeto">` no `index.html` e troque imagem, nome, texto e link.
3. Inclua o nome na aba `projetos.ts`, no mesmo arquivo.
