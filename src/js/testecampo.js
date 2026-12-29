// ============================================================================
// PREGAÇÃO — SEMANAL (SEGUNDA A DOMINGO) + IMAGENS POR DATA (YYYY-MM-DD.jpg)
// Coloque as imagens em ./src/img/04campo/ com a data do dia da saída:
// Exemplos: 2026-12-28.jpg, 2026-12-29.jpg, 2026-12-30.jpg, 2026-12-31.jpg
// ============================================================================
const PASTA_CAMPO = "./src/img/04campo/";
const EXTENSAO_CAMPO = ".jpg";

const SEMANAS_PARA_TRAS_CAMPO = 2;
const SEMANAS_PARA_FRENTE_CAMPO = 12;

const GRADE_SEMANAL_CAMPO = [
    { diaSemana: 1, nome: "SEGUNDA", hora: "18:30", local: "IBATÉ" },
    { diaSemana: 2, nome: "TERÇA", hora: "9h", local: "SUL" },
    { diaSemana: 3, nome: "QUARTA", hora: "9h", local: "SALÃO" },
    { diaSemana: 4, nome: "QUINTA", hora: "18:30", local: "SALÃO / ZOOM" },
    { diaSemana: 6, nome: "SÁBADO", hora: "9h", local: "SALÃO" },
    { diaSemana: 0, nome: "DOMINGO", hora: "9:15", local: "SUL" }
];

function formatarISO(dateObj) {
    const y = dateObj.getFullYear();
    const m = String(dateObj.getMonth() + 1).padStart(2, "0");
    const d = String(dateObj.getDate()).padStart(2, "0");
    return `${y}-${m}-${d}`;
}

function formatarCurtoBR(dateObj) {
    const d = String(dateObj.getDate()).padStart(2, "0");
    const m = String(dateObj.getMonth() + 1).padStart(2, "0");
    return `${d}/${m}`;
}

function capitalizar(texto) {
    return texto.charAt(0).toUpperCase() + texto.slice(1);
}

function formatarDataExtensoSemAno(dateObj) {
    const dia = String(dateObj.getDate()).padStart(2, "0");
    const mes = capitalizar(dateObj.toLocaleDateString("pt-BR", { month: "long" }));
    return `${dia} de ${mes}`;
}

// Chave da semana começando na SEGUNDA-FEIRA (0 = dom -> -6, 1 = seg -> 0, ..., 6 = sáb -> -5)
function getSegundaDaSemana(dateObj) {
    const segunda = new Date(dateObj.getFullYear(), dateObj.getMonth(), dateObj.getDate(), 12, 0, 0);
    const diaSem = segunda.getDay();
    const deslocamento = diaSem === 0 ? -6 : 1 - diaSem;
    segunda.setDate(segunda.getDate() + deslocamento);
    return segunda;
}

function verificarImagemExiste(url) {
    return new Promise((resolve) => {
        const teste = new Image();
        teste.onload = () => resolve(true);
        teste.onerror = () => resolve(false);
        teste.src = url;
    });
}

function iniciarMenu() {
    if (document.querySelector(".menu-hamburguer")) return;

    document.body.insertAdjacentHTML("afterbegin", `
        <div class="menu-hamburguer">
            <button type="button" class="menu-btn" id="menu-btn" aria-label="Abrir menu">
                <i class="fa-solid fa-bars"></i>
            </button>

            <nav class="menu-overlay" id="menu-overlay">
                <a href="/mwb.html">MWB</a>
                <a href="/fds.html">Reunião Pública</a>
                <a href="/limpeza.html">Limpeza</a>
                <a href="/campo.html">Pregação</a>
                <a href="/index.html">Início</a>
            </nav>
        </div>
    `);

    const menuBtn = document.querySelector("#menu-btn");
    const menuOverlay = document.querySelector("#menu-overlay");
    if (!menuBtn || !menuOverlay) return;

    menuBtn.addEventListener("click", () => menuOverlay.classList.toggle("ativo"));
    menuOverlay.addEventListener("click", (e) => {
        if (e.target === menuOverlay) menuOverlay.classList.remove("ativo");
    });
}

