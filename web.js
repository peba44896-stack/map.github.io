const quiz = [
    { img: "23eb8f78370db5528290cb3496cfd432.jpg", answer: "Jojo", options: ["Jojo","Solo leveling","Demon slayers","Bleach"] },
    { img: "water_seven.webp", answer: "One piece", options: ["Naruto","pokemon","Dragon ball","One piece"] },
    { img: "Kyogoku_House_29.webp", answer: "Demon slayers", options: ["Demon slayers","One piece","Hunter x hunter","Bleach"] },
    { img: "486800157_961489219430542_4510388912102311524_n.jpg", answer: "jujutsu kaizen", options: ["jujutsu kaizen","Naruto","Solo leveling","Demon slayers"] },
    { img: "0892c5669272a1d0c1f29d2fc6167a06.jpg", answer: "Naruto", options: ["Naruto","Dragon ball","Jojo","One piece"] }
];

let current = 0;
let score = 0;

const startScreen = document.getElementById("start-screen");
const startBtn = document.getElementById("start-btn");
const quizContainer = document.getElementById("quiz-container");
const quizImage = document.getElementById("quiz-image");
const resultText = document.getElementById("result");
const optionButtons = [
    document.getElementById("option1"),
    document.getElementById("option2"),
    document.getElementById("option3"),
    document.getElementById("option4")
];


startBtn.addEventListener("click", () => {
    startScreen.style.display = "none";
    quizContainer.style.display = "block";
    loadQuiz();
});

function loadQuiz() {
    const q = quiz[current];
    quizImage.src = q.img;
    quizImage.parentElement.classList.remove("slideIn");
    void quizImage.parentElement.offsetWidth;
    quizImage.parentElement.classList.add("slideIn");
    optionButtons.forEach((btn, index) => {
        btn.textContent = q.options[index];
        btn.disabled = false;
        btn.classList.remove("correct", "wrong");
    });

    resultText.textContent = "";

    
    const colors = ["#f5f5f5","#ffe4e1","#cce7ff","#d5ffd5","#fff0b3"];
    document.body.style.background = colors[Math.floor(Math.random()*colors.length)];
}

function checkAnswer(selected) {
    const q = quiz[current];

    
    optionButtons[selected].classList.add(q.options[selected] === q.answer ? "correct" : "wrong");


    if(q.options[selected] === q.answer){
        resultText.textContent = "ถูกต้อง! ";
        score++;
    } else {
        resultText.textContent = `ผิด!  คำตอบคือ: ${q.answer}`;
        const correctIndex = q.options.indexOf(q.answer);
        optionButtons[correctIndex].classList.add("correct");
    }

    optionButtons.forEach(btn => btn.disabled = true);

    current++;
    if(current < quiz.length){
        setTimeout(loadQuiz, 1500);
    } else {
        setTimeout(showEndGame, 1500);
    }
}

function showEndGame() {
    resultText.textContent = `จบเกม! 🎮 คะแนนของคุณ: ${score}/${quiz.length}`;
    quizImage.style.display = "none";
    document.querySelector(".options").style.display = "none";

    const restartBtn = document.createElement("button");
    restartBtn.textContent = "เริ่มใหม่";
    restartBtn.id = "restart-btn";  
    restartBtn.onclick = () => location.reload();
    document.body.appendChild(restartBtn);
}

optionButtons.forEach((btn, index) => {
    btn.addEventListener("click", () => checkAnswer(index));
});


