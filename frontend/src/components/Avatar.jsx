export function Avatar(props) {
    const a = props.avatar;

    // upper layer first
    const layers = [
        "hair/" + a.hairType + "/" + a.hairColor + "/front",
        "eyes/" + props.mood + "/" + a.eyeColor,
        "cloak/" + a.cloakColor,
        "body",
        "hair/" + a.hairType + "/" + a.hairColor + "/back",
    ];

    const images = layers.map((name) => "url(/images/avatar/" + name + ".png)").join(", ");

    return <div className="AvatarPicture" style={{ backgroundImage: images }}></div>;
}