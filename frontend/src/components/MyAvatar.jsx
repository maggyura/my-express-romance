import { useState, useEffect } from "react";
import { Avatar } from "./Avatar.jsx";

export function MyAvatar(props) {
    const [lastMood, setLastMood] = useState("joy");
    const [avatar, setAvatar] = useState({
        hairType: "Farhad",
        hairColor: "black",
        eyeColor: "brown",
        cloakColor: "purple",
    });

    useEffect(() => {
        async function load() {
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
                    setLastMood(entries[0].mood);
                }
            }
        }
        load();
    }, []);

    return <Avatar avatar={avatar} mood={props.mood || lastMood} />;
}