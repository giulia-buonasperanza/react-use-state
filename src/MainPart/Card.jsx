import languages from "../data/languages.js"

function Card({
    button = "Linguaggio Default",
    text = "Testo Default"

}) {
    return (
        <div className="card m-3">
            <div className="card-body">
               <button className="btn btn-primary m-2">{button}</button>
               <p className="m-2">{text}</p>
            </div>
        </div>
    )
}
export default Card;