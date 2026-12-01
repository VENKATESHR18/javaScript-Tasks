import { useState } from "react"

const Objects = () => {
  const [datas, setDatas] = useState({Course:"Mern", Price: 39999, Skills: ["Html", "css", "javaScript", "React", "Node"]})

  const handleAdd = () => {
    setDatas({...datas, Offer: 35999})
  }

  const handleUpdate = () => {
    setDatas({...datas, Price: 99999})
  }

  const handleDelete = () => {
    setDatas({...datas, Price: " "})
  }

  return (
    <div className="flex flex-col justify-center items-center">
    <div className="flex flex-col text-center bg-gray-200 w-90 rounded-2xl h-90 p-6">
      <h2 className="font-bold mb-2">Course Details</h2>
      <h3 className="font-bold mb-2">{datas.Course}</h3>
      <h3 className="font-bold mb-2">{datas.Price}</h3>
      <h3 className="font-bold mb-2">{datas.Offer}</h3>
      <p>{datas.Skills.map((e) => (
        <div className=" mt-2 flex justify-center items-center" key={e}>{e}</div>
      ))}</p>
    </div>
      <div className="flex gap-10 mt-5 font-bold">
          <button className="bg-blue-400 w-20 h-10 text-white rounded-xl text-center p-2" onClick={handleAdd}>Add</button>
          <buuton className="bg-blue-400 w-20 h-10 text-white rounded-xl text-center p-2" onClick={handleUpdate}>Update</buuton>
          <button className="bg-blue-400 w-20 h-10 text-white rounded-xl text-center p-2" onClick={handleDelete}>Delete</button>
      </div>
    </div>
  )
}

export default Objects