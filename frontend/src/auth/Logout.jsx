import { useNavigate } from "react-router-dom";

export function Logout() {
    const navigate = useNavigate()
    async function handleLogout() {
        const response = await fetch("/api/auth/logout", {method: 'POST', credentials: 'include'})

        if (response.ok) {
            navigate('/auth')

        }
    }


    return (
        <button onClick={handleLogout}>Log Out</button>
    )


}
