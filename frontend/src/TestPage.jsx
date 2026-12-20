import { MBTItest} from "./mocks/tests.js";
import { useState} from "react";

export function TestPage() {
    const [curr, setCurr] = useState(0);

    function increment() {
        setCurr(curr+1)}

    return (
        <div>
        <h1>{MBTItest.title}</h1>
            <p>{MBTItest.questions[curr].text}</p>

            <button onClick={increment}>{MBTItest.questions[curr].options[0]}</button>
            <button onClick={increment}>{MBTItest.questions[curr].options[1]}</button>

        </div>
    )

}