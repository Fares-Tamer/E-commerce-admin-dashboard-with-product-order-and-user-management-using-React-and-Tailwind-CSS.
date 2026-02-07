import { Route, Routes } from "react-router-dom"

import Dashboard from "./pages/Dashboard"
import Orders from "./pages/Orders"
import MainLayout from "./components/MainLayout"
import Products from "./pages/Products"
import Users from "./pages/Users"


function App() {


  return <>
    <Routes>
      <Route element={<MainLayout />}>


        <Route index path="/" element={<Dashboard />} />
        <Route path="/orders" element={<Orders />} />
        <Route path="/products" element={<Products />} />
        <Route path="/users" element={<Users />} />

      </Route>

    </Routes>





  </>
}

export default App
