import React from 'react'
import './Titulo.css'

// aqui pasamos el nombre del parametro asignado en App.jsx en llaves para que nos permita cambiar facilmente
// no no tener quenavegar a cada rato, solo modificar el App.jsx (linea: 6 y 11)
// otra manera de hacer la linea 10 es: className={"titulo-principal "+color}
function Titulo({texto,color}) {
  return (
    <div>
      <p className={`titulo-principal ${color}`}>
        {texto}
      </p>
    </div>
  )
}

export default Titulo
