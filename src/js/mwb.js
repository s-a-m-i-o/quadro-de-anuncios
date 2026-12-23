// ============================================================================
// MWB — ARQUIVOS POR DATA DA SEGUNDA-FEIRA (YYYY-MM-DD.jpg)
// Coloque as imagens em ./src/img/01mwb/ com o nome da segunda da semana:
// Exemplos: 2026-12-21.jpg, 2026-12-28.jpg, 2027-01-04.jpg
// ============================================================================
const PASTA_MWB = "./src/img/01mwb/";
const EXTENSAO_MWB = ".jpg";

// Intervalo de busca automática de segundas-feiras (não precisa editar toda semana)
const SEMANAS_PARA_TRAS = 4;
const SEMANAS_PARA_FRENTE = 16;

// Opcional: se quiser travar uma lista exata de datas, preencha com ["2026-12-21", ...]
const DATAS_FIXAS_MWB = [];

function parseISO(isoStr) {
    const [ano, mes, dia] = isoStr.split("-").map(Number);
    return new Date(ano, mes - 1, dia, 12, 0, 0);
}

function formatarISO(dateObj) {
    const ano = dateObj.getFullYear();
    const mes = String(dateObj.getMonth() + 1).padStart(2, "0");
    const dia = String(dateObj.getDate()).padStart(2, "0");
    return `${ano}-${mes}-${dia}`;
}

function formatarDataBR(dateObj) {
    const dia = String(dateObj.getDate()).padStart(2, "0");
    const mes = String(dateObj.getMonth() + 1).padStart(2, "0");
    const ano = dateObj.getFullYear();
    return `${dia}/${mes}/${ano}`;
}

// Chave da semana começando na SEGUNDA-FEIRA (0 = dom -> -6, 1 = seg -> 0, ..., 6 = sáb -> -5)
function getSegundaDaSemana(dateObj) {
    const segunda = new Date(dateObj.getFullYear(), dateObj.getMonth(), dateObj.getDate(), 12, 0, 0);
    const diaSemana = segunda.getDay();
    const deslocamento = diaSemana === 0 ? -6 : 1 - diaSemana;
    segunda.setDate(segunda.getDate() + deslocamento);
    return segunda;
}

function gerarCandidatosISO() {
    if (Array.isArray(DATAS_FIXAS_MWB) && DATAS_FIXAS_MWB.length > 0) {
        return DATAS_FIXAS_MWB
            .map((iso) => getSegundaDaSemana(parseISO(iso)))
            .sort((a, b) => a.getTime() - b.getTime())
            .map(formatarISO);
    }

    const hoje = new Date();
    const segundaAtual = getSegundaDaSemana(hoje);
    const candidatos = [];

    for (let offset = -SEMANAS_PARA_TRAS; offset <= SEMANAS_PARA_FRENTE; offset++) {
        const d = new Date(segundaAtual);
        d.setDate(d.getDate() + offset * 7);
        candidatos.push(formatarISO(d));
    }

    return candidatos;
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

    menuBtn.addEventListener("click", () => {
        menuOverlay.classList.toggle("ativo");
    });

    menuOverlay.addEventListener("click", (e) => {
        if (e.target === menuOverlay) {
            menuOverlay.classList.remove("ativo");
        }
    });
}

async function iniciarMWB() {
    const esquerdo = document.querySelector("#btn-esquerda");
    const direito = document.querySelector("#btn-direita");
    const img = document.querySelector("#imagem-semana");
    const tituloSemana = document.querySelector("#titulo-semana");
    const labelSemana = document.querySelector("#label-semana");
    const intervaloSemana = document.querySelector("#intervalo-semana");

    if (!esquerdo || !direito || !img) return;

    const candidatos = gerarCandidatosISO();
    const semanasDisponiveis = [];

    for (const iso of candidatos) {
        const arquivo = `${iso}${EXTENSAO_MWB}`;
        const url = `${PASTA_MWB}${arquivo}`;
        // eslint-disable-next-line no-await-in-loop
        const existe = await verificarImagemExiste(url);

        if (existe) {
            const segundaDate = parseISO(iso);
            const domingoDate = new Date(segundaDate);
            domingoDate.setDate(domingoDate.getDate() + 6);

            semanasDisponiveis.push({
                iso,
                arquivo,
                url,
                segundaTs: segundaDate.getTime(),
                segundaDate,
                domingoDate
            });
        }
    }

    if (semanasDisponiveis.length === 0) {
        esquerdo.disabled = true;
        direito.disabled = true;
        if (labelSemana) labelSemana.textContent = "Sem imagens";
        if (intervaloSemana) intervaloSemana.textContent = `Adicione YYYY-MM-DD${EXTENSAO_MWB} em ${PASTA_MWB}`;
        if (tituloSemana) tituloSemana.textContent = "Nenhuma semana encontrada";
        return;
    }

    const hoje = new Date();
    const chaveSemanaAtual = getSegundaDaSemana(hoje).getTime();

    let indiceAtual = semanasDisponiveis.findIndex((s) => s.segundaTs === chaveSemanaAtual);

    if (indiceAtual === -1) {
        const proximoIndice = semanasDisponiveis.findIndex((s) => s.segundaTs > chaveSemanaAtual);
        indiceAtual = proximoIndice !== -1 ? proximoIndice : semanasDisponiveis.length - 1;
    }

    function renderizar() {
        const semana = semanasDisponiveis[indiceAtual];
        img.src = semana.url;
        img.alt = `Designações da semana - ${formatarDataBR(semana.segundaDate)}`;

        if (tituloSemana) {
            tituloSemana.textContent = `Semana de ${formatarDataBR(semana.segundaDate)}`;
        }

        if (intervaloSemana) {
            intervaloSemana.textContent = `Seg ${formatarDataBR(semana.segundaDate)} a Dom ${formatarDataBR(semana.domingoDate)}`;
        }

        if (labelSemana) {
            if (semana.segundaTs === chaveSemanaAtual) {
                labelSemana.textContent = "Semana atual";
            } else if (semana.segundaTs < chaveSemanaAtual) {
                labelSemana.textContent = "Semana anterior";
            } else {
                labelSemana.textContent = "Próxima semana";
            }
        }

        esquerdo.disabled = indiceAtual <= 0;
        direito.disabled = indiceAtual >= semanasDisponiveis.length - 1;
    }

    esquerdo.addEventListener("click", () => {
        if (indiceAtual > 0) {
            indiceAtual -= 1;
            renderizar();
        }
    });

    direito.addEventListener("click", () => {
        if (indiceAtual < semanasDisponiveis.length - 1) {
            indiceAtual += 1;
            renderizar();
        }
    });

    renderizar();
}

document.addEventListener("DOMContentLoaded", () => {
    iniciarMenu();
    iniciarMWB();
});