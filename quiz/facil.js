const questions = [
  {
    question: "O que é um antivírus?",
    options: ["Um programa de edição de texto", "Um sistema para proteger contra ameaças virtuais", "Um software que aumenta a velocidade da internet", "Um jogo de simulação de rede"],
    correct: 1
  },
  {
    question: "Qual é uma prática comum para criar uma senha segura?",
    options: ["Combinar letras maiúsculas, minúsculas, números e símbolos", "Usar o nome do seu pet", "Usar apenas números", "Repetir a mesma senha em todos os sites"],
    correct: 0
  },
  {
    question: "O que é phishing?",
    options: ["Um tipo de firewall", "Um programa de backup automático", "Uma tentativa de obter informações confidenciais por meio de engano", "Um antivírus gratuito"],
    correct: 2
  },
  {
    question: "Qual destas opções não é uma boa prática de segurança?",
    options: ["Compartilhar senhas com amigos de confiança", "Evitar clicar em links suspeitos", "Usar autenticação em dois fatores", "Atualizar o sistema operacional"],
    correct: 0
  },
  {
    question: "O que faz um firewall?",
    options: ["Controla o brilho da tela", "Protege a rede contra acessos não autorizados", "Labareda", "Impede que o computador desligue sozinho"],
    correct: 1
  }
];

let currentQuestion = 0;
let score = 0;

const questionEl = document.getElementById("question");
const optionsEl = document.getElementById("options");
const progressText = document.querySelector(".progress-text");
const progressFill = document.querySelector(".progress-fill");

function loadQuestion(index) {
  const q = questions[index];
  questionEl.textContent = q.question;
  optionsEl.innerHTML = "";

  q.options.forEach((option, i) => {
    const div = document.createElement("div");
    div.classList.add("option");
    div.textContent = option;
    div.addEventListener("click", () => checkAnswer(div, i));
    optionsEl.appendChild(div);
  });

  // atualizar progresso
  progressText.textContent = `Pergunta ${index + 1} de ${questions.length}`;
  progressFill.style.width = `${((index + 1) / questions.length) * 100}%`;
}

function checkAnswer(selected, i) {
  const q = questions[currentQuestion];
  const options = document.querySelectorAll(".option");

  options.forEach(o => o.style.pointerEvents = "none");

  if (i === q.correct) {
    selected.classList.add("correct");
    score++;
  } else {
    selected.classList.add("wrong");
    options[q.correct].classList.add("correct");
  }
}

document.querySelector(".next").addEventListener("click", () => {
  if (currentQuestion < questions.length - 1) {
    currentQuestion++;
    loadQuestion(currentQuestion);
  } else {
    questionEl.textContent = `Fim do Quiz! Você acertou ${score} de ${questions.length}`;
    optionsEl.innerHTML = "";
    document.querySelector(".buttons").style.display = "none";
  }
});

document.querySelector(".prev").addEventListener("click", () => {
  if (currentQuestion > 0) {
    currentQuestion--;
    loadQuestion(currentQuestion);
  }
});

// carregar primeira pergunta
loadQuestion(currentQuestion);