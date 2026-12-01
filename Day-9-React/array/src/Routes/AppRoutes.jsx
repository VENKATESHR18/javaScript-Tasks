import { Routes, Route } from "react-router-dom"
import Array from "../Pages/Array"
import ArrayOfObjects from "../Pages/ArrayOfObjects"
import Navbar from "../Components/Navbar"
import Objects from "../Pages/Objects"
import Todo from "../Pages/Todo"



const AppRoutes = () => {
  return (
    <div>
        <Navbar />
        <Routes>
            <Route path="/" element={<Array />}/>
            <Route path="/Objects" element={<Objects />}/>
            <Route path="/arrayOfObjects" element={<ArrayOfObjects/>}/> 
            <Route path="/todo" element={<Todo />}/>
        </Routes>    
    </div>
  )
}

export default AppRoutes