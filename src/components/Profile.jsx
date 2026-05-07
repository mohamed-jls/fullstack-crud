import React from 'react'
import { Link } from 'react-router'
import { useAuth } from '../utils/AuthProvider'

const Profile = () => {

    const [user, setUser] = useAuth()

    return (
        <div className='absolute top-2 right-2 flex flex-col gap-1 items-center'>
            {user
                ? <>
                    <span className='text-3xl'>👨‍🦰</span>
                    <span>{user.username}</span>
                    <button onClick={()=>setUser(null)}>logout</button>
                </>
                :<Link className='text-blue-700 hover:underline' to='login'>login</Link>
            }
        </div>
    )
}

export default Profile