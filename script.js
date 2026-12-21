// Перемикання світлої та темної теми
const lightButton = document.getElementById("light-theme");
const darkButton = document.getElementById("dark-theme");

lightButton.addEventListener("click", function () {
    document.body.classList.remove("dark-theme");
});

darkButton.addEventListener("click", function () {
    document.body.classList.add("dark-theme");
});

// Галерея: зображення зберігаються у масиві
const images = [
    { src: "images/html.svg", alt: "Ілюстрація HTML", title: "HTML — структура вебсторінки" },
    { src: "images/css.svg", alt: "Ілюстрація CSS", title: "CSS — оформлення вебсторінки" },
    { src: "images/js.svg", alt: "Ілюстрація JavaScript", title: "JavaScript — інтерактивність" }
];

let currentImage = 0;
const galleryImage = document.getElementById("gallery-image");
const galleryCaption = document.getElementById("gallery-caption");
const galleryCounter = document.getElementById("gallery-counter");

function showImage(index) {
    currentImage = (index + images.length) % images.length;
    galleryImage.src = images[currentImage].src;
    galleryImage.alt = images[currentImage].alt;
    galleryCaption.textContent = images[currentImage].title;
    galleryCounter.textContent = (currentImage + 1) + " / " + images.length;
}

document.getElementById("previous-image").addEventListener("click", function () {
    showImage(currentImage - 1);
});

document.getElementById("next-image").addEventListener("click", function () {
    showImage(currentImage + 1);
});

// Анкета з 10 запитань. correct — індекс правильної відповіді.
const questions = [
    { text: "Для чого використовують HTML?", answers: ["Для структури сторінки", "Для обробки фотографій", "Для створення бази даних"], correct: 0 },
    { text: "Для чого потрібен CSS?", answers: ["Для роботи з файлами", "Для оформлення сторінки", "Для запуску сервера"], correct: 1 },
    { text: "Яка мова додає інтерактивність сайту?", answers: ["HTML", "CSS", "JavaScript"], correct: 2 },
    { text: "Який тег створює посилання?", answers: ["<a>", "<p>", "<div>"], correct: 0 },
    { text: "Яка CSS-властивість змінює колір тексту?", answers: ["font-size", "color", "margin"], correct: 1 },
    { text: "Яка властивість вмикає Flexbox?", answers: ["display: flex", "display: none", "position: fixed"], correct: 0 },
    { text: "Яка властивість вмикає CSS Grid?", answers: ["float: left", "display: grid", "overflow: auto"], correct: 1 },
    { text: "Що таке DOM?", answers: ["Мова стилів", "Графічний редактор", "Модель HTML-документа"], correct: 2 },
    { text: "Яка подія спрацьовує при натисканні кнопки?", answers: ["click", "scroll", "load"], correct: 0 },
    { text: "Для чого використовують @media?", answers: ["Для збереження файлів", "Для адаптивних стилів", "Для створення масивів"], correct: 1 }
];

let currentQuestion = 0;
let score = 0;
const quizForm = document.getElementById("quiz-form");
const quizAnswers = document.getElementById("quiz-answers");
const quizQuestion = document.getElementById("quiz-question");
const quizProgress = document.getElementById("quiz-progress");
const quizError = document.getElementById("quiz-error");
const quizResult = document.getElementById("quiz-result");
const quizRestart = document.getElementById("quiz-restart");
const quizNext = document.getElementById("quiz-next");

function showQuestion() {
    const question = questions[currentQuestion];
    quizQuestion.textContent = question.text;
    quizProgress.textContent = "Запитання " + (currentQuestion + 1) + " з " + questions.length;
    quizAnswers.innerHTML = "";
    quizError.textContent = "";

    question.answers.forEach(function (answer, index) {
        const label = document.createElement("label");
        label.className = "answer-option";

        const radio = document.createElement("input");
        radio.type = "radio";
        radio.name = "answer";
        radio.value = index;

        label.appendChild(radio);
        label.appendChild(document.createTextNode(answer));
        quizAnswers.appendChild(label);
    });

    quizNext.textContent = currentQuestion === questions.length - 1
        ? "Показати результат"
        : "Наступне запитання";
}

quizForm.addEventListener("submit", function (event) {
    event.preventDefault();
    const selected = quizForm.querySelector('input[name="answer"]:checked');

    if (!selected) {
        quizError.textContent = "Будь ласка, обери відповідь.";
        return;
    }

    if (Number(selected.value) === questions[currentQuestion].correct) {
        score++;
    }

    currentQuestion++;

    if (currentQuestion < questions.length) {
        showQuestion();
    } else {
        quizForm.hidden = true;
        quizQuestion.textContent = "Тест завершено!";
        quizProgress.textContent = "Результат";
        quizResult.hidden = false;
        quizResult.textContent = "Правильних відповідей: " + score + " із " + questions.length;
        quizRestart.hidden = false;
    }
});

quizRestart.addEventListener("click", function () {
    currentQuestion = 0;
    score = 0;
    quizForm.hidden = false;
    quizResult.hidden = true;
    quizRestart.hidden = true;
    showQuestion();
});

showQuestion();
