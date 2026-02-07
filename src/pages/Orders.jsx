import { useContext, useState } from "react"
import { DashboardContext } from "../context/dashboardContext"


export default function Orders() {
    const { allOrders } = useContext(DashboardContext)
    const [select, setSelect] = useState("All")
    const [search, setSearch] = useState('')
    const filterOrder = select === 'All' ? search === '' ? allOrders : allOrders.filter(order => order.user.toLocaleUpperCase().includes(search.toLocaleUpperCase())) : allOrders.filter(order => order.status === select && order.user.toLocaleUpperCase().includes(search.toLocaleUpperCase()))
    return <>
        <div className=" p-6 ">
            <h1 className="text-3xl font-bold">Orders</h1>

            <div className="flex flex-col md:flex-row items-around justify-between gap-3">
                <input
                    type="text"
                    placeholder="Search..."
                    className="p-2 w-50 bg-gray-200 outline-0 rounded"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                />

                <select
                    value={select}
                    onChange={(e) => setSelect(e.target.value)}
                    className="w-30 p-2 outline-0 bg-gray-200 rounded"
                >
                    <option>All</option>
                    <option>Completed</option>
                    <option>Pending</option>
                    <option>Canceled</option>
                </select>
            </div>

            {/* TABLE CARD */}
            <div className="bg-white rounded-2xl shadow p-4  overflow-x-auto">
                
                    <table className="w-full text-left">
                        <thead>
                            <tr className="border-b">
                                <th className="p-2">ID</th>
                                <th className="p-2">User</th>
                                <th className="p-2">Total</th>
                                <th className="p-2">Status</th>
                                <th className="p-2">Date</th>
                            </tr>
                        </thead>

                        <tbody>
                            {filterOrder.map(order => (
                                <tr key={order.id} className="border-b">
                                    <td className="p-2">{order.id}</td>
                                    <td className="p-2">{order.user}</td>
                                    <td className="p-2">{order.total}</td>
                                    <td className="p-2">
                                        <span
                                            className={`px-2 py-1 rounded text-sm ${order.status === "Completed"
                                                    ? "bg-green-100 text-green-600"
                                                    : order.status === "Pending"
                                                        ? "bg-yellow-100 text-yellow-600"
                                                        : "bg-red-100 text-red-600"
                                                }`}
                                        >
                                            {order.status}
                                        </span>
                                    </td>
                                    <td className="p-2">{order.date}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                
            </div>
        </div>








    </>
}
