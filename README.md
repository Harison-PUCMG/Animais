# Que item é esse?

Atividade educativa single-page com **três temas** — Animais, Produtos do dia
a dia e Frutas — em que o aluno observa uma imagem e digita o nome do item. O
aluno escolhe o tema na barra superior e o sistema mantém o foco em apenas um
assunto por vez (sem misturar). A interface é totalmente em português e inclui
acessibilidade em Libras por meio do widget **VLibras**.

Feito para ser publicado no **GitHub Pages** — não há backend, build step nem
dependências locais para instalar. Basta servir a pasta por HTTP (ou abrir via
Pages) e o jogo funciona.

## Recursos

- **Três temas selecionáveis** (Animais / Produtos do dia a dia / Frutas) em
  uma barra de abas no topo. O tema escolhido fica salvo localmente e é
  restaurado no próximo acesso. Trocar de tema reinicia a sessão atual mas
  preserva o histórico de cada tema separadamente.
- **150 itens validados** no total: 50 animais, 50 produtos típicos de
  mercado/casa (detergente, pão, creme dental, vassoura, sabonete, shampoo,
  arroz, feijão, café, leite, ovo, manteiga, sabão em pó, pilha, lâmpada,
  martelo etc.) e 50 frutas (maçã, banana, manga, açaí, jabuticaba, pitanga,
  graviola, cupuaçu etc.). Todas as imagens vêm do
  [Wikimedia Commons](https://commons.wikimedia.org/) através do endpoint
  oficial `Special:FilePath`.
- **Correção flexível**: normalização Unicode + lista de sinônimos para aceitar
  variações regionais (ex.: "tangerina/mexerica/bergamota/poncã",
  "siriguela/seriguela/ciriguela", "limão/limao", "água sanitária/alvejante").
- **Placar por tema**: acertos, tentativas, taxa de acerto, itens concluídos
  na sessão e histórico das últimas respostas — tudo filtrado pelo tema atual.
- **Cronômetro** no topo da página, que pausa durante os modais de resumo.
- **Modal de resumo parcial** a cada 10 itens concluídos (15 s, com o timer
  piscando em vermelho).
- **Modal de "Parabéns!"** a cada 20 acertos, com destaque visual (tem
  prioridade sobre o modal de resumo).
- **Persistência local via SQLite** (sql.js / WebAssembly). Cada tentativa é
  gravada em uma tabela SQL com o tema, e o banco é serializado em base64 no
  `localStorage`. Bancos antigos (sem a coluna `tema`) recebem migração
  automática (`ALTER TABLE ... ADD COLUMN tema`).
- **Acessibilidade**: `aria-live` na área do jogo, `role="dialog"` /
  `aria-modal` nos modais, `role="tablist"` no seletor de tema, rótulos em
  todos os campos e integração com VLibras.

## Executando localmente

O VLibras e o sql.js exigem contexto HTTP (não funcionam bem via `file://`).
Qualquer servidor estático resolve; por exemplo:

```bash
# Python 3
python -m http.server 8080
```

Depois acesse <http://localhost:8080>.

## Estrutura

| Arquivo            | Função                                                                 |
| ------------------ | ---------------------------------------------------------------------- |
| `index.html`       | Marcação da página, embed do VLibras, seletor de tema, modal e placar. |
| `style.css`        | Estilos, grid responsivo, animações (`piscar`, `fadeIn`, `popIn`).     |
| `app.js`           | Lógica do jogo, troca de tema, cronômetro, modais e SQLite.            |
| `dataset-utils.js` | Helpers `wmImage` / `wmPage` / `prepararDataset` (compartilhados).     |
| `animals.js`       | Lista dos 50 animais (`window.ANIMALS`).                               |
| `products.js`      | Lista dos 50 produtos do dia a dia (`window.PRODUTOS`).                |
| `fruits.js`        | Lista das 50 frutas (`window.FRUTAS`).                                 |
| `favicon.svg`      | Ícone vetorial da página (patinha + interrogação).                     |

Cada item dos datasets tem o mesmo formato:

```js
{
  nome: "maçã",
  aliases: ["maca", "maçã", "apple", ...],
  arquivo: "Red_Apple.jpg",   // nome do arquivo no Wikimedia Commons
  fonte: "Wikimedia Commons — ver página do arquivo",
  // injetados por prepararDataset:
  tema: "frutas",
  imagem: "https://commons.wikimedia.org/wiki/Special:FilePath/Red_Apple.jpg?width=640",
  fonteUrl: "https://commons.wikimedia.org/wiki/File:Red_Apple.jpg"
}
```

Todos os 150 nomes de arquivo foram validados via `Special:FilePath` (HEAD
request, status 200/301).

## Créditos

- Imagens: [Wikimedia Commons](https://commons.wikimedia.org/) — licenças
  individuais indicadas na coluna "fonte" de cada item (link direto para a
  página do arquivo no Commons).
- Libras: [VLibras](https://vlibras.gov.br/) — widget oficial do Governo
  Federal do Brasil.
- SQLite no navegador: [sql.js](https://sql.js.org/).

## Geração assistida por IA

Este aplicativo foi gerado com o auxílio do **Anthropic Claude Opus 4.6** via
**Claude Code**, com expansão posterior pelo **Claude Opus 4.7** para
incorporar os temas de produtos e frutas. A curadoria das listas, a revisão
das fontes das imagens, os testes manuais e o ajuste final ficaram a cargo
dos autores da atividade.

## Licença

Uso educativo — PUC Minas campus Poços de Caldas / Extensão na Ciência da Computação. Sinta-se à vontade para adaptar para outras
turmas ou temas mantendo os créditos acima.
