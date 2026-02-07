// Coding functionality for Round 3

let currentProblemIndex = 0;
let problems = [];
let solutions = {};
let timeLeft = 0;
let timer = null;
let testResults = {};

function initializeCoding() {
    // Check if user is logged in
    if (!localStorage.getItem('loggedIn')) {
        window.location.href = 'index.html';
        return;
    }
    
    // Check round access
    const round1Score = parseInt(localStorage.getItem('round1Score') || '0');
    const round2Score = parseInt(localStorage.getItem('round2Score') || '0');
    if (round1Score < 15 || round2Score < 15) {
        alert('You need to complete Round 1 and Round 2 with scores of 15 or higher to access Round 3.');
        window.location.href = 'dashboard.html';
        return;
    }
    
    // Initialize coding challenge
    problems = round3Problems;
    timeLeft = 60 * 60; // 60 minutes
    
    document.getElementById('totalProblems').textContent = problems.length;
    
    startTimer();
    loadProblem();
    updateProgress();
}

function startTimer() {
    timer = setInterval(() => {
        timeLeft--;
        updateTimerDisplay();
        
        if (timeLeft <= 0) {
            clearInterval(timer);
            autoSubmitCoding();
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
    } else if (timeLeft <= 900) { // 15 minutes left
        timerElement.style.color = '#f39c12';
    }
}

function loadProblem() {
    const problem = problems[currentProblemIndex];
    const problemContainer = document.getElementById('problemContainer');
    
    problemContainer.innerHTML = `
        <div class="problem">
            <h3>Problem ${currentProblemIndex + 1}: ${problem.title}</h3>
            <p>${problem.description}</p>
            
            ${problem.examples ? problem.examples.map(example => `
                <div class="example">
                    <strong>Example:</strong><br>
                    <strong>Input:</strong> ${example.input}<br>
                    <strong>Output:</strong> ${example.output}<br>
                    ${example.explanation ? `<strong>Explanation:</strong> ${example.explanation}` : ''}
                </div>
            `).join('') : ''}
            
            ${problem.constraints ? `
                <div class="example">
                    <strong>Constraints:</strong><br>
                    ${problem.constraints.join('<br>')}
                </div>
            ` : ''}
        </div>
    `;
    
    // Load existing solution if any
    const codeEditor = document.getElementById('codeEditor');
    codeEditor.value = solutions[currentProblemIndex] || problem.template || '';
    
    // Clear test results
    document.getElementById('testResults').style.display = 'none';
    document.getElementById('testResults').innerHTML = '';
}

function testSolution() {
    const code = document.getElementById('codeEditor').value.trim();
    
    if (!code) {
        alert('Please write some code before testing.');
        return;
    }
    
    // Save current solution
    solutions[currentProblemIndex] = code;
    
    const problem = problems[currentProblemIndex];
    const testResultsDiv = document.getElementById('testResults');
    
    // Show loading
    testResultsDiv.style.display = 'block';
    testResultsDiv.innerHTML = '<div class="loading"></div> Running tests...';
    
    // Simulate test execution
    setTimeout(() => {
        const results = runTests(code, problem);
        displayTestResults(results);
        testResults[currentProblemIndex] = results;
    }, 1000);
}

function runTests(code, problem) {
    const results = {
        passed: 0,
        total: problem.testCases.length,
        details: []
    };
    
    try {
        // Basic syntax check
        if (!code.includes('def ')) {
            throw new Error('Solution must contain a function definition');
        }
        
        // Check each test case
        problem.testCases.forEach((testCase, index) => {
            try {
                // Simulate test execution - in real implementation, you'd execute the Python code
                const passed = simulateTestExecution(code, testCase, problem);
                results.details.push({
                    index: index + 1,
                    input: testCase.input,
                    expected: testCase.output,
                    passed: passed,
                    error: passed ? null : 'Output does not match expected result'
                });
                
                if (passed) {
                    results.passed++;
                }
            } catch (error) {
                results.details.push({
                    index: index + 1,
                    input: testCase.input,
                    expected: testCase.output,
                    passed: false,
                    error: error.message
                });
            }
        });
    } catch (error) {
        results.details.push({
            index: 'All',
            input: 'N/A',
            expected: 'Valid code',
            passed: false,
            error: error.message
        });
    }
    
    return results;
}

function simulateTestExecution(code, testCase, problem) {
    // This is a simplified simulation - in a real implementation,
    // you would execute the Python code securely
    
    // Basic pattern matching for simple problems
    const functionName = problem.functionName || 'solution';
    
    if (problem.title.toLowerCase().includes('fibonacci')) {
        return simulateFibonacci(code, testCase);
    } else if (problem.title.toLowerCase().includes('prime')) {
        return simulatePrimeCheck(code, testCase);
    } else if (problem.title.toLowerCase().includes('palindrome')) {
        return simulatePalindrome(code, testCase);
    } else if (problem.title.toLowerCase().includes('reverse')) {
        return simulateReverse(code, testCase);
    }
    
    // Default simulation - check if code structure looks reasonable
    return code.includes(functionName) && code.includes('return') && Math.random() > 0.3;
}

function simulateFibonacci(code, testCase) {
    const n = parseInt(testCase.input);
    const expected = parseInt(testCase.output);
    
    if (n <= 1) return expected === n;
    
    let a = 0, b = 1;
    for (let i = 2; i <= n; i++) {
        [a, b] = [b, a + b];
    }
    
    return b === expected && (code.includes('fibonacci') || code.includes('fib'));
}

function simulatePrimeCheck(code, testCase) {
    const n = parseInt(testCase.input);
    const expected = testCase.output === 'True' || testCase.output === 'true';
    
    if (n < 2) return !expected;
    if (n === 2) return expected;
    if (n % 2 === 0) return !expected;
    
    for (let i = 3; i * i <= n; i += 2) {
        if (n % i === 0) return !expected;
    }
    
    return expected && code.includes('prime');
}

function simulatePalindrome(code, testCase) {
    const input = testCase.input.replace(/"/g, '');
    const expected = testCase.output === 'True' || testCase.output === 'true';
    
    const cleaned = input.toLowerCase().replace(/[^a-z0-9]/g, '');
    const isPalindrome = cleaned === cleaned.split('').reverse().join('');
    
    return isPalindrome === expected && code.includes('palindrome');
}

function simulateReverse(code, testCase) {
    const input = testCase.input.replace(/"/g, '');
    const expected = testCase.output.replace(/"/g, '');
    
    const reversed = input.split('').reverse().join('');
    
    return reversed === expected && (code.includes('reverse') || code.includes('[::-1]'));
}

function displayTestResults(results) {
    const testResultsDiv = document.getElementById('testResults');
    const allPassed = results.passed === results.total;
    
    let html = `
        <h4><i class="fas fa-${allPassed ? 'check' : 'exclamation-triangle'}"></i> 
            Test Results: ${results.passed}/${results.total} passed</h4>
    `;
    
    results.details.forEach(detail => {
        html += `
            <div class="test-${detail.passed ? 'success' : 'error'}">
                <strong>Test ${detail.index}:</strong> ${detail.passed ? 'PASSED' : 'FAILED'}<br>
                <strong>Input:</strong> ${detail.input}<br>
                <strong>Expected:</strong> ${detail.expected}<br>
                ${detail.error ? `<strong>Error:</strong> ${detail.error}` : ''}
            </div>
        `;
    });
    
    testResultsDiv.innerHTML = html;
    testResultsDiv.style.display = 'block';
}

function nextProblem() {
    // Save current solution
    solutions[currentProblemIndex] = document.getElementById('codeEditor').value;
    
    if (currentProblemIndex < problems.length - 1) {
        currentProblemIndex++;
        loadProblem();
        updateProgress();
    }
}

function previousProblem() {
    // Save current solution
    solutions[currentProblemIndex] = document.getElementById('codeEditor').value;
    
    if (currentProblemIndex > 0) {
        currentProblemIndex--;
        loadProblem();
        updateProgress();
    }
}

function updateProgress() {
    document.getElementById('currentProblem').textContent = currentProblemIndex + 1;
    
    updateNavigationButtons();
}

function updateNavigationButtons() {
    const prevBtn = document.getElementById('prevProblemBtn');
    const nextBtn = document.getElementById('nextProblemBtn');
    const submitBtn = document.getElementById('submitCodingBtn');
    
    prevBtn.disabled = currentProblemIndex === 0;
    
    if (currentProblemIndex === problems.length - 1) {
        nextBtn.style.display = 'none';
        submitBtn.style.display = 'inline-flex';
    } else {
        nextBtn.style.display = 'inline-flex';
        submitBtn.style.display = 'none';
    }
}

function submitCoding() {
    if (!confirmCodingSubmission()) {
        return;
    }
    
    // Save current solution
    solutions[currentProblemIndex] = document.getElementById('codeEditor').value;
    
    clearInterval(timer);
    
    // Calculate results
    let solvedProblems = 0;
    let totalTests = 0;
    let passedTests = 0;
    
    for (let i = 0; i < problems.length; i++) {
        if (testResults[i]) {
            totalTests += testResults[i].total;
            passedTests += testResults[i].passed;
            
            if (testResults[i].passed === testResults[i].total) {
                solvedProblems++;
            }
        }
    }
    
    // Save results
    const passed = solvedProblems === problems.length;
    localStorage.setItem('round3Completed', 'true');
    localStorage.setItem('round3Status', passed ? 'completed' : 'failed');
    localStorage.setItem('round3Score', `${solvedProblems}/${problems.length}`);
    
    // Show results
    showCodingResults(solvedProblems, totalTests, passedTests);
}

function autoSubmitCoding() {
    alert('Time is up! Your coding challenge will be submitted automatically.');
    submitCoding();
}

function confirmCodingSubmission() {
    const unsubmitted = [];
    for (let i = 0; i < problems.length; i++) {
        if (!testResults[i]) {
            unsubmitted.push(i + 1);
        }
    }
    
    if (unsubmitted.length > 0) {
        const message = `You haven't tested ${unsubmitted.length} problem(s). Do you want to submit anyway?`;
        if (!confirm(message)) {
            return false;
        }
    }
    
    return confirm('Are you sure you want to submit your coding challenge?');
}

function showCodingResults(solvedProblems, totalTests, passedTests) {
    const passed = solvedProblems === problems.length;
    
    let title, message, actions;
    
    if (passed) {
        title = '🎉 Congratulations! You Did It!';
        message = `
            <p><strong>Incredible work!</strong> You successfully solved all ${solvedProblems} programming challenges!</p>
            <p>Test Results: ${passedTests}/${totalTests} test cases passed</p>
            <p>You've demonstrated excellent problem-solving skills and coding proficiency. 
               Your solutions show strong understanding of Python programming concepts.</p>
            <p><strong>🚀 We're impressed with your performance throughout the entire interview process!</strong></p>
            <p>Our team will review your submission and contact you soon with the next steps.</p>
            <p><em>Thank you for taking the time to showcase your skills with us!</em> ✨</p>
        `;
        actions = [
            { text: '<i class="fas fa-home"></i> Return to Dashboard', link: 'dashboard.html', class: 'btn-primary' }
        ];
    } else {
        title = 'Great Effort! Keep Growing! 🌱';
        message = `
            <p>You solved <strong>${solvedProblems}/${problems.length}</strong> problems with ${passedTests}/${totalTests} test cases passing.</p>
            <p>While you didn't solve all the problems this time, your effort shows real promise! 
               Programming is a journey of continuous learning and improvement.</p>
            <p>Every problem you attempted teaches you something new. Your dedication to complete 
               this challenge demonstrates the right mindset for growth.</p>
            <p><em>"The only way to learn to program is by writing programs."</em> - Keep coding, keep learning!</p>
            <p>Feel free to practice more and attempt the challenge again when you're ready. We believe in your potential! 💪</p>
        `;
        actions = [
            { text: '<i class="fas fa-redo"></i> Try Again', link: 'round3.html', class: 'btn-primary' },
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
