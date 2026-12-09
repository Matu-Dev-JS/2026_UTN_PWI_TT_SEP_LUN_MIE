import React, { useState } from 'react'
import './index.css'
import ProductCard from './Components/ProductCard/ProductCard'
import Contador from './Components/Contador/Contador'
import UserList from './Components/UsersList/UserList'

export default function App() {

 


    return (
      <div>
        <h1>Hola mundo desde JS</h1>
        <UserList/>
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


