import React, { useEffect, useState } from 'react'
import './index.css'
import LoginForm from './Components/LoginForm/LoginForm'
import UserList from './Components/UsersList/UserList'
import { Route, Routes } from 'react-router'
import HomeScreen from './Screens/HomeScreen/HomeScreen'
import LoginScreen from './Screens/LoginScreen/LoginScreen'
import UserDetailScreen from './Screens/UserDetailScreen/UserDetailScreen'

export default function App() {

 
  return (
    <Routes>
      <Route 
        path='/' 
        element={<HomeScreen/>}
      />
      <Route 
        path='/login'
        element={<LoginScreen/>}
      />
      <Route 
        path='/users/:user_id'
        element={<UserDetailScreen/>}
      />
    </Routes>
  )
}



/* <div>
      <LoginForm/>
      <UserList/>
    </div> */