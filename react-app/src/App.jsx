import React, { useState } from "react";
import questions from "./data/questions";

function App() {
  const [currentQ, setCurrentQ] = useState(0);
  const [score, setScore] = useState(0);
  const [showResult, setShowResult] = useState(false);

  const handleAnswer = (option) => {
    if (option === questions[currentQ].answer) {
      setScore(score + 1);
    }

    const nextQ = currentQ + 1;
    if (nextQ < questions.length) {
      setCurrentQ(nextQ);
    } else {
      setShowResult(true);
    }
  };

  const restartQuiz = () => {
    setCurrentQ(0);
    setScore(0);
    setShowResult(false);
  };

  return (
    <div style={styles.container}>
      <h1>Quiz App</h1>

      {showResult ? (
        <div style={styles.resultBox}>
          <h2>
            Your Score: {score} / {questions.length}
          </h2>
          <button onClick={restartQuiz} style={styles.button}>
           Restart Quiz
          </button>
        </div>
      ) : (
        <div style={styles.quizBox}>
          <h2>
            Question {currentQ + 1} of {questions.length}
          </h2>
          <p>{questions[currentQ].question}</p>

          {questions[currentQ].options.map((option, index) => (
            <button
              key={index}
              onClick={() => handleAnswer(option)}
              style={styles.button}
            >
              {option}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

const styles = {
  container: {
    textAlign: "center",
    marginTop: "50px",
    fontFamily: "Arial, sans-serif",
  },
  quizBox: {
    marginTop: "20px",
  },
  resultBox: {
    marginTop: "20px",
  },
  button: {
    display: "block",
    margin: "10px auto",
    padding: "10px 20px",
    fontSize: "16px",
    cursor: "pointer",
  },
};

export default App;
