import { useState } from 'react';
import { useNavigate } from "react-router-dom";

export function Register() {
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [password_rep, setPasswordRep] = useState("");
    const [error, setError] = useState("");

    const navigate = useNavigate();


    return (
        <div className={"RegistrationBox"}>
        <form className={"TestCard"} onSubmit ={async e => {
      e.preventDefault();
      if (password != password_rep) {
          setError('passwords must coincide! Try again');
          setPassword("");
          setPasswordRep("");
          return;
      }
      const response = await fetch('/api/auth/register', {method: 'POST', headers: {'Content-Type': 'application/json'}, body: JSON.stringify({username, password})});
      if (response.ok) {
        setError("");
        await fetch('/api/auth/login', {method: 'POST', headers: {'Content-Type': 'application/json'}, body: JSON.stringify({username, password}), credentials: 'include'});
navigate("/profile")
      }

      else {
          const data = await response.json();
          setError(data.error);
      }

    }}>
            <h1>Register!</h1>
            <p>You can register here. Just type down your unique username, and then password for your account</p>
        <div className={"RegistrationTextField"}>
            <label htmlFor="username">Username:</label>
            <input type='text' id="username" name="username" onChange={e => setUsername(e.target.value)} required/>
        </div>

        <div className={"RegistrationTextField"}>
            <label htmlFor="password">Password:</label>
            <input type='password' id="password" name="password"
                   value={password}
                   onChange={e => setPassword(e.target.value)}  minLength={8} required/>
        </div>
        <div className={"RegistrationTextField"}>
            <label htmlFor="password_rep">Please repeat password:</label>
            <input type='password' id="password_rep" name="password_rep"
                   onChange={e => setPasswordRep(e.target.value)}
                   minLength={8}
                   value={password_rep}
                   required/>
        </div>
             {error && <p>{error}</p>}
            <input type="submit" value="Sign up" className={"PixelButton"}/>
        </form>
</div>
    )
}