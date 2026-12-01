import { useEffect, useState } from "react"

const SearchProduct = () => {

    const [showData, setShowData] = useState([])
    const [search, setSearch] = useState ("")
    const [category, setCategory] = useState("")
    const [sort, setSort] = useState("")

    let searchProduct = [...showData]

    const fetchProduct = async () => {
        try{
            const fetchData = await fetch("https://dummyjson.com/products")
            const getData = await fetchData.json()
            setShowData(getData.products)
        }
        catch (error) {
            console.log(error)
       }
    }
    const handleChange = (e) => {
        setSearch(e.target.value)     
    }

    if(search){
            searchProduct = searchProduct.filter((e) => e.title.toLowerCase().includes(search.toLowerCase()))
        }
    
    const RemoveDuplicate = [...new Set(showData.map((e) => e.category))]

    const handleSelect = (e) => {
        setCategory(e.target.value)
    } 

    if(category)
        searchProduct = searchProduct.filter((e) => e.category === category)

    useEffect(() => {
        fetchProduct()
    }, [])

    const handleSort = (e) => {
        setSort(e.target.value)
    }
        if(sort === "high") {
            searchProduct = searchProduct.sort((a,b) => b.price - a.price)
        }

        if(sort === "low") {
            searchProduct =searchProduct.sort((a,b) => a.price - b.price)
        }

        const handleTotal = () => {
            const total = searchProduct.reduce((total, e) => {
                return total + e.price
            }, 0)

            alert(`The total price is ${total}`)
        }

  return (
    <div className="bg-[#F4F1EA] min-h-screen">
        <div className="flex justify-center items-center fixed w-full shadow-md bg-[#352B25]">
            <input type="text" placeholder="Search for products" className="border m-5 w-100 h-12 text-center rounded-xl bg-[#F4F1EA] " onChange={handleChange}/>
            <select className="border w-30 h-12 bg-[#F4F1EA] rounded-2xl text-center " onChange={handleSelect}>
                <option>Select one</option>
                {RemoveDuplicate.map((e) => (<option value={e}>{e}</option>))}
            </select>
            <select className="ml-5 bg-[#F4F1EA] w-35 h-12 rounded-2xl ] text-center" onClick={handleSort}>
                <option value="">Select one </option>
                <option value="high">High to Low</option>
                <option value="low" >Low to high</option>
            </select>
            <button className="bg-[#F4F1EA] ml-5 w-40 h-12 rounded-2xl" onClick={handleTotal}>Calculate total</button>
        </div>
        <div className="flex flex-wrap gap-20 justify-center items-center pt-30 pb-20">
            {searchProduct.length === 0 ? ("No datas found") : (searchProduct.map((e,i) => (
                <div className="bg-white hover:shadow-2xl transition-all duration-300 shadow-md w-100 h-120 text-center p-12 rounded-2xl" key={e.id}>
                    <img src={e.thumbnail} alt={e.title} className="w-50 h-50 object-contain mx-auto mb-5"/>
                    <h3 className="text-[#352B25] font-bold">{e.title}</h3>
                    <p className="uppercase rounded-md m-2 text-[#A67C52] p-1">{e.category}</p>
                    <p className="font-bold text-[#A67C52]"> ${e.price}</p>    
                    <button className="bg-[#352B25] mt-5 w-40 h-10 font-bold text-[#C6A46A] rounded-xl">Add to cart</button>
                </div>
        )))}
        </div>
    </div>
  )
}

export default SearchProduct