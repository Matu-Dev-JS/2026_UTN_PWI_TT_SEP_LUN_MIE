import { createRoot } from 'react-dom/client'
import App from './App.jsx'
import { BrowserRouter } from 'react-router'

createRoot(document.getElementById('root')).render(
    /* Con browser router habilitamos el enrutamiento en la pagina */
    <BrowserRouter>
        <App />
    </BrowserRouter>
)
