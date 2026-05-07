import { Route, Routes } from "react-router"
import List from "./pages/List"
import Form from "./pages/Form"
import Login from "./pages/Login"
import Profile from "./components/Profile"


function App() {

  return (
   <div>
    <Profile/>
    <Routes>
        <Route index element={<List/>} />
        <Route path="/login" element={<Login/>} />
        <Route path="/form" element={<Form/>} />
        <Route path="/edit/:id" element={<Form/>} />
    </Routes>
   </div>
  )
}

export default App
