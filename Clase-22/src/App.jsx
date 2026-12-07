import React, { useState } from 'react'
import './index.css'
import ProductCard from './Components/ProductCard/ProductCard'
import Contador from './Components/Contador/Contador'

export default function App() {

  /* 
  useState es una funcion de react que nos permite crear estados
  Recibe como parametro el valor inicial del estado
  devuelve un array con 2 valores
    el primer valor representa el valor actual del estado
    el segundo valor representa la funcion de modificacion del estado (setter)

  LOS ESTADOS SON INMUTABLES
  el setter sirve para actualizar el valor de un estado PERO TAMBIEN cuando este es invocado como efecto secundario ACTUALIZA EL COMPONENTE (Lo vuelve a renderizar)
  El estado al actualizarse re-renderizara el componente donde se creo (Y SUS COMPONENTES HIJOS)
  */
  const estadoEstaAbierto = useState(false)
  const estaAbierto = estadoEstaAbierto[0] //Valor del estado
  const setEstaAbierto = estadoEstaAbierto[1] //Funcion de actualizacion del estado (setter)

  function abrir (){
    setEstaAbierto(true)
  }

  function cerrar (){
    setEstaAbierto(false)
  }

  console.log("[App.jsx] me renderizo")

  /* 
  sintaxis operador ternario:
  condicion 
  ? console.log("caso true") 
  : console.log("caso false")
  */
  return (
    <div>
      <h1>Hola mundo desde JS</h1>
    
      {
        estaAbierto 
        ? <button onClick={cerrar}>Cerrar</button>
        : <button onClick={abrir}>Abrir</button>
      }


      <Contador/>
    </div>
  )
}
