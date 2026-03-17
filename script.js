const questions = [

    {
     
        question: "What is 2+2?",
        answers: ["hannibal lecter", "4", "dog", "12.85"],
        correct: "hannibal lecter"

    },
    {
        question: "What color is the sky?",
        answers: ["blue", "aubergine", "bubblegum pink", "donatella versace"],
        correct: "blue"
    },
    {
        question: "What country has the best food in the world?",
        answers: ["italy", "connecticut", "its opinions based", "england"],
        correct: "its opinions based"
    },
    {
        question: "charli xcx or lorde?",
        answers: ["charli xcx", "lorde", "sombr tops", "what? its the same person.."],
        correct: "sombr tops"
    },
    {
        question: "(x**5 - 4*x**4 + 7*x**3 - 10*x**2 + 6*x - 3, 0)",
        answers: ["2.489970812", "0.652978058", "2.48997", "lets not"],
        correct: "2.489970812"
    },
    {
        question: "How many equal sides does an isoceles triangle have?",
        answers: ["1", "none", "damn I forgot💔", "2"],
        correct: "none"
    },
    {
        question: "Name a country beginning with v",
        answers: ["venezuela", "venus", "don't chat to me..", "vinland"],
        correct: "vinland"
    }

    

];

let currentQuestion = 0;
let score = 0;
let timeLeft = 10;
let timerInterval;
let answered = false;

const questionEl = document.getElementById("question");
const answersEl = document.getElementById("answers");
const nextBtn = document.getElementById("next")
const scoreEl = document.getElementById("score");
const feedbackEl = document.getElementById("feedback");

function startTimer() {
    clearInterval(timerInterval);
    timeLeft = 10;
    const timerBar = document.getElementById("timer-bar");
   
   timerBar.style.transition = "none";
   timerBar.style.width = "100%";

    setTimeout(() => {
        timerBar.style.transition = "width 1s linear";
    }, 50);
   
    timerInterval = setInterval(() => {
        timeLeft--;
        timerBar.style.width = `${(timeLeft / 10)*100}%`;


        if (timeLeft <=0 && !answered) {
            clearInterval(timerInterval);
            checkAnswer("");
        }
    }, 1000);
}


function showQuestion() {
    answered = false;
    startTimer();
    questionEl.textContent = questions[currentQuestion].question;
    answersEl.innerHTML = "";
    feedbackEl.textContent = "";
    nextBtn.disabled = true;
    
    questions[currentQuestion].answers.forEach(ans => {
        const btn = document.createElement("button");
        btn.textContent = ans;
        btn.onclick = ()=> checkAnswer(ans);
        answersEl.appendChild(btn);
    });
}

function checkAnswer(ans) {
    if (answered) return;
    answered = true;
    
    clearInterval(timerInterval);

    const buttons = answersEl.querySelectorAll("button");
    buttons.forEach(btn => btn.disabled = true);

    if(ans === questions[currentQuestion].correct) {
        score++;
        feedbackEl.textContent = "ur so smart omg";
        document.getElementById("correct-sound").play();
    } else {
        feedbackEl.textContent = "sighh..wrong fam";
        document.getElementById("wrong-sound").play();

        showWrongFlash();
    }
    nextBtn.disabled = false;
    
    buttons.forEach(btn => {
        btn.disabled = true;
        if (btn.textContent === questions[currentQuestion].correct) {
            btn.style.backgroundColor = "#28a745";
            btn.style.color = "white";
            btn.style.fontWeight = "bold";
            btn.style.border = "2px solid #1e7e34"
        }
        if (btn.textContent === ans && ans !== questions[currentQuestion].correct) {
            btn.style.backgroundColor = "#dc3545";
            btn.style.color = "white";
            btn.style.fontWeight = "bold";
            btn.style.border = "2px solid #a71d2a"

            btn.style.animation = "scale(1.05)";
            btn.style.transition = "all 0.2s";

            setTimeout(() => {
                btn.style.transform = "scale(1)";
            }, 500);
        }
    });
}

