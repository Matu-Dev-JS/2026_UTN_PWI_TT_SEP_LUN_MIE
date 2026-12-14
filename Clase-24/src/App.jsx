import React, { useEffect, useState } from 'react'
import './index.css'
import LoginForm from './Components/LoginForm/LoginForm'
import UserList from './Components/UsersList/UserList'

export default function App() {

  
  return (
    <div>
      <LoginForm/>
      <UserList/>
    </div>
  )
}

/* 
Un formulario es la tecnica usada a la hora de cargar informacion en nuestra pagina
Existen 2 tipos de formularios:
  No controlados: 
    Obtenemos la informacion del formulario unicamente cuando se desencadene el evento submit
    Ventaja: Es simple de programar
    Desventaja: A medida se va completando el formulario estamos CIEGOS al estado del mismo
  Controlados:
    Un estado trackea cada cambio de valor de los campos del formulario, si algun campo cambia este estado cambia en consecuencia
    Ventaja: Permiten dar feedback al usuario mucho mas rapido ya que constantemente sabemos lo que hace el usuario en el formulario
    Desventaja: Son mas costosos de programar y menos eficientes (esto ultimo es MUY minusculo)

*/


