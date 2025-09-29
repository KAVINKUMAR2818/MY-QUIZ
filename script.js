const questionEl = document.getElementById('question');
const answerBtns = document.querySelectorAll('.answer-btn');
const nextBtn = document.getElementById('next-btn');

let currentQuestionIndex = 0;

const questions = [

  { question: "Which sorting algorithm has the best average case performance?", answers: ["Bubble Sort", "Insertion Sort", "Merge Sort", "Selection Sort"], correct: "Merge Sort" },
  { question: "Which of these is a NoSQL database?", answers: ["MySQL", "MongoDB", "Oracle", "PostgreSQL"], correct: "MongoDB" },
  { question: "Which design pattern provides a way to access the elements of an aggregate object sequentially?", answers: ["Factory", "Observer", "Iterator", "Singleton"], correct: "Iterator" },
  { question: "In networking, what does TCP stand for?", answers: ["Transmission Control Protocol", "Transfer Communication Protocol", "Transmission Communication Protocol", "Transport Control Program"], correct: "Transmission Control Protocol" },
  { question: "Which of these is used for version control?", answers: ["Git", "Docker", "Kubernetes", "Jenkins"], correct: "Git" },
  { question: "Which of the following is not a principle of OOP?", answers: ["Encapsulation", "Abstraction", "Polymorphism", "Compilation"], correct: "Compilation" },
  { question: "Which data structure is used in recursion?", answers: ["Stack", "Queue", "Linked List", "Tree"], correct: "Stack" },
  { question: "Which HTTP status code means 'Not Found'?", answers: ["200", "301", "404", "500"], correct: "404" },
  { question: "Which algorithm is used for shortest path in weighted graph?", answers: ["DFS", "BFS", "Dijkstra", "Prim"], correct: "Dijkstra" },
  { question: "Which of these is a front-end JS framework?", answers: ["Django", "React", "Laravel", "Flask"], correct: "React" },
  { question: "Which database command is used to remove all records but keep table structure?", answers: ["DELETE", "DROP", "TRUNCATE", "REMOVE"], correct: "TRUNCATE" },
  { question: "Which Linux command is used to list files?", answers: ["ls", "cd", "mv", "rm"], correct: "ls" },
  { question: "Which of these is not a type of software testing?", answers: ["Unit Testing", "Integration Testing", "Functional Testing", "Cooking Testing"], correct: "Cooking Testing" },
  { question: "Which cloud service is used for serverless computing?", answers: ["AWS Lambda", "EC2", "S3", "RDS"], correct: "AWS Lambda" },
  { question: "Which of these is used for containerization?", answers: ["Docker", "React", "Node.js", "MySQL"], correct: "Docker" },
  { question: "Which algorithm is used in blockchain mining?", answers: ["SHA-256", "AES", "RSA", "MD5"], correct: "SHA-256" },
  { question: "Which of these is an example of AI?", answers: ["ChatGPT", "Excel", "Photoshop", "Notepad"], correct: "ChatGPT" },
  { question: "Which protocol is used for secure communication over the internet?", answers: ["HTTP", "HTTPS", "FTP", "SMTP"], correct: "HTTPS" },
  { question: "Which of these is a primary key constraint?", answers: ["Ensures unique record", "Allows duplicates", "Stores nulls only", "Encrypts data"], correct: "Ensures unique record" },
  { question: "Which of these is a graph traversal algorithm?", answers: ["DFS", "BFS", "Both DFS & BFS", "Dijkstra"], correct: "Both DFS & BFS" },
  { question: "Which of these is an example of Big Data technology?", answers: ["Hadoop", "MySQL", "SQLite", "PostgreSQL"], correct: "Hadoop" }
];


function loadQuestion() {
  const q = questions[currentQuestionIndex];
  questionEl.textContent = q.question;
  answerBtns.forEach((btn, index) => {
    btn.textContent = q.answers[index];
    btn.classList.remove('correct', 'wrong');
    btn.disabled = false;
  });
}

answerBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    const selected = btn.textContent;
    const correctAnswer = questions[currentQuestionIndex].correct;
    
    if (selected === correctAnswer) {
      btn.classList.add('correct');
    } else {
      btn.classList.add('wrong');
     
      answerBtns.forEach(b => {
        if (b.textContent === correctAnswer) b.classList.add('correct');
      });
    }

  
    answerBtns.forEach(b => b.disabled = true);
  });
});

nextBtn.addEventListener('click', () => {
  currentQuestionIndex++;
  if (currentQuestionIndex < questions.length) {
    loadQuestion();
  } else {
    questionEl.textContent = "Quiz Completed!";
    answerBtns.forEach(btn => btn.style.display = 'none');
    nextBtn.style.display = 'none';
  }
});

loadQuestion();
