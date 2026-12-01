const quizQuestions = [
  {
    question: "What does HTML stand for?",
    answer: "hypertext markup language"
  },
  {
    question: "Which CSS property is used to change the text color of an element?",
    answer: "color"
  },
  {
    question: "Which keyword is used to declare a constant variable in JavaScript?",
    answer: "const"
  },
  {
    question: "What symbol is used for single-line comments in JavaScript?",
    answer: "//"
  },
  {
    question: "Which built-in method removes whitespace from both ends of a string?",
    answer: "trim"
  },
  {
    question: "What is the output of 2 + '2' in JavaScript?",
    answer: "22"
  }
];

function runQuiz() {
  let score = 0; 

  for (let i = 0; i < quizQuestions.length; i++) {
    const userAnswer = prompt(`Question ${i + 1}: ${quizQuestions[i].question}`);

    if (userAnswer === null) {
      alert("Quiz cancelled! Skipping remaining questions.");
      break;
    }

    if (userAnswer.toLowerCase().trim() === quizQuestions[i].answer.toLowerCase().trim()) {
      score++;
      alert("Correct!");
    } else {
      alert(`Wrong! The correct answer is: ${quizQuestions[i].answer}`);
    }
  }

  alert(`Quiz Over! Your final score is ${score} out of ${quizQuestions.length}.`);
}

runQuiz();