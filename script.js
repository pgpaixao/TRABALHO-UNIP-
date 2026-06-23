
function abrirTela(id) {
    const rotas = {
        home: 'index.html',
        sobre: 'sobre.html',
        modulos: 'modulos.html',
        aula: 'aula.html',
        modulo2: 'modulo2.html',
        modulo3: 'modulo3.html',
        quiz_geral: 'quiz_geral.html',
        quiz_modulo: 'quiz_modulo.html',
        quiz_modulo2: 'quiz_modulo2.html',
        quiz_modulo3: 'quiz_modulo3.html',
        resultado_modulo: 'resultado_modulo.html',
        resultado_modulo2: 'resultado_modulo2.html',
        resultado_modulo3: 'resultado_modulo3.html',
        resultado_geral: 'resultado_geral.html'
    };
    const destino = rotas[id] || 'index.html';
    window.location.href = destino;
}

function saveStorageItem(key, value) {
    const data = typeof value === 'string' ? value : JSON.stringify(value);
    try {
        localStorage.setItem(key, data);
    } catch (error) {
        // localStorage pode não estar disponível em alguns contextos
    }
    try {
        sessionStorage.setItem(key, data);
    } catch (error) {
        // sessionStorage pode não estar disponível em alguns contextos
    }
}

function loadStorageItem(key) {
    let data = null;
    try {
        data = localStorage.getItem(key);
    } catch (error) {
        data = null;
    }
    if (data === null) {
        try {
            data = sessionStorage.getItem(key);
        } catch (error) {
            data = null;
        }
    }
    return data;
}

function saveObject(key, obj) {
    saveStorageItem(key, JSON.stringify(obj));
}

function loadObject(key) {
    const raw = loadStorageItem(key);
    if (!raw) return null;
    try {
        return JSON.parse(raw);
    } catch (error) {
        return null;
    }
}

const dicas = {
    m1: "O branqueamento de corais ocorre quando o calor da água expulsa as algas simbiontes.",
    m2: "O pH oceânico já caiu cerca de 0,1 unidade desde a Revolução Industrial.",
    m3: "Refugiados climáticos se deslocam por impactos ambientais ligados ao clima.",
    m4: "Terremotos não são eventos climáticos intensificados pelo aquecimento.",
    m5: "A superfície escura do oceano absorve mais calor do que o gelo branco.",
    m6: "Áreas mais quentes ampliam a atuação dos mosquitos vetores.",
    m7: "O permafrost libera metano e CO₂ quando descongela.",
    m8: "O IPCC estima que até 18% das espécies terrestres ficam em alto risco com +2°C.",
    m9: "O aquecimento global tende a reduzir safras e deslocar zonas agrícolas.",
    m10: "Comunidades de baixa renda e países em desenvolvimento são os mais vulneráveis.",
    m11: "As geleiras de montanha estão em recuo acelerado, prejudicando o abastecimento de água.",
    m12: "O derretimento de gelo reduz o albedo e aumenta a absorção de calor, reforçando o aquecimento."
};

const dicasModulo3 = {
    m1: "Mitigação ataca a raiz do problema: reduzir emissões e fortalecer sumidouros de carbono.",
    m2: "Adaptação envolve medidas como cultivo de plantas mais resistentes ao calor e à seca.",
    m3: "O Acordo de Paris busca limitar o aquecimento bem abaixo de 2 °C e realizar esforços para 1,5 °C.",
    m4: "NDC significa Contribuição Nacionalmente Determinada, a meta voluntária de cada país.",
    m5: "BECCS captura carbono enquanto gera energia, podendo resultar em emissões negativas.",
    m6: "A economia circular reduz emissões porque mantém materiais em uso e evita a produção de novos insumos.",
    m7: "Reduzir carne vermelha e laticínios é uma das ações individuais mais eficazes para diminuir a pegada de carbono alimentar.",
    m8: "Créditos de carbono são autorizações negociáveis equivalentes a uma tonelada de CO₂.",
    m9: "A geoengenharia solar é teórica e pode reduzir temporariamente a temperatura, mas envolve grandes riscos.",
    m10: "Mitigação busca reduzir causas; adaptação trata dos efeitos já em curso.",
    m11: "O Acordo de Paris prevê US$ 100 bilhões por ano para países em desenvolvimento a partir de 2020.",
    m12: "Mitigação inclui ações como energia renovável, eficiência e reflorestamento, que reduzem emissões ou capturam carbono."
};

