import React from 'react'
import Sidebar from './sidebar'
import { Outlet } from 'react-router-dom'

const Body = () => {
  return (
    <div className=' flex h-full w-full'>
         <Sidebar />
         <Outlet/>



         
              
    </div>
  )
}

export default Body;