import React, { useContext } from 'react'
import { Outlet } from 'react-router-dom'
import Nav from './NAv'
import { them } from './Context/Theme.con' 
import Footer from './component/Footer'

export default function Layout() {
  const {mood}=useContext(them)
  return (
    <div className={`min-h-screen ${mood==='light'?'light':'dark'} flex  flex-col  justify-between  dark:bg-dark1 bg-light1`}>
    <Nav></Nav>
    <Outlet></Outlet>
    <Footer/>
      
    </div>
  )
}
