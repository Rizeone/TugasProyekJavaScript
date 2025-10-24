const quizQuestions = [
    {
        question: "Apa kepanjangan dari HTML?",
        options: [
            "Hyper Text Markup Language",
            "High Tech Modern Language", 
            "Hyper Transfer Markup Language",
            "Home Tool Markup Language"
        ],
        correctAnswer: 0,
        explanation: "HTML adalah singkatan dari Hyper Text Markup Language, bahasa markup standar untuk membuat halaman web."
    },
    {
        question: "Fungsi utama CSS dalam pengembangan web adalah?",
        options: [
            "Menambah interaksi pada website",
            "Mengatur tampilan dan style halaman web",
            "Menyimpan data pengguna",
            "Menghubungkan ke database"
        ],
        correctAnswer: 1,
        explanation: "CSS (Cascading Style Sheets) digunakan untuk mengatur tampilan, layout, dan style dari elemen HTML."
    },
    {
        question: "Manakah yang BUKAN termasuk framework CSS?",
        options: [
            "Bootstrap",
            "Tailwind CSS", 
            "React",
            "Bulma"
        ],
        correctAnswer: 2,
        explanation: "React adalah library JavaScript untuk membangun user interface, bukan framework CSS."
    },
    {
        question: "Apa fungsi tag `<script>` dalam HTML?",
        options: [
            "Menambahkan style CSS",
            "Menampilkan gambar",
            "Menambahkan kode JavaScript",
            "Membuat link navigasi"
        ],
        correctAnswer: 2,
        explanation: "Tag `<script>` digunakan untuk menambahkan atau mengembed kode JavaScript dalam dokumen HTML."
    },
    {
        question: "Manakah yang merupakan metode HTTP untuk mengirim data?",
        options: [
            "GET",
            "POST", 
            "PUT",
            "Semua benar"
        ],
        correctAnswer: 3,
        explanation: "GET, POST, dan PUT semuanya adalah metode HTTP yang dapat digunakan untuk mengirim data, dengan karakteristik yang berbeda."
    },
    {
        question: "Apa yang dilakukan oleh localStorage dalam JavaScript?",
        options: [
            "Menjalankan fungsi matematika",
            "Menyimpan data secara permanen di browser",
            "Mengubah style halaman web",
            "Menghubungkan ke server"
        ],
        correctAnswer: 1,
        explanation: "localStorage menyimpan data secara lokal di browser pengguna tanpa batas waktu, berbeda dengan sessionStorage yang hanya bertahan selama sesi browser."
    },
    {
        question: "Manakah yang BUKAN jenis selector CSS?",
        options: [
            "Class selector (.class)",
            "ID selector (#id)",
            "Element selector (element)",
            "Function selector (function)"
        ],
        correctAnswer: 3,
        explanation: "Selector CSS yang umum adalah class, ID, element, attribute, pseudo-class, dan pseudo-element. Tidak ada 'function selector'."
    },
    {
        question: "Apa tujuan dari responsive web design?",
        options: [
            "Mempercepat loading website",
            "Menambah animasi yang menarik",
            "Membuat website tampil baik di semua perangkat",
            "Meningkatkan keamanan website"
        ],
        correctAnswer: 2,
        explanation: "Responsive web design bertujuan agar website dapat menyesuaikan tampilannya dengan baik di berbagai ukuran layar dan perangkat."
    },
    {
        question: "Apa fungsi dari media queries dalam CSS?",
        options: [
            "Menambahkan audio dan video",
            "Menerapkan style berdasarkan kondisi perangkat",
            "Membuat animasi kompleks",
            "Menghubungkan ke database"
        ],
        correctAnswer: 1,
        explanation: "Media queries memungkinkan penerapan style CSS yang berbeda berdasarkan karakteristik perangkat seperti lebar layar, orientasi, dan resolusi."
    },
    {
        question: "Manakah yang merupakan JavaScript framework?",
        options: [
            "Django",
            "Laravel", 
            "Vue.js",
            "Flask"
        ],
        correctAnswer: 2,
        explanation: "Vue.js adalah JavaScript framework, sedangkan Django (Python), Laravel (PHP), dan Flask (Python) adalah framework backend."
    }
];

let currentQuestionIndex = 0;
let userAnswers = Array(quizQuestions.length).fill(null);
let score = 0;
let quizStarted = false;

const startScreen = document.getElementById('start-screen');
const quizScreen = document.getElementById('quiz-screen');
const resultScreen = document.getElementById('result-screen');
const reviewScreen = document.getElementById('review-screen');
const startBtn = document.getElementById('start-btn');
const questionText = document.getElementById('question-text');
const optionBtns = document.querySelectorAll('.option-btn');
const prevBtn = document.getElementById('prev-btn');
const nextBtn = document.getElementById('next-btn');
const submitBtn = document.getElementById('submit-btn');
const questionCounter = document.getElementById('questionCounter');
const scoreDisplay = document.getElementById('score');
const finalScore = document.getElementById('final-score');
const scoreMessage = document.getElementById('score-message');
const restartBtn = document.getElementById('restart-btn');
const reviewBtn = document.getElementById('review-btn');
const backToResult = document.getElementById('back-to-result');
const newQuizBtn = document.getElementById('new-quiz');
const reviewQuestions = document.getElementById('review-questions');

