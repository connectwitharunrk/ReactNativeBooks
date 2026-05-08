import { createContext, useState } from "react"
import { account } from "../lib/appwrite"
import { ID } from "react-native-appwrite"
import { get } from "react-native/Libraries/TurboModule/TurboModuleRegistry"
import { useEffect } from "react"
export const UserContext = createContext()

export function UserProvider({ children }) {
    const [user, setUser] = useState(null)
    const [authChecked, setAuthChecked] = useState(false)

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

    async function getInitialUserValue() {
        try {
            const response = await account.get()
            setUser(response)
        } catch (error) {
            console.log('No active session found:', error)
            setUser(null)
        } finally {
            console.log('Initial user value set to:', user)
            setAuthChecked(true)
        }
    }

    useEffect(() => {
        getInitialUserValue()
    }, [])

    return(
        <UserContext.Provider value={{ user, login, register, logout, authChecked }}>
            {children}
        </UserContext.Provider> 
    )
}