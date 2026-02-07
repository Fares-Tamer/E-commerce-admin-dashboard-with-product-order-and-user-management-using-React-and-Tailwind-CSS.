import { useContext } from "react"
import { DashboardContext } from "../context/dashboardContext"
import StateCard from "../components/StatCard"
import OrdersTable from "../components/OrdersTable"

import SalesChart from "../components/SalesChart"


export default function Dashboard() {
    const { dashboardStats } = useContext(DashboardContext)
    return <>
        {/* <Navbar />  */}
        <div className="p-6 space-y-6">
            <h1 className="text-2xl font-bold">Dashboard</h1>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                {dashboardStats.map((item, index) => (
                    <StateCard key={index} item={item} />
                ))}
            </div>

            <OrdersTable />

            

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className="lg:col-span-2">
                    <SalesChart /> 
                </div>
                <div className="bg-white rounded-2xl shadow p-5">
                    <h2 className="font-semibold mb-4">Top Products</h2>
                    <ul className="space-y-3">
                        <li className="flex justify-between">
                            <span>iPhone 14</span>
                            <span>$1200</span>
                        </li>
                        <li className="flex justify-between">
                            <span>Headphones</span>
                            <span>$800</span>
                        </li>
                        <li className="flex justify-between">
                            <span>Laptop</span>
                            <span>$1500</span>
                        </li>
                    </ul>
                </div>
            </div>


        </div>






    </>
}
