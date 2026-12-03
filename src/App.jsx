import Alunos from './Alunos'
import { useState } from 'react'

function App() {
  const [viagem, setViagem] = useState('')
  const [descricao, setDescricao] = useState('')
  const [destino, setDestino] = useState('')
  const [veiculo, setVeiculo] = useState('')
  const [motorista, setMotorista] = useState('')
  const [lista, setLista] = useState([])

  function cadastrar() {
    if (!viagem || !destino) {
      alert('Preenche pelo menos a Viagem e o Destino!')
      return
    }
    setLista([...lista, { viagem, descricao, destino, veiculo, motorista }])
    setViagem(''); setDescricao(''); setDestino(''); setDestino(''); setVeiculo(''); setMotorista('')
  }

  return (
    <div style={{ maxWidth: 500, margin: '30px auto', fontFamily: 'Arial' }}>
      <h1>Cadastro de Viagens</h1>
      <input style={{display:'block', width:'100%', margin: 5, padding: 10}} placeholder="Viagem" value={viagem} onChange={e => setViagem(e.target.value)} />
      <input style={{display:'block', width:'100%', margin: 5, padding: 10}} placeholder="Descrição" value={descricao} onChange={e => setDescricao(e.target.value)} />
      <input style={{display:'block', width:'100%', margin: 5, padding: 10}} placeholder="Destino" value={destino} onChange={e => setDestino(e.target.value)} />
      <input style={{display:'block', width:'100%', margin: 5, padding: 10}} placeholder="Veículo" value={veiculo} onChange={e => setVeiculo(e.target.value)} />
      <input style={{display:'block', width:'100%', margin: 5, padding: 10}} placeholder="Motorista" value={motorista} onChange={e => setMotorista(e.target.value)} />
      <button onClick={cadastrar} style={{ width:'100%', padding: 12, background: '#7c3aed', color: 'white', border: 'none', borderRadius: 8, cursor: 'pointer' }}>Cadastrar</button>

      <h2>Viagens cadastradas</h2>
      {lista.map((v, i) => (
        <div key={i} style={{ border: '1px solid #ddd', padding: 10, borderRadius: 8, marginBottom: 8 }}>
          <b>{v.viagem}</b> - {v.destino}<br/>
          {v.descricao}<br/>
          Veículo: {v.veiculo} | Motorista: {v.motorista}
        </div>
      ))}

      <hr style={{ margin: '30px 0' }} />
      <Alunos />
    </div>
  )
}

export default App