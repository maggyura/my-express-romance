import { useState, useEffect } from 'react';
import { Link} from "react-router-dom";
import { NoteScroll } from "./NoteScroll.jsx";

export function DiaryWindow() {
    const [notes, setNotes] = useState([]);
    const [openId, setOpenId] = useState(null);

useEffect(() => {
    fetch("/api/diary", { credentials: "include" })
        .then((res) => (res.ok ? res.json() : []))
        .then((data) => setNotes(data));
}, []);

    return (
        <div className={"DiaryWindow"}>
            <h3>Diary~</h3>
            {notes.slice(0, 5).map((note) =>
    <NoteScroll
        key={note._id}
        entry={note}
        open={openId === note._id}
        onClick={() => setOpenId(openId === note._id ? null : note._id)}
    />
)}
            <Link className={"PixelButton"} to={"/diary"}>Open Diary~</Link>

        </div>
    )
}