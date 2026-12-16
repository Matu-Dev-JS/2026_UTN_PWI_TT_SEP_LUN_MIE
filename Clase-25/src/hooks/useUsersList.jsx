/* 
Los hooks tienen la responsabilidad de manejar la logica de un componente
Sean sus estados y funciones de utilidad
Se escriben por buenas practicas con la pabra use por delante
    useProducts => maneja logica de estado relacionada a productos
    useUsers => maneja logica de estado relacionada a users
    useForm
*/

import { useState } from "react"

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

function useUsersList() {
    const usuariosState = useState(usuarios_inicial)
    const usuarios = usuariosState[0]
    const setUsuarios = usuariosState[1]

    function crearUsuario (nombre, email){
        const new_user = {
            id: usuarios.length + 1,
            seleccionado: false,
            nombre: nombre,
            email: email
        }
        const cloned_users = [...usuarios]
        cloned_users.push(new_user)
        setUsuarios(cloned_users)
    }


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

    function eliminarSeleccionados() {
        const usuariosFiltrados = []
        for (let usuario of usuarios) {
            if (!usuario.seleccionado) {
                usuariosFiltrados.push(usuario)
            }
        }

        setUsuarios(usuariosFiltrados)
    }

    function eliminarUsuarios() {
        setUsuarios([])
    }

    let cantidad_seleccionados = 0
    for (const usuario of usuarios) {
        if (usuario.seleccionado) {
            cantidad_seleccionados = cantidad_seleccionados + 1
        }
    }

    return {
        eliminarUsuarioPorId, 
        toggleSeleccionUsuarioPorId,
        eliminarSeleccionados,
        eliminarUsuarios,
        crearUsuario,
        cantidad_seleccionados,
        usuarios
    }
}

export default useUsersList