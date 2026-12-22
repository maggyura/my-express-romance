import { Header } from "./components/Header.jsx";
import { Link } from 'react-router-dom'
import { useState } from "react";

export function Profile() {
    const [avatar, setAvatar] = useState({
    hair: "Farhad",
    hairColor: "black",
    eyeColor: "Brown",
});

    return (
        <div className={"ProfilePage"}>
        <Header></Header>


            <div className={"ProfileMain"}>
                <div className={"AvatarBox"}></div>

                <div className={"AvatarSettings"}>

                    <div className={"AvatarPreview"}>

                    </div>


                    <div className={"AvatarButtons"}>
                        <button className={"PixelButton"}>Hair</button>
                        <button className={"PixelButton"}>Hair colour</button>
                        <button className={"PixelButton"}>Eyes</button>
                    </div>
                </div>
            </div>

            <div className={"ProfileFooter"}> <Link to={"/"}>Main</Link><Link to={"/diary"}>Diary</Link></div>        </div>
    )
}