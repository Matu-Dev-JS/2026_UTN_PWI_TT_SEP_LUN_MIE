import { createRoot } from 'react-dom/client'
import App from './App.jsx'
import PI, {sumar} from './math.js'

console.log(sumar(1, 1))
console.log(PI)

createRoot(document.getElementById('root')).render(

    <App />
)

/* 
import y export
En JS vos podes importar modulos usando import y podes exportar modulos usando export
*/


/* 
JSX es un tipo archivo creado por React para poder manipular el DOM de forma mas simplificada
Es una combinacion entre HTML y JS.
*/