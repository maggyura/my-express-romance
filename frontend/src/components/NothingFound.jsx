export function NothingFound(props) {
    return (
        <div className={"Overlay"}>
            <div className={"NothingFound"}>
                <button className={"CloseButton"} onClick={props.onClose}>X</button>
                <h3>Nothing found</h3>
                <p>No notes match your search</p>
            </div>
        </div>
    )
}