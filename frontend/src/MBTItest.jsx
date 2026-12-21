import { mbtitest } from "./mocks/tests.js";
import { MBTItypesDescription } from "./mocks/MBTItypesDescription.js";
import { useState } from "react";

export function MBTItest() {
    const [curr, setCurr] = useState(0);
    const [score, setScore] = useState({"E": 0, "I": 0, "S": 0, "N": 0, "T": 0, "F": 0, "J": 0, "P": 0});

    function increment(index) {
        const letter = mbtitest.questions[curr].letters[index]
        setScore({...score, [letter]: score[letter]+1})

        setCurr(curr+1)}


        if (curr === mbtitest.questions.length) {
            const result =  ((score["E"] > score["I"]) ? "E" : "I") +
                            ((score["N"] > score["S"]) ? "N" : "S") +
                            ((score["T"] > score["F"]) ? "T" : "F") +
                            ((score["J"] > score["P"]) ? "J" : "P")
            return (
                <div className={"RegistrationBox"}>
                    <div className={"NotFoundError"}>
                        <h1>{ result}</h1>
                        <p>{ MBTItypesDescription[result] }</p>
                    </div>
                </div>
            )
        }

    return (


        <div className={"RegistrationBox"}>
            <div className={"NotFoundError"}>
        <h1>{mbtitest.title}</h1>
            <p>{mbtitest.questions[curr].text}</p>

            <button onClick={()=>increment(0)}>{mbtitest.questions[curr].options[0]}</button>
            <button onClick={()=>increment(1)}>{mbtitest.questions[curr].options[1]}</button>
            </div>
        </div>
    )

}