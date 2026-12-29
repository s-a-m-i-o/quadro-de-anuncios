// ============================================================================
// PREGAÇÃO — NAVEGAÇÃO DIÁRIA + DESTAQUE + CALENDÁRIO DA SEMANA (SEG A DOM)
// Coloque as imagens em ./src/img/04campo/ com a data do dia da saída:
// Exemplos: 2026-12-28.jpg, 2026-12-29.jpg, 2026-12-30.jpg, 2026-12-31.jpg
// ============================================================================
const PASTA_CAMPO = "./src/img/04campo/";
const EXTENSAO_CAMPO = ".jpg";

const DIAS_PARA_TRAS_CAMPO = 14;
const DIAS_PARA_FRENTE_CAMPO = 60;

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

function formatarDataCompletaBR(dateObj) {
    const d = String(dateObj.getDate()).padStart(2, "0");
    const m = String(dateObj.getMonth() + 1).padStart(2, "0");
    const y = dateObj.getFullYear();
    return `${d}/${m}/${y}`;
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

function getConfigDia(dateObj) {
    const diaSem = dateObj.getDay();
    const encontrado = GRADE_SEMANAL_CAMPO.find((g) => g.diaSemana === diaSem);
    if (encontrado) return encontrado;

    return {
        diaSemana: 5,
        nome: "SEXTA",
        hora: "Sem saída fixa",
        local: "—"
    };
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
    const destaqueContainer = document.querySelector("#destaque-dia-campo");
    const calendarioContainer = document.querySelector("#calendario-campo");
    const btnAnterior = document.querySelector("#btn-anterior");
    const btnProximo = document.querySelector("#btn-proximo");
    const labelPeriodo = document.querySelector("#label-periodo");

    if (!destaqueContainer || !calendarioContainer) return;

    const agora = new Date();
    const dataHoje = new Date(agora.getFullYear(), agora.getMonth(), agora.getDate(), 12, 0, 0);
    const hojeTs = dataHoje.getTime();
    const hojeISO = formatarISO(dataHoje);
    const msPorDia = 24 * 60 * 60 * 1000;

    const datasNavegaveis = [];
    for (let offset = -DIAS_PARA_TRAS_CAMPO; offset <= DIAS_PARA_FRENTE_CAMPO; offset++) {
        const d = new Date(dataHoje);
        d.setDate(d.getDate() + offset);
        datasNavegaveis.push(d);
    }

    let indiceAtual = datasNavegaveis.findIndex((d) => d.getTime() === hojeTs);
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
        const dataSelecionada = datasNavegaveis[indiceAtual];
        const isoSelecionado = formatarISO(dataSelecionada);
        const configSelecionado = getConfigDia(dataSelecionada);
        const urlFotoDestaque = await resolverFoto(isoSelecionado);

        const fotoDestaqueHTML = urlFotoDestaque
            ? `<img src="${urlFotoDestaque}" alt="Designado ${configSelecionado.nome} - ${formatarCurtoBR(dataSelecionada)}">`
            : `<span class="sem-foto-campo">Sem foto (${isoSelecionado}${EXTENSAO_CAMPO})</span>`;

        destaqueContainer.innerHTML = `
            <article class="card-destaque-campo">
                <div class="card-destaque-cabecalho">
                    <h2>${configSelecionado.nome}</h2>
                    <span>${formatarDataExtensoSemAno(dataSelecionada)}</span>
                </div>
                <div class="linhas-info-campo">
                    <div class="linha-campo">
                        <span class="rotulo-campo">LOCAL</span>
                        <span class="valor-campo">${configSelecionado.local}</span>
                    </div>
                    <div class="linha-campo">
                        <span class="rotulo-campo">HORÁRIO</span>
                        <span class="valor-campo">${configSelecionado.hora}</span>
                    </div>
                </div>
                <div class="area-foto-destaque">
                    ${fotoDestaqueHTML}
                </div>
            </article>
        `;

        // Calendário compacto da semana (segunda a domingo) referente ao dia selecionado
        const segundaRef = getSegundaDaSemana(dataSelecionada);
        const itensSemana = [];

        for (const item of GRADE_SEMANAL_CAMPO) {
            const deslocamento = item.diaSemana === 0 ? 6 : item.diaSemana - 1;
            const dataDia = new Date(segundaRef);
            dataDia.setDate(dataDia.getDate() + deslocamento);

            const iso = formatarISO(dataDia);
            // eslint-disable-next-line no-await-in-loop
            const urlFoto = await resolverFoto(iso);

            itensSemana.push({
                ...item,
                dataDia,
                iso,
                ehSelecionado: iso === isoSelecionado,
                ehHoje: iso === hojeISO,
                urlFoto
            });
        }

        calendarioContainer.innerHTML = itensSemana
            .map((item) => {
                const fotoMiniHTML = item.urlFoto
                    ? `<img src="${item.urlFoto}" alt="Designado ${item.nome} - ${formatarCurtoBR(item.dataDia)}">`
                    : `<span class="sem-foto-campo">Sem foto</span>`;

                return `
                    <article class="card-campo-mini ${item.ehSelecionado || item.ehHoje ? "ativo-hoje" : ""}">
                        <div class="card-mini-cabecalho">
                            <h3>${item.nome}</h3>
                            <span>${formatarDataExtensoSemAno(item.dataDia)}</span>
                        </div>
                        <div class="meta-mini">
                            <div><span>LOCAL</span><strong>${item.local}</strong></div>
                            <div><span>HORÁRIO</span><strong>${item.hora}</strong></div>
                        </div>
                        <div class="area-foto-mini">
                            ${fotoMiniHTML}
                        </div>
                    </article>
                `;
            })
            .join("");

        if (labelPeriodo) {
            const diffDias = Math.round((dataSelecionada.getTime() - hojeTs) / msPorDia);
            if (diffDias === 0) {
                labelPeriodo.textContent = "Hoje";
            } else if (diffDias === -1) {
                labelPeriodo.textContent = "Ontem";
            } else if (diffDias === 1) {
                labelPeriodo.textContent = "Amanhã";
            } else {
                labelPeriodo.textContent = formatarDataCompletaBR(dataSelecionada);
            }
        }

        if (btnAnterior) btnAnterior.disabled = indiceAtual <= 0;
        if (btnProximo) btnProximo.disabled = indiceAtual >= datasNavegaveis.length - 1;
    }

    btnAnterior?.addEventListener("click", () => {
        if (indiceAtual > 0) {
            indiceAtual -= 1;
            renderizar();
        }
    });

    btnProximo?.addEventListener("click", () => {
        if (indiceAtual < datasNavegaveis.length - 1) {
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