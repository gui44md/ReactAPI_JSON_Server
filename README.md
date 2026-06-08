# ClienteBase — Cadastro de Clientes

Aplicação React + Vite com JSON Server para cadastro e listagem de clientes.

## 🚀 Como rodar o projeto

### 1. Instalar dependências

```bash
npm install
```

### 2. Iniciar o JSON Server (API fake)

Em um terminal:

```bash
npm run server
```

A API ficará disponível em: `http://localhost:3001/clientes`

### 3. Iniciar o projeto React

Em outro terminal:

```bash
npm run dev
```

Acesse: `http://localhost:5173`

---

## 📁 Estrutura do projeto

```
clientes-app/
├── db.json                  # Banco de dados fake (JSON Server)
├── src/
│   ├── App.jsx              # Componente principal (useState, useEffect, fetch)
│   ├── App.css
│   ├── index.css
│   ├── main.jsx
│   └── components/
│       ├── ClienteForm.jsx  # Formulário de cadastro (POST)
│       ├── ClienteForm.css
│       ├── ClienteLista.jsx # Listagem de clientes
│       └── ClienteLista.css
└── package.json
```

## ✅ Requisitos atendidos

- [x] Projeto criado com React + Vite
- [x] Arquivo `db.json` configurado
- [x] JSON Server funcionando na porta 3001
- [x] Listagem de dados com `fetch`
- [x] Uso de `useState` e `useEffect`
- [x] Formulário com 5 campos (nome, email, telefone, cidade, CPF)
- [x] Cadastro via requisição POST
- [x] Lista atualizada automaticamente após cadastro
- [x] Interface organizada e responsiva
