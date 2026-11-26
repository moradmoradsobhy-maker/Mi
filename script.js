const questions = [
    {
        type: "CHOISIS",
        question: "Quelle est la première étape pour trouver la médiane d'une série de données ?",
        options: [
            "Ranger les données dans l'ordre croissant",
            "Calculer la moyenne",
            "Trouver le maximum"
        ],
        answer: "Ranger les données dans l'ordre croissant",
        supportHint: "Regarde la définition de la médiane : on doit d'abord classer les nombres du plus petit au plus grand.",
        mmarkAdvice: "Astuce M.MARK : C'est une question de règle (CHOISIS). Élimine les calculs complexes, on commence toujours par trier les chiffres !",
        explanation: "On range toujours les données dans l'ordre croissant (ou décroissant) avant de chercher le centre."
    },
    {
        type: "COMPLETE",
        question: "Complète : La valeur qui divise les données ordonnées en deux moitiés égales s'appelle la ________.",
        answer: "médiane",
        supportHint: "Ce mot commence par 'm' et correspond au trait vertical à l'intérieur de la boîte (Q2).",
        mmarkAdvice: "Astuce M.MARK : Pour un question COMPLETE, écris un seul mot simple en minuscule : 'médiane'.",
        explanation: "La médiane se trouve exactement au centre de la série de données."
    },
    {
        type: "CHOISIS",
        question: "Voici les valeurs : 11 ; 7 ; 6 ; 4 ; 9. Quelle est la médiane ?",
        options: ["6", "7", "9"],
        answer: "7",
        supportHint: "Range dans l'ordre : 4 ; 6 ; 7 ; 9 ; 11. Il y a 5 valeurs (impair), prends celle du milieu.",
        mmarkAdvice: "Astuce M.MARK : Il y a 5 nombres. Le 3ème nombre après le classement est la réponse !",
        explanation: "Ordre croissant : 4 ; 6 ; [7] ; 9 ; 11. La valeur centrale (3ème rang) est 7."
    },
    {
        type: "COMPLETE",
        question: "Données : 12 ; 20 ; 10 ; 6 ; 8 ; 14. Calcule la médiane (écris le nombre).",
        answer: "11",
        supportHint: "Ordre croissant : 6 ; 8 ; 10 ; 12 ; 14 ; 20. Le nombre de valeurs est pair (6). Calcule (10 + 12) ÷ 2.",
        mmarkAdvice: "Astuce M.MARK : Quand il y a 6 nombres, prends les deux du milieu (10 et 12) et trouve le nombre juste entre les deux.",
        explanation: "(10 + 12) / 2 = 22 / 2 = 11."
    },
    {
        type: "CHOISIS",
        question: "Pour la série : 5 ; 7 ; 8 ; 12 ; 15 ; 18 ; 21. Quel est le premier quartile (Q1) ?",
        options: ["5", "7", "8"],
        answer: "7",
        supportHint: "La médiane est 12. La moitié inférieure est (5 ; 7 ; 8). Q1 est la médiane de cette moitié inférieure.",
        mmarkAdvice: "Astuce M.MARK : Ne prends pas le minimum (5). Regarde les trois premiers nombres : 5, 7, 8. Le milieu est Q1.",
        explanation: "La moitié inférieure est 5 ; 7 ; 8. La valeur du milieu est 7 (Q1)."
    },
    {
        type: "COMPLETE",
        question: "Dans un diagramme en boîte, le trait tout à gauche de la moustache indique le ________.",
        answer: "minimum",
        supportHint: "C'est le contraire du 'maximum' (la plus petite valeur).",
        mmarkAdvice: "Astuce M.MARK : Le mot ressemble beaucoup à l'anglais/arabe 'minimum'.",
        explanation: "L'extrémité gauche de la moustache représente toujours la plus petite valeur : le minimum."
    },
    {
        type: "CHOISIS",
        question: "Observe le schéma ci-dessous. Quelle est la valeur de la médiane ?",
        visual: "Min=10 --- [ Q1=12 | Médiane=18 | Q3=21 ] --- Max=24",
        options: ["12", "18", "21"],
        answer: "18",
        supportHint: "Regarde la ligne verticale à l'intérieur du rectangle (la boîte).",
        mmarkAdvice: "Astuce M.MARK : Lis directement le schéma ! Q1 est à gauche de la boîte, Q3 à droite, la médiane est au milieu.",
        explanation: "Sur ce diagramme en boîte : Min=10, Q1=12, Médiane=18, Q3=21, Max=24."
    },
    {
        type: "COMPLETE",
        question: "Série : 2 ; 3 ; 5 ; 6 ; 7 ; 8 ; 8 ; 9. Quel est le troisième quartile (Q3) ?",
        answer: "8",
        supportHint: "La moitié supérieure est (7 ; 8 ; 8 ; 9). Calcule la moyenne des deux nombres du milieu : (8 + 8) ÷ 2.",
        mmarkAdvice: "Astuce M.MARK : Regarde les 4 derniers chiffres : 7, 8, 8, 9. Les deux du centre sont 8 et 8 !",
        explanation: "Moitié supérieure : 7 ; 8 ; 8 ; 9. Q3 = (8 + 8) / 2 = 8."
    }
];

let currentQuestionIndex = 0;
let score = 0;

// عناصر DOM
const lessonScreen = document.getElementById("lesson-screen");
const quizScreen = document.getElementById("quiz-screen");
const endScreen = document.getElementById("end-screen");

const startBtn = document.getElementById("start-btn");
const restartBtn = document.getElementById("restart-btn");
const nextBtn = document.getElementById("next-btn");

