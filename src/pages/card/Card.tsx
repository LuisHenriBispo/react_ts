import '../card/Card.css';


interface cardProps {
  titulo: string;
  texto: string;
  op?: number;
}

function Card(props: cardProps) {
  return (
    <>
      <div className="cardContainer">
        {/* <h1 className="cardTitle">Card</h1> */}
        <h2 className="cardSubtitle">{props.titulo}</h2>
        <p className="cardText">{props.texto}</p>
      </div>
    </>

  )
}

export default Card