import React, { useState } from 'react'
import useUsersList from '../../hooks/useUsersList'
import UserCard from '../UserCard/UserCard'


/* 
En react los componentes tienen la RESPONSABILIDAD de renderizar
Y los hooks la RESPONSABILIDAD de la logica
*/


/* 
Agregar un formulario para la alta de usuarios, no es necesario usar un hook de momento
El formulario tendra los campos nombre y email
El nombre debera tener 3 caracteres almenos
El email debera contar con un @
Si el formulario falla NO debe agregar el usuario, solo mostrar el error/motivo del fallo
Si no hay fallos se debe agregar a usuario a la lista de usuarios interna del useUsersList
*/

export default function UserList() {

    const {
        eliminarUsuarioPorId,
        toggleSeleccionUsuarioPorId,
        eliminarSeleccionados,
        eliminarUsuarios,
        crearUsuario,
        cantidad_seleccionados,
        usuarios
    } = useUsersList()

    if(usuarios.length === 0){
        return (
            <div>
                <span>Lista de usuarios vacia</span>
            </div>
        )
    }
    else{

        let usuarios_JSX = []

        for (const usuario of usuarios) {
            usuarios_JSX.push(
                <UserCard 
                    usuario={usuario} 
                    eliminarUsuarioPorId={eliminarUsuarioPorId} 
                    toggleSeleccionUsuarioPorId={toggleSeleccionUsuarioPorId}
                    key={usuario.id}
                />
            )
        }

        return (
            <div>
                <div className='users-container'>
                    {usuarios_JSX}
                </div>
                <div>
                    <button onClick={eliminarUsuarios}>Eliminar usuarios</button>
                    {
                        cantidad_seleccionados > 0 
                        && 
                        <button onClick={eliminarSeleccionados}>Eliminar seleccionados ({cantidad_seleccionados})</button>
                    }
                </div>
            </div>
        )
    }
}
