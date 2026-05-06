import { Route, Routes } from "react-router"
import List from "./pages/List"
import Form from "./pages/Form"


function App() {

  return (
   <div>
    <Routes>
        <Route index element={<List/>} />
        <Route path="/form" element={<Form/>} />
        <Route path="/edit/:id" element={<Form/>} />
    </Routes>
   </div>
  )
}

export default App
