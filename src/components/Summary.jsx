import questions from "../questions";

import completed_logo from "../assets/quiz-complete.png";

function Summary({ answers }) {

    const skippedAnswers = answers.filter(answer => answer === null);
    const correctAnswers = answers.filter((answer, index) => answer === questions[index].answers[0]);
    const incorrectAnswers = answers.filter((answer, index) => answer !== questions[index].answers[0]);

    const skippedAnswersPercent = Math.round((skippedAnswers.length / answers.length) * 100);
    const correctAnswersPercent = Math.round((correctAnswers.length / answers.length) * 100);
    const incorrectAnswersPercent = Math.round((incorrectAnswers.length / answers.length) * 100);

  return (
    <div id="summary">
      <img src={completed_logo} alt="quiz-completed-logo" />
      <h2>Quiz Completed</h2>
      <div id="summary-stats">
        <p>
          <span className="number">{ skippedAnswersPercent }%</span>
          <span className="text">Skipped Answers</span>
        </p>
        <p>
          <span className="number">{ correctAnswersPercent }%</span>
          <span className="text">Correct Answers</span>
        </p>
        <p>
          <span className="number">{ incorrectAnswersPercent }%</span>
          <span className="text">Incorrect Answers</span>
        </p>
      </div>
      <ol>
        {answers.map((answer, index) => {
            let cssStyles = 'user-answer';

            if(answer === null) {
                cssStyles += ' skipped';
            } else if(answer === questions[index].answers[0]) {
                cssStyles += ' correct';
            } else {
                cssStyles += ' wrong';
            }

          return (
            <li key={index}>
              <h3>{index + 1}</h3>
              <p className="question">{questions[index].text}</p>
              <p className={cssStyles}>{answer ?? 'skipped'}</p>
            </li>
          );
        })}
      </ol>
    </div>
  );
}

export default Summary;
