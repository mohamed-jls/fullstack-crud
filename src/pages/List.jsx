import axios from "axios"
import { useEffect, useState } from "react"
import UserCard from "../components/UserCard"
import { Link } from "react-router"

const List = () => {

    const [users, setUsers] = useState([])
    const [err, setErr] = useState('')

    useEffect(() => {
        axios.get('http://localhost:3001/users')
            .then(res => setUsers(res.data))
            .catch(err => setErr('error fetching users'))
    }, [])

    return (

        <div className="flex flex-col gap-2 p-8">
            <Link className="text-center text-lg text-blue-600 hover:underline" to={'/form '}>create new user →</Link>
            {users.map(u => <UserCard user={u} key={u.id} />)}
        </div>

    )
}

export default List