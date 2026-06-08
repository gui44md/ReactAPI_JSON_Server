import './ClienteLista.css'

function iniciais(nome) {
  if (!nome) return '?'
  const partes = nome.trim().split(' ')
  if (partes.length === 1) return partes[0][0].toUpperCase()
  return (partes[0][0] + partes[partes.length - 1][0]).toUpperCase()
}

const CORES = ['#6c63ff', '#ff6584', '#43cfb4', '#f7b731', '#a55eea', '#fd9644']

function corAvatar(nome) {
  if (!nome) return CORES[0]
  let hash = 0
  for (let i = 0; i < nome.length; i++) hash += nome.charCodeAt(i)
  return CORES[hash % CORES.length]
}

function ClienteLista({ clientes }) {
  if (clientes.length === 0) {
    return (
      <div className="vazio">
        <span className="vazio-icon">📋</span>
        <p>Nenhum cliente cadastrado ainda.</p>
        <span>Use o formulário ao lado para adicionar.</span>
      </div>
    )
  }

  return (
    <div className="lista">
      {clientes.map(cliente => (
        <div className="card-cliente" key={cliente.id}>
          <div
            className="avatar"
            style={{ background: corAvatar(cliente.nome) }}
          >
            {iniciais(cliente.nome)}
          </div>
          <div className="info">
            <h3 className="nome">{cliente.nome}</h3>
            <div className="detalhes">
              <span className="detalhe">
                <span className="icon">✉</span> {cliente.email}
              </span>
              <span className="detalhe">
                <span className="icon">📞</span> {cliente.telefone}
              </span>
              {cliente.cidade && (
                <span className="detalhe">
                  <span className="icon">📍</span> {cliente.cidade}
                </span>
              )}
              {cliente.cpf && (
                <span className="detalhe">
                  <span className="icon">🪪</span> {cliente.cpf}
                </span>
              )}
            </div>
          </div>
          <div className="id-badge">#{cliente.id}</div>
        </div>
      ))}
    </div>
  )
}

export default ClienteLista
