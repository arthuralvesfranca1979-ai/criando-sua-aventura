const story = {
    'start': {
        text: "Você é Kit, um gato astronauta, e sua nave acabou de ser atingida por um asteroide. O alarme pisca vermelho. Você deve priorizar o conserto do motor principal (que te tira daqui) ou o sistema de suporte de vida (que te mantém vivo por mais tempo)?",
        choices: [
            { text: "Priorizar Conserto do Motor (Risco Alto)", next: 'repairEngine' },
            { text: "Priorizar Suporte de Vida (Segurança)", next: 'fixLifeSupport' }
        ]
    },
    'repairEngine': {
        text: "Você corre para a sala do motor. O dano é grande, mas consertável. Você precisa de um fusível raro, que está guardado no compartimento de carga ou na sala de ferramentas, que está pegando fogo.",
        choices: [
            { text: "Buscar no Compartimento de Carga", next: 'cargoSearch' },
            { text: "Enfrentar o Fogo na Sala de Ferramentas", next: 'fireRisk' }
        ]
    },
    'fixLifeSupport': {
        text: "O sistema de oxigênio volta a funcionar, mas a energia da nave está quase no fim. Você deve economizar a pouca energia para enviar um sinal de socorro ou usá-la para ativar os escudos de emergência?",
        choices: [
            { text: "Enviar Sinal de Socorro (Esperança)", next: 'sendDistress' },
            { text: "Ativar Escudos (Defesa Imediata)", next: 'shieldsUp' }
        ]
    },
    'cargoSearch': {
        text: "Você encontra o fusível, mas ele está sendo guardado por um rato-espacial mutante! Você tenta suborná-lo com um petisco espacial de atum ou ataca-o com sua garra biônica?",
        choices: [
            { text: "Usar o Petisco de Atum", next: 'tunaSuccess' },
            { text: "Atacar o Rato-Espacial", next: 'ratAttack' }
        ]
    },
    'fireRisk': {
        text: "Você entra na sala em chamas. É muito quente! Você consegue pegar o fusível, mas sofre queimaduras sérias. Você tem o que precisa, mas está ferido.",
        choices: [
            { text: "Instalar o Fusível e Fugir", next: 'escapeWounded' }
        ]
    },
    'sendDistress': {
        text: "Você envia o sinal de socorro, mas ele é fraco. Pouco depois, uma nave de piratas se aproxima, atraída pela sua nave danificada! Você não tem escudos.",
        choices: [
            { text: "Tentar se esconder dos Piratas", next: 'pirateCapture' }
        ]
    },
    'shieldsUp': {
        text: "Os escudos protegem a nave por um tempo, mas a energia acaba. Uma nave de resgate da Frota Feline chega a tempo, atraída pelo seu escudo residual de energia!",
        choices: [
            { text: "Ser Resgatado", next: 'goodEnding' }
        ]
    },
    'tunaSuccess': {
        text: "O rato-espacial adora o petisco e te dá o fusível! Você conserta o motor e escapa do campo de asteroides. Você se torna um herói!",
        choices: [
            { text: "Fugir para a Glória", next: 'greatEnding' }
        ]
    },
    'ratAttack': {
        text: "Você ataca e vence, mas o fusível cai em um buraco negro miniatura acidentalmente ativado durante a luta. Sem motor, você fica à deriva para sempre.",
        choices: [
            { text: "Ficar à Deriva", next: 'tragicEnding' }
        ]
    },
    'escapeWounded': {
        text: "Você conserta o motor, mas suas feridas são graves demais. Você chega à base, mas precisa de meses de recuperação.",
        choices: [
            { text: "Fim Heróico, Mas Doloroso", next: 'minorEnding' }
        ]
    },
    'pirateCapture': {
        text: "Os piratas te encontram, roubam seus petiscos e te vendem para uma arena de lutas intergaláctica. Seu pior pesadelo. Miau.",
        choices: [
            { text: "Fim de Escravidão", next: 'tragicEnding' }
        ]
    },

    // --- FINAIS ---
    'greatEnding': {
        text: "FINAL GLORIOSO! Kit o Gato Espacial recebe a Medalha da Pata de Ouro por sua inteligência e por ter escapado de um rato-espacial. A lenda de Kit será cantada por toda a galáxia. 🏆",
        choices: []
    },
    'goodEnding': {
        text: "FINAL SATISFATÓRIO! Você foi resgatado com sucesso! A nave está danificada, mas sua vida e sua missão foram salvas pela Frota Feline. Bem-vindo de volta! 😸",
        choices: []
    },
    'minorEnding': {
        text: "FINAL DOLOROSO! Você escapa, mas a dor das queimaduras te ensinará a nunca mais subestimar a segurança. Um longo caminho de recuperação te espera. 🩹",
        choices: []
    },
    'tragicEnding': {
        text: "FIM CATASTRÓFICO! Seja devorado pelo buraco negro ou vendido como escravo, Kit se torna uma nota de rodapé triste na história espacial. 💀",
        choices: []
    }
};

// Variáveis DOM
const storyText = document.getElementById('story-text');
const choicesContainer = document.getElementById('choices-container');
const restartButton = document.getElementById('restart-button');

/**
 * Atualiza a tela do jogo para um novo estado (cena).
 * @param {string} stateKey - A chave do estado no objeto 'story'.
 */
function updateGame(stateKey) {
    const state = story[stateKey];
    
    // 1. Atualiza o texto da história
    storyText.textContent = state.text;
    
    // 2. Limpa os botões de escolhas anteriores
    choicesContainer.innerHTML = '';
    
    // 3. Cria novos botões de escolha
    if (state.choices.length > 0) {
        state.choices.forEach(choice => {
            const button = document.createElement('button');
            button.textContent = choice.text;
            // Define o que acontece ao clicar: chama updateGame com o próximo estado
            button.onclick = () => updateGame(choice.next); 
            choicesContainer.appendChild(button);
        });
        // Esconde o botão de recomeçar se houver escolhas
        restartButton.style.display = 'none';
    } else {
        // Se não houver escolhas, é um final, então mostra o botão de recomeçar
        restartButton.style.display = 'block';
    }
}

/**
 * Inicia o jogo no estado 'start'.
 */
function startGame() {
    updateGame('start');
}

// Inicia o jogo assim que a página carrega
startGame();