function processarResultadoModulo() {
    let acertos = 0;
    let total = 12;
    let erros = [];

    for (let i = 1; i <= total; i++) {
        let r = document.querySelector(`input[name="m${i}"]:checked`);
        if (r && r.value === "correto") acertos++;
        else {
            erros.push({
                titulo: `Questão ${i}`,
                dica: dicas['m' + i]
            });
        }
    }

    const resultadoModulo = {
        percentual: Math.round((acertos / total) * 100) + "%",
        erros
    };
    saveObject('resultado_modulo', resultadoModulo);
    saveStorageItem('modulo1_finalizado', 'true');
    abrirTela('resultado_modulo');
}

function processarResultadoModulo2() {
    let acertos = 0;
    let total = 12;
    let erros = [];

    for (let i = 1; i <= total; i++) {
        let r = document.querySelector(`input[name="m${i}"]:checked`);
        if (r && r.value === "correto") acertos++;
        else {
            erros.push({
                titulo: `Questão ${i}`,
                dica: dicas['m' + i]
            });
        }
    }

    const resultadoModulo2 = {
        percentual: Math.round((acertos / total) * 100) + "%",
        erros
    };
    saveObject('resultado_modulo2', resultadoModulo2);
    saveStorageItem('modulo2_finalizado', 'true');
    abrirTela('resultado_modulo2');
}

function processarResultadoModulo3() {
    let acertos = 0;
    let total = 12;
    let erros = [];

    for (let i = 1; i <= total; i++) {
        let r = document.querySelector(`input[name="m${i}"]:checked`);
        if (r && r.value === "correto") acertos++;
        else {
            erros.push({
                titulo: `Questão ${i}`,
                dica: dicasModulo3['m' + i]
            });
        }
    }

    const resultadoModulo3 = {
        percentual: Math.round((acertos / total) * 100) + "%",
        erros
    };
    saveObject('resultado_modulo3', resultadoModulo3);
    saveStorageItem('modulo3_finalizado', 'true');
    abrirTela('resultado_modulo3');
}

function processarResultadoGeral() {
    let pontos = 0;
    for (let i = 1; i <= 5; i++) {
        let r = document.querySelector(`input[name="g${i}"]:checked`);
        if (r) pontos += parseInt(r.value);
    }

    let mensagem = "";
    if (pontos >= 80) mensagem = "EXEMPLAR: Suas escolhas protegem o planeta ativamente!";
    else if (pontos >= 50) mensagem = "CONSCIENTE: Você está no caminho certo, mas pode melhorar.";
    else mensagem = "ALERTA: Seus hábitos geram um alto impacto ambiental.";

    const resultadoGeral = {
        pontos: pontos + "%",
        mensagem
    };
    saveObject('resultado_geral', resultadoGeral);
    abrirTela('resultado_geral');
}

function carregarResultadoModulo() {
    const resultado = loadObject('resultado_modulo');
    const containerErro = document.getElementById('erros_modulo');
    if (!resultado || !containerErro) return;

    document.getElementById('percentual_modulo').innerText = resultado.percentual;
    containerErro.innerHTML = '';
    if (resultado.erros.length === 0) {
        containerErro.innerHTML = '<p style="color: #2d7a3d;">Parabéns! Você acertou todas as questões.</p>';
        return;
    }
    resultado.erros.forEach(item => {
        const div = document.createElement('div');
        div.className = 'item-erro';
        div.innerHTML = `<strong>${item.titulo}:</strong> ${item.dica}`;
        containerErro.appendChild(div);
    });
}

