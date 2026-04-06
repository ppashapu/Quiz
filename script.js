class QuizApp {
    constructor() {
        this.questions = [
            {
                question: "What is the correct way to declare a variable in JavaScript?",
                options: ["var x;", "let x;", "const x;", "All of the above"],
                correct: 3
            },
            {
                question: "Which method adds an element to the end of an array?",
                options: ["push()", "pop()", "shift()", "unshift()"],
                correct: 0
            },
            {
                question: "What does `===` operator check?",
                options: ["Equality with type coercion", "Strict equality", "Inequality", "Greater than"],
                correct: 1
            },
            {
                question: "`console.log(typeof null)` returns what?",
                options: ["'null'", "'object'", "'undefined'", "'string'"],
                correct: 1
            },
            {
                question: "Which event fires when a form is submitted?",
                options: ["onclick", "onsubmit", "onload", "onchange"],
                correct: 1
            },
            {
                question: "What is the output of `[] + []`?",
                options: ["[]", "0", "", "null"],
                correct: 2
            },
            {
                question: "How do you select an element by ID?",
                options: ["getElementById()", "querySelector()", "getElementsByClassName()", "Both A and B"],
                correct: 3
            },
            {
                question: "`let x = 5; {let x = 10;} console.log(x);` outputs?",
                options: ["5", "10", "undefined", "Error"],
                correct: 0
            },
            {
                question: "What does `JSON.stringify()` do?",
                options: ["Parses JSON", "Stringifies an object", "Validates JSON", "Minifies JSON"],
                correct: 1
            },
            {
                question: "Which is NOT a JavaScript data type?",
                options: ["String", "Number", "Boolean", "Character"],
                correct: 3
            }
        ];
        
        this.currentQuestion = 0;
        this.score = 0;
        this.timeLeft = 60;
        this.timer = null;
        this.answers = [];
        
        this.init();
    }
    
    init() {
        this.bindEvents();
        this.showStartScreen();
    }
    
    bindEvents() {
        document.getElementById('start-btn').addEventListener('click', () => this.startQuiz());
        document.getElementById('restart-btn').addEventListener('click', () => this.restartQuiz());
    }
    
    showStartScreen() {
        document.getElementById('quiz-content').innerHTML = `
            <div style="text-align: center; padding: 2rem;">
                <h2>Welcome to JavaScript Quiz!</h2>
                <p>10 questions • 60 seconds • Test your JS knowledge!</p>
            </div>
        `;
    }
    
    startQuiz() {
        this.currentQuestion = 0;
        this.score = 0;
        this.timeLeft = 60;
        this.answers = [];
        
        document.getElementById('start-btn').classList.add('hidden');
        document.getElementById('quiz-content').classList.remove('hidden');
        
        this.updateScore();
        this.loadQuestion();
        this.startTimer();
    }
    
    loadQuestion() {
        if (this.currentQuestion >= this.questions.length) {
            this.endQuiz();
            return;
        }
        
        const q = this.questions[this.currentQuestion];
        const content = document.getElementById('quiz-content');
        
        content.innerHTML = `
            <div class="question-container">
                <div class="question">
                    Q${this.currentQuestion + 1}. ${q.question}
                </div>
                <div class="options">
                    ${q.options.map((option, index) => 
                        `<div class="option" data-index="${index}">${String.fromCharCode(65 + index)}. ${option}</div>`
                    ).join('')}
                </div>
                <div class="nav-buttons">
                    ${this.currentQuestion > 0 ? `<button class="btn" onclick="quiz.previousQuestion()">Previous</button>` : ''}
                    <button class="btn" onclick="quiz.nextQuestion()">${this.currentQuestion === this.questions.length - 1 ? 'Finish' : 'Next'}</button>
                </div>
            </div>
        `;
        
        // Re-bind option click events
        document.querySelectorAll('.option').forEach(option => {
            option.addEventListener('click', (e) => this.selectOption(e.currentTarget));
        });
        
        // Restore previous answer if exists
        if (this.answers[this.currentQuestion] !== undefined) {
            document.querySelector(`[data-index="${this.answers[this.currentQuestion]}"]`).classList.add('selected');
        }
    }
    
    selectOption(option) {
        // Remove previous selection
        document.querySelectorAll('.option').forEach(opt => opt.classList.remove('selected'));
        
        // Add selection to clicked option
        option.classList.add('selected');
        this.answers[this.currentQuestion] = parseInt(option.dataset.index);
    }
    
    nextQuestion() {
        if (this.answers[this.currentQuestion] === undefined) {
            alert('Please select an answer!');
            return;
        }
        
        if (this.answers[this.currentQuestion] === this.questions[this.currentQuestion].correct) {
            this.score++;
        }
        
        this.currentQuestion++;
        this.updateScore();
        this.loadQuestion();
    }
    
    previousQuestion() {
        this.currentQuestion--;
        this.loadQuestion();
    }
    
    updateScore() {
        document.getElementById('score').textContent = this.score;
    }
    
    startTimer() {
        this.timer = setInterval(() => {
            this.timeLeft--;
            document.getElementById('timer').textContent = this.timeLeft;
            
            if (this.timeLeft <= 0) {
                this.endQuiz();
            }
        }, 1000);
    }
    
    endQuiz() {
        clearInterval(this.timer);
        
        // Calculate final score
        let finalScore = 0;
        this.answers.forEach((answer, index) => {
            if (answer === this.questions[index].correct) {
                finalScore++;
            }
        });
        
        document.getElementById('quiz-content').classList.add('hidden');
        document.getElementById('result-screen').classList.remove('hidden');
        document.getElementById('final-score').textContent = finalScore;
        document.getElementById('percentage').textContent = Math.round((finalScore / 10) * 100);
        
        document.getElementById('total').textContent = this.questions.length;
    }
    
    restartQuiz() {
        document.getElementById('result-screen').classList.add('hidden');
        document.getElementById('start-btn').classList.remove('hidden');
        this.showStartScreen();
    }
}

// Initialize quiz when page loads
const quiz = new QuizApp();