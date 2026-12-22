import { useState } from 'react';
import { useNavigate } from 'react-router-dom'

export function Auth() {
    const navigate = useNavigate();

    return (
        <div className={"RegistrationBox"}>

          <div className={"TestCard"}>
        <h1>~Welcome !!!!</h1>
        <p>Log in to already existed account or create a new one...</p>
        <div className={"RegisterOrLogin"}>
            <button onClick={click_login} className={"PixelButton"}>Log In</button>
            <button onClick={click_create} className={"PixelButton"}>Create an account</button>
            </div>
        </div>
        </div>
    )

function click_login() {navigate("/auth/login")}

function click_create() {navigate("/auth/register")}
}


