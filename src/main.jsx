import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import "./normalize.css" //resetear estilos
import './index.css' //carga d eestilos globales
import App from './App.jsx' //carga de estilos por componente

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
