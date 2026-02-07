import { FaUsers, FaShoppingCart, FaDollarSign, FaBox } from "react-icons/fa";

export default function StateCard({ item }) {
  const array = [<FaUsers/>, <FaShoppingCart />, <FaDollarSign />, <FaBox />]
  return <>
    <div className="bg-white p-5 rounded-2xl shadow flex justify-between items-center hover:scale-105 transition">
      <div>
        <p className="text-gray-500">{item.title}</p>
        <h2 className="text-2xl font-bold">{item.value}</h2>
      </div>
    {
      array.map((icon, index) => {
        <div className="text-3xl" key={index}>{icon}</div>
      })
    } 
    </div> 

  </>
}
