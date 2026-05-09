import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { useLocalSearchParams } from 'expo-router'
import { useState, useEffect } from 'react'
import useBooks from '../../../hooks/useBooks'
import { Ionicons } from '@expo/vector-icons'
import { Colors } from '../../../constants/Colors'

import Spacer from '../../../components/Spacer'
import ThemedText from '../../../components/ThemedText'
import ThemedView from '../../../components/ThemedView'
import ThemedCard from '../../../components/ThemedCard'
import ThemedButton from '../../../components/ThemedButton'
import { useRouter } from 'expo-router'

const BookDetails = () => {
  const { id } = useLocalSearchParams()
  const { fetchBookById, deleteBook } = useBooks()
  const [book, setBook] = useState(null)
  const router = useRouter()

    const handleDelete = async () => {  
        try {
            await deleteBook(id)
            setBook(null) // Clear the book details after deletion
            // Optionally, navigate back to the books list after deletion
            router.push('/books')
        } catch (error) {
            console.error("Error deleting book:", error)
        }
    }

  useEffect(() => {
    const fetchBook = async () => {
      const bookData = await fetchBookById(id)
      setBook(bookData)
    }

    if (id) {
      fetchBook()
    }
  }, [id])

  if (!book) {
    return (
        <ThemedView safe={true} style={styles.container}>
            <ThemedText>Loading book details...</ThemedText>
        </ThemedView>
    )
  }

  return (
    <ThemedView safe={true} style={styles.container}>
        <Spacer/>
        <ThemedCard style={styles.card}>
            <ThemedText style={styles.title}>{book?.title}</ThemedText>
            <ThemedText>Written by: {book?.author}</ThemedText>
            <Spacer/>

            <ThemedText title={true}>
                Book Description:
            </ThemedText>
            <Spacer height={10}/>

            <ThemedText>{book?.description}</ThemedText>
            <Spacer/>    
        </ThemedCard>

        <ThemedButton style={styles.delete} onPress={handleDelete}>
            <Text style={{color: 'white', textAlign: 'center', fontWeight: 'bold'}}>
                Delete Book
            </Text>
        </ThemedButton>
    </ThemedView>
  )
}

export default BookDetails

const styles = StyleSheet.create({
    container: {
        flex: 1,
        alignItems: 'stretch'   
    },
    title: {
        fontWeight: 'bold', 
        marginVertical: 10,
        fontSize: 22
    },
    card: {
        margin: 20,
        borderRadius: 12,
        padding: 20,
    },
    delete: {
        backgroundColor: Colors.warning,
        marginHorizontal: 20,   
        padding: 15,
        borderRadius: 8,
    }
})