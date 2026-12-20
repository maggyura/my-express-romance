import { useState } from 'react';



export function Header() {
    const [query, setQuery] = useState("");

    return (



        <header className={"header"}>
            <input className={"input"} type={"search"} placeholder={"search"} value={query} onChange={e => setQuery(e.target.value)}/>
        </header>
    )
}