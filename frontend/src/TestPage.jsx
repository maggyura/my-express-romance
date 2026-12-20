import { MBTItest} from "./mocks/tests.js";

export function TestPage() {
    return (
        <div>
        <h1>{MBTItest.title}</h1>
            <p>{MBTItest.questions[0].text}</p>

            <button>{MBTItest.questions[0].options[0]}</button>
            <button>{MBTItest.questions[0].options[1]}</button>

        </div>
    )
}