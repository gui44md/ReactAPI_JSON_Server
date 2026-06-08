import { useState, useEffect } from 'react'
import ClienteForm from './components/ClienteForm.jsx'
import ClienteLista from './components/ClienteLista.jsx'
import './App.css'

const API_URL = 'http://localhost:3001/clientes'

function App() {
  const [clientes, setClientes] = useState([])
  const [loading, setLoading] = useState(true)
  const [erro, setErro] = useState(null)
  const [sucesso, setSucesso] = useState(false)

  // Busca clientes da API ao carregar
  useEffect(() => {
    buscarClientes()
  }, [])

  function buscarClientes() {
    setLoading(true)
    fetch(API_URL)
      .then(res => {
        if (!res.ok) throw new Error('Erro ao conectar com a API')
        return res.json()
      })
      .then(dados => {
        setClientes(dados)
        setLoading(false)
        setErro(null)
      })
      .catch(err => {
        setErro('Não foi possível carregar os clientes. Verifique se o JSON Server está rodando na porta 3001.')
        setLoading(false)
      })
  }

  function cadastrarCliente(novoCliente) {
    fetch(API_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(novoCliente),
    })
      .then(res => {
        if (!res.ok) throw new Error('Erro ao cadastrar')
        return res.json()
      })
      .then(clienteCriado => {
        setClientes(prev => [...prev, clienteCriado])
        setSucesso(true)
        setTimeout(() => setSucesso(false), 3000)
      })
      .catch(() => {
        setErro('Erro ao cadastrar cliente. Tente novamente.')
        setTimeout(() => setErro(null), 3000)
      })
  }

  return (
    <div className="app">
      <header className="header">
        <div className="header-inner">
          <div className="logo">
            <span className="logo-icon">⬡</span>
            <span className="logo-text">ClienteBase</span>
          </div>
          <p className="header-sub">Sistema de Cadastro de Clientes</p>
        </div>
      </header>

      <main className="main">
        <section className="form-section">
          <h2 className="section-title">Novo Cliente</h2>
          <ClienteForm onCadastrar={cadastrarCliente} />
          {sucesso && (
            <div className="toast toast-sucesso">
              ✓ Cliente cadastrado com sucesso!
            </div>
          )}
        </section>

        <section className="lista-section">
          <div className="lista-header">
            <h2 className="section-title">Clientes Cadastrados</h2>
            <span className="badge">{clientes.length}</span>
          </div>

          {erro && <div className="toast toast-erro">{erro}</div>}

          {loading ? (
            <div className="loading">
              <div className="spinner" />
              <span>Carregando...</span>
            </div>
          ) : (
            <ClienteLista clientes={clientes} />
          )}
        </section>
      </main>
    </div>
  )
}

export default App
