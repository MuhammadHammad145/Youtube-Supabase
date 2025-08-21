import React from 'react'
import { Navigate, Route, Routes } from 'react-router-dom'
import Frontend from './Frontend'
import Auth from './Auth'
import DashBoard from './Dashboard'
import { useAuthContext } from '../context/Auth'




const Index = () => {

 const {isAuth}=useAuthContext()
  
  return (
    <Routes>
        <Route path='/*' element={isAuth?<Frontend/>:<Navigate to="/auth/register"/> }/>
        <Route path='auth/*' element={!isAuth?<Auth/>: <Navigate to="/"/>}/>
        <Route path='dashboard' element={ isAuth?<DashBoard/>:<Navigate to="/auth/register"/>}/>
        
    </Routes>
  )
}

export default Index