import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import Header from './components/header/Header.jsx'
import Hero from './components/hero/hero.jsx'
import About from './components/Abaut/Abaut.jsx'
import Services from './components/Services/Services.jsx'
import Covidsect from './components/Covid-sect/Covid-sect.jsx'
createRoot(document.getElementById('root')).render(
  <StrictMode>
   <App>
   </App>
    <Header>
    </Header>
    <Hero>
    </Hero>
    <About>
    </About>
    <Services>
    </Services>
    <Covidsect>
    </Covidsect>   
  </StrictMode>,
)
