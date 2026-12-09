import React from 'react'

export default function UserCard({usuario, eliminarUsuarioPorId, toggleSeleccionUsuarioPorId}) {
    return (
        <div>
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
