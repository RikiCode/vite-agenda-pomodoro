import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'
import Timer from './typescript/pTimer';

function App() {
  const [count, setCount] = useState(0)
  const [minutos, setMinutos] = useState(25)
  const [configurarTempo, setComfigurarTempo] = useState<number | null>(null)

  return (
   <>
    <label htmlFor="inicio">Duração em minuto:</label>
    <input type="number" id="inicio" min="1" value={minutos} onChange={(evento) => setMinutos(Number(evento.target.value))}></input>
    <button onClick={() => setComfigurarTempo(minutos)}>criar timer</button>
    {configurarTempo !== null && (
      <Timer tempoInicio={configurarTempo} tempoAtivo={false}/>
    )}
   </>
  )
}

export default App
