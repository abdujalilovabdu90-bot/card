import "./App.css"
import { Route, Routes } from "react-router-dom"
import Users from "./components/Users/Users"
import UserDetails from "./components/userDetails/UserDetails"

function App() {
  return (
    
      <Routes>
        <Route path="/" element={<Users/>}/>
        <Route path="/users/:id" element={<UserDetails/>}/>
      </Routes>
  
  )
}

export default App
