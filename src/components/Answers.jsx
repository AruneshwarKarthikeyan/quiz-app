import {useRef} from 'react'

function Answers({ answers, answerState, selectedAnswer, onSelect }) {
  const shuffledAnswers = useRef();
  if (!shuffledAnswers.current) {
    shuffledAnswers.current = [...answers];
    shuffledAnswers.current.sort(() => Math.random() - 0.5);
  }

  return (
    <ul id="answers">
      {shuffledAnswers.current.map((answer) => {
        let cssStyles = "";
        let isSelected = answer === selectedAnswer;
        if (answerState == "answered" && isSelected) {
          cssStyles = "selected";
        }
        if (
          (answerState == "correct" || answerState == "wrong") &&
          isSelected
        ) {
          cssStyles = answerState;
        }
        return (
          <li key={answer} className="answer">
            <button onClick={()=>onSelect(answer)} className={cssStyles} disabled={answerState !== ''}>
              {answer}
            </button>
          </li>
        );
      })}
    </ul>
  );
}

export default Answers;