function carregarResultadoModulo2() {
    const resultado = loadObject('resultado_modulo2');
    const containerErro = document.getElementById('erros_modulo2');
    if (!resultado || !containerErro) return;

    document.getElementById('percentual_modulo2').innerText = resultado.percentual;
    containerErro.innerHTML = '';
    if (resultado.erros.length === 0) {
        containerErro.innerHTML = '<p style="color: #2d7a3d;">Parabéns! Você acertou todas as questões.</p>';
        return;
    }
    resultado.erros.forEach(item => {
        const div = document.createElement('div');
        div.className = 'item-erro';
        div.innerHTML = `<strong>${item.titulo}:</strong> ${item.dica}`;
        containerErro.appendChild(div);
    });
}

function carregarResultadoModulo3() {
    const resultado = loadObject('resultado_modulo3');
    const containerErro = document.getElementById('erros_modulo3');
    if (!resultado || !containerErro) return;

    document.getElementById('percentual_modulo3').innerText = resultado.percentual;
    containerErro.innerHTML = '';
    if (resultado.erros.length === 0) {
        containerErro.innerHTML = '<p style="color: #2d7a3d;">Parabéns! Você acertou todas as questões.</p>';
        return;
    }
    resultado.erros.forEach(item => {
        const div = document.createElement('div');
        div.className = 'item-erro';
        div.innerHTML = `<strong>${item.titulo}:</strong> ${item.dica}`;
        containerErro.appendChild(div);
    });
}

function renderHistoricoQuiz(resultKey, containerId, refazerPage) {
    const resultado = loadObject(resultKey);
    const container = document.getElementById(containerId);
    if (!resultado || !container) return;

    container.innerHTML = `
        <div class="historico-quiz">
            <p class="texto-conteudo"><strong>Última nota:</strong> ${resultado.percentual}</p>
            <button class="btn-geral btn-home" onclick="abrirTela('${refazerPage}')">Refazer teste</button>
        </div>
    `;
}

function carregarResultadoGeral() {
    const resultado = loadObject('resultado_geral');
    if (!resultado) return;
    const percentual = document.getElementById('percentual_geral');
    const msg = document.getElementById('msg_geral');
    if (percentual) percentual.innerText = resultado.pontos;
    if (msg) msg.innerText = resultado.mensagem;
}

function carregarStatusModulos() {
    const status1 = loadStorageItem('modulo1_finalizado') === 'true';
    const status2 = loadStorageItem('modulo2_finalizado') === 'true';
    const status3 = loadStorageItem('modulo3_finalizado') === 'true';

    const modulo1 = document.getElementById('status-modulo-1');
    const modulo2 = document.getElementById('status-modulo-2');
    const modulo3 = document.getElementById('status-modulo-3');

    if (modulo1) {
        modulo1.innerText = status1 ? 'Teste finalizado' : 'Pendente';
        modulo1.className = `status ${status1 ? 'status-finalizado' : 'status-pendente'}`;
    }
    if (modulo2) {
        modulo2.innerText = status2 ? 'Teste finalizado' : 'Pendente';
        modulo2.className = `status ${status2 ? 'status-finalizado' : 'status-pendente'}`;
    }
    if (modulo3) {
        modulo3.innerText = status3 ? 'Teste finalizado' : 'Pendente';
        modulo3.className = `status ${status3 ? 'status-finalizado' : 'status-pendente'}`;
    }

    atualizarPontuacaoModulo('pontuacao-modulo-1', 'resultado_modulo');
    atualizarPontuacaoModulo('pontuacao-modulo-2', 'resultado_modulo2');
    atualizarPontuacaoModulo('pontuacao-modulo-3', 'resultado_modulo3');
}

function atualizarPontuacaoModulo(elementId, resultKey) {
    const elemento = document.getElementById(elementId);
    if (!elemento) return;

    const resultado = loadObject(resultKey);
    elemento.innerText = resultado ? `Última nota: ${resultado.percentual}` : '';
}

window.addEventListener('load', () => {
    carregarResultadoModulo();
    carregarResultadoGeral();
    carregarStatusModulos();
    carregarResultadoModulo2();
    carregarResultadoModulo3();
});