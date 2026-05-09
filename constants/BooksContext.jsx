import { createContext, useState } from "react"

export const BooksContext = createContext()

const DATABASE_ID = '69fecf2d001085094d5e'
const COLLECTION_ID = 'books'

export function BooksProvider({ children }) {   
    const [books, setBooks] = useState([])


    async function fetchBooks() {
        // Fetch books from Appwrite and update the state
        // Example:
        // const response = await databases.listDocuments('your-database-id', 'your-collection-id')
        // setBooks(response.documents)
        try {
            const response = await databases.listDocuments('your-database-id', 'your-collection-id')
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
            const response = await databases.getDocument('your-database-id', 'your-collection-id', bookId)
            return response
        } catch (error) {
            console.error("Error fetching book by ID:", error)
            return null
        }
    }

    async function createBook(bookData) {
        // Create a new book in Appwrite
        // Example:
        // const response = await databases.createDocument('your-database-id', 'your-collection-id', bookData)
        try {
            const response = await databases.createDocument('your-database-id', 'your-collection-id', bookData)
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
            await databases.deleteDocument('your-database-id', 'your-collection-id', bookId)
            setBooks(prevBooks => prevBooks.filter(book => book.$id !== bookId))
        } catch (error) {
            console.error("Error deleting book:", error)
        }       
    }

    return (
        <BooksContext.Provider 
            value={{ 
                books, 
                setBooks, 
                fetchBooks, 
                fetchBookById, 
                createBook, 
                updateBook, 
                deleteBook
            }}>
            {children}
        </BooksContext.Provider>
    )
}