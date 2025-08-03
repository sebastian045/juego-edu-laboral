// Reemplaza el arreglo "questions" con esta nueva versión con niveles

const levels = [
  {
    name: "Nivel 1: Prevención Básica",
    questions: [
      {
        q: "¿Qué enfermedad afecta la muñeca por movimientos repetitivos?",
        options: ["Fatiga visual", "Túnel carpiano", "Lumbalgia"],
        correct: 1,
        img: "img/tunel_carpiano.jpg"
      },
      {
        q: "¿Cómo evitar fatiga visual?",
        options: ["Pausas cada 20 min", "Usar guantes", "Evitar agua fría"],
        correct: 0,
        img: "img/fatiga_visual.jpg"
      },
      {
        q: "¿Qué equipo protege los oídos del ruido excesivo?",
        options: ["Guantes", "Tapones auditivos", "Gafas"],
        correct: 1,
        img: "img/tapones.jpg"
      }
    ]
  },
  {
    name: "Nivel 2: Riesgos Ergonómicos",
    questions: [
      {
        q: "¿Qué enfermedad es causada por cargar peso incorrectamente?",
        options: ["Lumbalgia", "Estrés", "Hipoacusia"],
        correct: 0,
        img: "img/lumbalgia.jpg"
      },
      {
        q: "¿Qué postura es ideal para trabajar frente a un computador?",
        options: ["Encorvado con cuello abajo", "Espalda recta, pies apoyados", "De pie"],
        correct: 1,
        img: "img/postura.jpg"
      },
      {
        q: "¿Qué recomendación mejora la ergonomía laboral?",
        options: ["Evitar pausas activas", "Silla sin soporte lumbar", "Pantalla a nivel de los ojos"],
        correct: 2,
        img: "img/ergonomia.jpg"
      }
    ]
  },
  {
    name: "Nivel 3: Legislación y Cultura de Prevención",
    questions: [
      {
        q: "¿Qué es una enfermedad laboral?",
        options: ["Una enfermedad por clima", "Una enfermedad en vacaciones", "Una causada por el trabajo"],
        correct: 2,
        img: "img/enfermedad_laboral.jpg"
      },
      {
        q: "¿Qué órgano del Estado regula las enfermedades laborales?",
        options: ["Ministerio de Cultura", "Ministerio de Defensa", "Ministerio de Trabajo"],
        correct: 2,
        img: "img/ministerio_trabajo.jpg"
      },
      {
        q: "¿Qué documento declara una enfermedad como laboral?",
        options: ["Contrato laboral", "Dictamen médico laboral", "Licencia de conducción"],
        correct: 1,
        img: "img/certificado_medico.jpg"
      }
    ]
  }
];

let currentLevel = 0;
let currentQuestion = 0;
let score = 0;
let health = 100;
let timeLeft = 40;
let timerId;

function startGame() {
  currentLevel = 0;
  currentQuestion = 0;
  score = 0;
  health = 100;
  timeLeft = 40;

  document.getElementById("start-screen").style.display = "none";
  document.getElementById("game-screen").style.display = "block";

  updateHUD();
  startTimer();
  loadQuestion();
}

function updateHUD() {
  document.getElementById("score-value").innerText = score;
  document.getElementById("health-inner").style.width = health + "%";
}

function startTimer() {
  clearInterval(timerId);
  timerId = setInterval(() => {
    timeLeft--;
    document.getElementById("time").innerText = timeLeft;
    if (timeLeft <= 0) gameOver();
  }, 1000);
}

function loadQuestion() {
  clearResult();
  const q = levels[currentLevel].questions[currentQuestion];
  document.getElementById("question").innerText = `${levels[currentLevel].name}\n\n${q.q}`;
  document.getElementById("question-image").innerHTML = `<img src="${q.img}" alt="">`;
  const opts = document.getElementById("options");
  opts.innerHTML = "";
  q.options.forEach((o, i) => {
    const btn = document.createElement("button");
    btn.innerText = o;
    btn.className = "option";
    btn.onclick = () => checkAnswer(i);
    opts.appendChild(btn);
  });
}

