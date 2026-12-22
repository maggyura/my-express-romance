import { useState } from 'react';
import { useNavigate } from "react-router-dom";

export function LoginForm() {
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");

    const [error, setError] = useState("");
    const navigate = useNavigate();

    return (
    <div className={"RegistrationBox"}>
        <form className={'TestCard'} onSubmit={async e => {
      e.preventDefault();
      const response = await fetch('/api/auth/login', {method: 'POST', headers: {'Content-Type': 'application/json'}, body: JSON.stringify({username, password}), credentials: 'include'});
      if (response.ok) {
        setError("");
        navigate("/")
      }

      else {
          const data = await response.json();
          setError(data.error);
      }
    }}>
            <h1>Log In!</h1>
            <p>You can log in to your account now!</p>
        <div className={"RegistrationTextField"}>
            <label htmlFor="username">Username:</label>
            <input type='text' id="username" name="username" onChange={e => setUsername(e.target.value)} required/>
        </div>

        <div className={"RegistrationTextField"}>
            <label htmlFor="password">Password:</label>
            <input type='password' id="password" name="password" onChange={e => setPassword(e.target.value)} required/>
        </div>
            {error && <p>{error}</p>}
            <input type="submit" value="Sign in" className={"PixelButton"}/>
        </form>
    </div>
    )
}