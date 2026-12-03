import { useEffect, useState } from 'react'
import { supabase } from './supabaseClient'

export default function Alunos() {
  const [alunos, setAlunos] = useState([])

  async function carregar() {
    const { data } = await supabase.from('alunos').select('*')
    setAlunos(data || [])
  }

  useEffect(() => { carregar() }, [])

  async function excluir(id) {
    const confirmar = window.confirm('Deseja mesmo excluir o aluno?')
    if (!confirmar) {
      alert('Cancelado')
      return
    }

    const { error } = await supabase.from('alunos').delete().eq('id', id)

    if (error) {
      alert('Erro ao excluir!')
    } else {
      alert('Aluno excluído com sucesso!')
      carregar()
    }
  }

  return (
    <div>
      <h2>Alunos</h2>
      {alunos.map(a => (
        <div key={a.id} style={{ border: '1px solid #ddd', padding: 10, borderRadius: 8, marginBottom: 8 }}>
          <b>{a.nome}</b> - {a.turma}
          <button onClick={() => excluir(a.id)} style={{ marginLeft: 10, padding: '6px 12px', background: '#ef4444', color: 'white', border: 'none', borderRadius: 6, cursor: 'pointer' }}>
            Excluir
          </button>
        </div>
      ))}
    </div>
  )
}