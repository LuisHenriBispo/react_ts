import { useState } from "react";
import Home from "../home/Home";
import './Login.css'

function Login() {
  const [isLogged, setIsLogged] = useState(false);
  const [username, setUsername] = useState("");

  const handleLogin = () => {
    if (username.trim() !== "") {
      setIsLogged(true);
    } else {
      alert("Digite um nome de usuário válido!");
    }
  };

  return (
    <>
      {
        //Assim que o usario digitar o nome, ele pega o nome digitado e manda para Home
        isLogged ? (<Home nome={username} />) : (
          <div className="login-wrapper">
            <div className="login-card">
              <h1>Login</h1>

              <input type="text" placeholder="Digite seu nome" value={username} onChange={(e) => setUsername(e.target.value)} />

              <button onClick={handleLogin}>Entrar</button>
            </div>
          </div>

        )}
    </>
  )
}

export default Login