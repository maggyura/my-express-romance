import { useState } from 'react';
import { Link } from 'react-router-dom'

import { Logout } from '../auth/Logout.jsx'



export function Header() {
    const [query, setQuery] = useState("");

    return (



        <header className={"header"}>
            <input className={"input"} type={"search"} placeholder={"search"} value={query} onChange={e => setQuery(e.target.value)}/>
            <div className={"HeaderRightPart"}><Link to={"/profile"}><div className={"Avatar"}></div></Link>
            <Logout />
            </div>
        </header>
    )
}