import { createContext, useEffect, useState } from "react"
import { databases, client } from "../lib/appwrite"
import { ID, Permission, Query, Role } from "react-native-appwrite"
import useUser from "../hooks/useUser"

export const BooksContext = createContext()

const DATABASE_ID = '69fecf2d001085094d5e'
const COLLECTION_ID = 'books'

export function BooksProvider({ children }) {   
    const [books, setBooks] = useState([])
    const { user } = useUser()

    async function fetchBooks() {
        try {
            const response = await databases.listDocuments(
                DATABASE_ID, 
                COLLECTION_ID,
                [
                    Query.equal('userId', user.$id)
                ]
            )
            console.log("Fetched books:", response.documents)
            setBooks(response.documents)
        } catch (error) {
            console.error("Error fetching books:", error)
        }
    }

    async function fetchBookById(bookId) {
        // Fetch a single book by its ID from Appwrite
        // Example: 
        // const response = await databases.getDocument('your-database-id', 'your-collection-id', bookId)
        try {
            const response = await databases.getDocument(DATABASE_ID, COLLECTION_ID, bookId)
            return response
        } catch (error) {
            console.error("Error fetching book by ID:", error)
            return null
        }
    }

    async function createBook(bookData) {
        try {
            const response = await databases.createDocument(
                DATABASE_ID, 
                COLLECTION_ID,
                ID.unique(), 
                {...bookData, userId: user.$id},
                [
                    Permission.read(Role.user(user.$id)),
                    Permission.update(Role.user(user.$id)),
                    Permission.delete(Role.user(user.$id))
                ]
            )
            // Add the newly created book directly to avoid waiting for real-time event
            setBooks(prevBooks => [...prevBooks, response])
        } catch (error) {
            console.error("Error creating book:", error)
        }
    }

    async function deleteBook(bookId) {
        // Delete a book by its ID from Appwrite
        // Example:     
        // await databases.deleteDocument('your-database-id', 'your-collection-id', bookId)
        try {
            await databases.deleteDocument(DATABASE_ID, COLLECTION_ID, bookId)
            setBooks(prevBooks => prevBooks.filter(book => book.$id !== bookId))
        } catch (error) {
            console.error("Error deleting book:", error)
        }       
    }

    useEffect(() => {
        let unSubscribe
        const channel = `databases.${DATABASE_ID}.collections.${COLLECTION_ID}.documents`

        if (user) { 
            fetchBooks()
            unSubscribe = client.subscribe(channel, (response) => {
                const { events, payload } = response
                console.log("Received real-time event:", events, payload)
                if(events[0].includes('create')) {
                    // Prevent duplicate: only add if not already in the list
                    setBooks(prevBooks => {
                        const exists = prevBooks.some(book => book.$id === payload.$id)
                        if (!exists) {
                            return [...prevBooks, payload]
                        }
                        return prevBooks
                    })
                }
                if(events[0].includes('delete')) {
                    // Remove deleted book from list
                    setBooks(prevBooks => prevBooks.filter(book => book.$id !== payload.$id))
                }
            })     
        } else {
            setBooks([])
        }

        return () => {
            if (unSubscribe) {
                unSubscribe()
            }   
        }
    }, [user])  
    

    return (
        <BooksContext.Provider 
            value={{ 
                books, 
                setBooks, 
                fetchBooks, 
                fetchBookById, 
                createBook,  
                deleteBook
            }}>
            {children}
        </BooksContext.Provider>
    )
}