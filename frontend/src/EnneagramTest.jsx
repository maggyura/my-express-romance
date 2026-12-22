import { enneagramTest } from "./mocks/tests.js";
import { EnneagramTestDescription} from "./mocks/EnneagramTestDescription.js";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { NewBadge } from "./components/NewBadge.jsx";

export function EnneagramTest() {
    const [curr, setCurr] = useState(0);
    const [score, setScore] = useState({"1": 0, "2": 0, "3": 0, "4": 0, "5": 0, "6": 0, "7": 0, "8": 0, "9" : 0});
    const navigate = useNavigate();

    function increment(index) {
        const letter = enneagramTest.questions[curr].letters[index]
        setScore({...score, [letter]: score[letter]+1})

        setCurr(curr+1)}


        if (curr === enneagramTest.questions.length) {
            let i = "1"
            for (const key of Object.keys(score)) {
                if (score[key] > score[i]) {
                    i = key
                }
            }
            const result =  i
return (
    <div className={"RegistrationBox"}>
        <div className={"TestCard"}>
            <h1>{result}</h1>
            <p>{EnneagramTestDescription[result]}</p>
            <NewBadge badge={"Enneagram: " + result} />
            <button className={"PixelButton"} onClick={() => navigate("/")}>Main</button>
        </div>
    </div>
)
        }

    return (


        <div className={"RegistrationBox"}>
            <div className={"TestCard"}>
        <h1>{enneagramTest.title}</h1>
            <p>{enneagramTest.questions[curr].text}</p>

                <div className={"TestOptions"}>
            <button onClick={()=>increment(0)}>{enneagramTest.questions[curr].options[0]}</button>
            <button onClick={()=>increment(1)}>{enneagramTest.questions[curr].options[1]}</button>
                </div>
                <button className={"PixelButton"} onClick={() => navigate("/")}>Main</button>
                </div>
        </div>
    )

}