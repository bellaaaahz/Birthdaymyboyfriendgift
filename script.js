// SONG PLAYLIST

const songs = [
    {
        title: "Bermuara",
        artist: "Rizky Febian ft. Mahalini",
        src: "songs/bermuara.mp3"
    },
    {
        title: "Song 2",
        artist: "Your Favourite Song",
        src: "songs/song2.mp3"
    },
    {
        title: "Song 3",
        artist: "Another Memory",
        src: "songs/song3.mp3"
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
    if(!audio) return;

    audio.src = songs[index].src;

    if(songTitle){
        songTitle.textContent = songs[index].title;
    }

    if(songArtist){
        songArtist.textContent = songs[index].artist;
    }

    localStorage.setItem("songIndex", index);
}

function playSong(){
    audio.play();

    isPlaying = true;

    if(playPauseBtn){
        playPauseBtn.textContent = "❚❚";
    }
}

function pauseSong(){
    audio.pause();

    isPlaying = false;

    if(playPauseBtn){
        playPauseBtn.textContent = "▶";
    }
}

if(playPauseBtn){
    playPauseBtn.addEventListener("click", () => {
        if(isPlaying){
            pauseSong();
        }else{
            playSong();
        }
    });
}

if(nextBtn){
    nextBtn.addEventListener("click", () => {
        songIndex++;

        if(songIndex >= songs.length){
            songIndex = 0;
        }

        loadSong(songIndex);
        playSong();
    });
}

if(audio){
    audio.addEventListener("ended", () => {
        songIndex++;

        if(songIndex >= songs.length){
            songIndex = 0;
        }

        loadSong(songIndex);
        playSong();
    });

    loadSong(songIndex);
}


// LETTER PAGE FUNCTION

function openLetter(){
    const paper = document.getElementById("paper");

    if(paper){
        paper.style.display = "block";
    }
}


// ROMANTIC QUIZ GAME

const questions = [
    {
        question: "What makes our relationship special? ❤️",
        answers: [
            "Everything",
            "The way we understand each other",
            "Our memories together",
            "You and me forever"
        ]
    },
    {
        question: "What do you love the most about us? 🖤",
        answers: [
            "Our late night talks",
            "Our memories",
            "Our love",
            "Everything about us"
        ]
    },
    {
        question: "What should we do together again soon? 😌",
        answers: [
            "Go on a date",
            "Take more pictures",
            "Watch movies together",
            "Everything together"
        ]
    },
    {
        question: "How much do you think I love you? ❤️",
        answers: [
            "So much",
            "Endlessly",
            "More every day",
            "More than words"
        ]
    },
    {
        question: "Will you stay with me forever? 🖤",
        answers: [
            "Always",
            "Of course",
            "Forever",
            "Yes ❤️"
        ]
    }
];

let currentQuestion = 0;

const questionText = document.getElementById("question");
const answerButtons = document.querySelectorAll(".answers button");
const memoryBtn = document.getElementById("memoryBtn");

function loadQuestion(){
    if(!questionText) return;

    questionText.textContent = questions[currentQuestion].question;

    answerButtons.forEach((button, index) => {
        button.textContent = questions[currentQuestion].answers[index];
    });
}

function nextQuestion(){
    currentQuestion++;

    if(currentQuestion < questions.length){
        loadQuestion();
    }else{
        const quizBox = document.querySelector(".quiz-box");

        quizBox.innerHTML = `
            <h2>
              No matter what your answers are,<br>
              thank you for loving me ❤️
            </h2>

            <p class="final-game-text">
              Every answer still leads back to us.
            </p>
        `;

        memoryBtn.classList.remove("hidden");
    }
}

if(questionText){
    loadQuestion();
}
