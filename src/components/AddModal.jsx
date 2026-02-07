import { useState } from "react"


export default function AddModal({setOpenAddModal,saveProduct}) {
    const [formData,setFormData] = useState({
        name:'',
        price:'',
        stock:"",
        category:''
    }) 
    const handleChange = (e)=>{
        const {name,value} = e.target 
        setFormData(prev=>({...prev,[name]:value}))   
    } 
    const saveNewProduct = ()=>{
        saveProduct(formData) 
        setOpenAddModal(false) 
    }


    return <>
        <div className="flex items-center justify-center z-50 inset-0 fixed bg-black/50">
            <div className="bg-white p-6 w-100 rounded-2xl mx-2 sm:mx-0">
                <h1 className="text-xl font-bold mb-4">Add Product</h1>
                <form onSubmit={saveNewProduct} className="space-y-3">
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
                        placeholder="stock"
                    />
                    <input
                        name="category"
                        className="w-full border p-2 rounded"
                        value={formData.category} 
                        onChange={handleChange}
                        placeholder="category"
                    />
                    <div className="flex justify-end gap-3 mt-4">
                        <button
                            type="button"
                            onClick = {()=>setOpenAddModal(false)}
                            className="px-4 py-2 rounded bg-gray-300 cursor-pointer"
                        >
                            Cancel
                        </button>
                        <button
                            type="submit"
                            className="px-4 py-2 rounded bg-indigo-600 text-white"
                            onClick={saveNewProduct} 
                        >
                            Save
                        </button>
                    </div>
                </form>
            </div>
        </div>








    </>
}
