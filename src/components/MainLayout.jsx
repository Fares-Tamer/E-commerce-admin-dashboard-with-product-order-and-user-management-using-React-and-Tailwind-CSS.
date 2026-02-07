

import { Outlet } from 'react-router-dom'
import Sidebar from './Sidebar'
import Navbar from './Navbar'
import { useState } from 'react'

export default function MainLayout() {
  const [open, setOpen] = useState(false) 
  return <>
  <div className='flex min-h-screen overflow-hidden'>
    <Sidebar open={open} setOpen={setOpen}/> 
    <div className='flex flex-col flex-1 overflow-hidden'>
        <Navbar setOpen={setOpen} open={open}/> 
        <main className='flex-1 p-4 overflow-hidden'>
            <Outlet/>
        </main>
        
    </div>
  </div>
  
  
  </>
}
