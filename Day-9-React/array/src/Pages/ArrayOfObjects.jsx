import { useState } from "react"

const ArrayOfObjects = () => {

    const [arrObj, setArrObj] = useState([
        {Name: "Virat", Department: "It", Salary: 45000},
        {Name: "Rohit", Department: "Hr", Salary: 50000},
        {Name: "Samson", Department: "Sales", Salary: 35000}
    ])

    const copy = [...arrObj]

    const handleUpdate = (eid) => {
        const updatedData = [...arrObj].map((e, i) => i === eid ?{...e, Salary: 100000}:e)
        setArrObj(updatedData)
    }

    const handleDelete = (did) => {
        const deleteData = copy.filter((e,i) => i !== did)
        setArrObj(deleteData)
    }

    const handleAdd = () => {
        const updated = {Name: "Rahul", Department: "It", Salary: 40000}
        copy.push(updated)
        setArrObj(copy)
    }

  return (
    <div className="flex flex-col justify-center items-center font-bold">
    <div className="flex flex-wrap gap-20 ml-10">
        {arrObj.map((e, i) => (
            <div className="bg-gray-200 w-60 h-55 text-center p-5 rounded-xl" key={i}>
                <h3>{e.Name}</h3>
                <p>{e.Department}</p>
                <p>{e.Salary}</p>
                <button className="bg-blue-400 mt-5 mr-5 ml-5 rounded-xl w-20 h-10 text-white" onClick={() => handleUpdate(i)}>Update</button>
                <button className="bg-blue-400 mt-2 mr-5 ml-5 rounded-xl w-20 h-10 text-white" onClick={() => handleDelete(i)}>Delete</button>
            </div>
        ))}
       
    </div>
        <button onClick={handleAdd} className="bg-blue-400 mt-10 mr-5 ml-5 rounded-xl w-30 h-10 text-white">Add Data</button>
    </div>
  )
}

export default ArrayOfObjects