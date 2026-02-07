import { useContext , useState } from "react"
import { DashboardContext } from "../context/dashboardContext"


export default function Users() {
  const { users,toggleUserStatus } = useContext(DashboardContext)
  const [select, setSelect] = useState('') 
  const sort = users.sort((a,b)=>{
    if(select === '') return users 
    if(select === 'asc'){
      return a.name.localeCompare(b.name)
    }
    if(select === 'desc'){
      return b.name.localeCompare(a.name) 
    }
  })
  return <>
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Users</h1>
      <select value={select} onChange={(e)=>setSelect(e.target.value)} className='w-30 bg-gray-200 p-2 rounded outline-0'> 
        <option value="">select</option> 
        <option value="asc">A->Z</option> 
        <option value="desc">Z->A</option> 
      </select>
      <div className="overflow-x-auto bg-white rounded-2xl shadow p-4">
        <table className="w-full text-left ">
          <thead>
            <tr className="border-b">
              <th className="p-2">ID</th>
              <th className="p-2">Name</th>
              <th className="p-2">Email</th>
              <th className="p-2">Role</th>
              <th className="p-2">Status</th>
              <th className="p-2">Actions</th>
            </tr>
          </thead>

          <tbody>
            {sort.map(user => (
              <tr key={user.id} className="border-b hover:bg-gray-50">
                <td className="p-2">{user.id}</td>
                <td className="p-2">{user.name}</td>
                <td className="p-2">{user.email}</td>
                <td className="p-2">
                  <span
                    className={`px-2 py-1 rounded text-sm ${user.role === "Admin"
                        ? "bg-indigo-100 text-indigo-600"
                        : "bg-gray-200 text-gray-700"
                      }`}
                  >
                    {user.role}
                  </span>
                </td>
                <td className="p-2">
                  <span
                    className={`px-2 py-1 rounded text-sm ${user.status === "Active"
                        ? "bg-green-100 text-green-600"
                        : "bg-red-100 text-red-600"
                      }`}
                  >
                    {user.status}
                  </span>
                </td>
                <td className="p-2">
                  <button
                    onClick={() => toggleUserStatus(user.id)}
                    className={`px-3 py-1 rounded text-white cursor-pointer ${user.status === "Active"
                        ? "bg-red-500 hover:bg-red-600"
                        : "bg-green-500 hover:bg-green-600"
                      }`}
                  >
                    {user.status === "Active" ? "Block" : "Unblock"}
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>





  </>
}
