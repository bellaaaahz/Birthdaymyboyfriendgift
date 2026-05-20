const songs = [
    {
        title: "Bermuara",
        artist: "Rizky Febian ft. Mahalini",
        src: "songs/bermaura.mp3"
    },
    {
        title: "Mencintaimu",
        artist: "Mahalini",
        src: "songs/mencintaimu.mp3"
    },
    {
        title: "Daisies",
        artist: "Justin Bieber",
        src: "songs/daisies.mp3"
    }
];

const audio = document.getElementById("bgMusic");
const playPauseBtn = document.getElementById("playPauseBtn");
const nextBtn = document.getElementById("nextBtn");
const songTitle = document.getElementById("songTitle");
const songArtist = document.getElementById("songArtist");

let songIndex = Number(localStorage.getItem("songIndex")) || 0;
let isPlaying = false;

function loadSong(index){
    audio.src = songs[index].src;
    songTitle.textContent = songs[index].title;
    songArtist.textContent = songs[index].artist;
    localStorage.setItem("songIndex", index);
}

function playSong(){
    audio.play();
    isPlaying = true;
    playPauseBtn.textContent = "Pause";
    localStorage.setItem("isPlaying", "true");
}

function pauseSong(){
    audio.pause();
    isPlaying = false;
    playPauseBtn.textContent = "Play";
    localStorage.setItem("isPlaying", "false");
}

playPauseBtn.addEventListener("click", () => {
    if(isPlaying){
        pauseSong();
    }else{
        playSong();
    }
});

nextBtn.addEventListener("click", () => {
    songIndex++;
    if(songIndex >= songs.length){
        songIndex = 0;
    }
    loadSong(songIndex);
    playSong();
});

audio.addEventListener("ended", () => {
    songIndex++;
    if(songIndex >= songs.length){
        songIndex = 0;
    }
    loadSong(songIndex);
    playSong();
});

loadSong(songIndex);

/* LETTER PAGE FUNCTION */

function openLetter(){
    const paper = document.getElementById("paper");
    const letterNextBtn = document.getElementById("letterNextBtn");
    if(paper){
        paper.style.display = "block";
    }
    if(letterNextBtn){
        letterNextBtn.classList.remove("hidden");
    }
}

/* LOVE QUIZ */

const quizQuestions = [
    {
        question: "Who fell in love first?",
        answers: ["ME", "You", "Both together", "Still not sure"],
        correct: 0,
        hint: "Of course it is all for your birthday, sayang."
    },
    {
        question: "What is my favourite thing about your girlfriend?",
        answers: ["face", "voice", "personality", "all about your girlfriend"],
        correct: 0,
        hint: "You are the person I keep choosing."
    },
    {
        question: "before sleep, apa yang selalu bella buat?",
        answers: ["main game", "Ignore you", "call you", "melan"],
        correct: 0,
        hint: "Even on hard days, I am still on your side."
    },
    {
        question: "Favorite song bella?",
        answers: ["Bermuara", "Daisies", "Mencintaimu", "Perfect"],
        correct: 0,
        hint: "Look at the player title."
    },
    {
        question: "What unlocks after you pass this quiz?",
        answers: ["Our memories", "foods", "gifts", "Nothing"],
        correct: 0,
        hint: "The best part is waiting after this."
    }
];

const quizCard = document.getElementById("quizCard");
const questionCount = document.getElementById("questionCount");
const quizScore = document.getElementById("quizScore");
const quizQuestion = document.getElementById("quizQuestion");
const answerGrid = document.getElementById("answerGrid");
const quizFeedback = document.getElementById("quizFeedback");
const quizNextBtn = document.getElementById("quizNextBtn");
const quizResult = document.getElementById("quizResult");

let currentQuestion = 0;
let correctAnswers = 0;
let answeredCurrentQuestion = false;

if(quizCard){
    showQuestion();
}

function showQuestion(){
    const current = quizQuestions[currentQuestion];
    answeredCurrentQuestion = false;
    questionCount.textContent = `Question ${currentQuestion + 1} of ${quizQuestions.length}`;
    quizScore.textContent = `${correctAnswers} correct`;
    quizQuestion.textContent = current.question;
    quizFeedback.textContent = "";
    quizFeedback.className = "quiz-feedback";
    quizNextBtn.classList.add("hidden");
    answerGrid.innerHTML = "";

    current.answers.forEach((answer, index) => {
        const button = document.createElement("button");
        button.className = "answer-button";
        button.type = "button";
        button.textContent = answer;
        button.addEventListener("click", () => chooseAnswer(index));
        answerGrid.appendChild(button);
    });
}

function chooseAnswer(index){
    if(answeredCurrentQuestion){
        return;
    }

    answeredCurrentQuestion = true;
    const current = quizQuestions[currentQuestion];
    const answerButtons = answerGrid.querySelectorAll(".answer-button");

    answerButtons.forEach((button, buttonIndex) => {
        button.disabled = true;
        if(buttonIndex === current.correct){
            button.classList.add("correct");
        }
        if(buttonIndex === index && index !== current.correct){
            button.classList.add("wrong");
        }
    });

    if(index === current.correct){
        correctAnswers++;
        quizScore.textContent = `${correctAnswers} correct`;
        quizFeedback.textContent = "Correct. You know me well.";
        quizFeedback.classList.add("good");
        quizNextBtn.textContent = currentQuestion === quizQuestions.length - 1 ? "Unlock Surprise" : "Next Question";
        quizNextBtn.classList.remove("hidden");
    }else{
        quizFeedback.textContent = current.hint;
        quizFeedback.classList.add("soft");
        setTimeout(showQuestion, 1300);
    }
}

if(quizNextBtn){
    quizNextBtn.addEventListener("click", () => {
        currentQuestion++;
        if(currentQuestion >= quizQuestions.length){
            quizCard.classList.add("hidden");
            quizResult.classList.remove("hidden");
        }else{
            showQuestion();
        }
    });
}
