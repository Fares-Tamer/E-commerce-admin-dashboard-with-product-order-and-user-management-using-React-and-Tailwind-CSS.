import { createContext, useState } from "react";
import { allOrders, allProducts, allUsers, dashboardStats, latestOrders , salesData } from "../data/data";


export const DashboardContext = createContext() 


export default function DashboardContextProvider({children}) {
  const [products, setProducts] = useState(allProducts) 
  const [users, setUsers] = useState(allUsers)
  const toggleUserStatus = (id) => {
  setUsers(prev =>
    prev.map(user =>
      user.id === id
        ? { ...user, status: user.status === "Active" ? "Blocked" : "Active" }
        : user
    )
  );
};

  return <DashboardContext.Provider value={{dashboardStats,latestOrders,salesData,allOrders,products,setProducts,users,toggleUserStatus}}> 
    {children} 
  </DashboardContext.Provider> 
}
