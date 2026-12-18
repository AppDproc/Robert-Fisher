
// Տեղեկատվական պատուհան
function showInfo(text) {
    document.getElementById("infoText").textContent = text;
    document.getElementById("infoModal").style.display = "flex";
}

function closeInfo() {
    document.getElementById("infoModal").style.display = "none";
}

document.getElementById("infoModal").addEventListener("click", function(e) {
    if (e.target === this) closeInfo();
});

// Բջջային մենյու
document.getElementById("menuBtn").addEventListener("click", function() {
    document.querySelector("nav").classList.toggle("show");
});

document.querySelectorAll("nav a").forEach(link => {
    link.addEventListener("click", () => {
        document.querySelector("nav").classList.remove("show");
    });
});

// Հարցաշար
const questions = [
    {
        question: "1. Ո՞րն է հայկական հայտնի ազգային պարը։",
        answers: ["Քոչարի", "Սամբա", "Վալս", "Տանգո"],
        correct: 0
    },
    {
        question: "2. Ո՞վ է հայ երաժշտության մեծանուն ներկայացուցիչը։",
        answers: ["Կոմիտաս", "Մոցարտ", "Բեթհովեն", "Շոպեն"],
        correct: 0
    },
    {
        question: "3. Ո՞րն է հայկական ավանդական ուտեստը։",
        answers: ["Սուշի", "Տոլմա", "Պիցցա", "Համբուրգեր"],
        correct: 1
    },
    {
        question: "4. Ինչպե՞ս է կոչվում հայկական քարի վրա փորագրված խաչը։",
        answers: ["Արձան", "Խաչքար", "Որմնանկար", "Սյուն"],
        correct: 1
    },
    {
        question: "5. Ո՞րն է հայկական ավանդական հացը։",
        answers: ["Բագետ", "Լավաշ", "Պիտա", "Կրուասան"],
        correct: 1
    },
    {
        question: "6. Ո՞ր տոնն է հայտնի ջրախաղերով։",
        answers: ["Վարդավառ", "Ամանոր", "Զատիկ", "Տյառնընդառաջ"],
        correct: 0
    },
    {
        question: "7. Ո՞րն է հայկական հայտնի երաժշտական գործիքը։",
        answers: ["Դուդուկ", "Սաքսոֆոն", "Ֆլեյտա", "Կիթառ"],
        correct: 0
    }
];

let currentQuestion = 0;
let score = 0;
let answered = false;

const questionElement = document.getElementById("question");
const answersElement = document.getElementById("answers");
const feedbackElement = document.getElementById("feedback");
const nextButton = document.getElementById("nextBtn");
const resultElement = document.getElementById("result");

function loadQuestion() {
    answered = false;

    const q = questions[currentQuestion];

    questionElement.textContent = q.question;
    answersElement.innerHTML = "";
    feedbackElement.textContent = "";
    nextButton.style.display = "none";
    resultElement.textContent = "";

    q.answers.forEach((answer, index) => {
        const button = document.createElement("button");

        button.textContent = answer;

        button.addEventListener("click", () => {
            checkAnswer(index, button);
        });

        answersElement.appendChild(button);
    });
}

function checkAnswer(index, selectedButton) {
    if (answered) return;

    answered = true;

    const correct = questions[currentQuestion].correct;
    const buttons = answersElement.querySelectorAll("button");

    buttons.forEach((button, i) => {
        button.disabled = true;

        if (i === correct) {
            button.classList.add("correct");
        }
    });

    if (index === correct) {
        score++;
        feedbackElement.textContent = "🎉 Ճիշտ է։ Ապրե՛ս։";
        feedbackElement.style.color = "green";
    } else {
        selectedButton.classList.add("wrong");
        feedbackElement.textContent = "❌ Սխալ է։ Փորձի՛ր հաջորդ հարցում։";
        feedbackElement.style.color = "red";
    }

    nextButton.style.display = "inline-block";

    if (currentQuestion === questions.length - 1) {
        nextButton.textContent = "Տեսնել արդյունքը";
    }
}

nextButton.addEventListener("click", () => {
    currentQuestion++;

    if (currentQuestion < questions.length) {
        loadQuestion();
    } else {
        showResult();
    }
});

function showResult() {
    questionElement.textContent = "Վիկտորինան ավարտվեց։";
    answersElement.innerHTML = "";
    feedbackElement.textContent = "";
    nextButton.style.display = "none";

    resultElement.textContent =
        `🏆 Քո արդյունքը՝ ${score} / ${questions.length}`;

    const message = document.createElement("p");

    if (score === questions.length) {
        message.textContent = "Հրաշալի է։ Դու հայկական մշակույթի իսկական գիտակ ես։ 🇦🇲";
    } else if (score >= 4) {
        message.textContent = "Շատ լավ արդյունք։ Շարունակի՛ր բացահայտել մեր մշակույթը։";
    } else {
        message.textContent = "Կարող ես ավելի լավ։ Կրկին ուսումնասիրի՛ր նյութը։";
    }

    resultElement.appendChild(message);

    const restartButton = document.createElement("button");
    restartButton.textContent = "Կրկին խաղալ ↻";
    restartButton.className = "main-btn";
    restartButton.style.marginTop = "20px";

    restartButton.addEventListener("click", restartQuiz);

    resultElement.appendChild(restartButton);
}

function restartQuiz() {
    currentQuestion = 0;
    score = 0;
    loadQuestion();
}

loadQuestion();
