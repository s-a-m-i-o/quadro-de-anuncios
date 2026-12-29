// ============================================================================
// CONFIGURAÇÃO DE DATAS (EDITE AQUI PARA ADICIONAR NOVAS OU REMOVER ANTIGAS)
// Formato da data: "DD/MM/AAAA"
// Para remover datas antigas sem quebrar o site, basta apagar o objeto do array.
// ============================================================================
const ESCALA_LIMPEZA = [
    {
        data: "23/12/2026",
        diaSemana: "Quarta",
        fotos: [
            "./src/img/03limpeza/semana/fabiana.jpg",
            "./src/img/03limpeza/semana/luciana.jpg",
            "./src/img/03limpeza/semana/amelia.jpg",
            "./src/img/03limpeza/semana/ricardo.jpg"
        ]
    },
    {
        data: "26/12/2026",
        diaSemana: "Sábado",
        fotos: [
            "./src/img/03limpeza/semana/felipe.jpg",
            "./src/img/03limpeza/semana/julia.jpg",
            "./src/img/03limpeza/semana/eliana.jpg",
            "./src/img/03limpeza/semana/wilson.jpg"
        ]
    },
    {
        data: "30/12/2026",
        diaSemana: "Quarta",
        fotos: [
            "./src/img/03limpeza/semana/joaquim.jpg",
            "./src/img/03limpeza/semana/amanda.jpg",
            "./src/img/03limpeza/semana/raiane.jpg",
            "./src/img/03limpeza/semana/joel.jpg"
        ]
    },
    {
        data: "02/01/2027",
        diaSemana: "Sábado",
        fotos: [
            "./src/img/03limpeza/semana/simone.jpg",
            "./src/img/03limpeza/semana/nicole.jpg",
            "./src/img/03limpeza/semana/carol.jpg",
            "./src/img/03limpeza/semana/rodrigo.jpg"
        ]
    },
    {
        data: "06/01/2027",
        diaSemana: "Quarta",
        fotos: [
            "./src/img/03limpeza/semana/samae.jpg",
            "./src/img/03limpeza/semana/ana.jpg",
            "./src/img/03limpeza/semana/jayne.jpg",
            "./src/img/03limpeza/semana/samio.jpg"
        ]
    },
    {
        data: "09/01/2027",
        diaSemana: "Sábado",
        fotos: [
            "./src/img/03limpeza/semana/gabriel.jpg",
            "./src/img/03limpeza/semana/fernanda.jpg",
            "./src/img/03limpeza/semana/marilza.jpg",
            "./src/img/03limpeza/semana/paulo.jpg"
        ]
    },
    {
        data: "13/01/2027",
        diaSemana: "Quarta",
        fotos: [
            "./src/img/03limpeza/semana/miqueias.jpg",
            "./src/img/03limpeza/semana/ananda.jpg",
            "./src/img/03limpeza/semana/sara.jpg",
            "./src/img/03limpeza/semana/bianca.jpg"
        ]
    },
    {
        data: "16/01/2027",
        diaSemana: "Sábado",
        fotos: [
            "./src/img/03limpeza/semana/evento1.jpg",
            "./src/img/03limpeza/semana/evento1.jpg",
            "./src/img/03limpeza/semana/evento1.jpg",
            "./src/img/03limpeza/semana/evento1.jpg"
        ]
    },
    {
        data: "20/01/2027",
        diaSemana: "Quarta",
        fotos: [
            "./src/img/03limpeza/semana/witor.jpg",
            "./src/img/03limpeza/semana/vitoria.jpg",
            "./src/img/03limpeza/semana/dener.jpg",
            "./src/img/03limpeza/semana/maria.jpg"
        ]
    },
    {
        data: "23/01/2027",
        diaSemana: "Sábado",
        fotos: [
            "./src/img/03limpeza/semana/amelia.jpg",
            "./src/img/03limpeza/semana/ricardo.jpg",
            "./src/img/03limpeza/semana/samae.jpg",
            "./src/img/03limpeza/semana/julia.jpg"
        ]
    },
    {
        data: "27/01/2027",
        diaSemana: "Quarta",
        fotos: [
            "./src/img/03limpeza/semana/nerci.jpg",
            "./src/img/03limpeza/semana/estela.jpg",
            "./src/img/03limpeza/semana/paulo.jpg",
            "./src/img/03limpeza/semana/marilza.jpg"
        ]
    },
    {
        data: "30/01/2027",
        diaSemana: "Sábado",
        fotos: [
            "./src/img/03limpeza/semana/joaquim.jpg",
            "./src/img/03limpeza/semana/amanda.jpg",
            "./src/img/03limpeza/semana/bianca.jpg",
            "./src/img/03limpeza/semana/milton.jpg"
        ]
    },
    {
        data: "03/02/2027",
        diaSemana: "Quarta",
        fotos: [
            "./src/img/03limpeza/semana/samio.jpg",
            "./src/img/03limpeza/semana/jayne.jpg",
            "./src/img/03limpeza/semana/fabiana.jpg",
            "./src/img/03limpeza/semana/fernanda.jpg"
        ]
    },
    {
        data: "06/02/2027",
        diaSemana: "Sábado",
        fotos: [
            "./src/img/03limpeza/semana/wilson.jpg",
            "./src/img/03limpeza/semana/felipe.jpg",
            "./src/img/03limpeza/semana/luciana.jpg",
            "./src/img/03limpeza/semana/ana.jpg"
        ]
    },
    {
        data: "10/02/2027",
        diaSemana: "Quarta",
        fotos: [
            "./src/img/03limpeza/semana/witor.jpg",
            "./src/img/03limpeza/semana/vitoria.jpg",
            "./src/img/03limpeza/semana/maria-clara.jpg",
            "./src/img/03limpeza/semana/gustavo.jpg"
        ]
    },
    {
        data: "13/02/2027",
        diaSemana: "Sábado",
        fotos: [
            "./src/img/03limpeza/semana/raiane.jpg",
            "./src/img/03limpeza/semana/joel.jpg",
            "./src/img/03limpeza/semana/eliana.jpg",
            "./src/img/03limpeza/semana/lourival.jpg"
        ]
    }
];

