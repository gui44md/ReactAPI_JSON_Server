import { useState } from 'react'
import './ClienteForm.css'

const camposIniciais = {
  nome: '',
  email: '',
  telefone: '',
  cidade: '',
  cpf: '',
}

function ClienteForm({ onCadastrar }) {
  const [campos, setCampos] = useState(camposIniciais)
  const [enviando, setEnviando] = useState(false)

  function handleChange(e) {
    const { name, value } = e.target
    setCampos(prev => ({ ...prev, [name]: value }))
  }

  function handleSubmit(e) {
    e.preventDefault()
    if (!campos.nome || !campos.email || !campos.telefone) return
    setEnviando(true)
    onCadastrar(campos)
    setCampos(camposIniciais)
    setTimeout(() => setEnviando(false), 800)
  }

  return (
    <div className="form-card">
      <form onSubmit={handleSubmit} className="form">
        <div className="campo">
          <label htmlFor="nome">Nome completo *</label>
          <input
            id="nome"
            name="nome"
            type="text"
            placeholder="Ex: João da Silva"
            value={campos.nome}
            onChange={handleChange}
            required
          />
        </div>

        <div className="campo">
          <label htmlFor="email">E-mail *</label>
          <input
            id="email"
            name="email"
            type="email"
            placeholder="joao@email.com"
            value={campos.email}
            onChange={handleChange}
            required
          />
        </div>

        <div className="campo">
          <label htmlFor="telefone">Telefone *</label>
          <input
            id="telefone"
            name="telefone"
            type="text"
            placeholder="(00) 00000-0000"
            value={campos.telefone}
            onChange={handleChange}
            required
          />
        </div>

        <div className="campo-row">
          <div className="campo">
            <label htmlFor="cidade">Cidade</label>
            <input
              id="cidade"
              name="cidade"
              type="text"
              placeholder="Sua cidade"
              value={campos.cidade}
              onChange={handleChange}
            />
          </div>

          <div className="campo">
            <label htmlFor="cpf">CPF</label>
            <input
              id="cpf"
              name="cpf"
              type="text"
              placeholder="000.000.000-00"
              value={campos.cpf}
              onChange={handleChange}
            />
          </div>
        </div>

        <button type="submit" className="btn-cadastrar" disabled={enviando}>
          {enviando ? (
            <span className="btn-loading">
              <span className="btn-spinner" /> Cadastrando...
            </span>
          ) : (
            <>+ Cadastrar Cliente</>
          )}
        </button>
      </form>
    </div>
  )
}

export default ClienteForm
