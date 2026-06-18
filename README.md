# 🎓 Preact AlunoCard Component

Um exemplo prático, leve e modular de um componente de cartão de estudante (`AlunoCard`) desenvolvido em **Preact** utilizando a biblioteca **htm** (Sintaxe estilo JSX nativa para o navegador, sem necessidade de compiladores como Babel ou Vite).

O projeto demonstra como criar componentes funcionais, passar propriedades (*props*), renderizar listas dinâmicas e isolar estilos em uma folha CSS externa.

---

## 🚀 Tecnologias Utilizadas

* **Preact (v10+):** Uma alternativa rápida e de apenas 3kB ao React, com a mesma API moderna.
* **HTM (Hyperscript Tagged Templates):** Permite escrever uma sintaxe idêntica ao JSX usando strings de template nativas do JavaScript (`html`...``).
* **ES Modules Nativo:** Sistema de módulos do JavaScript (`import`/`export`) rodando direto no navegador.
* **CSS Puro:** Estilização isolada em arquivo `.css` separado.

---

## 📦 Estrutura do Projeto

```text
├── index.html               # Ponto de entrada do app e renderização
└── src/
    ├── config.js            # Inicialização e vinculação do Preact + HTM
    ├── app.js               # Componente principal (gerencia os dados)
    └── components/
        ├── AlunoCard.js     # Lógica do componente do Aluno
        └── AlunoCard.css    # Estilização isolada do componente

```

---

## 🛠️ Como o Componente Funciona

O componente `AlunoCard` é uma função pura que recebe um objeto de propriedades (*props*) contendo os dados do aluno e retorna a estrutura HTML correspondente.

### Anatomia das Props

O componente espera os seguintes dados:

| Campo | Tipo | Descrição | Exemplo |
| --- | --- | --- | --- |
| `nome` | `String` | Nome completo do aluno | `"Lucas Silva"` |
| `idade` | `Number` | Idade em anos | `21` |
| `foto` | `String` | URL da imagem de perfil | `"https://.../foto.jpg"` |
| `interesses` | `Array` | Lista de strings com os hobbys/interesses | `['Código', 'Futebol']` |

---

## 💻 Código de Exemplo

### 1. Definição do Componente (`src/components/AlunoCard.js`)

```javascript
import { html } from '../config.js';

export function AlunoCard({ nome, foto, idade, interesses }) {
  return html`
    <div class="student-card">
      <img 
        src=${foto || 'https://via.placeholder.com/150'} 
        alt="Foto de ${nome}" 
        class="student-photo" 
      />
      <div class="student-content">
        <h2 class="student-name">${nome}</h2>
        <p class="student-age"><strong>Idade:</strong> ${idade} anos</p>
        
        <div class="interests-container">
          <strong class="interests-label">Interesses:</strong>
          <div class="interests-tags">
            ${interesses && interesses.map(interesse => html`
              <span class="interest-tag">${interesse}</span>
            `)}
          </div>
        </div>
      </div>
    </div>
  `;
}

```

### 2. Uso do Componente no JSX/HTM tradicional (`src/app.js`)

Para instanciar o componente e passar os dados dinamicamente dentro de um loop (`.map`), utilize a seguinte sintaxe:

```javascript
import { html } from './config.js';
import { AlunoCard } from './components/AlunoCard.js';

export function App() {
  const alunoExemplo = {
    id: 1,
    nome: 'Lucas Silva',
    idade: 21,
    foto: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=400',
    interesses: ['Programação', 'Futebol', 'Música Indie']
  };

  return html`
    <div class="app-grid">
      <${AlunoCard} 
        key=${alunoExemplo.id}
        nome=${alunoExemplo.nome} 
        idade=${alunoExemplo.idade} 
        foto=${alunoExemplo.foto} 
        interesses=${alunoExemplo.interesses} 
      />
    </div>
  `;
}

```

---

## ⚙️ Como Executar o Projeto

Como este projeto utiliza módulos nativos do JavaScript (`type="module"`), o navegador bloqueia a leitura dos arquivos locais por motivos de segurança (erro de CORS) se você tentar abrir o `index.html` dando um duplo clique nele.

Para rodar o projeto, você precisa de um servidor local simples:

### Opção 1: VS Code (Live Server)

1. Instale a extensão **Live Server** no seu VS Code.
2. Clique com o botão direito no arquivo `index.html`.
3. Selecione **"Open with Live Server"**.

### Opção 2: Terminal (Node.js)

Se você tem o Node.js instalado, navegue até a pasta do projeto e execute:

```bash
npx serve .

```

Depois abra o endereço `http://localhost:3000` informado no terminal.

---

## 📝 Licença

Este projeto é de uso livre para fins educacionais e de estudo. Sinta-se à vontade para clonar, modificar e expandir!