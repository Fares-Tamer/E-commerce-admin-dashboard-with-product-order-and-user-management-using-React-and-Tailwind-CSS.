import React from 'react'
import { NavLink } from 'react-router-dom'

export default function Sidebar() {
  return <>
  
    <div className={`w-64 bg-gray-900 text-white min-h-screen p-5 space-y-6 hidden md:block transition`}>
      <h2 className="text-2xl font-bold">Admin</h2>

      <ul className="space-y-3 flex flex-col">
        <NavLink to={'/'}  className={({isActive})=>isActive?"bg-blue-600 text-white p-2 rounded":"hover:bg-gray-800 rounded p-2 cursor-pointer"}>Dashboard</NavLink>
        <NavLink to={'/orders'} className={({isActive})=>isActive?"bg-blue-600 rounded text-white p-2":"hover:bg-gray-800 p-2 rounded cursor-pointer"}>Orders</NavLink>
        <NavLink to={'/products'} className={({isActive})=>isActive?"bg-blue-600 rounded text-white p-2":"hover:bg-gray-800 p-2 rounded cursor-pointer"}>Products</NavLink>
        <NavLink to={'/users'} className={({isActive})=>isActive?"bg-blue-600 rounded p-2 text-white":"hover:bg-gray-800 rounded p-2 "}>Users</NavLink>
      </ul>
    </div>

  </>
}
