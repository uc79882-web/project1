import Navbar from "./Components/Navbar"
import {Routes,Route} from 'react-router-dom'
import Login from "./Pages/Login"
import Signup from "./Pages/Signup"
import Dashboard from "./Pages/Dashboard"

function App(){
  return(
     <div>
      <Navbar/>
      <Routes>
      <Route path="/" element={<Login/>}/>
      <Route path="/login" element={<Login/>}/>
      <Route path="/signup" element={<Signup/>}/>
      <Route path="/dashboard" element={<Dashboard/>}/>
      </Routes>
    </div>
  )
}
export default App