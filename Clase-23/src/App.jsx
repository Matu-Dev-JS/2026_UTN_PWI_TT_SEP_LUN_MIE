import React, { useEffect, useState } from 'react'
import './index.css'
import ProductCard from './Components/ProductCard/ProductCard'
import Contador from './Components/Contador/Contador'
import UserList from './Components/UsersList/UserList'

export default function App() {

  /* 
  Las aplicaciones se suelen manejar por APIs
  Las APIs son el intermediario que maneja la informacion de la aplicaciones, las hay de distintos tipos
  
  Fetch: 
    - una funcion de JS que permite hacer consultas al servidor. Ordenar al navegar a hacer una consulta HTTP
  
  Con fetch podemos ordenar al navegador a emitir una consulta HTTP GET a esta direccion https://jsonplaceholder.typicode.com/users
  FETCH es una funcion ASINCRONICA

  JS para manejar la asincronia crea el concepto de promesa, que no es mas que un objeto con un estado interno ('pendiente', 'resuelto', 'rechazado'), cuando la promesa se crea (porque inicio un proceso asincrono) esta lo hara en pendiente, y debemos aguardar hasta que la misma termine si queremos hacer algo con la promesa
  
    */

  const [loadingUsers, setLoadingUsers] = useState(false)
  const [users, setUsers] = useState(null)
  async function obtenerUsuariosServidor (){

    setLoadingUsers(true)
    //Obtenemos la respuesta HTTP
 
    const result = await fetch('https://jsonplaceholder.typicode.com/users', {method: 'GET'})
    const users = await result.json()
    setUsers(users)
    setLoadingUsers(false)
    console.log(users)
  }


  

  /* Controla la cantidad de veces que se ejecuta una funcion */
  useEffect(
    () => { //efecto
      obtenerUsuariosServidor()
    },
    [] //si el array es [] se ejecuta una sola vez el efecto
  )

  console.log({loadingUsers, users})

    let usuarios_jsx = []
    if(users){
      for(let user of users){
        usuarios_jsx.push(
          <div key={user.id}>
            <h2>{user.name}</h2>
            <span>Email: <b>{user.email}</b></span>
            <hr />
          </div>
        )
      }
    }
    return (
      <div>
        <h1>Hola mundo desde JS</h1>
        {
          loadingUsers
          ? <h2>Cargando...</h2>
          : usuarios_jsx
        }
        

        <UserList/>
      </div>
    )
  }





/* 
  La asincronia es una tecnica de eficiencia en programacion, basicamente la eficiencia se mide por: tiempo por cantidad de outputs
  Tradicionalmente la asincronia en programacion es abrir hilos de procesamiento para de-saturar el hilo principal y resolver operaciones de forma concurrente
  JS NO permite abrir hilos de procesamiento, ya que es ejecuta en mismo hilo, es un lenguaje monohilo (single thread / multi thread)
  JS no puede abrir hilos de procesamiento concurrentes, PERO su asincronia se basa en la optimizacion de resolucion de tareas por medio de la delegacion (multitasking)

*/