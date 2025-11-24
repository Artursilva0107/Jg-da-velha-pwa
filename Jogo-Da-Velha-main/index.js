// registrar o service worker
if ("serviceWorker" in navigator) {
  navigator.serviceWorker.register("./sw.js");
}

// JOGO DA VELHA
const tab = document.querySelectorAll(".tab div");
let jogador = "X";
let jogoAtivo = true;

function checarVitoria() {
  const c = [...tab].map(d => d.textContent);

  const combinacoes = [
    [0,1,2], [3,4,5], [6,7,8], // linhas
    [0,3,6], [1,4,7], [2,5,8], // colunas
    [0,4,8], [2,4,6]           // diagonais
  ];

  for (let combo of combinacoes) {
    const [a,b,c2] = combo;
    if (c[a] && c[a] === c[b] && c[a] === c[c2]) {
      alert(`Jogador ${c[a]} venceu!`);
      jogoAtivo = false;
      return;
    }
  }

  // empate
  if (c.every(x => x)) {
    alert("Empate!");
    jogoAtivo = false;
  }
}

tab.forEach(casa => {
  casa.addEventListener("click", () => {
    if (!jogoAtivo) return;
    if (casa.textContent !== "") return;

    casa.textContent = jogador;

    checarVitoria();

    jogador = jogador === "X" ? "O" : "X";
  });
});
