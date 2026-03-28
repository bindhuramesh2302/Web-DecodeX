// script.js

// ==========================================
// SYSTEM LOGIC & PERSISTENCE
// ==========================================

// State Variables
let currentLang = null;
let currentDiff = null;
let questions = [];
let currentIndex = 0;
let score = 0;
let streak = 0;
let timer;
let timeLeft = 15;
let answered = false;

// DOM Elements
const screens = {
    name: document.getElementById('screen-name'),
    home: document.getElementById('screen-home'),
    lang: document.getElementById('screen-lang'),
    diff: document.getElementById('screen-diff'),
    quiz: document.getElementById('screen-quiz')
};

// --- 1. INIT & THEME ---

function init() {
    // Load Theme
    const theme = localStorage.getItem('decodex_theme') || 'dark';
    document.documentElement.setAttribute('data-theme', theme);
    updateThemeButton(theme);

    // Load Name
    const name = localStorage.getItem('decodex_candidate_name');
    if (name) {
        document.getElementById('candidate-name-input').value = name;
        document.getElementById('display-name').innerText = name;
        document.getElementById('quiz-user-name').innerText = name;
        navigateTo('screen-home');
    } else {
        navigateTo('screen-name');
    }
    updateHomeProgress();
}

function toggleTheme() {
    const current = document.documentElement.getAttribute('data-theme');
    const next = current === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', next);
    localStorage.setItem('decodex_theme', next);
    updateThemeButton(next);
}

function updateThemeButton(theme) {
    const btn = document.getElementById('theme-toggle-btn');
    btn.innerText = theme === 'dark' ? '🌙' : '☀️';
}

function saveNameAndStart() {
    const nameInput = document.getElementById('candidate-name-input');
    const name = nameInput.value.trim();
    if (name) {
        localStorage.setItem('decodex_candidate_name', name);
        document.getElementById('display-name').innerText = name;
        document.getElementById('quiz-user-name').innerText = name;
        navigateTo('screen-home');
    } else {
        alert("Please enter your name to begin.");
    }
}

// --- 2. NAVIGATION ---

function navigateTo(screenId) {
    Object.values(screens).forEach(el => el.classList.remove('active'));
    document.getElementById(screenId).classList.add('active');
    
    if(screenId === 'screen-home') updateHomeProgress();
    if(screenId === 'screen-lang') updateLangProgress();
    if(screenId === 'screen-diff') updateDiffProgress();
}

function selectLang(lang) {
    currentLang = lang;
    document.getElementById('current-lang-display').innerText = lang.toUpperCase();
    updateDiffProgress();
    navigateTo('screen-diff');
}

// --- 3. REFRESH LOGIC ---

// REQ 1: Reset specific level only (Stay on same screen)
function resetSpecificLevel(difficulty) {
    const key = `decodex_${currentLang}_${difficulty}`;
    localStorage.removeItem(key);
    
    // Just update the progress text on the card, do not navigate away
    updateDiffProgress(); 
    
    // Optional: Alert to notify user
    // alert(`${difficulty.toUpperCase()} level reset.`);
}

// REQ 2: New Candidate (Clear Everything)
function newCandidateSession() {
    if(confirm("Are you sure you want to start as a new candidate? This will clear your name and all progress.")) {
        // Clear name
        localStorage.removeItem('decodex_candidate_name');
        
        // Clear all level progress
        localStorage.removeItem('decodex_c_easy');
        localStorage.removeItem('decodex_c_medium');
        localStorage.removeItem('decodex_c_hard');
        localStorage.removeItem('decodex_cpp_easy');
        localStorage.removeItem('decodex_cpp_medium');
        localStorage.removeItem('decodex_cpp_hard');
        localStorage.removeItem('decodex_java_easy');
        localStorage.removeItem('decodex_java_medium');
        localStorage.removeItem('decodex_java_hard');
        localStorage.removeItem('decodex_python_easy');
        localStorage.removeItem('decodex_python_medium');
        localStorage.removeItem('decodex_python_hard');

        document.getElementById('candidate-name-input').value = "";
        document.getElementById('display-name').innerText = "User";
        document.getElementById('quiz-user-name').innerText = "User";
        
        navigateTo('screen-name');
    }
}

// --- 4. QUIZ ENGINE ---

function startQuiz(diff) {
    currentDiff = diff;
    
    // Get Questions based on count needed
    const diffCount = { 'easy': 35, 'medium': 35, 'hard': 30 };
    const sourceQuestions = questionBank[currentLang][diff];
    
    // Repeat questions if bank is smaller than required count
    questions = [];
    while(questions.length < diffCount[diff]) {
        questions = questions.concat(sourceQuestions);
    }
    questions = questions.slice(0, diffCount[diff]);

    // Load Progress
    const key = `decodex_${currentLang}_${currentDiff}`;
    const saved = JSON.parse(localStorage.getItem(key)) || { idx: 0, score: 0, streak: 0 };
    
    currentIndex = saved.idx;
    score = saved.score;
    streak = saved.streak;
    answered = false;

    navigateTo('screen-quiz');
    loadQuestion();
}

