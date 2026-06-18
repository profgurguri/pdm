import { html } from '../config.js';

export function AlunoCard({ nome, foto, idade, interesses }) {
  return html`
    <div style=${styles.card}>
      <img 
        src=${foto || 'https://via.placeholder.com/150'} 
        alt="Foto de ${nome}" 
        style=${styles.foto} 
      />
      <div style=${styles.conteudo}>
        <h2 style=${styles.nome}>${nome}</h2>
        <p style=${styles.idade}><strong>Idade:</strong> ${idade} anos</p>
        
        <div style=${styles.interessesContainer}>
          <strong style=${styles.labelInteresses}>Interesses:</strong>
          <div style=${styles.tags}>
            ${interesses && interesses.map(interesse => html`
              <span style=${styles.tag}>${interesse}</span>
            `)}
          </div>
        </div>
      </div>
    </div>
  `;
}

const styles = {
  card: {
    backgroundColor: '#ffffff',
    borderRadius: '12px',
    boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
    width: '280px',
    overflow: 'hidden',
    border: '1px solid #e5e7eb',
    transition: 'transform 1s ease-in-out',
  },
  foto: { width: '100%', height: '220px', objectFit: 'cover' },
  conteudo: { padding: '20px' },
  nome: { margin: '0 0 6px 0', fontSize: '1.35rem', color: '#1f2937' },
  idade: { margin: '0 0 16px 0', color: '#4b5563', fontSize: '0.95rem' },
  interessesContainer: { display: 'flex', flexDirection: 'column', gap: '8px' },
  labelInteresses: { fontSize: '0.85rem', color: '#374151', textTransform: 'uppercase', letterSpacing: '0.05em' },
  tags: { display: 'flex', flexWrap: 'wrap', gap: '6px' },
  tag: { backgroundColor: '#eff6ff', color: '#1d4ed8', padding: '4px 10px', borderRadius: '9999px', fontSize: '0.75rem', fontWeight: '600' }
};