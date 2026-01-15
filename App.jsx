import { useState } from "react"
import Start from "./Start"
import Quiz from "./Quiz"   

export default function App() {
    const [showStart, setShowStart] = useState(true)

    return (
        <>
            {showStart && <Start start={() => setShowStart(false)} />}
            {!showStart && <Quiz />}
        </>
    )
}