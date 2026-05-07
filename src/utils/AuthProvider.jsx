import { createContext, useContext, useState, useEffect } from "react"


const authContext = createContext()

const AuthProvider = ({children}) => {

    const [user, setUser] = useState(() => {
        const savedUser = localStorage.getItem('user')
        return savedUser ? JSON.parse(savedUser) : null
    })

    useEffect(()=>{
        localStorage.setItem('user' , JSON.stringify(user))
    }, [user])


    return (
        <authContext.Provider value={[user, setUser]}>
            {children}
        </authContext.Provider>
    )
}

export const useAuth = () => {
    const context = useContext(authContext)
    if (!context) throw new Error('useAuth must be used within AuthProvider')
    return context
}

export default AuthProvider