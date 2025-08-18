document.addEventListener('DOMContentLoaded', () => {
    // =================================================================================
    // CÓDIGO COM A FUNCIONALIDADE DE VOZ RESTAURADA
    // =================================================================================

    // --- ELEMENTOS DA PÁGINA ---
    const screens = {
        start: document.getElementById('start-screen'),
        game: document.getElementById('game-screen'),
        score: document.getElementById('score-screen'),
    };
    const buttons = {
        start: document.getElementById('start-button'),
        restart: document.getElementById('restart-button'),
    };
    const gameElements = {
        questionText: document.getElementById('question-text'),
        polygonImage: document.getElementById('polygon-image'),
        optionsContainer: document.getElementById('options-container'),
        progressIndicator: document.getElementById('current-question-number'),
    };
    const scoreElements = {
        correct: document.getElementById('correct-answers'),
        wrong: document.getElementById('wrong-answers'),
        feedback: document.getElementById('feedback-text'),
        confettiContainer: document.getElementById('confetti-container'),
    };
    const sounds = {
        success: document.getElementById('success-sound'),
        error: document.getElementById('error-sound'),
        cheering: document.getElementById('cheering-sound'),
    };
    
    // --- BASE DE DADOS DE PERGUNTAS (ESTÁVEL E VERIFICADA) ---
    const allQuestions = [
        { image: "assets/polygons/triangulo.svg", nomeCorreto: "Triângulo", ladosVerticesCorreto: "3 lados, 3 vértices", opcoesNome: ["Triângulo", "Quadrado", "Círculo", "Losango"], opcoesLadosVertices: ["3 lados, 3 vértices", "4 lados, 4 vértices", "5 lados, 5 vértices", "Não possui lados retos"] },
        { image: "assets/polygons/quadrado.svg", nomeCorreto: "Quadrado", ladosVerticesCorreto: "4 lados, 4 vértices", opcoesNome: ["Quadrado", "Retângulo", "Pentágono", "Triângulo"], opcoesLadosVertices: ["4 lados, 4 vértices", "5 lados, 5 vértices", "6 lados, 6 vértices", "3 lados, 3 vértices"] },
        { image: "assets/polygons/retangulo.svg", nomeCorreto: "Retângulo", ladosVerticesCorreto: "4 lados, 4 vértices", opcoesNome: ["Retângulo", "Quadrado", "Elipse", "Trapézio"], opcoesLadosVertices: ["4 lados, 4 vértices", "8 lados, 8 vértices", "Não possui vértices", "6 lados, 6 vértices"] },
        { image: "assets/polygons/pentagono.svg", nomeCorreto: "Pentágono", ladosVerticesCorreto: "5 lados, 5 vértices", opcoesNome: ["Pentágono", "Hexágono", "Heptágono", "Octógono"], opcoesLadosVertices: ["5 lados, 5 vértices", "6 lados, 6 vértices", "4 lados, 4 vértices", "7 lados, 7 vértices"] },
        { image: "assets/polygons/hexagono.svg", nomeCorreto: "Hexágono", ladosVerticesCorreto: "6 lados, 6 vértices", opcoesNome: ["Hexágono", "Pentágono", "Octógono", "Nonágono"], opcoesLadosVertices: ["6 lados, 6 vértices", "5 lados, 5 vértices", "7 lados, 7 vértices", "8 lados, 8 vértices"] },
        { image: "assets/polygons/heptagono.svg", nomeCorreto: "Heptágono", ladosVerticesCorreto: "7 lados, 7 vértices", opcoesNome: ["Heptágono", "Hexágono", "Octógono", "Nonágono"], opcoesLadosVertices: ["7 lados, 7 vértices", "8 lados, 8 vértices", "9 lados, 9 vértices", "6 lados, 6 vértices"] },
        { image: "assets/polygons/octogono.svg", nomeCorreto: "Octógono", ladosVerticesCorreto: "8 lados, 8 vértices", opcoesNome: ["Octógono", "Heptágono", "Nonágono", "Hexágono"], opcoesLadosVertices: ["8 lados, 8 vértices", "9 lados, 9 vértices", "7 lados, 7 vértices", "6 lados, 6 vértices"] },
        { image: "assets/polygons/nonagono.svg", nomeCorreto: "Nonágono", ladosVerticesCorreto: "9 lados, 9 vértices", opcoesNome: ["Nonágono", "Octógono", "Heptágono", "Círculo"], opcoesLadosVertices: ["9 lados, 9 vértices", "8 lados, 8 vértices", "7 lados, 7 vértices", "10 lados, 10 vértices"] },
        { image: "assets/polygons/circulo.svg", nomeCorreto: "Círculo", ladosVerticesCorreto: "Não possui lados retos", opcoesNome: ["Círculo", "Elipse", "Triângulo", "Quadrado"], opcoesLadosVertices: ["Não possui lados retos", "1 lado, 1 vértice", "4 lados, 4 vértices", "Lados infinitos"] },
        { image: "assets/polygons/losango.svg", nomeCorreto: "Losango", ladosVerticesCorreto: "4 lados, 4 vértices", opcoesNome: ["Losango", "Quadrado", "Trapézio", "Paralelogramo"], opcoesLadosVertices: ["4 lados, 4 vértices", "3 lados, 3 vértices", "5 lados, 5 vértices", "4 lados, 5 vértices"] },
        { image: "assets/polygons/trapezio.svg", nomeCorreto: "Trapézio", ladosVerticesCorreto: "4 lados, 4 vértices", opcoesNome: ["Trapézio", "Retângulo", "Losango", "Hexágono"], opcoesLadosVertices: ["4 lados, 4 vértices", "5 lados, 4 vértices", "4 lados, 3 vértices", "2 lados paralelos"] },
        { image: "assets/polygons/elipse.svg", nomeCorreto: "Elipse", ladosVerticesCorreto: "Não possui vértices", opcoesNome: ["Elipse", "Círculo", "Retângulo", "Ovo"], opcoesLadosVertices: ["Não possui vértices", "2 lados, 2 vértices", "4 lados, 4 vértices", "1 lado, 0 vértices"] },
        { image: "assets/polygons/paralelogramo.svg", nomeCorreto: "Paralelogramo", ladosVerticesCorreto: "4 lados, 4 vértices", opcoesNome: ["Paralelogramo", "Retângulo", "Trapézio", "Losango"], opcoesLadosVertices: ["4 lados, 4 vértices", "6 lados, 6 vértices", "4 lados, 2 vértices", "Lados opostos paralelos"] },
        { image: "assets/polygons/triangulo-retangulo.svg", nomeCorreto: "Triângulo Retângulo", ladosVerticesCorreto: "3 lados, 3 vértices", opcoesNome: ["Triângulo Retângulo", "Triângulo", "Quadrado", "Trapézio"], opcoesLadosVertices: ["3 lados, 3 vértices", "1 ângulo de 90°", "4 lados, 3 vértices", "3 lados, 4 vértices"] },
        { image: "assets/polygons/triangulo-isosceles.svg", nomeCorreto: "Triângulo Isósceles", ladosVerticesCorreto: "3 lados, 3 vértices", opcoesNome: ["Triângulo Isósceles", "Triângulo Retângulo", "Losango", "Pentágono"], opcoesLadosVertices: ["3 lados, 3 vértices", "2 lados iguais", "3 lados iguais", "1 ângulo reto"] }
    ];

    // --- VARIÁVEIS DE ESTADO DO JOGO ---
    let currentRoundQuestions = [];
    let currentPolygonIndex = 0;
    let isAskingForName = true;
    let score = 0;
    const QUESTIONS_PER_ROUND = 10;
    
    // --- ÁUDIO E VOZ (CÓDIGO DE VOZ REINSERIDO) ---
    const synth = window.speechSynthesis;
    let ptBrVoice = null;
    function loadVoices() {
        if (!synth) return;
        // A lista de vozes pode demorar a carregar em alguns navegadores
        setTimeout(() => {
            const voices = synth.getVoices();
            ptBrVoice = voices.find(voice => voice.lang === 'pt-BR') || voices.find(voice => voice.lang.startsWith('pt'));
        }, 50);
    }
    if (synth && synth.onvoiceschanged !== undefined) {
        synth.onvoiceschanged = loadVoices;
    }
    loadVoices();
    function speak(text) {
        if (!synth) return;
        if (!ptBrVoice) {
            // Tenta carregar a voz novamente se não encontrou da primeira vez
            loadVoices();
        }
        const utterance = new SpeechSynthesisUtterance(text);
        utterance.voice = ptBrVoice;
        utterance.rate = 0.9;
        utterance.pitch = 1.1;
        synth.speak(utterance);
    }
    
    // --- FUNÇÕES PRINCIPAIS DO JOGO ---
    function shuffleArray(array) {
        const newArr = [...array];
        for (let i = newArr.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [newArr[i], newArr[j]] = [newArr[j], newArr[i]];
        }
        return newArr;
    }

    function startGame() {
        score = 0;
        currentPolygonIndex = 0;
        isAskingForName = true;
        currentRoundQuestions = shuffleArray(allQuestions).slice(0, QUESTIONS_PER_ROUND);
        showScreen('game');
        displayCurrentQuestion();
    }

    function displayCurrentQuestion() {
        if (currentPolygonIndex >= currentRoundQuestions.length) {
            showFinalScore();
            return;
        }

        const questionData = currentRoundQuestions[currentPolygonIndex];
        gameElements.progressIndicator.textContent = `Polígono ${currentPolygonIndex + 1} de ${QUESTIONS_PER_ROUND}`;
        gameElements.polygonImage.src = questionData.image;
        gameElements.polygonImage.alt = questionData.nomeCorreto;
        gameElements.optionsContainer.innerHTML = '';
        
        const options = isAskingForName ? questionData.opcoesNome : questionData.opcoesLadosVertices;
        const shuffledOptions = shuffleArray(options);

        gameElements.questionText.textContent = isAskingForName ? "Qual é o nome deste polígono?" : "Quantos lados e vértices ele tem?";
        
        shuffledOptions.forEach(option => {
            const button = document.createElement('button');
            button.textContent = option;
            button.classList.add('option-btn');
            button.onclick = () => handleAnswer(button, option);
            gameElements.optionsContainer.appendChild(button);
        });
    }

    function handleAnswer(button, selectedOption) {
        document.querySelectorAll('.option-btn').forEach(btn => btn.disabled = true);
        
        const questionData = currentRoundQuestions[currentPolygonIndex];
        const correctAnswer = isAskingForName ? questionData.nomeCorreto : questionData.ladosVerticesCorreto;
        const isCorrect = selectedOption.trim() === correctAnswer.trim();

        button.classList.add(isCorrect ? 'correct' : 'incorrect');
        
        if (isCorrect) {
            score++;
            // **** LÓGICA DE VOZ CORRIGIDA AQUI ****
            if (isAskingForName) {
                speak(questionData.nomeCorreto); // Fala a pronúncia
            } else {
                playSound('success'); // Toca o som de acerto
            }
        } else {
            playSound('error');
            const correctBtn = Array.from(gameElements.optionsContainer.children).find(btn => btn.textContent.trim() === correctAnswer.trim());
            correctBtn?.classList.add('correct');
        }

        setTimeout(() => {
            isAskingForName = !isAskingForName;
            if (isAskingForName) {
                currentPolygonIndex++;
            }
            displayCurrentQuestion();
        }, 2000);
    }

    function showFinalScore() {
        showScreen('score');
        const totalAnswers = currentRoundQuestions.length * 2;
        const correctCount = score;
        scoreElements.correct.textContent = correctCount;
        scoreElements.wrong.textContent = totalAnswers - correctCount;
        
        if (correctCount === totalAnswers) {
            scoreElements.feedback.textContent = 'Parabéns!!!!! Você tirou 100%!!!';
            playSound('cheering');
            triggerConfetti();
        } else if (correctCount >= 14) {
            scoreElements.feedback.textContent = 'Quase!! Vamos tentar de novo e tentar tirar 10?';
        } else {
            scoreElements.feedback.textContent = 'O que está acontecendo? Está com dúvidas? Pegue o livro!';
        }
    }
    
    function showScreen(screenKey) {
        Object.values(screens).forEach(screen => screen.classList.remove('active'));
        screens[screenKey].classList.add('active');
    }
    
    function triggerConfetti() {
        scoreElements.confettiContainer.innerHTML = '';
        for (let i = 0; i < 100; i++) {
            const c = document.createElement('div');
            c.classList.add('confetti');
            c.style.left = Math.random() * 100 + 'vw';
            c.style.animationDelay = Math.random() * 2 + 's';
            c.style.backgroundColor = `hsl(${Math.random() * 360}, 90%, 60%)`;
            scoreElements.confettiContainer.appendChild(c);
        }
    }

    function playSound(type) {
        if (sounds[type]) {
            sounds[type].currentTime = 0;
            sounds[type].play();
        }
    }

    // --- INICIALIZAÇÃO DO JOGO ---
    buttons.start.addEventListener('click', startGame);
    buttons.restart.addEventListener('click', startGame);
});