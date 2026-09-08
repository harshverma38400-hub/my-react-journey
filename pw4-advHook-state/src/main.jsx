import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { Themeprovider } from './context/Themecontext.js'
import { Themeprovider1 } from './Revesion/Revcontext.js'

createRoot(document.getElementById('root')).render(
  //<StrictMode>
  <Themeprovider1>
 
    <App />
    </Themeprovider1>
   // </Themeprovider>
 // </StrictMode>,
)
