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

import { RequireAuth } from "./auth/RequireAuth.jsx";

createRoot(document.getElementById('root')).render(
    <BrowserRouter>
  <StrictMode>
        <Routes>
            <Route path={"/auth/login"} element={<LoginForm />} />
            <Route path={"/auth/register"} element={<Register />} />

            <Route path={"/diary"} element={<RequireAuth><Diary /></RequireAuth>} />
            <Route path={"/profile"} element={<RequireAuth><Profile /></RequireAuth>} />
            <Route path={"/"} element={<RequireAuth><Home /></RequireAuth>} />
            <Route path={"*"} element={<NotFound />} />
            <Route path={"/auth"} element={<Auth />}/>
            <Route path={"/auth/logout"} element={<Logout />}/>
            <Route path={"/MBTItest"} element={<RequireAuth><MBTItest /></RequireAuth>} />
            <Route path={"/enneagrammTest"} element={<RequireAuth><EnneagramTest /></RequireAuth>}/>
        </Routes>
  </StrictMode>
    </BrowserRouter>
)

