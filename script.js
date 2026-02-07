// Main JavaScript file for Interview Agent

// Login functionality
document.addEventListener('DOMContentLoaded', function() {
    if (document.getElementById('loginForm')) {
        initializeLogin();
    } else if (document.getElementById('logoutBtn')) {
        initializeDashboard();
    }
});

function initializeLogin() {
    const loginForm = document.getElementById('loginForm');
    const errorMessage = document.getElementById('error-message');
    
    loginForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const username = document.getElementById('username').value;
        const password = document.getElementById('password').value;
        
        if (username === 'demo' && password === '1234') {
            // Store login state
            localStorage.setItem('loggedIn', 'true');
            localStorage.setItem('username', username);
            
            // Reset interview progress for new session
            localStorage.removeItem('round1Completed');
            localStorage.removeItem('round2Completed');
            localStorage.removeItem('round3Completed');
            localStorage.removeItem('round1Score');
            localStorage.removeItem('round2Score');
            
            // Redirect to dashboard
            window.location.href = 'dashboard.html';
        } else {
            showError('Invalid username or password. Please try again.');
        }
    });
    
    function showError(message) {
        errorMessage.textContent = message;
        errorMessage.style.display = 'block';
        setTimeout(() => {
            errorMessage.style.display = 'none';
        }, 5000);
    }
}

function initializeDashboard() {
    // Check if user is logged in
    if (!localStorage.getItem('loggedIn')) {
        window.location.href = 'index.html';
        return;
    }
    
    const logoutBtn = document.getElementById('logoutBtn');
    logoutBtn.addEventListener('click', logout);
    
    // Update round availability based on progress
    updateRoundAvailability();
}

function logout() {
    localStorage.removeItem('loggedIn');
    localStorage.removeItem('username');
    window.location.href = 'index.html';
}

function startRound(roundNumber) {
    if (roundNumber === 1) {
        window.location.href = 'round1.html';
    } else if (roundNumber === 2) {
        const round1Score = parseInt(localStorage.getItem('round1Score') || '0');
        if (round1Score >= 15) {
            window.location.href = 'round2.html';
        } else {
            alert('You need to complete Round 1 with a score of 15 or higher to access Round 2.');
        }
    } else if (roundNumber === 3) {
        const round1Score = parseInt(localStorage.getItem('round1Score') || '0');
        const round2Score = parseInt(localStorage.getItem('round2Score') || '0');
        if (round1Score >= 15 && round2Score >= 15) {
            window.location.href = 'round3.html';
        } else {
            alert('You need to complete Round 1 and Round 2 with scores of 15 or higher to access Round 3.');
        }
    }
}

function updateRoundAvailability() {
    const round1Score = parseInt(localStorage.getItem('round1Score') || '0');
    const round2Score = parseInt(localStorage.getItem('round2Score') || '0');
    const round1Completed = localStorage.getItem('round1Completed') === 'true';
    const round2Completed = localStorage.getItem('round2Completed') === 'true';
    
    const round1Card = document.getElementById('round1');
    const round2Card = document.getElementById('round2');
    const round3Card = document.getElementById('round3');
    
    // Round 1 - Always available
    if (round1Completed) {
        updateRoundStatus(round1Card, round1Score >= 15 ? 'completed' : 'failed', round1Score);
    }
    
    // Round 2 - Available if Round 1 passed
    if (round1Score >= 15) {
        unlockRound(round2Card, 2);
        if (round2Completed) {
            updateRoundStatus(round2Card, round2Score >= 15 ? 'completed' : 'failed', round2Score);
        }
    }
    
    // Round 3 - Available if Round 1 and Round 2 passed
    if (round1Score >= 15 && round2Score >= 15) {
        unlockRound(round3Card, 3);
        if (localStorage.getItem('round3Completed') === 'true') {
            const round3Status = localStorage.getItem('round3Status') || 'failed';
            updateRoundStatus(round3Card, round3Status, round3Status === 'completed' ? '2/2' : 'Failed');
        }
    }
}

function unlockRound(roundCard, roundNumber) {
    roundCard.classList.remove('locked');
    const button = roundCard.querySelector('.round-btn');
    button.classList.remove('locked-btn');
    button.disabled = false;
    button.innerHTML = `<i class="fas fa-play"></i> Start Round ${roundNumber}`;
    button.onclick = () => startRound(roundNumber);
}

function updateRoundStatus(roundCard, status, score) {
    const button = roundCard.querySelector('.round-btn');
    if (status === 'completed') {
        button.innerHTML = `<i class="fas fa-check"></i> Completed (${score}/20)`;
        button.style.background = '#27ae60';
    } else if (status === 'failed') {
        button.innerHTML = `<i class="fas fa-times"></i> Failed (${score}/20)`;
        button.style.background = '#e74c3c';
        // Allow retake
        button.onclick = () => startRound(parseInt(roundCard.id.replace('round', '')));
    }
}

// Utility functions
function formatTime(seconds) {
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;
    return `${minutes.toString().padStart(2, '0')}:${remainingSeconds.toString().padStart(2, '0')}`;
}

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
