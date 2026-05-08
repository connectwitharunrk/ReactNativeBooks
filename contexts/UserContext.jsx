import { createContext, useState } from "react"
import { account } from "../lib/appwrite"
import { ID } from "react-native-appwrite"

export const UserContext = createContext()

export function UserProvider({ children }) {
    const [user, setUser] = useState(null)
    
    async function login(username, password) {
        try {
            await account.createEmailPasswordSession(username, password)
            const response = await account.get()
            setUser(response)
        } catch (error) {
            console.error('Login error:', error)
            throw Error(error.message)
        }
    }
    
    async function register(username, password) {
        try {
            await account.create(ID.unique(), username, password)
            await login(username, password) // Automatically log in after registration
        } catch (error) {
            console.error('Registration error:', error)
            throw Error(error.message)
        }
    }

    async function logout() {
        await account.deleteSession('current')
        setUser(null)
    }
    return(
        <UserContext.Provider value={{ user, login, register, logout }}>
            {children}
        </UserContext.Provider> 
    )
}