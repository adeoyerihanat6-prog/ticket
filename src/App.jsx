import React, { useContext, useState } from "react"
import { Routes, Route, Link } from "react-router-dom"

import Home from "./pages/Home"

import Confirmation from "./pages/Confirmation"
import Tickets from "./pages/Tickets"
import Ticket from "./pages/Ticket"
import Form from "./pages/Form"
import { ThemeContext } from "./MyContext"

const App = () => {

  const [open, setOpen] = useState(false)
let {toggleTheme, themeChoice}= useContext(ThemeContext)
  return (
    <div className={`min-h-screen ${themeChoice == true? "bg-white text-gray-600"  : "bg-black text-gray-300"} w-full`}>

     
      <nav className={`${themeChoice == true? "bg-white text-gray-600"  : "bg-gray-950 text-gray-300  drop-shadow-xl"} w-full shadow-lg`}>

        <div className="max-w-7xl mx-auto flex justify-around items-center p-4">

          <div className="flex flex-col leading-none">
            <span className="text-3xl md:text-4xl font-extrabold text-blue-500 font-serif shadow-lg">
              TechCon
            </span>

            <span className="text-xs md:text-sm  text-gray-400 ">
              Lagos 2026
            </span>
          </div>

          
          <div className="hidden md:flex space-x-8 text-sm">
            <Link className="hover:text-blue-400 transition" to="/">
              Home
            </Link>

            <Link className="hover:text-blue-400 transition" to="/ticket">
              Tickets
            </Link>

           
          </div>
           <div>
              {/* <button onClick={toggleTheme} className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600 transition shadow-lg">
                Dark Mode
              </button> */}

              <i onClick={toggleTheme} className=" fa-regular fa-moon "></i>
            </div>
        
          <button
            className="md:hidden text-2xl"
            onClick={() => setOpen(!open)}
          >
            ☰
          </button>

        </div>

      
        {open && (
          <div className="md:hidden flex flex-col items-center space-y-4 pb-4">
            <Link onClick={() => setOpen(false)} to="/">
              Home
            </Link>

            <Link onClick={() => setOpen(false)} to="/ticket">
              Tickets
            </Link>
          </div>
        )}

      </nav>

   
      <div className="p-4">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/tickets" element={<Tickets />} />
          <Route path="/ticket" element={<Ticket/>}/>
          <Route path="/confirmation" element={<Confirmation />} />
          <Route path="/form" element={<Form />} />
        </Routes>
      </div>

    </div>
  )
}

export default App
