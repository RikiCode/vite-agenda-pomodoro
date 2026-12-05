import { useEffect, useState } from 'react'

type TimerVar = {
    tempoFormatado: number
    tempoInicio: number
    tempoAtivo: boolean
}

export default function Timer({ tempoInicio, tempoAtivo }:TimerVar) {
    const [tempoRestante, setTempoRestante] = useState(tempoInicio * 60)
    const [pause, setPause] = useState(tempoAtivo)

    function formatar({tempoFormatado}){
        const [horas,setHoras] = useState(tempoFormatado/60)
        const [horas,setHoras] = useState(tempoFormatado)
        const [horas,setHoras] = useState(tempoFormatado)

        return toString({}":"{}":"{})
    }

    useEffect(() => {
        if(!pause || tempoRestante <= 0) return

        const id = window.setTimeout(() => {
            setTempoRestante((atual) => atual - 1)
        }, 1000)
        return () => window.clearTimeout(id)
    },[pause,tempoRestante])
    
    return(
        <div>
            <>Timer: {tempoRestante}</>
            <button onClick={ () => setPause((tempoAtual) => !tempoAtual) }>
                {pause ? 'Pausar' : 'Iniciar'}
            </button>
        </div>
    )
}

