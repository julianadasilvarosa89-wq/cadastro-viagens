import { useState } from 'react'

function Login() {
  const [alunos, setAlunos] = useState([
    { id: 1, nome: 'Arthur', turma: '9A', media: 9.0 },
    { id: 2, nome: 'Maria', turma: '9A', media: 8.5 },
    { id: 3, nome: 'João', turma: '9A', media: 7.5 },
  ])

  const [professores, setProfessores] = useState([
    { id: 1, nome: 'Maria Silva', materia: 'Português', nota: 9 },
    { id: 2, nome: 'João Santos', materia: 'Matemática', nota: 8 },
    { id: 3, nome: 'Ana Costa', materia: 'História', nota: 10 },
  ])

  const [nomeAluno, setNomeAluno] = useState('')
  const [turmaAluno, setTurmaAluno] = useState('')
  const [nomeProf, setNomeProf] = useState('')
  const [materiaProf, setMateriaProf] = useState('')

  const [aba, setAba] = useState('dashboard')

  // --- DASHBOARD ---
  const mediaAlunos = alunos.length > 0 ? (alunos.reduce((s, a) => s + a.media, 0) / alunos.length).toFixed(1) : 0
  const mediaProfs = professores.length > 0 ? (professores.reduce((s, p) => s + p.nota, 0) / professores.length).toFixed(1) : 0
  const qualidadeGeral = ((Number(mediaAlunos) + Number(mediaProfs)) / 2).toFixed(1)

  function addAluno() {
    if (!nomeAluno) return alert('Digite o nome do aluno!')
    setAlunos([...alunos, { id: Date.now(), nome: nomeAluno, turma: turmaAluno || '9A', media: 8.0 }])
    setNomeAluno('')
    setTurmaAluno('')
  }

  function addProfessor() {
    if (!nomeProf) return alert('Digite o nome do professor!')
    setProfessores([...professores, { id: Date.now(), nome: nomeProf, materia: materiaProf || 'Geral', nota: 8 }])
    setNomeProf('')
    setMateriaProf('')
  }

  function excluirAluno(id) {
    setAlunos(alunos.filter((a) => a.id !== id))
  }

  function excluirProfessor(id) {
    setProfessores(professores.filter((p) => p.id !== id))
  }

  return (
    <div>
      <h1>📚 Sistema de Qualidade de Ensino</h1>

      <div style={{ display: 'flex', gap: '10px', marginBottom: '20px' }}>
        <button onClick={() => setAba('dashboard')}>📊 Dashboard</button>
        <button onClick={() => setAba('alunos')}>👨‍🎓 Alunos</button>
        <button onClick={() => setAba('professores')}>👩‍🏫 Professores</button>
      </div>

      {aba === 'dashboard' && (
        <div>
          <h2>Dashboard</h2>
          <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
            <div style={{ border: '1px solid #ccc', padding: '15px', minWidth: '130px' }}>
              <p>👨‍🎓 Alunos</p><h2>{alunos.length}</h2>
            </div>
            <div style={{ border: '1px solid #ccc', padding: '15px', minWidth: '130px' }}>
              <p>👩‍🏫 Professores</p><h2>{professores.length}</h2>
            </div>
            <div style={{ border: '1px solid #ccc', padding: '15px', minWidth: '130px' }}>
              <p>📈 Média Alunos</p><h2>{mediaAlunos}</h2>
            </div>
            <div style={{ border: '1px solid #ccc', padding: '15px', minWidth: '130px' }}>
              <p>⭐ Média Professores</p><h2>{mediaProfs}</h2>
            </div>
            <div style={{ border: '1px solid #ccc', padding: '15px', minWidth: '130px', background: '#e8f5e9' }}>
              <p>🏆 Qualidade Geral</p><h2>{qualidadeGeral}</h2>
            </div>
          </div>

          <h3>Melhores Professores</h3>
          {professores.map((p) => (
            <p key={p.id}>⭐ {p.nome} - {p.materia} - Nota {p.nota}</p>
          ))}

          <h3>Alunos Destaque</h3>
          {alunos.map((a) => (
            <p key={a.id}>👨‍🎓 {a.nome} - {a.turma} - Média {a.media}</p>
          ))}
        </div>
      )}

      {aba === 'alunos' && (
        <div>
          <h2>Cadastro de Alunos</h2>
          <input value={nomeAluno} onChange={(e) => setNomeAluno(e.target.value)} placeholder="Nome do aluno" />{' '}
          <input value={turmaAluno} onChange={(e) => setTurmaAluno(e.target.value)} placeholder="Turma - Ex: 9A" />{' '}
          <button onClick={addAluno}>Cadastrar Aluno</button>

          <h3>Alunos Cadastrados</h3>
          {alunos.map((a) => (
            <div key={a.id} style={{ border: '1px solid #ccc', padding: '10px', marginBottom: '10px' }}>
              <p><strong>{a.nome}</strong> - Turma {a.turma} - Média {a.media}</p>
              <button onClick={() => excluirAluno(a.id)}>Excluir</button>
            </div>
          ))}
        </div>
      )}

      {aba === 'professores' && (
        <div>
          <h2>Cadastro de Professores</h2>
          <input value={nomeProf} onChange={(e) => setNomeProf(e.target.value)} placeholder="Nome do professor" />{' '}
          <input value={materiaProf} onChange={(e) => setMateriaProf(e.target.value)} placeholder="Matéria" />{' '}
          <button onClick={addProfessor}>Cadastrar Professor</button>

          <h3>Professores Cadastrados</h3>
          {professores.map((p) => (
            <div key={p.id} style={{ border: '1px solid #ccc', padding: '10px', marginBottom: '10px' }}>
              <p><strong>{p.nome}</strong> - {p.materia} - Nota {p.nota} ⭐</p>
              <button onClick={() => excluirProfessor(p.id)}>Excluir</button>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

export default Login