async function iniciarCampo() {
    const container = document.querySelector("#calendario-campo");
    const btnAnterior = document.querySelector("#btn-anterior");
    const btnProximo = document.querySelector("#btn-proximo");
    const labelPeriodo = document.querySelector("#label-periodo");
    const subtituloPeriodo = document.querySelector("#subtitulo-periodo");
    const faixaSemanaExtenso = document.querySelector("#faixa-semana-extenso");

    if (!container) return;

    const hoje = new Date();
    const hojeISO = formatarISO(hoje);
    const segundaAtual = getSegundaDaSemana(hoje);

    const semanas = [];
    for (let offset = -SEMANAS_PARA_TRAS_CAMPO; offset <= SEMANAS_PARA_FRENTE_CAMPO; offset++) {
        const seg = new Date(segundaAtual);
        seg.setDate(seg.getDate() + offset * 7);
        const dom = new Date(seg);
        dom.setDate(dom.getDate() + 6);
        semanas.push({ segunda: seg, domingo: dom });
    }

    let indiceAtual = semanas.findIndex((s) => s.segunda.getTime() === segundaAtual.getTime());
    if (indiceAtual === -1) indiceAtual = 0;

    const cacheImagens = new Map();

    async function resolverFoto(iso) {
        const url = `${PASTA_CAMPO}${iso}${EXTENSAO_CAMPO}`;
        if (cacheImagens.has(url)) {
            return cacheImagens.get(url) ? url : null;
        }
        const existe = await verificarImagemExiste(url);
        cacheImagens.set(url, existe);
        return existe ? url : null;
    }

    async function renderizar() {
        const semana = semanas[indiceAtual];
        const cardsHTML = [];

        for (const item of GRADE_SEMANAL_CAMPO) {
            const deslocamento = item.diaSemana === 0 ? 6 : item.diaSemana - 1;
            const dataDia = new Date(semana.segunda);
            dataDia.setDate(dataDia.getDate() + deslocamento);

            const iso = formatarISO(dataDia);
            const ehHoje = iso === hojeISO;
            // eslint-disable-next-line no-await-in-loop
            const urlFoto = await resolverFoto(iso);

            const fotoHTML = urlFoto
                ? `<img src="${urlFoto}" alt="Designado ${item.nome} - ${formatarCurtoBR(dataDia)}">`
                : `<span class="sem-foto-campo">Sem foto (${iso}${EXTENSAO_CAMPO})</span>`;

            cardsHTML.push(`
                <article class="card-campo-semana ${ehHoje ? "hoje" : ""}">
                    <div class="card-campo-cabecalho">
                        <h2>${item.nome}</h2>
                        <span>${formatarDataExtensoSemAno(dataDia)}</span>
                    </div>
                    <div class="linhas-info-campo">
                        <div class="linha-campo">
                            <span class="rotulo-campo">LOCAL</span>
                            <span class="valor-campo">${item.local}</span>
                        </div>
                        <div class="linha-campo">
                            <span class="rotulo-campo">HORÁRIO</span>
                            <span class="valor-campo">${item.hora}</span>
                        </div>
                    </div>
                    <div class="area-foto-campo">
                        ${fotoHTML}
                    </div>
                </article>
            `);
        }

        container.innerHTML = cardsHTML.join("");

        const segStr = formatarCurtoBR(semana.segunda);
        const domStr = formatarCurtoBR(semana.domingo);

        if (labelPeriodo) {
            labelPeriodo.textContent = semana.segunda.getTime() === segundaAtual.getTime()
                ? "Semana atual"
                : "Calendário Semanal";
        }
        if (subtituloPeriodo) {
            subtituloPeriodo.textContent = `Seg ${segStr} a Dom ${domStr}`;
        }
        if (faixaSemanaExtenso) {
            const anoTexto = semana.segunda.getFullYear() !== semana.domingo.getFullYear()
                ? ` de ${semana.domingo.getFullYear()}`
                : "";
            faixaSemanaExtenso.textContent = `${formatarDataExtensoSemAno(semana.segunda)} a ${formatarDataExtensoSemAno(semana.domingo)}${anoTexto}`;
        }

        if (btnAnterior) btnAnterior.disabled = indiceAtual <= 0;
        if (btnProximo) btnProximo.disabled = indiceAtual >= semanas.length - 1;
    }

    btnAnterior?.addEventListener("click", () => {
        if (indiceAtual > 0) {
            indiceAtual -= 1;
            renderizar();
        }
    });

    btnProximo?.addEventListener("click", () => {
        if (indiceAtual < semanas.length - 1) {
            indiceAtual += 1;
            renderizar();
        }
    });

    renderizar();
}

document.addEventListener("DOMContentLoaded", () => {
    iniciarMenu();
    iniciarCampo();
});