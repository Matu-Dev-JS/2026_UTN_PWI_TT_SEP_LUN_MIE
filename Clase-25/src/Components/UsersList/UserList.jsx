import React, { useEffect, useState } from 'react'
import useUsersList from '../../hooks/useUsersList'
import UserCard from '../UserCard/UserCard'
import { validateEmail, validateStringMinLength } from '../../utils/validations'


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

    const [nuevoUsuario, setNuevoUsuario] = useState({
        nombre: {
            value: ''
        },
        email: {
            value: ''
        }
    })


    if (usuarios.length === 0) {
        return (
            <div>
                <span>Lista de usuarios vacia</span>
            </div>
        )
    }
    else {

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

        

        function handleSubmit(event) {
            event.preventDefault()
            const form = event.target;
            const form_values = {
                nombre: {
                    value: form.nombre.value,
                    errors: [],
                },
                email: {
                    value: form.email.value,
                    errors: [],
                },
            };

            /* if(form_values.email.value.includes('@') && form_values.email.value.includes('.')) */
            if (!(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/.test(form_values.email.value))) {
                form_values.email.errors.push('Email invalido')
            }

            if (form_values.nombre.value.length < 3) {
                form_values.nombre.errors.push(
                    "El nombre debe tener un mínimo de 3 caracteres"
                );
            } 

            console.log(form_values)
            if(form_values.email.errors.length === 0 && form_values.nombre.errors.length === 0){
                crearUsuario(form_values.nombre.value, form_values.email.value)
                form.reset()
            }
            else{
                setNuevoUsuario(form_values)
            }

            
        }



        function onChangeInput (event){
            const campo = event.target
            const nombre_campo = campo.name
            const valor_campo = campo.value
            const nuevoUsuarioClonado = {...nuevoUsuario}
            nuevoUsuarioClonado[nombre_campo].value = valor_campo
            setNuevoUsuario(nuevoUsuarioClonado)
            

        }

        const form_values = {
            email: {
                errors: []
            },
            nombre: {
                errors: []
            }
        }

        if ( nuevoUsuario.email.value && !validateEmail(nuevoUsuario.email.value)) {
            form_values.email.errors.push('Email invalido')
        }
        else{
            form_values.email.errors = []
        }

        const NOMBRE_MIN_LENGHT = 3 
        if (nuevoUsuario.nombre.value && !validateStringMinLength(nuevoUsuario.nombre.value, NOMBRE_MIN_LENGHT)) {
            form_values.nombre.errors.push(
                `El nombre debe tener un mínimo de ${NOMBRE_MIN_LENGHT} caracteres`
            );
        } 
        else{
            form_values.nombre.errors = []
        }

        
        const nombreErrorListJSX = []
        const emailErrorListJSX = []

        if(nuevoUsuario){
            for(const error of form_values.nombre.errors){
                nombreErrorListJSX.push(<p>{error}</p>)
            }
    
            for(const error of form_values.email.errors){
                emailErrorListJSX.push(<p>{error}</p>)
            }
        }

        return (
            <div>

                <div>
                    <form onSubmit={handleSubmit}>
                        <h1>Alta Usuario</h1>
                        <div>
                            <label htmlFor="nombre">Nombre usuario:</label>
                            <input 
                                type="text" 
                                name="nombre" 
                                id="nombre" 
                                onChange={onChangeInput} 
                                value={nuevoUsuario.nombre.value} 
                            />
                            {nombreErrorListJSX}
                        </div>
                        <div>
                            <label htmlFor="email">Ingresa tu email: </label>
                            <input 
                                type="text" 
                                name="email" 
                                id="email" 
                                onChange={onChangeInput} 
                                value={nuevoUsuario.email.value}
                            />
                            {emailErrorListJSX}
                        </div>
                        <button type="submit">Dar de alta</button>
                    </form>
                </div>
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



