import { decode } from 'html-entities';
import { useMemo, useState } from 'react';
import { clsx } from "clsx";

export default function Question(props) {
    const [selectedAns, setSelectedAns] = useState("")
    console.log(selectedAns)
    function shuffle(array) {
        const copy = [...array]
        for(let i= copy.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i+1));
            [copy[i], copy[j]] = [copy[j], copy[i]]
        }

        return copy
    }

    const optionsArr = useMemo(
        () => shuffle([...props.incorrectArr, props.correct]),
        [props.incorrectArr, props.correct]
    )
    const optionsElement = optionsArr.map((option, index) => {
        const optionId = `${props.quesNum}-${index}`
        const isCorrect = decode(option) === decode(props.correct) && props.showResults
        const isWrong = selectedAns === decode(option) && decode(option) !== decode(props.correct) && props.showResults
        const className = clsx ('option-label', {
            correct: isCorrect,
            wrong: isWrong
        })
        return (
             <label htmlFor={optionId} key={optionId}>
                <input id={optionId} onChange={() => setSelectedAns(decode(option))} type='radio' name={props.quesNum} value={decode(option)} />
                <span className={className} >{decode(option)}</span>
            </label>
    )})
    return (
        <>
            <fieldset>
                <legend >{decode(props.question)}</legend>
                <div className='options'>
                    {optionsElement}
                </div>
                
            
            </fieldset>
            <div style={{ height: "0.05rem", backgroundColor: "#DBDEF0" }} />
        </>
        
        
    )
}