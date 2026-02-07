import { useState } from "react"


export default function EditModal({product,setSelectProduct,onSave}) {
    const [formData, setformData] = useState({...product})
    const handleChange = (e)=>{
        const {name , value} = e.target 
        setformData(prev=>({...prev,[name]:value})) 
    }
    const handleSubmit = ()=>{
        onSave(formData)
        setSelectProduct(null) 
    }
  return <>
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 ">
      <div className="bg-white p-6 rounded-2xl w-100 mx-2 sm:mx-0">
        <h2 className="text-xl font-bold mb-4">Edit Product</h2>

        <form onSubmit={handleSubmit}  className="space-y-3">
          <input
            name="name"
            type="text"
            value={formData.name}
            onChange={handleChange}
            className="w-full border p-2 rounded"
            placeholder="Product Name"
          />

          <input
            name="price"
            value={formData.price}
            onChange={handleChange}
            className="w-full border p-2 rounded"
            placeholder="Price"
          />

          <input
            name="stock"
            type="number"
            value={formData.stock}
            onChange={handleChange}
            className="w-full border p-2 rounded"
            placeholder="Stock"
          />

          <input
            name="category"
            value={formData.category}
            onChange={handleChange} 
            className="w-full border p-2 rounded"
            placeholder="Category"
          />

          <div className="flex justify-end gap-3 mt-4">
            <button
              type="button"
              onClick={()=>setSelectProduct(null)}   
              className="px-4 py-2 rounded bg-gray-300 cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-4 py-2 rounded bg-indigo-600 text-white"
              onClick={handleSubmit}  
            > 
              Save
            </button>
          </div>
        </form>
      </div>
    </div>
  
  
  
  
  
  
  </>
}
