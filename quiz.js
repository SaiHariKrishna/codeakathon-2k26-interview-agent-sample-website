// Quiz functionality for Round 1 and Round 2

let currentQuestionIndex = 0;
let questions = [];
let answers = {};
let timeLeft = 0;
let timer = null;
let currentRound = 1;

function initializeQuiz(roundNumber) {
    currentRound = roundNumber;
    
    // Check if user is logged in
    if (!localStorage.getItem('loggedIn')) {
        window.location.href = 'index.html';
        return;
    }
    
    // Check round access
    if (roundNumber === 2) {
        const round1Score = parseInt(localStorage.getItem('round1Score') || '0');
        if (round1Score < 15) {
            alert('You need to complete Round 1 with a score of 15 or higher to access Round 2.');
            window.location.href = 'dashboard.html';
            return;
        }
    }
    
    // Load questions based on round
    if (roundNumber === 1) {
        if (typeof round1Questions === 'undefined') {
            console.error('round1Questions not loaded');
            alert('Questions not loaded. Please refresh the page.');
            return;
        }
        questions = round1Questions;
        timeLeft = 30 * 60; // 30 minutes
    } else if (roundNumber === 2) {
        if (typeof round2Questions === 'undefined') {
            console.error('round2Questions not loaded');
            alert('Questions not loaded. Please refresh the page.');
            return;
        }
        questions = round2Questions;
        timeLeft = 45 * 60; // 45 minutes
    }
    
    console.log(`Loaded ${questions.length} questions for round ${roundNumber}`);
    
    // Initialize quiz
    shuffleArray(questions);
    document.getElementById('totalQuestions').textContent = questions.length;
    
    startTimer();
    loadQuestion();
    updateProgress();
}

function shuffleArray(array) {
    for (let i = array.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [array[i], array[j]] = [array[j], array[i]];
    }
}

function startTimer() {
    timer = setInterval(() => {
        timeLeft--;
        updateTimerDisplay();
        
        if (timeLeft <= 0) {
            clearInterval(timer);
            autoSubmitQuiz();
        }
    }, 1000);
    
    updateTimerDisplay();
}

