import React from 'react'
import { useState } from 'react' //esta captura y retorna dos valores
import "./Contador.css"

function Contador() {
  const [numero,actualizarNumero] = useState(0)

  const incrementar=()=>{
    actualizarNumero(numero+1)
  }

  const decrementar=()=>{
    actualizarNumero(numero-1)
  }
  return (
    <>
      <div className='contador' >
        <button class="decrementar" onClick={decrementar}>-</button>
        <p>{numero}</p>
        <button class="incrementar" onClick={incrementar}>+</button>
      </div>
    </>
  )
}

export default Contador
