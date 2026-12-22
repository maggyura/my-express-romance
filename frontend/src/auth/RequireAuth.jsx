import { useState} from "react";
import { useEffect} from "react";
import { Navigate } from "react-router-dom";

export function RequireAuth(props) {
    const children = props.children
    const [status, setStatus] = useState("loading")


     useEffect(() => {
        async function check() {
            const response = await fetch('/api/profile', {credentials: 'include'})


            if (response.ok) {
                setStatus("ok");
            } else {
                setStatus("guest");
            }
        }
        check()
}, []);


    if (status === "loading") {
        return(<p>Loading ...</p>)
    }
    if (status === "guest") {
        return(<Navigate to="/auth" replace />)
    }
    return children
}