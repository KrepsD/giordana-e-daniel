const dados = {
  confirmacaoUrl: "",
  pixChave: "10408864931",
  pixTitular: ""
};

const arte = document.getElementById("arte");
const cartao = document.getElementById("cartao");
const abrir = document.getElementById("abrir");
const acao = document.getElementById("acao-convite");
const detalhes = document.getElementById("ver-detalhes");
const conteudo = document.getElementById("conteudo");
const estado = document.getElementById("estado");

function mostrarConvite(focar = false) {
  arte.dataset.step = "complete";
  cartao.alt = "Cartão de casamento de Giordana e Daniel, em terracota com ilustrações florais.";
  abrir.hidden = true;
  detalhes.hidden = false;
  conteudo.hidden = false;
  if (focar) {
    estado.textContent = "Convite aberto.";
    detalhes.focus({ preventScroll: true });
  }
}

if (!location.hash || location.hash === "#inicio") {
  abrir.hidden = false;
  detalhes.hidden = true;
  conteudo.hidden = true;
} else {
  mostrarConvite();
}

abrir.addEventListener("click", async () => {
  if (abrir.getAttribute("aria-disabled") === "true") return;
  const abrindoEnvelope = arte.dataset.step === "closed";
  const transicao = abrindoEnvelope ? "opening" : "extracting";
  abrir.setAttribute("aria-disabled", "true");
  arte.dataset.step = transicao;

  const animacoes = arte.querySelector(".frames").getAnimations({ subtree: true });
  await Promise.allSettled(animacoes.map(animacao => animacao.finished));
  if (arte.dataset.step !== transicao) return;

  abrir.removeAttribute("aria-disabled");
  if (abrindoEnvelope) {
    arte.dataset.step = "open";
    acao.textContent = "Tirar o convite";
    estado.textContent = "Envelope aberto. O convite ainda está dentro.";
  } else {
    mostrarConvite(true);
  }
});
window.addEventListener("hashchange", () => {
  if (location.hash && location.hash !== "#inicio" && conteudo.hidden) {
    mostrarConvite();
    document.getElementById(location.hash.slice(1))?.scrollIntoView();
  }
});

if (dados.confirmacaoUrl.trim()) {
  const rsvp = document.getElementById("rsvp-link");
  rsvp.href = dados.confirmacaoUrl.trim();
  rsvp.hidden = false;
}

if (dados.pixChave.trim()) {
  const chave = document.getElementById("chave");
  const titular = document.getElementById("titular");
  const copiar = document.getElementById("copiar");
  const status = document.getElementById("status-copia");
  chave.textContent = dados.pixChave.trim();
  titular.textContent = dados.pixTitular;
  titular.hidden = !dados.pixTitular.trim();
  copiar.hidden = false;
  copiar.addEventListener("click", async () => {
    status.textContent = "";
    try {
      await navigator.clipboard.writeText(chave.textContent);
      status.textContent = "Chave Pix copiada.";
    } catch {
      const intervalo = document.createRange();
      intervalo.selectNodeContents(chave);
      const selecao = window.getSelection();
      selecao.removeAllRanges();
      selecao.addRange(intervalo);
      if (document.execCommand("copy")) {
        selecao.removeAllRanges();
        status.textContent = "Chave Pix copiada.";
      } else {
        status.textContent = "Chave selecionada. Use o comando de copiar do seu dispositivo.";
      }
    }
  });
}
