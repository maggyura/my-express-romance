export function Badge(props) {
    const type = props.badge.split(": ")[1];

    return (
        <div
            className={"Badge"}
            title={props.badge}
            style={{ backgroundImage: `url(/images/badges/${type}.png)` }}
        ></div>
    );
}