const questionCounter = document.getElementById("question-counter");
const scoreDisplay = document.getElementById("score-display");
const qTypeBadge = document.getElementById("q-type");
const questionText = document.getElementById("question-text");
const visualAid = document.getElementById("visual-aid");

const optionsContainer = document.getElementById("options-container");
const inputContainer = document.getElementById("input-container");
const completeInput = document.getElementById("complete-input");
const submitCompleteBtn = document.getElementById("submit-complete-btn");

const supportBtn = document.getElementById("support-btn");
const mmarkBtn = document.getElementById("mmark-btn");
const helpBox = document.getElementById("help-box");

const feedbackOverlay = document.getElementById("feedback-overlay");
const teamBadge = document.getElementById("team-badge");
const feedbackTitle = document.getElementById("feedback-title");
const feedbackExplanation = document.getElementById("feedback-explanation");
const finalScoreText = document.getElementById("final-score-text");

// بدء اللعبة
startBtn.addEventListener("click", () => {
    lessonScreen.classList.add("hidden");
    quizScreen.classList.remove("hidden");
    currentQuestionIndex = 0;
    score = 0;
    loadQuestion();
});

// تحميل السؤال
function loadQuestion() {
    const q = questions[currentQuestionIndex];
    
    // تحديث الشريط العلوي
    questionCounter.textContent = `Question ${currentQuestionIndex + 1} / ${questions.length}`;
    scoreDisplay.textContent = `Score : ${score}`;
    qTypeBadge.textContent = q.type;
    questionText.textContent = q.question;

    // إخفاء المساعدات والتقييم السابق
    helpBox.classList.add("hidden");
    feedbackOverlay.classList.add("hidden");

    // عرض الرسم التوضيحي إن وجد
    if (q.visual) {
        visualAid.textContent = q.visual;
        visualAid.classList.remove("hidden");
    } else {
        visualAid.classList.add("hidden");
    }

    // عرض نوع السؤال (CHOISIS أو COMPLETE)
    if (q.type === "CHOISIS") {
        optionsContainer.classList.remove("hidden");
        inputContainer.classList.add("hidden");
        optionsContainer.innerHTML = "";

        q.options.forEach(opt => {
            const btn = document.createElement("button");
            btn.className = "option-btn";
            btn.textContent = opt;
            btn.addEventListener("click", () => checkAnswer(opt));
            optionsContainer.appendChild(btn);
        });
    } else if (q.type === "COMPLETE") {
        optionsContainer.classList.add("hidden");
        inputContainer.classList.remove("hidden");
        completeInput.value = "";
        completeInput.focus();
    }
}

// التحقق من إجابة COMPLETE
submitCompleteBtn.addEventListener("click", () => {
    const userVal = completeInput.value.trim();
    if (userVal !== "") {
        checkAnswer(userVal);
    }
});

completeInput.addEventListener("keypress", (e) => {
    if (e.key === "Enter") {
        submitCompleteBtn.click();
    }
});

// زر SUPPORT (مساعدة في حل السؤال)
supportBtn.addEventListener("click", () => {
    const q = questions[currentQuestionIndex];
    helpBox.innerHTML = `<strong>🆘 SUPPORT :</strong> ${q.supportHint}`;
    helpBox.classList.remove("hidden");
});

// زر الاستشارة M.MARK (نصيحة استراتيجية للتعامل مع نوع السؤال)
mmarkBtn.addEventListener("click", () => {
    const q = questions[currentQuestionIndex];
    helpBox.innerHTML = `<strong>🧠 الاستشارة M.MARK :</strong> ${q.mmarkAdvice}`;
    helpBox.classList.remove("hidden");
});

// التحقق من الإجابة وإظهار مانشستر يونايتد أو مانشستر سيتي
function checkAnswer(userAnswer) {
    const q = questions[currentQuestionIndex];
    
    // توحيد الحروف لتجنب مشاكل الـ Accents أو الحروف الكبيرة
    const normalize = (str) => str.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").trim();
    const isCorrect = normalize(userAnswer) === normalize(q.answer);

    feedbackOverlay.classList.remove("hidden");

    if (isCorrect) {
        score++;
        scoreDisplay.textContent = `Score : ${score}`;
        
        // إظهار شعار مانشستر يونايتد
        teamBadge.className = "team-badge man-utd";
        teamBadge.innerHTML = `<span style="font-size:1.8rem;">😈</span><span style="font-size:0.75rem;">MANCHESTER<br>UNITED</span>`;
        
        feedbackTitle.textContent = "CORRECT RÉPONSE";
        feedbackTitle.className = "title-correct";
    } else {
        // إظهار شعار مانشستر سيتي
        teamBadge.className = "team-badge man-city";
        teamBadge.innerHTML = `<span style="font-size:1.8rem;">⛵</span><span style="font-size:0.75rem;">MANCHESTER<br>CITY</span>`;
        
        feedbackTitle.textContent = "INCORRECT RÉPONSE";
        feedbackTitle.className = "title-incorrect";
    }

    feedbackExplanation.textContent = q.explanation;
}

// الانتقال للسؤال التالي
nextBtn.addEventListener("click", () => {
    currentQuestionIndex++;
    if (currentQuestionIndex < questions.length) {
        loadQuestion();
    } else {
        quizScreen.classList.add("hidden");
        endScreen.classList.remove("hidden");
        finalScoreText.textContent = `Bravo ! Ton score final est de ${score} / ${questions.length}`;
    }
});

// إعادة اللعب
restartBtn.addEventListener("click", () => {
    endScreen.classList.add("hidden");
    lessonScreen.classList.remove("hidden");
});
      
