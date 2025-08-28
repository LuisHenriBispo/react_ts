import { useEffect, useState } from "react";
import './Tarefa.css'

function Tarefa() {
  const [completed, setCompleted] = useState(false);
    const [tarefa, setTarefa] = useState('');

    useEffect(() => {
      if(completed){
        setTarefa('Parabens, sua entrega foi feita com sucesso!')
      }else{
        setTarefa(' ')
      }

    },[completed])

  return (
    <div className="tarefa-container"> 
      <h1>Finalizando Tarefa</h1>
      <h3>Voce deseja concluir esta tarefa?</h3>
      <h3>{tarefa}</h3>
      <button onClick={() => setCompleted(!completed)}>{completed ? "Desfazer" : "Concluir tarefa"}</button>
    </div>
  )
}

export default Tarefa