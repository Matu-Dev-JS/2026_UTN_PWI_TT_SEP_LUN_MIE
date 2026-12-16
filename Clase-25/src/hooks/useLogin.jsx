import { useState } from "react"

export default function useLogin() {

    const [userCredentials, setUserCredentials] = useState(null)


    /* El evento submit de un form por defecto recarga la pagina */
    function handleSubmit(evento) {
        evento.preventDefault()

        /* El target es el elemento que desencadena el evento */
        const form = evento.target
        const form_values = {
            password: {
                value: form.password.value,
                errors: []
            },
            email: {
                value: form.email.value,
                errors: []
            }
        }

        if (form_values.password.value.length < 8) {
            form_values.password.errors.push('La contraseña debe tener un minimo de 8 caracteres')
        }
        if (form_values.password.value[0] === form_values.password.value[0].toLowerCase()) {
            form_values.password.errors.push('La contraseña debe comenzar con mayuscula')
        }
        setUserCredentials(form_values)
    }


    return {
        handleSubmit, 
        userCredentials
    }

}