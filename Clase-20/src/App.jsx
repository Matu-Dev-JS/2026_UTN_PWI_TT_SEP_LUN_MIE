import React from 'react'

export default function App() {
  return (
    <div>
      <h1>Hola mundo desde JS</h1>
      <button>Click</button>
      <ProductCard/>
      <ProductCard/>
    </div>
  )
}
/* 
El HTML de JSX le decimos elemento de JSX
Sabemos que un archivo es de JSX porque hay HTML dentro de logica de JS, eso funciona solo porque JSX lo permite

Componentes:
  Funciones que retornan JSX
  Nos permiten separar en bloques nuestra pagina
*/

/* Declaramos el componente */
function ProductCard (){
  return (
    <div>
      <h2>Tv samsung 32"</h2>
      <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Error, nisi pariatur! Repudiandae enim eaque illum minima. Sint, rem consequatur. Soluta corrupti nobis ipsam, hic deleniti vitae perferendis fugit debitis minus.</p>
      <span>Precio: $5000 ARS</span>
      <br/>
      <button>Comprar</button>
    </div>
  )
}