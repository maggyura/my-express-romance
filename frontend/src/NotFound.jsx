import { Link } from "react-router-dom";

export function NotFound() {
    return (
        <div className={"RegistrationBox"}>
        <div className={"TestCard"}>
            <img alt src={"/images/peaceDeath.png"}/>
            <h1>Oops...</h1>
            <p>There seems to be a problem with...
            this page does not even exist !!</p>

            <Link to={"/"} className={"PixelButton"}>Return to main page!</Link>
        </div>
            </div>


    )
}