function startQuiz() {
    quizStarted = true;
    currentQuestionIndex = 0;
    userAnswers = Array(quizQuestions.length).fill(null);
    score = 0;
    showScreen(quizScreen);
    updateQuestion();
    updateNavigation();
}

function showScreen(screen) {
    document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
    screen.classList.add('active');
}

function updateQuestion() {
    const currentQuestion = quizQuestions[currentQuestionIndex];
    questionText.textContent = currentQuestion.question;
    questionCounter.textContent = `Pertanyaan: ${currentQuestionIndex + 1}/${quizQuestions.length}`;
    scoreDisplay.textContent = `Skor: ${score}`;
    optionBtns.forEach((btn, index) => {
        btn.textContent = currentQuestion.options[index];
        btn.classList.remove('selected', 'correct', 'incorrect');
        if (userAnswers[currentQuestionIndex] === index) {
            btn.classList.add('selected');
        }
    });
    updateNavigation();
}

function updateNavigation() {
    prevBtn.style.display = currentQuestionIndex > 0 ? 'block' : 'none';
    nextBtn.style.display = currentQuestionIndex < quizQuestions.length - 1 ? 'block' : 'none';
    submitBtn.style.display = currentQuestionIndex === quizQuestions.length - 1 ? 'block' : 'none';
}

function selectAnswer(selectedIndex) {
    userAnswers[currentQuestionIndex] = selectedIndex;
    optionBtns.forEach((btn, index) => {
        btn.classList.remove('selected');
        if (index === selectedIndex) {
            btn.classList.add('selected');
        }
    });
    updateNavigation();
}

function nextQuestion() {
    if (currentQuestionIndex < quizQuestions.length - 1) {
        currentQuestionIndex++;
        updateQuestion();
    }
}

function prevQuestion() {
    if (currentQuestionIndex > 0) {
        currentQuestionIndex--;
        updateQuestion();
    }
}

function calculateScore() {
    score = 0;
    userAnswers.forEach((answer, index) => {
        if (answer === quizQuestions[index].correctAnswer) {
            score++;
        }
    });
    return score;
}

function showResults() {
    const finalScoreValue = calculateScore();
    finalScore.textContent = `${finalScoreValue}/${quizQuestions.length}`;
    let message = "";
    const percentage = (finalScoreValue / quizQuestions.length) * 100;
    if (percentage === 100) {
        message = "Luar biasa! Anda menguasai pemrograman web! ";
    } else if (percentage >= 80) {
        message = "Hebat! Pengetahuan web development Anda sangat baik! ";
    } else if (percentage >= 60) {
        message = "Bagus! Pemahaman web development Anda cukup solid! ";
    } else if (percentage >= 40) {
        message = "Cukup baik, tapi masih perlu belajar lebih lanjut! ";
    } else {
        message = "Jangan menyerah, terus belajar pemrograman web! ";
    }
    scoreMessage.textContent = message;
    showScreen(resultScreen);
}

function showReview() {
    reviewQuestions.innerHTML = '';
    quizQuestions.forEach((question, index) => {
        const userAnswer = userAnswers[index];
        const isCorrect = userAnswer === question.correctAnswer;
        const reviewItem = document.createElement('div');
        reviewItem.className = `review-item ${isCorrect ? 'correct' : 'incorrect'}`;
        reviewItem.innerHTML = `
            <div class="review-question">${index + 1}. ${question.question}</div>
            <div class="review-answer">
                <strong>Jawaban Anda:</strong> 
                <span class="user-answer">${userAnswer !== null ? question.options[userAnswer] : 'Tidak dijawab'}</span>
            </div>
            <div class="review-answer">
                <strong>Jawaban Benar:</strong> 
                <span class="correct-answer">${question.options[question.correctAnswer]}</span>
            </div>
            <div class="review-explanation">
                <strong>Penjelasan:</strong> ${question.explanation}
            </div>
            <div class="review-status">
                <strong>Status:</strong> ${isCorrect ? ' Benar' : ' Salah'}
            </div>
        `;
        reviewQuestions.appendChild(reviewItem);
    });
    showScreen(reviewScreen);
}

function resetQuiz() {
    quizStarted = false;
    currentQuestionIndex = 0;
    userAnswers = Array(quizQuestions.length).fill(null);
    score = 0;
    showScreen(startScreen);
}

startBtn.addEventListener('click', startQuiz);
optionBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        const selectedIndex = parseInt(btn.getAttribute('data-index'));
        selectAnswer(selectedIndex);
    });
});
prevBtn.addEventListener('click', prevQuestion);
nextBtn.addEventListener('click', nextQuestion);
submitBtn.addEventListener('click', showResults);
restartBtn.addEventListener('click', resetQuiz);
reviewBtn.addEventListener('click', showReview);
backToResult.addEventListener('click', () => showScreen(resultScreen));
newQuizBtn.addEventListener('click', resetQuiz);
showScreen(startScreen);
