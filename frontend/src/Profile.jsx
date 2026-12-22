import { Header } from "./components/Header.jsx";
import { Link } from 'react-router-dom'
import { useState, useEffect } from "react";


import { Avatar } from "./components/Avatar.jsx";

import { Badge } from "./components/Badge.jsx";

const parts = {
    hairType: ["Farhad", "Narmin", "Narmina", "TwilightSparkle", "coolShortHair", "longHair", "short", "bald"],
    hairColor: ["black", "blonde", "brown", "gray", "red"],
    eyeColor: ["black", "blue", "brown", "gray", "green"],
    cloakColor: ["black", "blue", "darkBlue", "gray", "green", "orange", "pink", "purple", "red", "yellow"],
};
const names = {
    hairType: "Hair",
    hairColor: "Hair colour",
    eyeColor: "Eyes",
    cloakColor: "Cloak",
};


export function Profile() {
    const [mood, setMood] = useState("joy");
const [saved, setSaved] = useState(false);
const [loaded, setLoaded] = useState(false);
const [badges, setBadges] = useState([]);

    const [avatar, setAvatar] = useState({
    hairType: "Farhad",
    hairColor: "black",
    eyeColor: "brown",
    cloakColor: "purple",
});
const [activePart, setActivePart] = useState("hairType");

function change(step) {
    const list = parts[activePart];
    const index = list.indexOf(avatar[activePart]);
    const next = (index + step + list.length) % list.length;
    setAvatar({ ...avatar, [activePart]: list[next] });
    setSaved(false);
}

    useEffect(() => {
    async function loadProfile() {
        const [profileResponse, diaryResponse] = await Promise.all([
            fetch("/api/profile", { credentials: "include" }),
            fetch("/api/diary", { credentials: "include" }),
        ]);
        const profile = profileResponse.ok ? await profileResponse.json() : {};
        const entries = diaryResponse.ok ? await diaryResponse.json() : [];

        if (profile.avatar) {
            setAvatar(profile.avatar);
        }
        if (entries.length > 0) {
            setMood(entries[0].mood);
        }

        setBadges([...new Set(profile.badges || [])]);
        setLoaded(true);
    }
    loadProfile();
}, []);

async function saveAvatar() {
    const response = await fetch("/api/profile/avatar", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ avatar }),
        credentials: "include"
    });
    setSaved(response.ok);
}

    return (
        <div className={"ProfilePage"}>
        <Header avatar={loaded ? avatar : null} mood={loaded ? mood : null} />


            <div className={"ProfileMain"}>
    <div className={"AvatarBox"}>
    <h2>{names[activePart]}</h2>
    <div className={"AvatarArrows"}>
        <button className={"PixelButton"} onClick={() => change(-1)}>{"<"}</button>
        <p>{avatar[activePart]}</p>
        <button className={"PixelButton"} onClick={() => change(1)}>{">"}</button>
    </div>
        <h2>Badges</h2>
<div className={"Badges"}>
    {badges.map((badge) => <Badge key={badge} badge={badge} />)}
</div>
{loaded && badges.length === 0 && <p>Take a test to get a badge!</p>}
</div>

    <div className={"AvatarSettings"}>
        <div className={"AvatarPreview"}>
            {loaded && <Avatar avatar={avatar} mood={mood} />}
        </div>

        <div className={"AvatarButtons"}>
    {Object.keys(parts).map((part) => (
        <button
            key={part}
            className={"PixelButton" + (activePart === part ? " selected" : "")}
            onClick={() => setActivePart(part)}
        >
            {names[part]}
        </button>
    ))}
</div>
        <button className={"PixelButton"} onClick={saveAvatar}>{saved ? "Saved!" : "Save"}</button>

    </div>
</div>

            <div className={"ProfileFooter"}> <Link to={"/"} className={"PixelButton"}>Main</Link><Link to={"/diary"} className={"PixelButton"}>Diary</Link></div>        </div>
    )
}