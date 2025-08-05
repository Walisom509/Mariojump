const hinata = document.getElementById("hinata");
const gato = document.querySelector(".gato");
const passaro = document.querySelector(".passaro");
const gameOverDiv = document.getElementById("gameOver");
const contadorEl = document.getElementById("contador");
const pontosEl = document.getElementById("pontos");

let pulos = 0;
let pontos = 0;
let recorde = localStorage.getItem("recorde") || 0;
let jogoAtivo = true;
let imune = false;

const jump = () => {
    if (!jogoAtivo) return;

    hinata.classList.add("pular");
    pulos++;
    contadorEl.textContent = `Pulos: ${pulos}`;
    
    setTimeout(() => {
        hinata.classList.remove("pular");
    }, 700);
};

document.addEventListener("keydown", jump);

const pontosLoop = setInterval(() => {
    if (!jogoAtivo) return;
    pontos++;
    pontosEl.textContent = `Pontos: ${pontos} | Recorde: ${recorde}`;

    if (pontos == 50) {
        const tsukiExtra = document.createElement("div");
        tsukiExtra.innerHTML = `<img src="oikawa.png" style="width: 100px; display: block; margin: 0 auto;">
                              <p style="color: white; font-weight: bold;">Hmm... até que você não foi tão ruim assim.</p>`;
        tsukiExtra.style.position = "absolute";
        tsukiExtra.style.top = "20%";
        tsukiExtra.style.left = "50%";
        tsukiExtra.style.transform = "translateX(-50%)";
        tsukiExtra.style.textAlign = "center";
        tsukiExtra.style.zIndex = "30";
        document.body.appendChild(tsukiExtra);
    }
}, 500);

const loop = setInterval(() => {
    const gatoposicao = gato.offsetLeft;
    const passaroposicao = passaro.offsetLeft;
    const hinataposicao = +window.getComputedStyle(hinata).bottom.replace("px", "");

    const colisaoGato = gatoposicao <= 125 && gatoposicao > 0 && hinataposicao < 60;
    const colisaoPassaro = passaroposicao <= 125 && passaroposicao > 0 && hinataposicao > 40;

    if ((colisaoGato || colisaoPassaro) && !imune && jogoAtivo) {
        gato.style.animation = "none";
        gato.style.left = `${gatoposicao}px`;
        passaro.style.animation = "none";
        passaro.style.left = `${passaroposicao}px`;
        gameOverDiv.style.display = "block";
        jogoAtivo = false;
        clearInterval(loop);
        clearInterval(pontosLoop);
        
        if (pontos > recorde) {
            localStorage.setItem("recorde", pontos);
            const recordeMsg = document.createElement("div");
            recordeMsg.textContent = "\u2728 Novo Recorde! \u2728";
            recordeMsg.style.position = "absolute";
            recordeMsg.style.top = "10%";
            recordeMsg.style.left = "50%";
            recordeMsg.style.transform = "translateX(-50%)";
            recordeMsg.style.fontSize = "30px";
            recordeMsg.style.color = "gold";
            recordeMsg.style.fontWeight = "bold";
            recordeMsg.style.zIndex = "999";
            document.body.appendChild(recordeMsg);
        }
    }
}, 10);

function reiniciarJogo() {
    location.reload();
}