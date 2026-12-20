import { useState } from 'react';

export function LoginForm() {
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");

    return (
    <div className={"RegistrationBox"}>
        <form className={'RegisterForm'} onSubmit={e => {
      e.preventDefault();
      console.log(username, password);
    }}>
            <h1>Log In!</h1>
            <p>You can create your account now.
                Or you can enter to already existing account using your password.</p>
        <div className={"RegistrationTextField"}>
            <label htmlFor="username">Username:</label>
            <input type='text' id="username" name="username" onChange={e => setUsername(e.target.value)} required/>
        </div>

        <div className={"RegistrationTextField"}>
            <label htmlFor="password">Password:</label>
            <input type='password' id="password" name="password" onChange={e => setPassword(e.target.value)} required/>
        </div>
            <input type="submit" value="Sign in" />
        </form>
    </div>
    )
}