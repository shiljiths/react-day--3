import Navbar from "./components/Navbar"
import { Routes , Route } from "react-router-dom"
import Contact from "./pages/Contact"
import Home from "./pages/Home"
import User from "./pages/User"

function App() {


  return (
    <>
    <Navbar/>
    <Routes>
     <Route path="/" element={<Home/>}/>
      <Route path="/user" element={<User/>}/>
      <Route path="/contact" element={<Contact/>}/>
    </Routes>
     

    </>
  )
}

export default App
