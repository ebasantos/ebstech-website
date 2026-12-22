# Site da EBS (ebstech.app.br)

Vite sem framework + GSAP + Lenis + WebGL. Tudo que é imagem vira pontilhado branco no `<canvas>`.

- `npm install`, `npm run dev` (http://localhost:5232), `npm run build` (gera `dist/`).
- Publicar: `git push` na `master`. O GitHub Actions compila esta pasta e publica no Pages.
- Textos, cases e links: `index.html`. Frase digitada: `src/motion/prompt.js`. Cores: `src/styles/tokens.css`.
- Case novo: imagem em tons de cinza sobre preto em `public/img/t-nome.webp`, tamanho em `src/gl/imagens.json`, uma linha em `CONF` e o nome na lista de `dir` em `src/gl/world.js`, e o cartão no `index.html`.
- O símbolo da EBS em vetor está em `src/marca.js` e no `<symbol id="ebs">` do `index.html`.