nextBtn.onclick = () => {
    currentQuestion++;
    if(currentQuestion <questions.length){
        showQuestion();
    } else {
        endQuiz();
        confetti({
            particleCount: 300,
            spread: 100,
            origin: {y: 0.6}
        });
    
    }
};


function startQuiz() {
    currentQuestion = 0;
    score = 0;


    document.getElementById("start-screen").style.display = "none";
    document.getElementById("end-screen").style.display = "none";
    document.getElementById("quiz-container").style.display = "block";

    showQuestion();
    
    document.getElementById("bg-music").play();
    const music = document.getElementById("bg-music");
    music.volume = 0.5;
    music.play();


}

function endQuiz() {
    clearInterval(timerInterval);

    const timerBar = document.getElementById("timer-bar");
    if(timerBar){
        timerBar.style.width = "100%";
        timerBar.style.transition = "none";

        setTimeout(() => {
            timerBar.style.transition = "width 1s linear";
        }, 50);
    }

    document.getElementById("quiz-container").style.display = "none";
    document.getElementById("end-screen").style.display = "flex";

    let message = "";
    if (score === questions.length) message = "w-wow...ur smarter than i thought baka..";
    else if (score >= questions.length /2) message = "no one cares";
    else message = "get out my face";

    const finalScoreEl = document.getElementById("final-score");
    finalScoreEl.textContent = `Your score: ${score} / ${questions.length} - ${message}`;
    finalScoreEl.style.color = "white";

    if(score < questions.length / 2)
        triggerJumpscare();

    if (score === questions.length) {
        document.getElementById("perfectImage").classList.add("show");
    }
    
}

function goHome() {
    document.getElementById("end-screen").style.display = "none";
    document.getElementById("start-screen").style.display = "flex";

    currentQuestion = 0;
    score = 0;
    
    clearInterval(timerInterval);

    document.getElementById("perfectImage").classList.remove("show");

    const timerBar = document.getElementById("timer-bar");
    if(timerBar){
        timerBar.style.width = "100%";
        timerBar.style.transition = "none";

        setTimeout(() => {
            timerBar.style.transition = "width 1s linear";
        }, 50);
    }
}

startScreen.classList.add("hidden");
startScreen.classList.remove("hidden");

function showWrongFlash() {
    const flash = document.getElementById("flash");
    flash.style.backgroundImage = "url('https://i.pinimg.com/1200x/bf/c5/79/bfc57928058a96ddd6e228ae63c58cd5.jpg')";
    flash.style.opacity = "1";
    setTimeout(() => {
        flash.style.opacity = "0";
    }, 500);
}

function preflash() {
    const flash = document.createElement("div");
    flash.style.position = "fixed";
    flash.style.top = "0";
    flash.style.left ="0"
    flash.style.width = "100%";
    flash.style.height = "100%";
    flash.style.background = "white";
    flash.style.zIndex = "2000";
    flash.style.pointerEvents = "none";
    
    document.body.appendChild(flash);

    setTimeout(() => {
        flash.style.transition = "opacity 0.1s";
        flash.style.opacity = "1";
        document.body.appendChild(flash);
    }, 50);

    setTimeout(() => {
        flash.remove();
    }, 70);
}

function triggerJumpscare() {
    const jumpscare = document.getElementById("jumpscare");
    const body = document.body;
    jumpscare.style.backgroundImage = "url('https://i.pinimg.com/736x/2d/52/0a/2d520adbebd84f95c7b9cd0068634480.jpg')";
    jumpscare.classList.add("show");

    body.classList.add("shake");


    const scream = new Audio("scream.mp3");
    scream.play();

    setTimeout(() => {
        jumpscare.style.opacity = "0";

        setTimeout(() => {
            jumpscare.classList.remove("show");
            body.classList.remove("shake");
        }, 500);
    }, 3000);
}

