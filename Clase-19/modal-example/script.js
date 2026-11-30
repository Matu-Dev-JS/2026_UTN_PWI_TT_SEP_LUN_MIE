
const titulo = document.getElementById('titulo')


let seMuestraTitulo = true

function setSeMuestraTitulo (value){
    seMuestraTitulo = value
    renderTitulo()
}

function renderTitulo(){
    if(seMuestraTitulo){
        titulo.classList.remove('hidden')
    }
    else{
        titulo.classList.add('hidden')
    }
}


renderTitulo()


/* 
Crear el estado booleano mostrarModal

Render:
    - Si mostrarModal es verdadero debe quitar la clase hidden del modal-container
    - Si no debe agregar la clase hidden al modal-container

El boton de abrir debe actualizar el estado mostrarModal a true

El boton de cerrar debe actualizar el estado de mostrar modal a false
*/

let mostrarModal = false
let contador = 0

const modal = document.getElementById('modal')
const closeModalBtn = document.getElementById('close-modal-btn')
const openModalBtn = document.getElementById('open-modal-btn')

function renderModal (){
    if(mostrarModal){
        modal.classList.remove('hidden')
    }
    else{ 
        modal.classList.add('hidden')
    }

    if (contador >= 2) {
        openModalBtn.remove()
    }
}

function setMostrarModal (value){
    mostrarModal = value
    renderModal()
}

function abrirModal (){
    setMostrarModal(true)
    contador = contador + 1
}

function cerrarModal (){
    setMostrarModal(false)
    
}


renderModal()


openModalBtn.addEventListener(
    'click',
    abrirModal
)

closeModalBtn.addEventListener(
    'click',
    cerrarModal
)



/* 
La modal comienza cerrada
Inicialmente como esta cerrada vemos el boton de abrir
Si le damos click a abrir, la modal se muestra
Si le damos a cerrar POR SEGUNDA VEZ YA NO DEBE ESTAR EL BOTON DE ABRIR
Eso quiere decir que la modal solo se puede abrir (por del boton) UNA VEZ

Para borrar el boton de abrir openModalBtn.remove()
PROTIP: Aca necesitar/te conviene tener un segundo estado/variable que contabilize la cantidad de veces que se abrio la modal
*/