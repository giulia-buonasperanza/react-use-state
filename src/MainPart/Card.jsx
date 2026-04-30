import { useState } from "react";
import languages from "../data/languages.js"

function Card({
    button = "Linguaggio Default",
    text = "Testo Default"

}) {
    const [open, setOpen] = useState(false);
    const btnClass = open ? 'btn-warning' : 'btn-primary';

    const clickHandler = (event) => {
        setOpen(!open);
    }

    return (
        <div className="card m-3">
            <div className="card-body">
               <button onClick={clickHandler} className={`btn ${btnClass} m-2`}>{button}</button>
               <p className="m-2">{text}</p>
            </div>
        </div>
    )
}
export default Card;