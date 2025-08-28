import { useEffect, useState } from "react";
import './Tarefa.css'

function Tarefa() {
  const [completed, setCompleted] = useState(false);
    const [tarefa, setTarefa] = useState('');

    useEffect(() => {
      if(completed){
        setTarefa('Parabens, vc fez a sua tarefa.')
      }else{
        setTarefa(' ')
      }

    },[completed])

  return (
    <div className="tarefa-container"> 
      <h1>Componente Tarefa</h1>
      <h3>{tarefa}</h3>
      <button onClick={() => setCompleted(!completed)}>{completed ? "Desfazer" : "Concluir tarefa"}</button>
    </div>
  )
}

export default Tarefa