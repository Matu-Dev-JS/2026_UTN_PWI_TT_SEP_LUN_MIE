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


  function eliminarUsuarioPorId(user_id) {
    const usuarios_cloned = [...usuarios]

    for (const user of usuarios_cloned) {
      if (user.id === user_id) {
        const index = usuarios_cloned.indexOf(user)
        usuarios_cloned.splice(index, 1)
        setUsuarios(usuarios_cloned)
        return
      }
    }

  }

  function toggleSeleccionUsuarioPorId(user_id) {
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

  for (const usuario of usuarios) {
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
        <hr />
      </div>
    )
  }

  function eliminarUsuarios() {
    setUsuarios([])
  }

  /* 
    Si hay algun usuario seleccionado debe renderizarse el boton debajo de la lista de usuarios "Eliminar seleccionados"
    Al dar click al boton eliminar seleccionados solo debe eliminar del estado de usuarios a los usuarios que su propiedad seleccionado fuera verdadero
  
    Al eliminarse se eliminara en consecuencia este boton de "eliminar seleccionados" ya que no deberian quedar usuarios seleccionados
  
    contabilizarSeleccionados () 
      Buscar en el estado de usuarios la cantidad de usuarios que seleccionado sea true
  
  */
  let cantidad_seleccionados = 0
  for (const usuario of usuarios) {
    if (usuario.seleccionado) {
      cantidad_seleccionados = cantidad_seleccionados + 1
    }
  }


  function eliminarSeleccionados() {
    /* 
      Creo una lista nueva donde discrimino a los usuarios no seleccionados y la seteo como nueva lista de usuarios
    */
    const usuariosFiltrados = []
    for(let usuario of usuarios){
      if(!usuario.seleccionado){
        usuariosFiltrados.push(usuario)
      }
    }

    setUsuarios(usuariosFiltrados)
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
              {
                cantidad_seleccionados > 0 && <button onClick={eliminarSeleccionados}>Eliminar seleccionados ({cantidad_seleccionados})</button>
              }
            </div>}


        <Contador />
      </div>
    )
  }




/* 




  let usuarios_seleccionados = 0
  for (let usuario of usuarios) {
    if (usuario.seleccionado === true) {
      usuarios_seleccionados++
    }
  }
  return (
    <div>
      <h1>Hola mundo desde JS</h1>
      {
        usuarios.length === 0
          ? <span>Lista de usuarios vacía</span>
          : <div>
              {usuarios_JSX}
              {usuarios_seleccionados > 0
                ? <button onClick={eliminarUsuarios}>
                    Eliminar usuarios seleccionados
                  </button>
                : <span></span>
              }
            </div>
      }
*/


