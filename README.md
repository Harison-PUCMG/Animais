# Que animal é esse?

Atividade educativa single-page em que o aluno observa uma imagem e digita o
nome do animal. A interface é totalmente em português e inclui acessibilidade
em Libras por meio do widget **VLibras**.

Feito para ser publicado no **GitHub Pages** — não há backend, build step nem
dependências locais para instalar. Basta servir a pasta por HTTP (ou abrir via
Pages) e o jogo funciona.

## Recursos

- **50 animais** com imagens do [Wikimedia Commons](https://commons.wikimedia.org/)
  (endpoint oficial `Special:FilePath`, que redireciona para a imagem real).
  Cada animal exibe a fonte da imagem de forma discreta, com link para a página
  do arquivo no Commons.
- **Correção flexível**: normalização Unicode + lista de sinônimos para aceitar
  variações como "onça pintada", "onca-pintada", "onca" etc.
- **Placar da sessão**: acertos, tentativas, taxa de acerto, animais concluídos
  e histórico das últimas respostas.
- **Cronômetro** no topo da página, que pausa durante os modais de resumo.
- **Modal de resumo parcial** a cada 10 animais concluídos (15 s, com o timer
  piscando em vermelho).
- **Modal de "Parabéns!"** a cada 20 acertos, com destaque visual (tem
  prioridade sobre o modal de resumo).
- **Persistência local via SQLite** (sql.js / WebAssembly). Todas as tentativas
  são gravadas em uma tabela SQL, e o banco é serializado em base64 no
  `localStorage`. Não há outras formas de armazenamento.
- **Acessibilidade**: `aria-live` na área do jogo, `role="dialog"` /
  `aria-modal` nos modais, rótulos em todos os campos e integração com VLibras.

## Executando localmente

O VLibras e o sql.js exigem contexto HTTP (não funcionam bem via `file://`).
Qualquer servidor estático resolve; por exemplo:

```bash
# Python 3
python -m http.server 8080
```

Depois acesse <http://localhost:8080>.


## Estrutura

| Arquivo        | Função                                                                 |
| -------------- | ---------------------------------------------------------------------- |
| `index.html`   | Marcação da página, embed do VLibras e do sql.js, modal e placar.      |
| `style.css`    | Estilos, grid responsivo, animações (`piscar`, `fadeIn`, `popIn`).     |
| `app.js`       | Lógica do jogo, cronômetro, modais e persistência via SQLite.          |
| `animals.js`   | Lista dos 50 animais com `nome`, `aliases`, `arquivo` e `fonte`.       |
| `favicon.svg`  | Ícone vetorial da página (patinha + interrogação).                     |

## Créditos

- Imagens: [Wikimedia Commons](https://commons.wikimedia.org/) — licenças
  individuais indicadas na coluna "fonte" de cada animal.
- Libras: [VLibras](https://vlibras.gov.br/) — widget oficial do Governo
  Federal do Brasil.
- SQLite no navegador: [sql.js](https://sql.js.org/).

## Geração assistida por IA

Este aplicativo foi gerado com o auxílio do **Anthropic Claude Opus 4.6** via
**Claude Code**. A curadoria dos animais, a revisão das fontes das imagens, os
testes manuais e o ajuste final ficaram a cargo dos autores da atividade.

## Licença

Uso educativo — PUC Minas campus Poços de Caldas / Extensão na Ciência da Computação. Sinta-se à vontade para adaptar para outras
turmas ou temas mantendo os créditos acima.
