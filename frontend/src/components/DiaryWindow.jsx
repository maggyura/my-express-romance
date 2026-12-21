import { useState, useEffect } from 'react';
import { Link} from "react-router-dom";

export function DiaryWindow() {
    const [notes, setNotes] = useState([]);

useEffect(() => {
    fetch("/api/diary", { credentials: "include" })
        .then((res) => (res.ok ? res.json() : []))
        .then((data) => setNotes(data));
}, []);

    return (
        <div className={"DiaryWindow"}>
            <h3>Diary~</h3>
            {notes.slice(0, 5).map((note) =>
                <div className={"DiaryItem"} key={note._id} ><img src={"/images/quill.png"} />{note.mood + "—" + note.text}</div>
            )}
            <Link className={"PixelButton"} to={"/diary"}>Open Diary~</Link>

        </div>
    )
}