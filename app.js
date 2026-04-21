(function () {
  "use strict";

  const STORAGE_KEY = "animais_db_v1";
  const MODAL_SEGUNDOS = 15;
  const INTERVALO_RESUMO = 10; // a cada N animais
  const INTERVALO_PARABENS = 20; // a cada N acertos

  const el = {
    imagem: document.getElementById("imagem-animal"),
    fonte: document.getElementById("fonte-imagem"),
    form: document.getElementById("form-resposta"),
    resposta: document.getElementById("resposta"),
    feedback: document.getElementById("feedback"),
    btnPular: document.getElementById("btn-pular"),
    btnReiniciar: document.getElementById("btn-reiniciar"),
    acertos: document.getElementById("acertos"),
    tentativas: document.getElementById("tentativas"),
    taxa: document.getElementById("taxa"),
    animaisSessao: document.getElementById("animais-sessao"),
    historico: document.getElementById("historico"),
    timer: document.getElementById("timer"),
    modal: document.getElementById("modal"),
    modalBox: document.querySelector("#modal .modal-box"),
    modalTitulo: document.getElementById("modal-titulo"),
    modalSub: document.getElementById("modal-sub"),
    modalStats: document.getElementById("modal-stats"),
    modalSegundos: document.getElementById("modal-segundos"),
    modalFechar: document.getElementById("modal-fechar"),
  };

  let db = null;
  let SQL = null;
  let atual = null;
  let ordem = [];
  let indice = 0;
  let avancoAgendado = null; // setTimeout pendente para ir ao próximo animal

  // contadores da sessão atual
  const sessao = {
    animaisCompletos: 0, // incrementa por animal completado (acerto ou pular)
    acertos: 0, // incrementa por resposta correta
    tentativas: 0, // incrementa por cada submit
  };

  // ---------- utilidades ----------
  function normaliza(txt) {
    return (txt || "")
      .toString()
      .toLowerCase()
      .normalize("NFD")
      .replace(/[̀-ͯ]/g, "") // remove acentos
      .replace(/[^a-z0-9\s]/g, "")
      .trim();
  }

  function embaralha(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  function bytesToBase64(bytes) {
    let bin = "";
    const chunk = 0x8000;
    for (let i = 0; i < bytes.length; i += chunk) {
      bin += String.fromCharCode.apply(null, bytes.subarray(i, i + chunk));
    }
    return btoa(bin);
  }

  function base64ToBytes(b64) {
    const bin = atob(b64);
    const out = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) out[i] = bin.charCodeAt(i);
    return out;
  }

  // ---------- persistência com sql.js ----------
  async function initDb() {
    SQL = await initSqlJs({
      locateFile: (file) =>
        "https://cdn.jsdelivr.net/npm/sql.js@1.10.3/dist/" + file,
    });

    const salvo = localStorage.getItem(STORAGE_KEY);
    if (salvo) {
      try {
        db = new SQL.Database(base64ToBytes(salvo));
      } catch (e) {
        console.warn("Banco salvo corrompido; recriando.", e);
        db = new SQL.Database();
      }
    } else {
      db = new SQL.Database();
    }

    db.run(`
      CREATE TABLE IF NOT EXISTS tentativas (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        animal TEXT NOT NULL,
        resposta TEXT NOT NULL,
        acertou INTEGER NOT NULL,
        criado_em TEXT NOT NULL DEFAULT (datetime('now'))
      );
    `);
    persistirDb();
  }

  function persistirDb() {
    if (!db) return;
    const bytes = db.export();
    localStorage.setItem(STORAGE_KEY, bytesToBase64(bytes));
  }

  function registrarTentativa(animal, resposta, acertou) {
    db.run(
      "INSERT INTO tentativas (animal, resposta, acertou) VALUES (?, ?, ?)",
      [animal, resposta, acertou ? 1 : 0]
    );
    persistirDb();
  }

  function consultarEstatisticas() {
    const res = db.exec(
      "SELECT COUNT(*) AS total, COALESCE(SUM(acertou),0) AS acertos FROM tentativas"
    );
    if (!res.length) return { total: 0, acertos: 0 };
    const row = res[0].values[0];
    return { total: row[0] || 0, acertos: row[1] || 0 };
  }

  function consultarHistorico(limite) {
    const res = db.exec(
      "SELECT animal, resposta, acertou, criado_em FROM tentativas ORDER BY id DESC LIMIT " +
        Number(limite || 10)
    );
    if (!res.length) return [];
    return res[0].values.map((r) => ({
      animal: r[0],
      resposta: r[1],
      acertou: !!r[2],
      criado_em: r[3],
    }));
  }

  function limparHistorico() {
    db.run("DELETE FROM tentativas");
    persistirDb();
  }

  // ---------- timer ----------
  const cron = {
    acumuladoMs: 0, // tempo acumulado enquanto parado
    inicioMs: null, // Date.now() quando destravado; null = parado
    handle: null,
  };

  function iniciarTimer() {
    if (cron.inicioMs !== null) return;
    cron.inicioMs = Date.now();
    cron.handle = setInterval(atualizarDisplayTimer, 500);
    atualizarDisplayTimer();
  }

  function pausarTimer() {
    if (cron.inicioMs === null) return;
    cron.acumuladoMs += Date.now() - cron.inicioMs;
    cron.inicioMs = null;
    if (cron.handle) {
      clearInterval(cron.handle);
      cron.handle = null;
    }
    atualizarDisplayTimer();
  }

  function retomarTimer() {
    iniciarTimer();
  }

  function zerarTimer() {
    pausarTimer();
    cron.acumuladoMs = 0;
    atualizarDisplayTimer();
  }

  function tempoDecorridoMs() {
    return (
      cron.acumuladoMs + (cron.inicioMs === null ? 0 : Date.now() - cron.inicioMs)
    );
  }

  function formatarTempo(ms) {
    const s = Math.floor(ms / 1000);
    const mm = Math.floor(s / 60);
    const ss = s % 60;
    if (mm < 60) {
      return String(mm).padStart(2, "0") + ":" + String(ss).padStart(2, "0");
    }
    const hh = Math.floor(mm / 60);
    return (
      String(hh).padStart(2, "0") +
      ":" +
      String(mm % 60).padStart(2, "0") +
      ":" +
      String(ss).padStart(2, "0")
    );
  }

  function atualizarDisplayTimer() {
    el.timer.textContent = formatarTempo(tempoDecorridoMs());
  }

  // ---------- modal ----------
  let modalCountdown = null;
  let modalCloseHandler = null;

  function abrirModal(opcoes) {
    // cancela qualquer avanço pendente
    if (avancoAgendado) {
      clearTimeout(avancoAgendado);
      avancoAgendado = null;
    }

    pausarTimer();
    el.timer.classList.add("piscando");

    const eParabens = !!opcoes.parabens;
    el.modalBox.classList.toggle("parabens", eParabens);
    el.modalTitulo.textContent = eParabens ? "🎉 Parabéns!" : "Resumo parcial";
    el.modalSub.textContent = opcoes.subtitulo || "";

    const stats = consultarEstatisticas();
    const taxa =
      stats.total > 0 ? Math.round((stats.acertos / stats.total) * 100) : 0;

    el.modalStats.innerHTML = "";
    const linhas = [
      ["Acertos", stats.acertos],
      ["Tentativas", stats.total],
      ["Taxa de acerto", taxa + "%"],
      ["Tempo", formatarTempo(tempoDecorridoMs())],
    ];
    for (const [rotulo, valor] of linhas) {
      const dt = document.createElement("dt");
      dt.className = "rotulo-stat";
      dt.textContent = rotulo;
      const dd = document.createElement("dd");
      dd.className = "valor-stat";
      dd.textContent = valor;
      el.modalStats.appendChild(dt);
      el.modalStats.appendChild(dd);
    }

    let restantes = MODAL_SEGUNDOS;
    el.modalSegundos.textContent = restantes;
    el.modal.hidden = false;

    modalCountdown = setInterval(() => {
      restantes -= 1;
      if (restantes <= 0) {
        fecharModal();
      } else {
        el.modalSegundos.textContent = restantes;
      }
    }, 1000);

    modalCloseHandler = () => fecharModal();
    el.modalFechar.addEventListener("click", modalCloseHandler, { once: true });
  }

  function fecharModal() {
    if (modalCountdown) {
      clearInterval(modalCountdown);
      modalCountdown = null;
    }
    if (modalCloseHandler) {
      el.modalFechar.removeEventListener("click", modalCloseHandler);
      modalCloseHandler = null;
    }
    el.modal.hidden = true;
    el.modalBox.classList.remove("parabens");
    el.timer.classList.remove("piscando");
    retomarTimer();
    // vai para o próximo animal
    proximo();
  }

  function verificarModal() {
    // prioriza "parabéns" a cada INTERVALO_PARABENS acertos de sessão
    if (
      sessao.acertos > 0 &&
      sessao.acertos % INTERVALO_PARABENS === 0
    ) {
      abrirModal({
        parabens: true,
        subtitulo:
          "Você atingiu " +
          sessao.acertos +
          " acertos nesta sessão. Continue assim!",
      });
      return true;
    }
    if (
      sessao.animaisCompletos > 0 &&
      sessao.animaisCompletos % INTERVALO_RESUMO === 0
    ) {
      abrirModal({
        parabens: false,
        subtitulo:
          "Você completou " + sessao.animaisCompletos + " animais nesta sessão.",
      });
      return true;
    }
    return false;
  }

  // ---------- UI ----------
  function atualizarPlacar() {
    const { total, acertos } = consultarEstatisticas();
    el.acertos.textContent = acertos;
    el.tentativas.textContent = total;
    el.taxa.textContent =
      total > 0 ? Math.round((acertos / total) * 100) + "%" : "0%";
    el.animaisSessao.textContent = sessao.animaisCompletos;

    const hist = consultarHistorico(10);
    el.historico.innerHTML = "";
    for (const h of hist) {
      const li = document.createElement("li");
      const esq = document.createElement("span");
      esq.textContent = h.animal + " ← “" + h.resposta + "”";
      const dir = document.createElement("span");
      dir.textContent = h.acertou ? "✓" : "✗";
      dir.className = h.acertou ? "ok" : "erro";
      li.appendChild(esq);
      li.appendChild(dir);
      el.historico.appendChild(li);
    }
  }

  function mostrarAnimal(a) {
    atual = a;
    el.imagem.onerror = () => {
      setFeedback("Não foi possível carregar esta imagem. Pulando…", "aviso");
      agendarProximo(1200);
    };
    el.imagem.src = a.imagem;
    el.imagem.alt = "Imagem de um animal para identificar";
    el.fonte.innerHTML =
      'Fonte: <a href="' +
      a.fonteUrl +
      '" target="_blank" rel="noopener">' +
      a.fonte +
      "</a>";
    el.resposta.value = "";
    el.resposta.focus();
    el.feedback.textContent = "";
    el.feedback.className = "feedback";
  }

  function proximo() {
    if (indice >= ordem.length) {
      ordem = embaralha(window.ANIMALS);
      indice = 0;
    }
    mostrarAnimal(ordem[indice]);
    indice++;
  }

  function agendarProximo(delayMs) {
    if (avancoAgendado) clearTimeout(avancoAgendado);
    avancoAgendado = setTimeout(() => {
      avancoAgendado = null;
      proximo();
    }, delayMs);
  }

  function verificarResposta(resp) {
    const nRes = normaliza(resp);
    if (!nRes) return false;
    return atual.aliases.some((a) => normaliza(a) === nRes);
  }

  function setFeedback(texto, classe) {
    el.feedback.textContent = texto;
    el.feedback.className = "feedback " + (classe || "");
  }

  // ---------- handlers ----------
  el.form.addEventListener("submit", (ev) => {
    ev.preventDefault();
    if (!atual) return;
    // se modal está aberto, ignora submit
    if (!el.modal.hidden) return;

    const resp = el.resposta.value;
    const acertou = verificarResposta(resp);
    registrarTentativa(atual.nome, resp, acertou);
    sessao.tentativas += 1;

    if (acertou) {
      sessao.acertos += 1;
      sessao.animaisCompletos += 1;
      atualizarPlacar();
      setFeedback("✅ Isso mesmo! É um(a) " + atual.nome + ".", "ok");
      if (!verificarModal()) agendarProximo(1200);
    } else {
      atualizarPlacar();
      setFeedback("❌ Quase! Tente novamente.", "erro");
      el.resposta.select();
    }
  });

  el.btnPular.addEventListener("click", () => {
    if (!atual) return;
    if (!el.modal.hidden) return;

    setFeedback("A resposta era: " + atual.nome + ".", "aviso");
    registrarTentativa(atual.nome, "(pulou)", false);
    sessao.tentativas += 1;
    sessao.animaisCompletos += 1;
    atualizarPlacar();
    if (!verificarModal()) agendarProximo(1400);
  });

  el.btnReiniciar.addEventListener("click", () => {
    if (!confirm("Apagar todo o histórico e reiniciar?")) return;
    limparHistorico();
    sessao.animaisCompletos = 0;
    sessao.acertos = 0;
    sessao.tentativas = 0;
    zerarTimer();
    atualizarPlacar();
    ordem = embaralha(window.ANIMALS);
    indice = 0;
    proximo();
    iniciarTimer();
  });

  // ---------- boot ----------
  (async function boot() {
    try {
      await initDb();
      ordem = embaralha(window.ANIMALS);
      indice = 0;
      atualizarPlacar();
      atualizarDisplayTimer();
      proximo();
      iniciarTimer();
    } catch (e) {
      console.error(e);
      setFeedback("Erro ao inicializar o banco de dados local.", "erro");
    }
  })();
})();
