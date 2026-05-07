import { createContext } from "react"
import { useState } from "react"

const UserContext = createContext()
export default UserContext

export function UserProvider({ children }) {
    const [user, setUser] = useState(null)
    
    async function login(username, password) {
           
    }
    
    async function register(username, password) {
           
    }

    function logout() {
        setUser(null)
    }
    return(
        <UserContext.Provider value={{ user, login, register, logout }}>
            {children}
        </UserContext.Provider> 
    )
}