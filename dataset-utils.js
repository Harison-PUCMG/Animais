// Helpers compartilhados pelos arquivos de dados (animals.js, products.js, fruits.js).
// Usamos o endpoint Special:FilePath do Wikimedia Commons, que aceita apenas o
// nome do arquivo e redireciona para a URL real da imagem (com ?width= para
// gerar miniatura). Assim não dependemos de adivinhar o prefixo MD5 em
// upload.wikimedia.org. fonteUrl aponta para a página da imagem no Commons.

(function () {
  "use strict";

  window.wmImage = function (filename, width) {
    var w = width || 640;
    return (
      "https://commons.wikimedia.org/wiki/Special:FilePath/" +
      encodeURIComponent(filename) +
      "?width=" +
      w
    );
  };

  window.wmPage = function (filename) {
    return (
      "https://commons.wikimedia.org/wiki/File:" + encodeURIComponent(filename)
    );
  };

  // Aplica wmImage/wmPage e injeta o tema em todos os itens de um dataset.
  window.prepararDataset = function (lista, tema) {
    return lista.map(function (item) {
      return Object.assign({}, item, {
        tema: tema,
        imagem: window.wmImage(item.arquivo, 640),
        fonteUrl: window.wmPage(item.arquivo),
      });
    });
  };
})();
