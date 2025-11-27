import React from 'react'
import Titulo from './components/Titulo'
import Contador from './components/Contador'

// aqui se asigna del nombre de la clase para importar en el archivo Titulo.jsx
// linea: 11
// SIEMPRE llamar al COMPONENTE dentrodel div
function App() {
  return (
    <div>
      <Titulo texto="CONTADOR" color="rojo"/>
      <Contador/>
    </div>
  )
}

export default App
