// 1. Mostrar/Esconder informações dos Cards de Dicas
function mostrarDetalhes(id) {
    const detalheElemento = document.getElementById(id);
    
    if (detalheElemento.classList.contains('escondido')) {
        detalheElemento.classList.remove('escondido');
    } else {
        detalheElemento.classList.add('escondido');
    }
}

// 2. Lógica da Calculadora de Economia de Água
function calcularEconomia() {
    const tamanhoHorta = document.getElementById('tamanho').value;
    const resultadoDiv = document.getElementById('resultado-calc');

    resultadoDiv.style.display = 'block';

    if (tamanhoHorta === '' || tamanhoHorta <= 0) {
        resultadoDiv.style.backgroundColor = "#ffebee";
        resultadoDiv.style.color = "#c62828";
        resultadoDiv.innerHTML = "Por favor, insira um tamanho de horta válido (maior que zero).";
        return;
    }

    const economiaLitros = tamanhoHorta * 150;

    resultadoDiv.style.backgroundColor = "#e3f2fd";
    resultadoDiv.style.color = "#0d47a1";
    resultadoDiv.innerHTML = `Em uma horta de ${tamanhoHorta}m², você economizará aproximadamente <strong>${economiaLitros} litros</strong> de água por mês através das técnicas sugeridas.`;
}

// 3. Mostrar/Esconder Mitos e Verdades
function revelarFato(id) {
    const fatoElemento = document.getElementById(id);
    
    if (fatoElemento.classList.contains('escondido')) {
        fatoElemento.classList.remove('escondido');
    } else {
        fatoElemento.classList.add('escondido');
    }
}

// 4. Validação do Quiz Interativo
function verificarQuiz(correto, botaoClicado) {
    const resultadoDiv = document.getElementById('resultado-quiz');
    resultadoDiv.style.display = 'block';

    if (correto) {
        resultadoDiv.style.backgroundColor = "#e8f5e9";
        resultadoDiv.style.color = "#1b5e20";
        resultadoDiv.innerHTML = "Resposta correta! O plantio em curvas de nível reduz a velocidade da enxurrada, protegendo a camada fértil do solo.";
    } else {
        resultadoDiv.style.backgroundColor = "#ffebee";
        resultadoDiv.style.color = "#c62828";
        resultadoDiv.innerHTML = "Resposta incorreta. Tente novamente! Lembre-se de buscar técnicas que preservem a estrutura natural da terra.";
    }
}