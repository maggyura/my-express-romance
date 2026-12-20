import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import { Routes, Route, BrowserRouter } from 'react-router-dom'

import { LoginForm } from './Login.jsx'
import { Register } from './Register.jsx'
import { Diary } from './Diary.jsx'
import { Profile } from './Profile.jsx'
import { Home } from './Home.jsx'
import { NotFound } from './NotFound.jsx'

createRoot(document.getElementById('root')).render(
    <BrowserRouter>
  <StrictMode>
        <Routes>
            <Route path={"/auth"} element={<LoginForm />} />
            <Route path={"/register"} element={<Register />} />

            <Route path={"/diary"} element={<Diary />} />
            <Route path={"/profile"} element={<Profile />} />
            <Route path={"/"} element={<Home />} />
            <Route path={"*"} element={<NotFound />} />
        </Routes>
  </StrictMode>
    </BrowserRouter>
)

