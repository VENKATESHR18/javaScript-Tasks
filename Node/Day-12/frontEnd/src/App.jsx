import { useState , useEffect} from 'react'
import axios from 'axios'


function App() {

  const [products, setProducts] = useState([])
  const [productname, setProductname] = useState("")
  const [price, setPrice] = useState("")
  const [category, setCategory] = useState("")
  const [stock, setStock] = useState("")
  const [rating, setRating] = useState("")
  const [editId, setEditId] = useState(null)

  const getProducts = async () => {
  try {
    const res = await axios.get("http://localhost:5000/api/products/getdata")
    setProducts(res.data.datas)
  } catch (error) {
    console.log(error)
  }
}

useEffect(() => {
  getProducts()
}, [])

  const addProducts = async () => {
  try {
    const res = await axios.post("http://localhost:5000/api/products/add", {
      productname,
      price,
      category,
      stock,
      rating
    })

    alert(res.data.msg)

    setProductname("")
    setPrice("")
    setCategory("")
    setStock("")
    setRating("")

  } catch (error) {
    console.log(error)
  }
}

const updateProducts = async () => {
  try {
    const res = await axios.put(`http://localhost:5000/api/products/update/${editId}`, {
      productname,
      price,
      category,
      stock,
      rating
    })

    alert(res.data.msg)

    setProductname("")
    setPrice("")
    setCategory("")
    setStock("")
    setRating("")
    setEditId(null)

    getProducts()

  } catch (error) {
    console.log(error)
  }
}

const editProducts = (data) => {
    setEditId(data._id)
    setProductname(data.productname)
    setPrice(data.price)
    setCategory(data.category)
    setStock(data.stock)
    setRating(data.rating)
  }

const deleteProducts = async (id) => {
  try {
    const res = await axios.delete(`http://localhost:5000/api/products/delete/${id}`)

    alert(res.data.msg)
    getProducts()

  } catch (error) {
    console.log(error)
  }
}

  return (
    <div className="min-h-screen bg-gray-100 p-10">

      <h1 className="text-3xl font-bold text-center mb-8">
        Product Management
      </h1>

      <div className="max-w-lg mx-auto bg-white p-6 rounded-lg shadow">

        <input
          type="text"
          placeholder="Product Name"
          className="w-full border p-2 mb-3 rounded"
          value={productname}
          onChange={(e) => setProductname(e.target.value)}
        />

        <input
          type="number"
          placeholder="Price"
          className="w-full border p-2 mb-3 rounded"
          value={price}
          onChange={(e) => setPrice(e.target.value)}
        />

        <input
          type="text"
          placeholder="Category"
          className="w-full border p-2 mb-3 rounded"
          value={category}
          onChange={(e) => setCategory(e.target.value)}
        />

        <input
          type="number"
          placeholder="Stock"
          className="w-full border p-2 mb-3 rounded"
          value={stock}
          onChange={(e) => setStock(e.target.value)}
        />

        <input
          type="number"
          placeholder="Rating"
          className="w-full border p-2 mb-4 rounded"
          value={rating}
          onChange={(e) => setRating(e.target.value)}
        />

        <button onClick={editId ? updateProducts : addProducts}
          className="w-full bg-black text-white p-2 rounded" >
          {editId ? "Update Product" : "Add Product"}
        </button>

        <div className="max-w-4xl mx-auto mt-8 grid grid-cols-1 md:grid-cols-2 gap-4">

  {products.map((data) => (
    <div key={data._id} className="bg-white p-5 rounded-lg shadow">

      <h2 className="text-xl font-bold">{data.productname}</h2>

      <p>Price: {data.price}</p>
      <p>Category: {data.category}</p>
      <p>Stock: {data.stock}</p>
      <p>Rating: {data.rating}</p>

      <div className="flex gap-3 mt-4">

        <button
          onClick={() => editProducts(data)}
          className="bg-blue-500 text-white px-4 py-2 rounded"
        >
          Edit
        </button>

        <button
          onClick={() => deleteProducts(data._id)}
          className="bg-red-500 text-white px-4 py-2 rounded"
        >
          Delete
        </button>

      </div>

    </div>
  ))}

</div>

      </div>

    </div>
  )
}

export default App