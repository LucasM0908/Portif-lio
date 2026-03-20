// TEXTO DIGITANDO
const texto = "Desenvolvedor criando coisas incríveis...";
let i = 0;

function digitar() {
  if (i < texto.length) {
    document.getElementById("typing").innerHTML += texto.charAt(i);
    i++;
    setTimeout(digitar, 50);
  }
}
digitar();


// SCROLL ANIMATION
const elementos = document.querySelectorAll(".hidden");

function revelar() {
  elementos.forEach(el => {
    const pos = el.getBoundingClientRect().top;
    const tela = window.innerHeight;

    if (pos < tela - 50) {
      el.classList.add("show");
    }
  });
}

// ativa no scroll
window.addEventListener("scroll", revelar);

// ativa quando carregar
window.addEventListener("load", revelar);


// CURSOR
const cursor = document.querySelector(".cursor");

document.addEventListener("mousemove", (e) => {
  cursor.style.left = e.clientX + "px";
  cursor.style.top = e.clientY + "px";
});


// MODO CLARO
function modo() {
  document.body.classList.toggle("light");
}


// EASTER EGG BOTÃO
document.getElementById("secretBtn").onclick = () => {
  alert("Você encontrou um segredo!");
};


// EASTER EGG TECLADO
let segredo = "";

document.addEventListener("keydown", (e) => {
  segredo += e.key;

  if (segredo.includes("rpg")) {
    alert("🎮 Modo RPG ativado!");
    document.body.style.background = "#120f1f";
  }
});


// EASTER EGG CLIQUE
let cliques = 0;

document.body.addEventListener("click", () => {
  cliques++;

  if (cliques === 5) {
    alert("🔥 Combo secreto desbloqueado!");
    document.body.style.filter = "hue-rotate(180deg)";
  }

  setTimeout(() => cliques = 0, 2000);
});