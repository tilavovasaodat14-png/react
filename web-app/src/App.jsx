import { useState } from 'react'
import './App.css'

function App() {
  return (
    <>  

      <a 
        id="scoll-top"
        href="#"
        className="fixed left-5 bottom-5 z-9999 flex items-center justify-center w-17.5 h-17.5 rounded-full bg-[#0075FF] shadow-2xl cursor-pointer hover:bg-blue-600 transition-all"
      >
        <i className="fa-solid fa-angle-up text-white text-[30px]"></i>
      </a>
    </>
  )
}

export default App