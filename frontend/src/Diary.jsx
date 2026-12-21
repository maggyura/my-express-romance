import { useState} from "react";
import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { moods } from "./mocks/moods.js";
import { Header } from "./components/Header.jsx";


export function Diary() {
    const [entries, setEntries] = useState([]);
    const [mood, setMood] = useState("joy");
    const [text, setText] = useState("");
    const [error, setError] = useState("");

    const navigate = useNavigate();

    async function handleSubmit(e) {
        e.preventDefault()
        const response = await fetch('/api/diary', {method: 'POST', headers: {'Content-Type': 'application/json'}, body: JSON.stringify({mood, text}), credentials: 'include'});
        if (response.ok) {
            const newEntry = await response.json()
            setEntries([newEntry, ...entries])
            setText("")
        }



        }

      useEffect(() => {
        async function loadEntries() {
            const response = await fetch('/api/diary', {credentials: 'include'})

            if (response.status === 401) {
            navigate("/auth")
            return
            }

            if (response.ok) {
                const data = await response.json()
                setEntries(data)


            }
        }
        loadEntries()

      }, []);

    return (
    <div className="DiaryPage">
        <div className="DiaryHeader"><Header /></div>

        <aside className="DiaryMenu">
            {entries.map((entry) => (
                <div key={entry._id}>{entry.mood + " — " + entry.text}</div>
            ))}
        </aside>

        <main className="DiaryNote">
            <form className={"form"} onSubmit={handleSubmit}>
                                <textarea className={"notebook"} value={text} onChange={(e) => setText(e.target.value)} placeholder="Dear Diary ..." />
                <div className={"diaryForm"}>
                    <select value={mood} onChange={(e) => setMood(e.target.value)}>
                    {Object.keys(moods).map((name) => (
                        <option key={name} value={name}>{name}</option>
                    ))}
                </select>

                <button type="submit">Add</button>
                    </div>
            </form>
        </main>

        <div className="DiaryAvatar">Avatar</div>
    </div>
);
}