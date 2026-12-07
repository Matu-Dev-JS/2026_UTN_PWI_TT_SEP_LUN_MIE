import React, { useState } from 'react'
import './index.css'
import ProductCard from './Components/ProductCard/ProductCard'
import Contador from './Components/Contador/Contador'

export default function App() {

  const usuarios_inicial = [
    {
      id: 1,
      nombre: 'Pepe',
      email: 'pepe@gmail.com',
      seleccionado: true
    },
    {
      id: 2,
      nombre: 'Juan',
      email: 'Juan@gmail.com',
      seleccionado: true
    },
    {
      id: 3,
      nombre: 'Pedro',
      email: 'pedro@gmail.com',
      seleccionado: false
    }

  ]

  const usuariosState = useState(usuarios_inicial)
  const usuarios = usuariosState[0]
  const setUsuarios = usuariosState[1]

  let usuarios_JSX = []


  function eliminarUsuarioPorId (user_id){
    const usuarios_cloned = [...usuarios]

    for(const user of usuarios_cloned){
      if(user.id === user_id){
        const index = usuarios_cloned.indexOf(user)
        usuarios_cloned.splice(index, 1)
        setUsuarios(usuarios_cloned)
        return
      }
    }
    
  }


  
  function toggleSeleccionUsuarioPorId (user_id){
    const usuarios_cloned = [...usuarios]
    for (let usuario of usuarios_cloned) {
      if (usuario.id === user_id) {
   
        usuario.seleccionado = !usuario.seleccionado
        setUsuarios(usuarios_cloned)
        return
      }
    }
  }

  console.log(usuarios)

  for(const usuario of usuarios){
    usuarios_JSX.push(
      <div key={usuario.id}>
        <h2>{usuario.nombre}</h2>
        <div>Email: <b>{usuario.email}</b></div>
        <div>
          Acciones: 
          <button onClick={() => eliminarUsuarioPorId(usuario.id)}>Eliminar</button>
          {
            usuario.seleccionado 
            ? <button onClick={() => toggleSeleccionUsuarioPorId(usuario.id)}>quitar seleccion</button> 
            : <button onClick={() => toggleSeleccionUsuarioPorId(usuario.id)}>seleccionar</button>
          }
          <input type="checkbox" checked={usuario.seleccionado} onChange={() => toggleSeleccionUsuarioPorId(usuario.id)} />
        </div>
        <hr/>
      </div>
    )
  }



  /* 

  seleccionarUsuarioPorId(user_id)
    Debemos actualizar el usuario en la lista de usuarios para que la propiedad seleccionado sea true

  deseleccionarUsuarioPorId(user_id)
    Debemos actualizar el usuario en la lista de usuarios para que la propiedad seleccionado sea false
  */


  /* 
  Listas de JSX
  En jsx se pueden renderizar listas de elementos JSX
  */
  /* const titulos = [
    <h1 key={1}>Hola</h1>,
    <h2 key={2}>Que tal?</h2>,
    <h3 key={3}>TOdo bien?</h3>
  ] */

  function eliminarUsuarios (){
    setUsuarios([])
  }
  return (
    <div>
      <h1>Hola mundo desde JS</h1>
      {
        usuarios.length === 0
        ? <span>Lista de usuarios vacia</span>
        : <div>
          {usuarios_JSX}
          <button onClick={eliminarUsuarios}>Eliminar usuarios</button>
          
        </div>}
      
      
      <Contador/>
    </div>
  )
}
