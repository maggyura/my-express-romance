import { useState, useEffect } from "react";
import { Avatar } from "./Avatar.jsx";

const startAvatar = {
    hairType: "Farhad",
    hairColor: "black",
    eyeColor: "brown",
    cloakColor: "purple",
};

export function MyAvatar(props) {
    const [data, setData] = useState(null);

    useEffect(() => {
        async function load() {
            const [profileResponse, diaryResponse] = await Promise.all([
                fetch("/api/profile", { credentials: "include" }),
                fetch("/api/diary", { credentials: "include" }),
            ]);
            const profile = profileResponse.ok ? await profileResponse.json() : {};
            const entries = diaryResponse.ok ? await diaryResponse.json() : [];

            setData({
                avatar: profile.avatar || startAvatar,
                mood: entries.length > 0 ? entries[0].mood : "joy",
            });
        }
        load();
    }, []);

    if (!data) {
        return null;
    }

    return <Avatar avatar={props.avatar || data.avatar} mood={props.mood || data.mood} />;
}