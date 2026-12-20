import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import { Routes, Route, BrowserRouter } from 'react-router-dom'

import { LoginForm } from './Login.jsx'
import { Register } from './Register.jsx'

createRoot(document.getElementById('root')).render(
    <BrowserRouter>
  <StrictMode>
        <Routes>
            <Route path={"/auth"} element={<LoginForm />} />
            <Route path={"/register"} element={<Register />} />
        </Routes>
  </StrictMode>
    </BrowserRouter>
)

