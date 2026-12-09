
import { useEffect, useMemo, useState } from "react"

const App = () => {

    const [showData, setShowData] = useState([])
    const [search, setSearch] = useState("")
    const [category, setCategory] = useState("")
    const [sort, setSort] = useState("")
    const [theme, setTheme] = useState(true)

    const fetchProduct = async () => {
        try {
            const fetchData = await fetch("https://dummyjson.com/products")
            const getData = await fetchData.json()
            setShowData(getData.products)
        }
        catch (error) {
            console.log(error)
        }
    }

    useEffect(() => {
        fetchProduct()
    }, [])

    const searchProduct = useMemo(() => {

        let data = [...showData]

        if (search) {
            data = data.filter((e) =>
                e.title.toLowerCase().includes(search.toLowerCase())
            )
        }

        if (category) {
            data = data.filter((e) => e.category === category)
        }

        if (sort === "high") {
            data.sort((a, b) => b.price - a.price)
        }

        if (sort === "low") {
            data.sort((a, b) => a.price - b.price)
        }

        return data

    }, [showData, search, category, sort])

    const RemoveDuplicate = useMemo(() => {
        return [...new Set(showData.map((e) => e.category))]
    }, [showData])

    const handleChange = (e) => {
        setSearch(e.target.value)
    }

    const handleSelect = (e) => {
        setCategory(e.target.value)
    }

    const handleSort = (e) => {
        setSort(e.target.value)
    }

    const handleTheme = () => {
        setTheme(!theme)
    }

    const handleTotal = () => {

        const total = searchProduct.reduce((total, e) => {
            return total + e.price
        }, 0)

        alert(`The total price is ${total.toFixed(2)}`)

    }

    return (

        <div className={theme ? "bg-[#352B25] min-h-screen" : "bg-[#F4F1EA] min-h-screen"}>

            <div className={`flex justify-center items-center fixed w-full shadow-md
                ${theme ? "bg-black" : "bg-[#352B25]"}`}>

                <input
                    type="text"
                    placeholder="Search for products"
                    className="border m-5 w-100 h-12 text-center rounded-xl bg-[#F4F1EA]"
                    onChange={handleChange}
                />

                <select
                    className="border w-30 h-12 bg-[#F4F1EA] rounded-2xl text-center"
                    onChange={handleSelect}
                    value={category}
                >
                    <option value="">Select one</option>

                    {RemoveDuplicate.map((e) => (
                        <option value={e} key={e}>{e}</option>
                    ))}

                </select>

                <select
                    className="ml-5 bg-[#F4F1EA] w-35 h-12 rounded-2xl text-center"
                    onChange={handleSort}
                    value={sort}
                >
                    <option value="">Select one</option>
                    <option value="high">High to Low</option>
                    <option value="low">Low to high</option>
                </select>

                <button
                    className="bg-[#F4F1EA] ml-5 w-40 h-12 rounded-2xl"
                    onClick={handleTotal}
                >
                    Calculate total
                </button>

                <button
                    className="bg-[#C6A46A] ml-5 w-30 h-12 rounded-xl"
                    onClick={handleTheme}
                >
                    {theme ? "Light Mode" : "Dark Mode"}
                </button>

            </div>

            <div className="flex flex-wrap gap-20 justify-center items-center pt-30 pb-20">

                {searchProduct.length === 0 ? (

                    <p className={theme ? "text-white" : "text-black"}>
                        No datas found
                    </p>

                ) : (

                    searchProduct.map((e) => (

                        <div
                            className={`hover:shadow-2xl transition-all duration-300
                                shadow-md w-100 h-120 text-center p-12 rounded-2xl
                                ${theme ? "bg-[#59483D] text-white" : "bg-white text-black"}`}
                            key={e.id}
                        >

                            <img
                                src={e.thumbnail}
                                alt={e.title}
                                className="w-50 h-50 object-contain mx-auto mb-5"
                            />

                            <h3 className="font-bold">{e.title}</h3>

                            <p className="uppercase rounded-md m-2 text-[#A67C52] p-1">
                                {e.category}
                            </p>

                            <p className="font-bold text-[#A67C52]">
                                ${e.price}
                            </p>

                            <button className="bg-[#352B25] mt-5 w-40 h-10 font-bold text-[#C6A46A] rounded-xl">
                                Add to cart
                            </button>

                        </div>

                    ))

                )}

            </div>

        </div>

    )

}

export default App;
