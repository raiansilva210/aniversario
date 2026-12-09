
const fotos = document.querySelectorAll(".slide");
const anterior = document.getElementById("anterior");
const proximo = document.getElementById("proximo");
const indicadores = document.getElementById("indicadores");

let atual = 0;
let intervalo;

// Criar indicadores das 7 fotos

fotos.forEach((foto, index) => {
  const botao = document.createElement("button");

  botao.setAttribute("aria-label", `Mostrar foto ${index + 1}`);

  botao.addEventListener("click", () => {
    mostrarFoto(index);
    reiniciarCarrossel();
  });

  indicadores.appendChild(botao);
});

const botoes = indicadores.querySelectorAll("button");

// Mostrar foto selecionada

function mostrarFoto(index) {
  fotos[atual].classList.remove("ativo");
  botoes[atual].classList.remove("ativo");

  atual = (index + fotos.length) % fotos.length;

  fotos[atual].classList.add("ativo");
  botoes[atual].classList.add("ativo");
}

// Próxima foto

function avancar() {
  mostrarFoto(atual + 1);
}

// Foto anterior

function voltar() {
  mostrarFoto(atual - 1);
}

proximo.addEventListener("click", () => {
  avancar();
  reiniciarCarrossel();
});

anterior.addEventListener("click", () => {
  voltar();
  reiniciarCarrossel();
});

// Iniciar carrossel automático

function iniciarCarrossel() {
  intervalo = setInterval(avancar, 4000);
}

function reiniciarCarrossel() {
  clearInterval(intervalo);
  iniciarCarrossel();
}

mostrarFoto(0);
iniciarCarrossel();

// MÚSICA DE FUNDO

const musica = document.getElementById("musica");
const botaoMusica = document.getElementById("botaoMusica");

botaoMusica.addEventListener("click", async () => {
  if (musica.paused) {
    try {
      await musica.play();
      botaoMusica.textContent = "⏸ Pausar música";
    } catch (erro) {
      botaoMusica.textContent = "Não foi possível tocar";
    }
  } else {
    musica.pause();
    botaoMusica.textContent = "🎵 Tocar música";
  }
});

// CORAÇÕES ANIMADOS

const areaCoracoes = document.getElementById("coracoes");

function criarCoracao() {
  const coracao = document.createElement("span");

  coracao.className = "coracao";
  coracao.textContent = "❤";

  coracao.style.left = Math.random() * 100 + "%";
  coracao.style.fontSize = (15 + Math.random() * 20) + "px";
  coracao.style.animationDuration = (5 + Math.random() * 5) + "s";

  areaCoracoes.appendChild(coracao);

  setTimeout(() => {
    coracao.remove();
  }, 10000);
}

setInterval(criarCoracao, 500);
