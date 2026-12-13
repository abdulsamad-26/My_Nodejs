import React from 'react';
import Login from './Components/Login/Login';
import SignUp from './Components/SignUp/SignUp';
import { Routes, Route } from "react-router-dom"


const App = () => {
  return (
    <div>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/signup" element={<SignUp />} />
      </Routes>
    </div>
  )
}

export default App