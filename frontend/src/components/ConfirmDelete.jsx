export function ConfirmDelete(props) {
    return (
        <div className={"Overlay"}>
            <div className={"NothingFound"}>
                <h3>Delete this note?</h3>
                <p>Are you sure? It cannot be restored</p>
                <div className={"ConfirmButtons"}>
                    <button type="button" className={"PixelButton"} onClick={props.onConfirm}>Yes, delete</button>
                    <button type="button" className={"PixelButton"} onClick={props.onClose}>No</button>
                </div>
            </div>
        </div>
    )
}