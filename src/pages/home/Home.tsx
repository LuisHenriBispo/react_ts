import Card from "../card/Card"
import './Home.css'

interface HomeProps {
  nome: string;
}

function Home({nome}: HomeProps) {
  return (
    <div className="home-container">
      <header className="home-header">
        <h1>Seja bem-vindo(a), {nome}!</h1>
        <p>Aqui você encontra informações e funcionalidades úteis.</p>
      </header>

      <section className="home-cards">
        <Card titulo="Bem-vindo" texto="Oi, tudo bem? :)" />
        <Card titulo="Tarefa do dia" texto="Fazer testes com o que vimos hoje em aula." />
        <Card titulo="Sobre" texto="Resumo do conteúdo visto em aula." />
      </section>
    </div>
  )
}

export default Home