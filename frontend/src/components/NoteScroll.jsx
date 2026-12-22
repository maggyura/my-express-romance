import { moods } from "../mocks/moods.js";

export function NoteScroll(props) {
    const entry = props.entry;
    const name = entry.text.split("\n")[0];
    const date = entry.date.slice(2).split("-").reverse().join(".");

    return (
        <div
            className={"NoteScroll" + (props.open ? " open" : "")}
            style={{ "--mood": moods[entry.mood] }}
            onClick={props.onClick}
        >
            <span className="ScrollSeal"></span>
            <div className="ScrollRoll"></div>
            <div className="ScrollPaper">
                <div className="ScrollName">{name}</div>
            </div>
            <div className="ScrollDate">{date}</div>
        </div>
    );
}