import { html } from './config.js';
import { AlunoCard } from './components/AlunoCard.js';

export function App() {
  const listaAlunos = [
    {
      id: 1,
      nome: 'Lucas Silva',
      idade: 21,
      foto: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=400',
      interesses: ['Programação', 'Futebol', 'Música Indie']
    },
    {
      id: 2,
      nome: 'Mariana Costa',
      idade: 23,
      foto: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400',
      interesses: ['Design UI/UX', 'Fotografia', 'Viagens']
    },
    {
      id: 3,
      nome: 'Carlos Eduardo',
      idade: 20,
      foto: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400',
      interesses: ['Robótica', 'Xadrez', 'Animes']
    }
  ];

  return html`
    <div style=${styles.container}>
      <h1 style=${styles.titulo}>Lista de Alunos (Modularizado)</h1>
      <div style=${styles.grid}>
        ${listaAlunos.map(aluno => html`
          <${AlunoCard} 
            key=${aluno.id}
            nome=${aluno.nome} 
            idade=${aluno.idade} 
            foto=${aluno.foto} 
            interesses=${aluno.interesses} 
          />
        `)}
      </div>
    </div>
  `;
}

const styles = {
  container: { padding: '32px', minHeight: '100vh' },
  titulo: { textAlign: 'center', color: '#111827', marginBottom: '32px' },
  grid: { display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '20px' }
};