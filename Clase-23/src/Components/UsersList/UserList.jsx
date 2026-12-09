import React, { useState } from 'react'
import useUsersList from '../../hooks/useUsersList'


/* 
En react los componentes tienen la RESPONSABILIDAD de renderizar
Y los hooks la RESPONSABILIDAD de la logica
*/


export default function UserList() {

    const {
        eliminarUsuarioPorId,
        toggleSeleccionUsuarioPorId,
        eliminarSeleccionados,
        eliminarUsuarios,
        cantidad_seleccionados,
        usuarios
    } = useUsersList()



    let usuarios_JSX = []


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

   
    return (
        <div>
            {
                usuarios.length === 0
                    ? <span>Lista de usuarios vacia</span>
                    : <div>
                        {usuarios_JSX}
                        <button onClick={eliminarUsuarios}>Eliminar usuarios</button>
                        {
                            cantidad_seleccionados > 0 && <button onClick={eliminarSeleccionados}>Eliminar seleccionados ({cantidad_seleccionados})</button>
                        }
                    </div>
            }
        </div>
    )
}
