import axios from "axios"
import { Link } from "react-router"

const UserCard = ({user}) => {

  const deleteUser = ()=>{
    axios.delete(`http://localhost:3001/users/${user.id}`)
  }

  return (
    <div className="flex gap-2 border border-gray-400 rounded items-centerp-1">
        <p className="w-xs">{user.name}</p>
        <p className="w-xs">{user.email}</p>
        <p className="w-xs">{user.post}</p>
        <p className="w-xs">{user.date}</p>
        <div className="w-xs flex gap-2">
            <Link to={`/edit/${user.id}`} className="p-1 rounded-2xl bg-blue-600"><i className="fa-solid fa-pen text-lg text-white"></i></Link>
            <div onClick={deleteUser} className="p-1 rounded-2xl bg-red-600"><i className="fa-solid fa-trash text-lg text-white bg-red-600"></i></div>
        </div>
    </div>
  )
}

export default UserCard