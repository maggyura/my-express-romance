import { Header } from "./components/Header.jsx";
import { Link } from 'react-router-dom'
import { useState, useEffect } from "react";


import { Avatar } from "./components/Avatar.jsx";

const parts = {
    hairType: ["Farhad", "Narmin", "Narmina", "TwilightSparkle", "coolShortHair", "longHair", "short", "bald"],
    hairColor: ["black", "blonde", "brown", "gray", "red"],
    eyeColor: ["black", "blue", "brown", "gray", "green"],
    cloakColor: ["black", "blue", "darkBlue", "gray", "green", "orange", "pink", "purple", "red", "yellow"],
};

export function Profile() {
    const [mood, setMood] = useState("joy");
const [saved, setSaved] = useState(false);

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
        const profileResponse = await fetch("/api/profile", { credentials: "include" });
        if (profileResponse.ok) {
            const profile = await profileResponse.json();
            if (profile.avatar) {
                setAvatar(profile.avatar);
            }
        }

        const diaryResponse = await fetch("/api/diary", { credentials: "include" });
        if (diaryResponse.ok) {
            const entries = await diaryResponse.json();
            if (entries.length > 0) {
                setMood(entries[0].mood);
            }
        }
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
        <Header></Header>


            <div className={"ProfileMain"}>
    <div className={"AvatarBox"}>
        <button className={"PixelButton"} onClick={() => change(-1)}>{"<"}</button>
        <p>{avatar[activePart]}</p>
        <button className={"PixelButton"} onClick={() => change(1)}>{">"}</button>
    </div>

    <div className={"AvatarSettings"}>
        <div className={"AvatarPreview"}>
            <Avatar avatar={avatar} mood={mood} />
        </div>

        <div className={"AvatarButtons"}>
            <button className={"PixelButton"} onClick={() => setActivePart("hairType")}>Hair</button>
            <button className={"PixelButton"} onClick={() => setActivePart("hairColor")}>Hair colour</button>
            <button className={"PixelButton"} onClick={() => setActivePart("eyeColor")}>Eyes</button>
            <button className={"PixelButton"} onClick={() => setActivePart("cloakColor")}>Cloak</button>
        </div>
        <button className={"PixelButton"} onClick={saveAvatar}>{saved ? "Saved!" : "Save"}</button>
    </div>
</div>

            <div className={"ProfileFooter"}> <Link to={"/"}>Main</Link><Link to={"/diary"}>Diary</Link></div>        </div>
    )
}