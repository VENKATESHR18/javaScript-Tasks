import { useState } from "react"

const Array = () => {

    const [arr, setArr] = useState(["Html", "Css", "JavaScript", "React", "Node", "Nextjs" ])
    let copy = [...arr]
    const handleUpdate = (uid) => {
        setArr(copy.map((e, i) => i === uid ? "Mern" : e))
    }

    const handleDelete = (did) => {
        const deleteData = (copy.filter((e, i)=> i !== did))
        setArr(deleteData)
    }

    const handleAdd = () => {
        copy.push("Aws")
        setArr(copy)
    }

  return (
    <div>
    <div className="flex flex-wrap justify-center items-center" >
        {arr.map((e,i) => (
            <div key={i} className="mr-5 mt-10 bg-gray-200 w-50 h-45 rounded-xl p-7 text-center font-bold"> 
                <h3>{e}</h3>
                <button onClick={() => handleUpdate(i)} className="bg-blue-400 mt-5 w-30 text-white rounded-xl h-8">Update</button>
                <button onClick={() => handleDelete(i)} className="bg-blue-400 text-white mt-3 h-8 w-30 rounded-xl">Delete</button>
            </div>
        ))}
    </div>
        <div className="flex justify-center items center mt-10">
            <button onClick={handleAdd} className="bg-blue-400 w-40 h-10 rounded-xl font-bold text-white">Click to Add</button>
        </div>
        
    </div>
  )

}
export default Array