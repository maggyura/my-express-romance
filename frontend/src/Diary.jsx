import { useState} from "react";
import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { moods } from "./mocks/moods.js";
import { Header } from "./components/Header.jsx";
import { NothingFound } from "./components/NothingFound.jsx";
import { useSearchParams} from "react-router-dom";
import { NoteScroll } from "./components/NoteScroll.jsx";
import { MyAvatar } from "./components/MyAvatar.jsx";
import { ConfirmDelete } from "./components/ConfirmDelete.jsx";


export function Diary() {
    const [editingId, setEditingId] = useState(null);
    const [entries, setEntries] = useState([]);
    const [mood, setMood] = useState("joy");
    const [text, setText] = useState("");
    const [title, setTitle] = useState("");
    const [error, setError] = useState("");
    const [confirming, setConfirming] = useState(false);

    const [loaded, setLoaded] = useState(false);
    const [searchParams, setSearchParams] = useSearchParams();
    const search = searchParams.get("search") || "";
    const found = entries.filter((entry) =>
    entry.text.toLowerCase().includes(search.toLowerCase())
    );

const notFound = loaded && search !== "" && found.length === 0;

    const navigate = useNavigate();

    function openEntry(entry) {
        const [first, ...rest] = entry.text.split("\n");
        setEditingId(entry._id);
        setTitle(first);
        setText(rest.join("\n"));
        setMood(entry.mood);
}

    async function handleSubmit(e) {
    e.preventDefault()
    const response = await fetch(editingId ? '/api/diary/' + editingId : '/api/diary', {
        method: editingId ? 'PUT' : 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify({mood, text: title + "\n" + text}),
        credentials: 'include'
    });
    if (response.ok) {
        const saved = await response.json()
        if (editingId) {
            setEntries(entries.map((entry) => entry._id === saved._id ? saved : entry))
        } else {
            setEntries([saved, ...entries])
        }
        setEditingId(null)
        setText("")
        setTitle("")
    }
}

async function handleDelete() {
    setConfirming(false)
    const response = await fetch('/api/diary/' + editingId, {method: 'DELETE', credentials: 'include'})
    if (response.ok) {
        setEntries(entries.filter((entry) => entry._id !== editingId))
        setEditingId(null)
        setTitle("")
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
            setLoaded(true)
        }
    }
    loadEntries()
}, []);

useEffect(() => {
    if (search !== "" && found.length > 0) {
        openEntry(found[0])
    }
}, [search, loaded]);

    return (
    <div className="DiaryPage">
        <div className="DiaryHeader"><Header /></div>


    <aside className="DiaryMenu">
    {found.map((entry) => (
        <NoteScroll key={entry._id} entry={entry} open={editingId === entry._id} onClick={() => openEntry(entry)} />
    ))}
</aside>

        <main className="DiaryNote">
            <form className={"form"} onSubmit={handleSubmit}>
                <input
    className={"noteTitle"}
    value={title}
    onChange={(e) => setTitle(e.target.value)}
    onKeyDown={(e) => { if (e.key === "Enter") e.preventDefault() }}
    placeholder="Title"
    required
/>
                                <textarea className={"notebook"} value={text} onChange={(e) => setText(e.target.value)} placeholder="Dear Diary ..." />
                <div className={"MoodPanel"}>
                      {Object.keys(moods).map((name) => (
        <button
            type="button"
            key={name}
            className={"MoodButton " + name + (mood === name ? " selected" : "")}
            style={{ "--mood": moods[name] }}
            onClick={() => setMood(name)}
        >
            {name}
        </button>
    ))}
</div>

<div className={"diaryForm"}>
    <button type="submit">{editingId ? "Save" : "Add"}</button>
{editingId && <button type="button" onClick={() => { setEditingId(null); setTitle(""); setText("") }}>Cancel</button>}
{editingId && <button type="button" onClick={() => setConfirming(true)}>Delete</button>}
</div>
            </form>
        </main>

        <div className="DiaryAvatar"><MyAvatar mood={entries.length > 0 ? entries[0].mood : null} /></div>
        {confirming && <ConfirmDelete onConfirm={handleDelete} onClose={() => setConfirming(false)} />}
        {notFound && <NothingFound onClose={() => setSearchParams({})} />}
    </div>
);
}