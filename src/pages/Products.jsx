import { useContext, useState } from 'react'
import { DashboardContext } from '../context/dashboardContext'
import EditModal from '../components/EditModal'
import AddModal from '../components/AddModal'



export default function Products() {
  const { products, setProducts } = useContext(DashboardContext)
  const [select, setSelect] = useState("All")
  const [search, setSearch] = useState("")
  const [selectProduct,setSelectProduct] = useState(null)  
  const [openAddModal,setOpenAddModal] = useState(false) 

  const filteredProducts = select === "All" ? products.filter(product => product.name.toLocaleUpperCase().includes(search.toLocaleUpperCase())) : products.filter(p => (select === 'InStock' ? p.stock > 0 : p.stock === 0) && p.name.toLocaleUpperCase().includes(search.toLocaleUpperCase())) 

  const deleteProduct = (productId) => {
    const confirm = window.confirm("Do you want to delete this product?")
    if (!confirm) return
    return setProducts(products => products.filter(p => p.id !== productId))
  } 

  const editProduct = (updateProduct) =>{
    setProducts(prev=>{
      return prev.map(p=>p.id === updateProduct.id ? updateProduct : p)
    }) 
  } 

  const addProduct = (newProduct)=>{
    setProducts(prev=> [...prev,{...newProduct , id:Date.now} ]) 
  }
  
  return <>
    <div className='p-6'>
      <h1 className='font-bold text-3xl mb-4'>Products</h1>
      <div className="flex flex-col md:flex-row items-around justify-between gap-3">
        <input type="text" placeholder="Search..." className="p-2 bg-gray-200 outline-0 rounded w-50" value={search} onChange={(e) => setSearch(e.target.value)} />
        <select value={select} onChange={(e) => setSelect(e.target.value)} className="w-30 p-2 outline-0 bg-gray-200 rounded">
          <option>All</option>
          <option>InStock</option>
          <option>OutOfStock</option>
        </select>
      </div>
      <button onClick={()=>setOpenAddModal(true)} className=' bg-blue-500 px-2 py-1 rounded hover:bg-blue-600 mt-2'>+Add Product</button>
      <div className="overflow-x-auto bg-white rounded-2xl shadow p-4">
        <table className="w-full text-left">
          <thead>
            <tr className="border-b">
              <th className="p-2">ID</th>
              <th className="p-2">Name</th>
              <th className="p-2">Price</th>
              <th className="p-2">Stock</th>
              <th className="p-2">Category</th>
              <th className="p-2">Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredProducts.map((product,index) => (
              <tr key={index} className="border-b">
                <td className="p-2">{index+1}</td>
                <td className="p-2">{product.name}</td>
                <td className="p-2">{product.price}</td>
                <td className="p-2 ">
                  <span
                    className={`px-2 py-1 rounded text-sm ${product.stock > 0 ? "bg-green-100 text-green-600" : "bg-red-100 text-red-600"
                      }`}
                  >
                    {product.stock > 0 ? "In Stock" : "Out of Stock"}
                  </span>
                </td>
                <td className="p-2">{product.category}</td>
                <td className="p-2 flex gap-2 ">
                  <button className="bg-blue-500 text-white px-3 py-1 rounded hover:bg-blue-600 cursor-pointer" onClick={()=>setSelectProduct(product)}>Edit</button>
                  <button className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600 cursor-pointer" onClick={() => deleteProduct(product.id)}>Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
       
    </div>
    {
      selectProduct && <EditModal product={selectProduct} setSelectProduct={setSelectProduct} onSave={editProduct}/>  
    }
    {
      openAddModal && <AddModal setOpenAddModal={setOpenAddModal} saveProduct={addProduct}/> 
    }
    



  </>
}
