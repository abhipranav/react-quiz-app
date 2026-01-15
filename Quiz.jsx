import { useState, useEffect } from "react";
import Question from "./Question";

export default function Quiz() {
    const [questionsArr, setQuestionsArr] = useState([])
    const [showResults, setShowResults] = useState(false)
    const [score, setScore] = useState(0)
    useEffect(() => {
        fetch("https://opentdb.com/api.php?amount=5&category=11&difficulty=easy&type=multiple")
            .then(res => res.json())
            .then(data => setQuestionsArr(data.results))
            
    },[])
    console.log(questionsArr)

    useEffect(() => {
        const app = document.getElementById("app");
        app.classList.add("quiz-mode");
        return () => app.classList.remove("quiz-mode");
    },[])

    const correctAnsArr = questionsArr.map(ques => ques.correct_answer)
    console.log(correctAnsArr)

    const questionsElement = questionsArr.map((ques, index) => 
        (
            <Question 
                key={index}
                question={ques.question}
                correct={ques.correct_answer}
                incorrectArr={ques.incorrect_answers}
                quesNum={index + 1}
                showResults={showResults}        
            />
        )
    )

    function handleSubmit(e) {
        e.preventDefault();
        const response = Object.fromEntries(new FormData(e.target).entries());
        console.log(response)
        // console.log(Array.from(new FormData(e.target).entries()))
        const result = checkAnswers(response)
        const scoreFinal = result.filter(item => item).length

        setScore(scoreFinal)
        setShowResults(true)

        console.log("score: " + scoreFinal + "/"+ questionsArr.length)
    }

    function checkAnswers(resObj) {
        const result = correctAnsArr.map((item, index) => {
            if(resObj[index+1] === item) {
                return true
            } else {
                return false
            }
        })
        console.log(result)
        return result
    }

    function playAgain() {
        setQuestionsArr([])
        setShowResults(false)
        setScore(0)

        fetch("https://opentdb.com/api.php?amount=5&category=11&difficulty=easy&type=multiple")
            .then(res => res.json())
            .then(data => setQuestionsArr(data.results))

    }

    return (
        <main>
            <form id="quiz-form" onSubmit={handleSubmit} className={showResults ? "results" : ""}>
                {questionsElement}
            </form>
            {questionsArr.length > 0 && !showResults &&
            <button type="submit" form="quiz-form" className="submit-btn">Check answers</button>}
            {showResults && 
            <div className="game-over">
                <h2 className="result-line">You scored {score}/{questionsArr.length} correct answers</h2>
                <button onClick={playAgain} className="play-again">Play again</button>
            </div>
                
             }
        </main>
        
    )
}