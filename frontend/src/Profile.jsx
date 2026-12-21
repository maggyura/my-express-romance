import { Header } from "./components/Header.jsx";
import { Link } from 'react-router-dom'

export function Profile() {
    return (
        <div className={"ProfilePage"}>
        <Header></Header>


            <div className={"ProfileMain"}>
                <div className={"AvatarBox"}></div>

                <div className={"AvatarSettings"}></div>
            </div>

            <div className={"ProfileFooter"}> <Link to={"/"}>Main</Link><Link to={"/diary"}>Diary</Link></div>        </div>
    )
}