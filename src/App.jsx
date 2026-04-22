import { useState } from "react";

const questions = [
  {
    id: 1234,
    question: "What language is React based on?",
    answer: "JavaScript",
  },
  {
    id: 7336,
    question: "What are the building blocks of React apps?",
    answer: "Components",
  },
  {
    id: 8832,
    question: "What's the name of the syntax we use to describe a UI in React?",
    answer: "JSX",
  },
  {
    id: 1297,
    question: "How to pass data from parent to child components?",
    answer: "Props",
  },
  {
    id: 9103,
    question: "How to give components memory?",
    answer: "useState hook",
  },
  {
    id: 2002,
    question:
      "What do we call an input element that is completely synchronised with state?",
    answer: "Controlled element",
  },
];

function App() {
  return (
    <>
      <FlashCards />
    </>
  );
}

function FlashCards() {
  const [id, setId] = useState(null);

  return (
    <div className="flashcards">
      {questions.map((q) => (
        <div
          key={q.id}
          className={q.id === id ? "selected" : ""}
          onClick={() =>
            setId((currId) => {
              return currId === q.id ? null : q.id;
            })
          }
        >
          {q.id === id ? q.answer : q.question}
        </div>
      ))}
    </div>
  );
}
export default App;
