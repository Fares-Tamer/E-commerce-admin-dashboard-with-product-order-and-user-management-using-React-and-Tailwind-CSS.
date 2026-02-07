import { useContext } from 'react'
import { DashboardContext } from '../context/dashboardContext'

export default function OrdersTable() {
    const { latestOrders } = useContext(DashboardContext)
    return <>
        <div className="bg-white p-4 rounded-xl shadow">
            <h2 className="text-xl font-semibold mb-4">Latest Orders</h2>

            <table className="w-full text-left">
                <thead>
                    <tr className="border-b">
                        <th>ID</th>
                        <th>User</th>
                        <th>Total</th>
                        <th>Status</th>
                    </tr>
                </thead>
                <tbody>
                    {latestOrders.map(order => (
                        <tr key={order.id} className="border-b">
                            <td>{order.id}</td>
                            <td>{order.user}</td>
                            <td>{order.total}</td>
                            <span className={`px-2 py-1 rounded text-sm
                                ${order.status === "Completed" && " text-green-600"}
                                ${order.status === "Pending" && " text-yellow-600"}
                                ${order.status === "Canceled" && " text-red-600"}
                            `}>
                                {order.status}
                            </span>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>



    </>
}
