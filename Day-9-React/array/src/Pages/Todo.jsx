
const Todo = () => {
  return (
    <div className="flex flex-col justify-center items-center">
        <input className="border rounded-md h-10 w-70" type="text"/>
        <button className="mt-5 bg-blue-400 text-white h-10 w-30 rounded-xl font-bold">Add task</button>
    </div>
  )
}

export default Todo