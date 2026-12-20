import { Header } from './components/Header.jsx'
import { DiaryWindow } from './components/DiaryWindow.jsx'

export function Home() {
    return (
        <div className={"Homepage"}>
            <Header />
            <DiaryWindow />

                <div className={"PersonalData"}></div>
                <div className={"Main"}></div>
                <div className={"Tests"}></div>
                <div className={"Footer"}></div>

        </div>


    )
}