function loadQuestion() {
    answered = false;
    clearInterval(timer);

    // FIX: Check if level completed
    if(currentIndex >= questions.length) {
        handleLevelComplete();
        return;
    }

    const q = questions[currentIndex];
    
    // Set Timer
    timeLeft = currentDiff === 'easy' ? 15 : (currentDiff === 'medium' ? 30 : 45);
    
    // UI Updates
    document.getElementById('code-snippet').innerText = q.code;
    document.getElementById('quiz-lang-label').innerText = currentLang.toUpperCase();
    document.getElementById('score').innerText = score;
    document.getElementById('streak').innerText = streak;
    
    const badge = document.getElementById('diff-badge');
    badge.className = `difficulty-badge diff-${currentDiff}`;
    badge.innerText = currentDiff.charAt(0).toUpperCase() + currentDiff.slice(1);

    // Options
    const optArea = document.getElementById('options-area');
    optArea.innerHTML = '';
    const shuffledOpts = [...q.opts].sort(() => Math.random() - 0.5);
    
    shuffledOpts.forEach(opt => {
        const btn = document.createElement('button');
        btn.className = 'opt-btn';
        btn.innerText = opt;
        btn.onclick = () => checkAnswer(btn, opt, q);
        optArea.appendChild(btn);
    });

    document.getElementById('feedback-box').classList.remove('show');
    document.getElementById('btn-next').classList.remove('show');
    
    startTimer();
}

function startTimer() {
    const display = document.getElementById('timer-display');
    display.innerText = timeLeft + "s";
    display.classList.remove('timer-warning');
    timer = setInterval(() => {
        timeLeft--;
        display.innerText = timeLeft + "s";
        if(timeLeft <= 5) display.classList.add('timer-warning');
        if(timeLeft <= 0) {
            clearInterval(timer);
            handleTimeout();
        }
    }, 1000);
}

function handleTimeout() {
    if(answered) return;
    answered = true;
    streak = 0;
    
    const q = questions[currentIndex];
    const btns = document.querySelectorAll('.opt-btn');
    btns.forEach(btn => {
        if(btn.innerText === q.ans) btn.classList.add('correct');
        btn.disabled = true;
    });
    showFeedback(false, "Time's up!");
    saveProgress();
    document.getElementById('btn-next').classList.add('show');
}

function checkAnswer(btn, selection, q) {
    if(answered) return;
    answered = true;
    clearInterval(timer);

    const isCorrect = selection === q.ans;
    const btns = document.querySelectorAll('.opt-btn');
    btns.forEach(b => {
        b.disabled = true;
        if(b.innerText === q.ans) b.classList.add('correct');
    });

    if(isCorrect) {
        btn.classList.add('correct');
        score += currentDiff === 'easy' ? 10 : (currentDiff === 'medium' ? 20 : 30);
        streak++;
        showFeedback(true, q.hint);
    } else {
        btn.classList.add('wrong');
        streak = 0;
        showFeedback(false, q.hint);
    }

    saveProgress();
    document.getElementById('btn-next').classList.add('show');
}

function showFeedback(success, text) {
    const box = document.getElementById('feedback-box');
    const title = document.getElementById('feedback-title');
    const desc = document.getElementById('feedback-desc');
    
    box.className = "feedback-box show " + (success ? "success" : "fail");
    title.innerText = success ? "Correct!" : "Incorrect";
    desc.innerText = text;
}

function nextQuestion() {
    currentIndex++;
    saveProgress();
    loadQuestion();
}

function saveProgress() {
    const key = `decodex_${currentLang}_${currentDiff}`;
    const state = { idx: currentIndex, score: score, streak: streak };
    localStorage.setItem(key, JSON.stringify(state));
}

function exitQuiz() {
    saveProgress();
    navigateTo('screen-diff');
}

// --- LEVEL COMPLETION HANDLING ---

function handleLevelComplete() {
    clearInterval(timer);
    alert(`Congratulations! You have completed the ${currentDiff.toUpperCase()} level.\n\nFinal Score: ${score}`);
    
    // Clear progress so it resets
    const key = `decodex_${currentLang}_${currentDiff}`;
    localStorage.removeItem(key);
    
    // Reset vars
    currentIndex = 0;
    score = 0;
    streak = 0;
    
    // Go back to levels screen
    navigateTo('screen-diff');
    updateDiffProgress();
}

// --- Progress Display Functions ---

function updateHomeProgress() {
    const name = localStorage.getItem('decodex_candidate_name');
    if(name) document.getElementById('display-name').innerText = name;
}

function getProgStr(lang, diff) {
    const data = JSON.parse(localStorage.getItem(`decodex_${lang}_${diff}`));
    if(!data || data.idx === 0) return "Not started";
    const total = diff === 'hard' ? 30 : 35;
    return `Q ${data.idx}/${total} | Score: ${data.score}`;
}

function updateLangProgress() {
    ['c', 'cpp', 'java', 'python'].forEach(lang => {
        const el = document.getElementById(`prog-${lang}`);
        if(el) {
            let p = getProgStr(lang, 'easy');
            if(p.includes("Q")) el.innerText = p;
            else el.innerText = "";
        }
    });
}

function updateDiffProgress() {
    if(currentLang) {
        document.getElementById('prog-easy').innerText = getProgStr(currentLang, 'easy');
        document.getElementById('prog-medium').innerText = getProgStr(currentLang, 'medium');
        document.getElementById('prog-hard').innerText = getProgStr(currentLang, 'hard');
    }
}

// Initialize the app
init();