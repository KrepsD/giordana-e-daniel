# Giordana e Daniel

Abra `index.html` no navegador. Clique em **Abrir envelope** e depois em **Tirar o convite**. As fotos do envelope foram alinhadas por homografia planar. A arte do cartão veio da primeira página do PDF de impressão, recortada até o contorno do convite. Depois da animação, **Ver detalhes** leva à cerimônia, ao dress code, à confirmação e aos presentes.

## Personalizar

- Edite `convite.js` para atualizar `pixChave` ou preencher `confirmacaoUrl` e `pixTitular`. Os botões de confirmação e cópia aparecem quando os respectivos dados são preenchidos. O dress code está no `index.html`.
- Data, horário, local e prazo de confirmação estão em `index.html` e foram transcritos do cartão. Se mudar algum desses dados, atualize também as imagens que contêm o texto.
- As cores ficam no início de `estilo.css`. As versões alinhadas usadas no site estão em `artes`.

## Publicar no GitHub Pages

1. Crie um repositório, por exemplo `casamento`. No GitHub Free, use um repositório público.
2. Extraia o ZIP e coloque os arquivos e a pasta `artes` na raiz do branch `main`. Inclua o arquivo `.nojekyll`.
3. Em **Settings → Pages → Build and deployment**, escolha **Deploy from a branch**. Selecione **main** e **/ (root)** e salve.
4. Depois do deploy, clique em **Visit site** e confira os dados antes de compartilhar. As imagens e os dados publicados ficam acessíveis publicamente.

[Documentação do GitHub Pages](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)
