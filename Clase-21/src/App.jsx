import React from 'react'
import './index.css'

export default function App() {
  return (
    <div>
      <h1>Hola mundo desde JS</h1>
      <button>Click</button>
      <ProductCard 
        title={"Mesa ratona"} 
        price={600} 
        description={'lorem'}
      />
      <ProductCard 
        title={'TV samsung 52"'} 
        price={400} 
        description={'lorem'}
        descuento={30}
        esPremium={true}
      />
    </div>
  )
}
/* 
El HTML de JSX le decimos elemento de JSX
Sabemos que un archivo es de JSX porque hay HTML dentro de logica de JS, eso funciona solo porque JSX lo permite

Componentes:
  Funciones que retornan JSX
  Nos permiten separar en bloques nuestra pagina

Los componentes van en maysucula en la primera letra y no los "invocamos" sino que los instanciamos como componentes ("as a component")
Al instanciar estas "invocando" al componente, el retorno de JSX de ese componente se imprimira dentro de quien los llamo
*/

/* Declaramos el componente */
/* 
TODO COMPONENTE RECIBE 1 parametro, ese prametro son las "props" 
las props son un objeto que se define por las props pasadas al instanciar el componente
LAS PROPS SIEMPRE SON DE TIPO DE DATO OBJETO
*/

/* 
titulo, precio, descripcion
*/
function ProductCard (props){

  console.log("Props:", props)

  let descuento_JSX = null

  if(props.descuento){
    descuento_JSX = <span>{props.descuento}% OFF</span>
  }

  let esPremiumLeyenda_JSX = null
  let classNameTarjeta = 'tarjeta-producto'

  if(props.esPremium){
    esPremiumLeyenda_JSX = <span>Solo para plan pro</span>
    classNameTarjeta = classNameTarjeta + ' ' + 'tarjeta-producto--premium'
  }
  else{
    esPremiumLeyenda_JSX = <span>Apto para todos los planes</span>
  }

  

  return (
    <div className={classNameTarjeta}>
      <h2>{props.title}</h2>
      <p>{props.description}</p>
      <span>Precio: ${props.price} ARS</span> {descuento_JSX}
      <br/>
      {esPremiumLeyenda_JSX}
      <button>Comprar</button>
    </div>
  )
}

