import './App.css'

const integrantes = [
  { nome: 'Pablo Augusto', numero: 22 },
  { nome: 'Nicolas Souza', numero: 20 },
  { nome: 'Matheus', numero: 15 },
  { nome: 'Kauan Junior', numero: 12 },
  { nome: 'Samuel Victor', numero: 27 },
  { nome: 'Christopher Queiroz', numero: 3 },
]

function App() {
  return (
    <div className="tela-inicial">
      <div className="tela-inicial-conteudo">

        <div className="ti-icone">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
            <rect x="3" y="3" width="7" height="7" rx="1"/>
            <rect x="14" y="3" width="7" height="7" rx="1"/>
            <rect x="3" y="14" width="7" height="7" rx="1"/>
            <path d="M14 17h7M17.5 14v7"/>
          </svg>
        </div>

        <div className="ti-marca">Trabalho de conclusão de curso</div>
        <h1 className="ti-titulo">TableHub</h1>
        <p className="ti-descricao">
          Um sistema voltado para restaurantes que agiliza o trabalho dos garçons
          através da geração de QR Codes, permitindo que os clientes façam seus
          próprios pedidos de forma mais rápida, prática e eficiente.
        </p>

        <div className="ti-card">
          <div className="ti-card-rotulo">Integrantes</div>
          <div className="ti-integrantes">
            {integrantes.map((pessoa) => (
              <div className="ti-integrante" key={pessoa.numero}>
                <span className="ti-integrante-numero">{pessoa.numero}</span>
                {pessoa.nome}
              </div>
            ))}
          </div>

          <div className="ti-divisor" />

          <div className="ti-rodape">
            <span className="ti-turma">Turma <strong>INF2GM</strong></span>
            <span className="ti-badge">Tema: restaurante tecnológico</span>
          </div>
        </div>

      </div>
    </div>
  )
}

export default App