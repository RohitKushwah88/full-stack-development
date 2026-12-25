import Header from "./assets/components/Header"
import Login from "./Pages/Login"
import Register from "./Pages/Register"

import { BrowserRouter,Routes,Route } from "react-router-dom"

const App = () => {
  return (
    <>

       <BrowserRouter>
       <Header/>
         <Routes>
          
            {/* <Route path="/" element={<Home/>} /> */}
            <Route path="/register" element={<Register />}/ >
            <Route path="/login" element={<Login />} />


         </Routes>
       </BrowserRouter>
       
    </>
  )
}

export default App