import { Link } from "react-router-dom"

const Navbar = () => {
  return (
    <div className="flex justify-center bg-blue-400 p-4 font-bold text-amber-50 mb-10">
        <nav className="flex gap-40">
            <Link to="/">Array</Link>
            <Link to="/Objects">Objects</Link>
            <Link to="/arrayOfObjects">ArrayOfObjects</Link>
            <Link to="/todo">Todo</Link>
        </nav>
    </div>
  )
}

export default Navbar