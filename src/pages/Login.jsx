import React, { useRef } from 'react'
import { Link, useNavigate } from 'react-router'
import { useAuth } from '../utils/AuthProvider'

const Login = () => {

    const unameRef = useRef()
    const pwdRef = useRef()

    const navigate = useNavigate()

    const [, setUser] = useAuth()

    const handleLogin = ()=>{
        const user = {
            username: unameRef.current?.value,
            password: pwdRef.current?.value
        }

        setUser(user)
        navigate('/')
    }


  return (
    <div className='h-screen flex justify-center items-center bg-gray-100'>
        <form className='flex flex-col gap-2 p-6 rounded-lg bg-white shadow-xl text-lg w-sm'>
            <h1 className='text-2xl self-center'>Login</h1>
            <input type="text" placeholder='username' ref={unameRef} className='p-1 rounded-lg border border-gray-500'/>
            <input type="password" placeholder='password' ref={pwdRef} className='p-1 rounded-lg border border-gray-500'/>
            <input onClick={handleLogin} type="submit" value='login' className='p-1 rounded-lg border border-gray-500'/>
            <span className=''>don't have an account ? <Link className='text-blue-600 hover:underline' to='/register'>register now</Link></span>
        </form>
    </div>
  )
}

export default Login