import { useCallback, useState } from "react";

import questions from "../questions";
import Questions from "./Questions";
import Summary from "./Summary";

function Quiz() {
  const [userAnswer, setUserAnswer] = useState([]);
  const activeQuestionIndex = userAnswer.length;
  const isQuizComplete = activeQuestionIndex === questions.length;

  const handleSelectAnswer = useCallback(
    function handleSelectAnswer(answer) {
      setUserAnswer((prevAnswer) => {
        return [...prevAnswer, answer];
      });
    },
    []
  );

  const handleSkipAnswer = useCallback(() => {
    handleSelectAnswer(null);
  }, [handleSelectAnswer]);

  if (isQuizComplete) {
    return <Summary answers={userAnswer} />
  }


  return (
    <div id="quiz">
      <Questions
        key={activeQuestionIndex}
        index={activeQuestionIndex}
        onTimeout={handleSkipAnswer}
        onSelect={handleSelectAnswer}
      />
    </div>
  );
}

export default Quiz;
