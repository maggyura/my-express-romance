import { useState } from 'react';

export function Register() {
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [password_rep, setPasswordRep] = useState("");
    const [error, setError] = useState("");


    return (
        <div className={"RegistrationBox"}>
        <form className={'RegisterForm'} onSubmit={e => {
      e.preventDefault();
      if (password != password_rep) {
          setError('passwords must coincide! Try again');
          setPassword("");
          setPasswordRep("");
          return;
      }
      console.log(username, password);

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
            <input type="submit" value="Sign up" />
        </form>
</div>
    )
}