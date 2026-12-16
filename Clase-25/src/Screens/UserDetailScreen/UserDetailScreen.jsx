import React from 'react'
import { Link, useParams } from 'react-router'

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

export default function UserDetailScreen() {
    const parametros = useParams()
    console.log(parametros)
    if( !parametros.user_id || isNaN(parametros.user_id)){
        return <div>
            <h2>El id de usuario proporcionado NO es valido</h2>
            <Link to={'/'}>Volver a inicio</Link>
        </div>
    }
    function findById (user_id){
        for(const user of usuarios_inicial){
            if(Number(user.id) === Number(user_id)){
                return user
            }
        }
        return null
    }

    const user_found = findById(parametros.user_id)

    if(!user_found){
        return <div>
            <h2>Usuario no encontrado</h2>
            <Link to={'/'}>Volver a inicio</Link>
        </div>
    }
    return (
        <div>
            <h1>{user_found.nombre}</h1>
        </div>
    )
}
