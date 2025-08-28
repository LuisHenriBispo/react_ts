import { useState } from "react";
import './Contador.css'

function Contador() {
  const [contador, setContador] = useState(0);

  return (
    <>
      <h1>Contador</h1>
      <p className="contador-numero">{contador}</p>
      <div className="botoes">
        <button onClick={() => setContador(contador + 1)}>+</button>
        <button onClick={() => setContador(contador - 1)}>-</button>
        <button onClick={() => setContador(0)}>Zerar</button>
      </div>
    </>
  )
}

export default Contador