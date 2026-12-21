import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import { Routes, Route, BrowserRouter } from 'react-router-dom'

import { LoginForm } from './auth/Login.jsx'
import { Register } from './auth/Register.jsx'
import { Diary } from './Diary.jsx'
import { Profile } from './Profile.jsx'
import { Home } from './Home.jsx'
import { NotFound } from './NotFound.jsx'
import { Auth } from './auth/Auth.jsx'
import { Logout } from './auth/Logout.jsx'


import { MBTItest } from "./MBTItest.jsx";
import { EnneagramTest } from "./EnneagramTest.jsx";

createRoot(document.getElementById('root')).render(
    <BrowserRouter>
  <StrictMode>
        <Routes>
            <Route path={"/auth/login"} element={<LoginForm />} />
            <Route path={"/auth/register"} element={<Register />} />

            <Route path={"/diary"} element={<Diary />} />
            <Route path={"/profile"} element={<Profile />} />
            <Route path={"/"} element={<Home />} />
            <Route path={"*"} element={<NotFound />} />
            <Route path={"/auth"} element={<Auth />}/>
            <Route path={"/auth/logout"} element={<Logout />}/>
            <Route path={"/MBTItest"} element={<MBTItest />} />
            <Route path={"/enneagrammTest"} element={<EnneagramTest />}/>
        </Routes>
  </StrictMode>
    </BrowserRouter>
)

