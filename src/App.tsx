import { useState } from 'react'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <section id="center">
        <div>
          <h1>Comece</h1>
          <p>
            Editar <code>src/App.tsx</code> e salve para testar <code>HMR</code>
          </p>
        </div>
        <button
          type="button"
          className={`counter ${count >= 10 ? 'counter-green' : ''}`}
          onClick={() => setCount((count) => count + 1)}
        >
          A contagem é {count}
        </button>
      </section>
    </>
  )
}

export default App