// Converte "DD/MM/AAAA" para Date local (meio-dia evita problemas de fuso/horário)
function parseDataBR(dataStr) {
    const [dia, mes, ano] = dataStr.split("/").map(Number);
    return new Date(ano, mes - 1, dia, 12, 0, 0);
}

// Formata Date para "DD/MM/AAAA"
function formatarDataBR(dateObj) {
    const dia = String(dateObj.getDate()).padStart(2, "0");
    const mes = String(dateObj.getMonth() + 1).padStart(2, "0");
    const ano = dateObj.getFullYear();
    return `${dia}/${mes}/${ano}`;
}

// Chave da semana começando no DOMINGO (0 = domingo, 6 = sábado)
function getChaveDomingo(dateObj) {
    const domingo = new Date(dateObj.getFullYear(), dateObj.getMonth(), dateObj.getDate(), 12, 0, 0);
    domingo.setDate(domingo.getDate() - domingo.getDay());
    return domingo.getTime();
}

function agruparPorSemana(lista) {
    const mapa = new Map();

    const ordenada = [...lista].sort((a, b) => parseDataBR(a.data) - parseDataBR(b.data));

    for (const item of ordenada) {
        const dataObj = parseDataBR(item.data);
        const chaveDomingo = getChaveDomingo(dataObj);

        if (!mapa.has(chaveDomingo)) {
            mapa.set(chaveDomingo, {
                domingoTimestamp: chaveDomingo,
                domingoDate: new Date(chaveDomingo),
                sabadoDate: new Date(new Date(chaveDomingo).setDate(new Date(chaveDomingo).getDate() + 6)),
                cards: []
            });
        }
        mapa.get(chaveDomingo).cards.push(item);
    }

    return Array.from(mapa.values()).sort((a, b) => a.domingoTimestamp - b.domingoTimestamp);
}

function criarCardHTML(item) {
    const fotosHTML = (item.fotos || [])
        .map((src, idx) => `
            <div class="pessoa">
                <img src="${src}" alt="Pessoa ${idx + 1} - ${item.data}">
            </div>
        `)
        .join("");

    return `
        <section class="card-dia">
            <h2>${item.diaSemana}<br>${item.data}</h2>
            <div class="grade-pessoas">
                ${fotosHTML}
            </div>
        </section>
    `;
}

function iniciarLimpeza() {
    const containerTabela = document.getElementById("tabela-limpeza");
    const btnAnterior = document.getElementById("btn-semana-anterior");
    const btnProxima = document.getElementById("btn-semana-proxima");
    const labelSemana = document.getElementById("label-semana");
    const intervaloSemana = document.getElementById("intervalo-semana");

    const semanas = agruparPorSemana(ESCALA_LIMPEZA);

    if (semanas.length === 0) {
        containerTabela.innerHTML = `<div class="aviso-vazio">Nenhuma escala cadastrada.</div>`;
        if (btnAnterior) btnAnterior.disabled = true;
        if (btnProxima) btnProxima.disabled = true;
        if (labelSemana) labelSemana.textContent = "Sem escalas";
        if (intervaloSemana) intervaloSemana.textContent = "";
        return;
    }

    const hoje = new Date();
    const chaveSemanaAtual = getChaveDomingo(new Date(hoje.getFullYear(), hoje.getMonth(), hoje.getDate(), 12, 0, 0));

    let indiceAtual = semanas.findIndex((s) => s.domingoTimestamp === chaveSemanaAtual);

    // Se a semana atual não tiver nenhuma data cadastrada, pega a próxima disponível; se todas já passaram, pega a última
    if (indiceAtual === -1) {
        const proximoIndice = semanas.findIndex((s) => s.domingoTimestamp > chaveSemanaAtual);
        indiceAtual = proximoIndice !== -1 ? proximoIndice : semanas.length - 1;
    }

    function renderizar() {
        const semana = semanas[indiceAtual];
        containerTabela.innerHTML = semana.cards.map(criarCardHTML).join("");

        if (intervaloSemana) {
            const inicioStr = formatarDataBR(semana.domingoDate);
            const fimStr = formatarDataBR(semana.sabadoDate);
            intervaloSemana.textContent = `Dom ${inicioStr} a Sáb ${fimStr}`;
        }

        if (labelSemana) {
            if (semana.domingoTimestamp === chaveSemanaAtual) {
                labelSemana.textContent = "Semana atual";
            } else if (semana.domingoTimestamp < chaveSemanaAtual) {
                labelSemana.textContent = "Semana anterior";
            } else {
                labelSemana.textContent = "Próxima semana";
            }
        }

        if (btnAnterior) btnAnterior.disabled = indiceAtual <= 0;
        if (btnProxima) btnProxima.disabled = indiceAtual >= semanas.length - 1;
    }

    btnAnterior?.addEventListener("click", () => {
        if (indiceAtual > 0) {
            indiceAtual -= 1;
            renderizar();
        }
    });

    btnProxima?.addEventListener("click", () => {
        if (indiceAtual < semanas.length - 1) {
            indiceAtual += 1;
            renderizar();
        }
    });

    renderizar();
}

document.addEventListener("DOMContentLoaded", iniciarLimpeza);