import React from 'react'
import useLogin from '../../hooks/useLogin'

export default function LoginForm() {

    const {userCredentials, handleSubmit} = useLogin()

    const passwordErrorListJSX = []
    if(userCredentials && userCredentials.password){
        for (let error of userCredentials.password.errors) {
            const index_error = userCredentials.password.errors.indexOf(error)
            passwordErrorListJSX.push(<p style={{ color: 'red' }} key={index_error}>{error}</p>)
        }
    }
    
    return (
        <div>
            <form onSubmit={handleSubmit}>
                <h1>Iniciar sesion</h1>

                <div>
                    <label htmlFor="email">Ingresa tu email: </label>
                    <input type='text' name='email' id='email' />
                </div>
                <div>
                    <label htmlFor="password">Ingrese tu contraseña:</label>
                    <input type="password" name='password' id='password' />
                    {passwordErrorListJSX}
                </div>
                <button type='submit'>Iniciar sesion</button>

            </form>
        </div>
    )
}