function clearResult() {
  document.getElementById("result").innerText = "";
  document.getElementById("nextBtn").style.display = "none";
}

function checkAnswer(selected) {
  const q = levels[currentLevel].questions[currentQuestion];
  const result = document.getElementById("result");
  if (selected === q.correct) {
    result.innerText = "✅ Correcto +20 pts ❤️";
    score += 20;
    health = Math.min(health + 10, 100);
  } else {
    result.innerText = "❌ Incorrecto -10 pts 💔";
    score = Math.max(score - 10, 0);
    health -= 20;
  }
  updateHUD();
  disableOptions();
  document.getElementById("nextBtn").style.display = "inline-block";
  if (health <= 0) gameOver();
}

function disableOptions() {
  document.querySelectorAll(".option").forEach(b => b.disabled = true);
}

function nextQuestion() {
  currentQuestion++;
  if (currentQuestion < levels[currentLevel].questions.length) {
    loadQuestion();
  } else if (currentLevel + 1 < levels.length) {
    currentLevel++;
    currentQuestion = 0;

    const gameScreen = document.getElementById("game-screen");
    const transition = document.createElement("div");
    transition.id = "level-transition";
    transition.innerHTML = `
      <div style="background: linear-gradient(to bottom, #003366, #001133); color: #fff; padding: 30px; border-radius: 20px; box-shadow: 0 0 20px #00ccff; text-align: center; font-family: sans-serif; animation: fadeIn 0.8s ease;">
        <h2 style='font-size: 2em; margin-bottom: 10px;'>🎉 ¡Felicidades!</h2>
        <p style='margin: 10px 0;'>Has completado el nivel anterior</p>
        <p style='margin: 10px 0;'><strong>Prepárate para el <br>${levels[currentLevel].name}</strong></p>
        <p style='margin-top: 20px;'>🕹️ Presiona cualquier tecla para continuar...</p>
      </div>`;

    gameScreen.innerHTML = "";
    gameScreen.appendChild(transition);
    document.addEventListener("keydown", continueToNextLevel, { once: true });
  } else {
    endGame();
  }
}

function continueToNextLevel() {
  document.getElementById("game-screen").innerHTML = `
    <div id="hud">
      <div id="score">Puntaje: <span id="score-value">${score}</span></div>
      <div id="health-bar">
        <div id="health-inner" style="width: ${health}%"></div>
      </div>
      <div id="timer">⏱️ <span id="time">${timeLeft}</span> s</div>
    </div>
    <div id="question-image"></div>
    <div id="question"></div>
    <div id="options"></div>
    <div id="result"></div>
    <button id="nextBtn" onclick="nextQuestion()">➡️ Siguiente</button>
  `;
  loadQuestion();
}

function gameOver() {
  clearInterval(timerId);
  document.getElementById("health-inner").style.width = "0%";
  endGame();
}

function endGame() {
  clearInterval(timerId);
  document.getElementById("game-screen").style.display = "none";
  document.getElementById("end-screen").style.display = "block";

  let mensaje = "";
  let estrellas = 0;

  if (score >= 140) {
    mensaje = "🏆 ¡Excelente! Eres un Maestro en Salud Laboral 💙";
    estrellas = 3;
  } else if (score >= 80) {
    mensaje = "✨ ¡Buen trabajo! Sigue entrenando y serás un experto.";
    estrellas = 2;
  } else {
    mensaje = "💡 ¡Sigue aprendiendo! Cada intento te hace mejor.";
    estrellas = 1;
  }

  document.getElementById("final-score").innerHTML = `
    <p>Puntaje final: <strong>${score}</strong> pts</p>
    <p>Vida restante: <strong>${health}%</strong></p>
    <p>${mensaje}</p>
    <div class="stars">
      ${"<img src='img/estrella.jpg' class='star'>".repeat(estrellas)}
    </div>
  `;
}

function restartGame() {
  currentLevel = 0;
  currentQuestion = 0;
  score = 0;
  health = 100;
  timeLeft = 40;
  document.getElementById("end-screen").style.display = "none";
  startGame();
}





