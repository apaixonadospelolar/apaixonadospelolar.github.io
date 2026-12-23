# Contexto técnico do projeto

Para quem chega agora no projeto. Situação em 22/12/2026, a partir do código e dos commits. Para o passo a passo do dia a dia, veja o [README](README.md).

## O que é

Vitrine "link na bio" de achadinhos para casa, sem estoque nem checkout.

1. A pessoa vê um post com um código (ex.: JD02).
2. Abre a página e busca pelo código ou pelo nome.
3. Clica e compra na loja (Shopee ou Mercado Livre) por um link de afiliado.

## Como foi construído

| Data | O que mudou | Commits |
|---|---|---|
| 11/12/2026 | Primeira versão, com 10 produtos de exemplo, e os dois documentos de estratégia | `250341d` a `c282d30` |
| 11/12/2026 | Primeiros produtos reais, galeria de fotos e botão "Enviar sugestão" | `95ba50c`, `9f0fc51` |
| 11/12/2026 | Endereço novo: de `dupladiha-maker.github.io/apaixonados-pelo-lar` para `apaixonadospelolar.github.io` | `0e1d9fc` |
| 11/12/2026 | Mais produtos e ajustes da página | `7493311` a `046581a` |
| 15 a 21/12/2026 | Produtos novos, correções de preços e links | `4b2144d` a `83c1f95` |
| 22/12/2026 | Botão do WhatsApp e 10 produtos do Mercado Livre | `8160dee` a `1f559a6` |

Vários commits se chamam "Add files via upload", porque foram enviados pelo site do GitHub. Para ver o que mudou em um deles, use `git show <commit>`.

## Arquitetura

HTML, CSS e JavaScript puros. Não há framework, build, dependências para instalar, backend ou banco de dados. A hospedagem é o GitHub Pages.

| Arquivo | Função |
|---|---|
| `index.html` | Visual (CSS) e toda a lógica (JavaScript) |
| `produtos.js` | `window.PRODUTOS` (lista) e `window.CONTATO` (formulário e Instagram) |
| `fotos/` | Imagens dos produtos |
| `logo.png` | Logo do perfil |
| `docs/` | Manual de operação e estudo das regras das plataformas |

O único recurso externo do visual são as fontes Lora e Nunito, do Google Fonts.

### Como a página funciona

- **Montagem:** o script lê `window.PRODUTOS` e gera o destaque, os filtros e os cards.
- **Destaque ("Achado do dia"):** é o primeiro produto com `f:1`. Se nenhum tiver, é o primeiro da lista.
- **Categorias:** surgem do campo `c`. Uma categoria nova cria um filtro sozinha.
- **Lojas:** são fixas na constante `STORES` do `index.html` (`shopee`, `ml`, `amazon`).
- **Busca:** ignora acentos e maiúsculas, e procura em código, nome, descrição e categoria.
- **Link direto:** `/#JD02` abre a página já filtrada pelo código.
- **Galeria:** um toque na foto alterna entre `img` e as fotos de `mais`.
- **Sem foto:** aparece uma ilustração SVG, escolhida por `ic` com fundo `col`. O valor de `ic` precisa existir em `ICON`, no `index.html`.
- **Sugestões:** vão por `fetch` para um Formulário Google. Os campos estão em `CONTATO.campos`; se o formulário for refeito, atualize os códigos `entry.…`.

Os campos de cada produto estão explicados no topo do `produtos.js`.

## Como testar antes de publicar

Abra o `index.html` no navegador e confira:

- o número de cards e as fotos;
- a busca pelo código do produto novo;
- o botão da loja, que deve abrir o produto certo.

## Cuidados

- **Códigos:** `id` e `k` não podem se repetir. Um código é para sempre do mesmo produto (veja o manual, parte 6.2).
- **Ordem de envio:** mande as fotos antes do `produtos.js`, para a página não ficar com imagem quebrada.
- **Edição por mais de uma pessoa:** baixe a versão atual antes de editar. Enviar um arquivo antigo pelo site do GitHub apaga as mudanças dos outros.
- **Preços:** são digitados à mão. A data da última conferência fica em um comentário no `produtos.js`.
- **Links do Mercado Livre (`meli.la`):** só na página e nas redes cadastradas, como diz o comentário no `produtos.js`.
- **Nomes de fotos:** `cz01.jpg` é do produto CZ05 e `cz02.jpg` é do CZ06. As fotos de CZ01 e CZ02 são `cz01-panelas.jpg` e `cz02-garrafa.jpg`.

## Limitações conhecidas

- O filtro Amazon aparece, mas ainda não há produtos dessa loja.
- "Maior desconto" não muda a ordem, porque nenhum produto tem preço antigo (`o`). Preencha só se o preço for real.
- O envio de sugestões usa `no-cors`: a página mostra "Recebido!" mesmo que o Google recuse a resposta. Só falhas de rede são percebidas.
- `fotos/lp01.jpg` e `fotos/lp01-antes.jpg` não são usadas pela página.
