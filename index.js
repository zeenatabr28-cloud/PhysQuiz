const quizData = [
  {
    question: "What has mass and takes up space:",
    options: ["Volume", "Matter", "Particle Position", "Weight"],
    answer: "Matter"
  },
  {
    question: "The transformation of a gas into a solid:",
    options: ["Condensation", "Sublimation", "Freezing", "Melting"],
    answer: "Sublimation"
  },
  {
    question: "An ion with 13 protons, 14 neatrons ans a charge of 3+ has an atomic number of:",
    options: ["13", "14", "17", "27"],
    answer: "13"
  },
  {
    question: "Which of these elements has the largetst atomic radius: ",
    options: ["Sodium", "Aluminium", "Silicon", "Chlorine"],
    answer: "Sodium"
  },
  {
    question: "How many valence electrons are transferred from a calcium atom to iodine in the formation of the compound calcium atom:",
    options: ["0", "1", "2", "3"],
    answer: "2"
  },
  {
    question: "Which of the following correctly describes the structure of asilicon dioxide:",
    options: ["Simple molecular structure", "Giant ionic", "Giant covalent structure", "Giant mtealic structure"],
    answer: "Giant covalent structure"
  },
  {
    question: "A single disturbance that moves through a medium is called a:",
    options: ["Wave", "Pulse", "Crest", "compression"],
    answer: "Pulse"
  },
  {
    question: "A physics student observes that 30 wavelengths are genrated in 12 seconds by the vibrating beam of a wave tank. WHat id the frequency of the vibration of the beam?",
    options: ["0,4 Hz", "2,5 Hz", "5 Hz", "360 Hz"],
    answer: "2,5 Hz"
  },
  {
    question: "What is the period of a sound wave with a frequency of 20kHz aand a speed od 340 m/s?",
    options: ["0,05 s", "5 x 1/100 000", "1,7 x 1/100", "50 s"],
    answer: "0,05 s"
  },
  {
    question: "The loudness of sound as percieved by the human ear and brain depends on the sound's",
    options: ["Frequency only", "Amplitude and frequency", "Amplitude", "Velocity"],
    answer: "Amplitude only"
  },
  {
    question: "Of all the types of electromagnetic rays, gamma rays have the greatest penetration ablility, because the have:",
    options: ["The longest wavelength", "A particle nature", "The highest quality", "The highest speed"],
    answer: "The highest frequency"
  },
  {
    question: "Which type of changes obey the Law of Conservation of Mass?",
    options: ["Only physical changes", "Only chemical changes", "Only phase changes", "Physical and chemical changes"],
    answer: "Only chemical changes"
  },
  {
    question: "Which of the following symbol means a substance is in a water solution?",
    options: ["(aq)", "(w)", "(s)", "(l)"],
    answer: "(aq)"
  },
  {
    question: "A solid produced by a chemical reaction in solution that separates from the solution is called:",
    options: ["a precipitate", "a molecule", "a reactant", "a mass of production"],
    answer: " a precipitate"
  },
  {
    question: "Which of the following symbol means a substance is in a water solution?",
    options: ["(aq)", "(w)", "(s)", "(l)"],
    answer: "(aq)"
  },
  {
    question: "A positivley charged object:",
    options: ["Has a deficiency of protons", "Has a deficiency of neutrons", "Has a deficiency of electrons", "Has an excess of electrons"],
    answer: "Has a deficiency of electrons"
  },
  {
    question: "When additional resistors are connected in parallel without changing the voltage source, the total resistance will ... and the current will...",
    options: ["increase;decrease", "increase;increase", "decrease;decrease", "decrease increase"],
    answer: "decrease;increase"
  },
  {
    question: "The minimum number of one-dimensional vectors of unequal magnitude whose vector sum will be zero is:",
    options: ["Two", "Three", "Four", "Any number"],
    answer: "Two"
  }
];

let currentQuestion = 0;
let score = 0;
let timeLeft = 30;
let timerInterval;
const timerEl = document.getElementById('time');
const questionEl = document.querySelector('.question');
const optionsEl = document.querySelector('.options');
const resultEl = document.querySelector('.result');
const scoreEl = document.getElementById('score');
const restartBtn = document.querySelector('.restart-btn');

function loadQuestion() {
  if (currentQuestion >= quizData.length) {
    endQuiz();
    return;
  }
  clearInterval(timerInterval);
  timeLeft = 30;
  timerEl.textContent = timeLeft;
  startTimer();
  const currentQuiz = quizData[currentQuestion];
  questionEl.textContent = currentQuiz.question;
  optionsEl.innerHTML = ''; // Clear previous options
  currentQuiz.options.forEach(option => {
    const button = document.createElement('button');
    button.classList.add('option');
    button.textContent = option;
    button.onclick = () => checkAnswer(option);
    optionsEl.appendChild(button);
  });
}

function checkAnswer(selectedOption) {
  if (selectedOption === quizData[currentQuestion].answer) {
      score++;
    }
  currentQuestion++;
  loadQuestion();
}

function startTimer() {
    timerInterval = setInterval(() => {
      timeLeft--;
      timerEl.textContent = timeLeft;
      if (timeLeft <= 0) {
      clearInterval(timerInterval);
      endQuiz();
    }
  }, 1000);
}

function endQuiz() {
  clearInterval(timerInterval);
  questionEl.style.display = 'none';
  optionsEl.style.display = 'none';
  resultEl.style.display = 'block';
  scoreEl.textContent = score;
  restartBtn.style.display = 'block';
}

restartBtn.addEventListener('click', () => {
  
  currentQuestion = 0;
  score = 0;
  timeLeft = 30;
  timerEl.textContent = timeLeft;

  questionEl.style.display = 'block';
  optionsEl.style.display = 'flex'; 
  resultEl.style.display = 'none';
  restartBtn.style.display = 'none';

  loadQuestion();
});

loadQuestion();