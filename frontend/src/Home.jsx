import { Header } from './components/Header.jsx'
import { DiaryWindow } from './components/DiaryWindow.jsx'
import {Link} from "react-router-dom";

export function Home() {
    return (
        <div className={"Homepage"}>
            <Header />
            <DiaryWindow />

                <div className={"PersonalData"}></div>
                <div className={"Main"}></div>

                <div className={"Tests"}>
                    <Link to={"/MBTItest"}>MBTI Test</Link>
                    <Link to={"/enneagrammTest"}>Enneagram Test</Link>

                </div>
                <div className={"Footer"}></div>


        </div>


    )
}