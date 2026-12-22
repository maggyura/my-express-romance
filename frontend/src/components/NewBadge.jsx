import { useEffect } from "react";
import { Badge } from "./Badge.jsx";

export function NewBadge(props) {
    useEffect(() => {
        fetch("/api/badges", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ badge: props.badge }),
            credentials: "include",
        });
    }, [props.badge]);

    return (
        <div className={"NewBadge"}>
            <Badge badge={props.badge} />
            <span>New badge!</span>
        </div>
    );
}