function updateTimerDisplay() {
    const minutes = Math.floor(timeLeft / 60);
    const seconds = timeLeft % 60;
    document.getElementById('timeLeft').textContent = 
        `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
        
    // Change color when time is running out
    const timerElement = document.getElementById('timer');
    if (timeLeft <= 300) { // 5 minutes left
        timerElement.style.color = '#e74c3c';
    } else if (timeLeft <= 600) { // 10 minutes left
        timerElement.style.color = '#f39c12';
    }
}

function loadQuestion() {
    const question = questions[currentQuestionIndex];
    const questionContainer = document.getElementById('questionContainer');
    
    questionContainer.innerHTML = `
        <div class="question">
            <h3>Q${currentQuestionIndex + 1}. ${question.question}</h3>
            <ul class="options">
                ${question.options.map((option, index) => `
                    <li>
                        <label>
                            <input type="radio" name="answer" value="${index}" 
                                   ${answers[currentQuestionIndex] == index ? 'checked' : ''}
                                   onchange="selectAnswer(${index})">
                            <span>${option}</span>
                        </label>
                    </li>
                `).join('')}
            </ul>
        </div>
    `;
    
    // Update selected answer styling
    updateSelectedAnswer();
}

function selectAnswer(optionIndex) {
    answers[currentQuestionIndex] = optionIndex;
    updateSelectedAnswer();
}

function updateSelectedAnswer() {
    const labels = document.querySelectorAll('.options label');
    labels.forEach(label => label.classList.remove('selected'));
    
    if (answers[currentQuestionIndex] !== undefined) {
        labels[answers[currentQuestionIndex]].classList.add('selected');
    }
}

function nextQuestion() {
    if (currentQuestionIndex < questions.length - 1) {
        currentQuestionIndex++;
        loadQuestion();
        updateProgress();
        updateNavigationButtons();
    }
}

function previousQuestion() {
    if (currentQuestionIndex > 0) {
        currentQuestionIndex--;
        loadQuestion();
        updateProgress();
        updateNavigationButtons();
    }
}

function updateProgress() {
    document.getElementById('currentQuestion').textContent = currentQuestionIndex + 1;
    
    const progressPercentage = ((currentQuestionIndex + 1) / questions.length) * 100;
    document.getElementById('progressFill').style.width = `${progressPercentage}%`;
    
    updateNavigationButtons();
}

function updateNavigationButtons() {
    const prevBtn = document.getElementById('prevBtn');
    const nextBtn = document.getElementById('nextBtn');
    const submitBtn = document.getElementById('submitBtn');
    
    prevBtn.disabled = currentQuestionIndex === 0;
    
    if (currentQuestionIndex === questions.length - 1) {
        nextBtn.style.display = 'none';
        submitBtn.style.display = 'inline-flex';
    } else {
        nextBtn.style.display = 'inline-flex';
        submitBtn.style.display = 'none';
    }
}

function submitQuiz() {
    console.log('submitQuiz called');
    
    if (!confirmSubmission()) {
        console.log('Submission cancelled by user');
        return;
    }
    
    console.log('Submission confirmed, calculating score...');
    
    clearInterval(timer);
    
    // Calculate score
    let score = 0;
    for (let i = 0; i < questions.length; i++) {
        if (answers[i] === questions[i].correct) {
            score++;
        }
    }
    
    console.log(`Score calculated: ${score}/${questions.length}`);
    
    // Save results
    localStorage.setItem(`round${currentRound}Score`, score);
    localStorage.setItem(`round${currentRound}Completed`, 'true');
    
    console.log('Results saved to localStorage');
    
    // Show results
    showQuizResults(score);
}

function autoSubmitQuiz() {
    alert('Time is up! Your quiz will be submitted automatically.');
    submitQuiz();
}

function confirmSubmission() {
    const unanswered = [];
    for (let i = 0; i < questions.length; i++) {
        if (answers[i] === undefined) {
            unanswered.push(i + 1);
        }
    }
    
    if (unanswered.length > 0) {
        const message = `You have ${unanswered.length} unanswered question(s). Do you want to submit anyway?`;
        return confirm(message);
    }
    
    return confirm('Are you sure you want to submit your quiz?');
}

function showQuizResults(score) {
    const passed = score >= 15;
    const percentage = Math.round((score / questions.length) * 100);
    
    let title, message, actions;
    
    if (passed) {
        title = '🎉 Congratulations!';
        if (currentRound === 1) {
            message = `
                <p>Excellent work! You scored <strong>${score}/20 (${percentage}%)</strong> in the screening round.</p>
                <p>You've successfully passed Round 1 and can now proceed to the technical assessment.</p>
                <p>Keep up the great momentum! 🚀</p>
            `;
            actions = [
                { text: '<i class="fas fa-arrow-right"></i> Continue to Round 2', link: 'round2.html', class: 'btn-primary' },
                { text: '<i class="fas fa-home"></i> Dashboard', link: 'dashboard.html', class: 'btn-secondary' }
            ];
        } else {
            message = `
                <p>Outstanding performance! You scored <strong>${score}/20 (${percentage}%)</strong> in the technical round.</p>
                <p>You've successfully passed Round 2 and can now proceed to the final coding challenge.</p>
                <p>You're almost there! Show us your coding skills! 💻</p>
            `;
            actions = [
                { text: '<i class="fas fa-code"></i> Continue to Round 3', link: 'round3.html', class: 'btn-primary' },
                { text: '<i class="fas fa-home"></i> Dashboard', link: 'dashboard.html', class: 'btn-secondary' }
            ];
        }
    } else {
        title = 'Keep Pushing Forward! 💪';
        message = `
            <p>You scored <strong>${score}/20 (${percentage}%)</strong>. While you didn't reach the passing score this time, every attempt is a step toward success!</p>
            <p>Don't worry - everyone learns at their own pace. You can retake this round when you're ready.</p>
            <p>Remember: <em>"Success is not final, failure is not fatal: it is the courage to continue that counts."</em></p>
            <p>We believe in you! 🌟</p>
        `;
        actions = [
            { text: '<i class="fas fa-redo"></i> Retake Round', link: `round${currentRound}.html`, class: 'btn-primary' },
            { text: '<i class="fas fa-home"></i> Dashboard', link: 'dashboard.html', class: 'btn-secondary' }
        ];
    }
    
    showResult(passed, title, message, actions);
}

// Utility function to show results page
function showResult(success, title, message, actions = []) {
    const resultHTML = `
        <!DOCTYPE html>
        <html lang="en">
        <head>
            <meta charset="UTF-8">
            <meta name="viewport" content="width=device-width, initial-scale=1.0">
            <title>Interview Agent - Result</title>
            <link rel="stylesheet" href="styles.css">
            <link href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0/css/all.min.css" rel="stylesheet">
        </head>
        <body>
            <div class="result-container">
                <div class="result-card">
                    <div class="result-icon ${success ? 'success' : 'failure'}">
                        <i class="fas fa-${success ? 'check-circle' : 'times-circle'}"></i>
                    </div>
                    <h2 class="result-title ${success ? 'success' : 'failure'}">${title}</h2>
                    <div class="result-message">
                        ${message}
                    </div>
                    <div class="result-actions">
                        ${actions.map(action => 
                            `<a href="${action.link}" class="btn ${action.class}">${action.text}</a>`
                        ).join('')}
                    </div>
                </div>
            </div>
        </body>
        </html>
    `;
    
    document.open();
    document.write(resultHTML);
    document.close();
}
