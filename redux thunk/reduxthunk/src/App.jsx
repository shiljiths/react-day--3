import Navbar from "./components/navbar"
import { Routes , Route } from "react-router-dom"
import CreateTask from "./pages/CreateTask"
import Tasks from "./pages/Tasks"

function App() {

  return (
    <>

    <Navbar/>
    <Routes>
      <Route path="/" element={<Tasks/>}  />
      <Route path="/create" element={<CreateTask/>}  />
    </Routes>
    
    </>
  )
}

export default App
