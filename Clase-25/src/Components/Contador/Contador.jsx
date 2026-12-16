import { useState } from "react"

export default function Contador() {
    const contador = useState(0)
    const valorContador = contador[0]
    const setContador = contador[1]
    function incrementar() {
        setContador(valorContador + 1)
    }
    function decrementar() {
        if (valorContador > 0) {
            setContador(valorContador - 1)
        }
    }

    console.log('[Contador.jsx] me renderizo')
    return (
        <div>
            <h1>Contador</h1>
            <button onClick={decrementar}>-</button>
            <span>{valorContador}</span>
            <button onClick={incrementar}>+</button>
        </div>
    )
}
