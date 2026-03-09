import React, { useRef, useState } from "react";
import "./Quiz.css";
import { Data } from "../../assets/Data/Data.js";

const Quiz = () => {

  const [index, setIndex] = useState(0);
  const [question, setQuestion] = useState(Data[0]);
  const [lock, setLock] = useState(false);
  const [score, setScore] = useState(0);
  const [result, setResult] = useState(false);

  const option1 = useRef(null);
  const option2 = useRef(null);
  const option3 = useRef(null);
  const option4 = useRef(null);

  const option_array = [option1, option2, option3, option4];

  const checkanswer = (e, answer) => {
    if (lock === false) {
      if (question.answer === answer) {
        e.target.classList.add("Correct");
        setLock(true);
        setScore(score + 1);
      } 
      else {
        e.target.classList.add("Wrong");
        setLock(true);

        // show correct answer
        option_array[question.answer - 1].current.classList.add("Correct");
      }
    }
  };

  const nextquestion = () => {
    if (lock === true) {
      if (index === Data.length - 1) {
        setResult(true);
        return;
      }

      const newIndex = index + 1;
      setIndex(newIndex);
      setQuestion(Data[newIndex]);
      setLock(false);

      option_array.forEach((option) => {
        option.current.classList.remove("Correct");
        option.current.classList.remove("Wrong");
      });
    }
  };

  const resetquiz = () => {
    setIndex(0);
    setQuestion(Data[0]);
    setScore(0);
    setLock(false);
    setResult(false);

    option_array.forEach((option) => {
      option.current.classList.remove("Correct");
      option.current.classList.remove("Wrong");
    });
  };

  return (
  <div className="container">
    <h1>Quiz App</h1>
    <hr/>

    {result ? (
      <>
        <h2>You Scored {score} out of {Data.length}</h2>
        <button onClick={resetquiz}>Reset</button>
      </>
    ) : (
      <>
        <h2>{index + 1}. {question.question}</h2>

        <ul>
          <li ref={option1} onClick={(e)=>checkanswer(e, question.options[0])}>
            {question.options[0]}
          </li>

          <li ref={option2} onClick={(e)=>checkanswer(e, question.options[1])}>
            {question.options[1]}
          </li>

          <li ref={option3} onClick={(e)=>checkanswer(e, question.options[2])}>
            {question.options[2]}
          </li>

          <li ref={option4} onClick={(e)=>checkanswer(e, question.options[3])}>
            {question.options[3]}
          </li>
        </ul>

        <button onClick={nextquestion}>Next</button>

        <div className="index">
          {index + 1} of {Data.length} Questions
        </div>
      </>
    )}

  </div>
);
};

export default Quiz;