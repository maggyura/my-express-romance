import { useState } from 'react';
import { Logout } from '../auth/Logout.jsx'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { MyAvatar } from "./MyAvatar.jsx";



export function Header(props) {
    const [query, setQuery] = useState("");

    const navigate = useNavigate();
    const location = useLocation();

    function handleSearch(e) {
        if (e.key === "Enter") {
            navigate("/diary?search=" + encodeURIComponent(query.trim()));
        }
    }

    return (



        <header className={"header"}>
            <input className={"input"}
                   type={"search"}
                   placeholder={"search"}
                   value={query}
                   onChange={e => setQuery(e.target.value)}
                   onKeyDown={handleSearch} />
            <div className={"HeaderRightPart"}>
                {location.pathname !== "/" && <button onClick={() => navigate("/")}>Main</button>}

                <Link to={"/profile"}>
                <div className={"Avatar"}><MyAvatar avatar={props.avatar} mood={props.mood} /></div>
                </Link>
            <Logout />
            </div>
        </header>
    )
}