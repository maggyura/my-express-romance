import { useState} from "react";
import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { moods } from "./mocks/moods.js";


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
        <div>
            <h1>header</h1>
            <form onSubmit={handleSubmit}>
                <select value={mood} onChange={(e)=>setMood(e.target.value)}>
                    { Object.keys(moods).map((name)=>
                            <option key={name} value={name}>{name}</option>)}
                </select>
                <input value={text} onChange={(e)=>setText(e.target.value)} placeholder={"Dear Diary ..."} />
                <button type={"submit"}>Add</button>
            </form>
            {entries.map((entry)=><div key={entry._id}>{entry.mood + "—" + entry.text}</div>)}
        </div>



    );
}