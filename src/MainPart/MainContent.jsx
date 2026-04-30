import Card from "./Card"
import languages from "../data/languages"
/*{
    id: 1,
    title: "HTML",
    description: "HTML (HyperText Markup Language) è il linguaggio standard per creare pagine e applicazioni web. Struttura il contenuto web e fornisce elementi di base come titoli, paragrafi e immagini."
  }*/

function MainContent() {
 
 return (
    languages.map (language => {
        return <Card 
        key={language.id}
        button={language.title}
        text ={language.description}/>
    })

  
  )
}
export default MainContent;