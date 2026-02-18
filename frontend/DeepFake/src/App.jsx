import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";


import './App.css'
import Login from "./pages/Login"
import Home from "./pages/Home"
import Detect from "./pages/Detect"
import Result from "./pages/Result"
import Help from "./pages/Help"


function App() {
  
  return (
    <>
    <BrowserRouter>
  <Routes>
    <Route path="/" element={<Navigate to="/login" />} />
    <Route path="/login" element={<Login />} />
    <Route path="/home" element={<Home />} />
    <Route path="/detect" element={<Detect />} />
    <Route path="/result" element={<Result />} />
    <Route path="/help" element={<Help />} />
  </Routes>
</BrowserRouter>

      
    </>
  )
}

export default App
