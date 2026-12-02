import React from 'react'
import './index.css'
import ProductCard from './Components/ProductCard/ProductCard'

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
Crear el componente ContactOptionWhatsapp 
  props: 
    url_profile: string
    name: string
    last_message_time: string
    is_pinned: boolean
    unread_messages: number
    last_message_content: string

Ejemplo de uso:
en el <App/>
  <ContactOptionWhatsapp 
    url_profile={'https://mdbcdn.b-cdn.net/img/new/avatars/2.webp'}
    name={'Jonh Smith'}
    last_message_time={'08:27'}
    last_message_content={"testing"}
    unread_messages={5}
    is_pinned={true}
  />

Tener en cuenta que tanto el is_pinned como el unread_messages van a tener renderizado condicional, es decir, si estan/tienen un valor deberian mostrarse sino, no mostrarse.
El estatus del mensaje (enviando, enviado, recibido, leido) NO hace falta
NO es necesario aplicar estilos, solo estructura HTML


Seguir la referencia de ./ContactOptionWhatsapp.png


*/