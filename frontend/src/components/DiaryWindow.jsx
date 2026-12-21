import { useState, useEffect } from 'react';

export function DiaryWindow() {
    const [notes, setNotes] = useState([]);

    useEffect(() => {
    fetch("/api/diary")
        .then((res) => res.json())
        .then((data) => setNotes(data));
}, []);

    return (
        <div className={"DiaryWindow"}>
            <h3>Diary~</h3>

        </div>
    )
}