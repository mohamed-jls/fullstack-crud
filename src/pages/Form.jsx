import axios from "axios"
import { useEffect, useRef, useState } from "react"
import { useNavigate, Link, useParams } from "react-router"

const Form = () => {

    const nameRef = useRef()
    const emailRef = useRef()
    const postRef = useRef()

    const { id } = useParams()

    const [err, setErr] = useState('')

    const nav = useNavigate()

    useEffect(() => {
        axios.get(`http://localhost:3001/users/${id}`)
            .then(res => {
                nameRef.current.value = res.data.name
                emailRef.current.value = res.data.email
                postRef.current.value = res.data.post
            })
    }, [id])

    const handleAdd = (e) => {
        e.preventDefault()
        if (!nameRef.current.value || !emailRef.current.value || !postRef.current.value) {
            return setErr('missing values')
        } else {
            setErr('')
        }

        const newUser = {
            name: nameRef.current.value,
            email: emailRef.current.value,
            post: postRef.current.value,
            date: (new Date()).toLocaleString()
        }

        axios.post('http://localhost:3001/users', newUser)
            .then(res => nav('/'))
            .catch(err => setErr('error creating user'))
    }
    const handleEdit = (e) => {
        e.preventDefault()
        if (!nameRef.current.value || !emailRef.current.value || !postRef.current.value) {
            return setErr('missing values')
        } else {
            setErr('')
        }

        const updatedUser = {
            name: nameRef.current.value,
            email: emailRef.current.value,
            post: postRef.current.value,
            date: (new Date()).toLocaleString()
        }

        axios.put(`http://localhost:3001/users/${id}`, updatedUser)
            .then(res => nav('/'))
            .catch(err => setErr('error updating user'))
    }

    const handleSubmit = id ? handleEdit : handleAdd


    return (
        <div className="flex justify-center items-center bg-gray-100 h-screen relative">
            <Link className="text-center absolute top-2 left-2 text-blue-600 hover:underline" to={'/ '}>← return to list</Link>
            <form className="flex flex-col gap-3 p-8 rounded-xl bg-white shadow-2xl text-xl w-sm">
                <input ref={nameRef} type="text" placeholder="name" className="px-2 py-1 rounded-lg bg-gray-50 border border-gray-500" />
                <input ref={emailRef} type="email" placeholder="email" className="px-2 py-1 rounded-lg bg-gray-50 border border-gray-500" />
                <select ref={postRef} className="px-2 py-1 rounded-lg bg-gray-50 border border-gray-500">
                    <option value="">select a post</option>
                    <option value="rh">rh</option>
                    <option value="dev">dev</option>
                    <option value="qa">qa</option>
                    <option value="devops">devops</option>
                    <option value="sm">sm</option>
                    <option value="po">po</option>
                </select>
                {err && <p className="px-2 py-1 rounded-lg bg-red-200 border text-red-600 border-red-600">{err}</p>}
                <input onClick={handleSubmit} type="submit" value={id ? 'edit employee' : 'add employee'} className="px-2 py-1 rounded-lg bg-gray-500 text-white border border-gray-500" />
            </form>
        </div>
    )
}

export default Form