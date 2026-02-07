
import { FaClosedCaptioning } from "react-icons/fa";
import { FiMenu } from "react-icons/fi";
import { IoCloseSharp } from "react-icons/io5";
import { NavLink } from "react-router-dom";


export default function Navbar({ setOpen, open }) {
  return <>

    <div className="bg-white p-4 flex justify-between items-center shadow h-16 shrink-0">
      
      <div className="flex items-center gap-3">
        <img
          src="https://i.pravatar.cc/40"
          className="rounded-full"
        />
        <span className="font-semibold">Admin</span>
      </div>
      <button className="md:hidden cursor-pointer" onClick={() => setOpen(!open)}><FiMenu className="text-2xl" /></button>
    </div>

    {
      open && <div className="bg-black/50 inset-0 z-50 fixed md:hidden transition">
        <div className="w-64 bg-gray-900 text-white min-h-screen p-5 space-y-6 md:hidden transform transition-transform duration-300">
          <div className="flex items-center justify-between ">
            <h2 className="text-2xl font-bold">Admin</h2>
            <button onClick={()=>setOpen(false)} className="cursor-pointer"><IoCloseSharp className="text-2xl"/></button>

          </div>
          

          <ul className="space-y-3 flex flex-col">
            <NavLink onClick={()=>setOpen(false)} to={'/'} className={({ isActive }) => isActive ? "bg-blue-600 text-white p-2 rounded" : "hover:bg-gray-800 rounded p-2 cursor-pointer"}>Dashboard</NavLink>
            <NavLink onClick={()=>setOpen(false)} to={'/orders'} className={({ isActive }) => isActive ? "bg-blue-600 rounded text-white p-2" : "hover:bg-gray-800 p-2 rounded cursor-pointer"}>Orders</NavLink>
            <NavLink onClick={()=>setOpen(false)} to={'/products'} className={({ isActive }) => isActive ? "bg-blue-600 rounded text-white p-2" : "hover:bg-gray-800 p-2 rounded cursor-pointer"}>Products</NavLink>
            <NavLink onClick={()=>setOpen(false)} to={'/users'} className={({ isActive }) => isActive ? "bg-blue-600 rounded p-2 text-white" : "hover:bg-gray-800 rounded p-2 "}>Users</NavLink>
          </ul>
        </div>
      </div>
    }

  </>

}
