import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { useLocalSearchParams } from 'expo-router'
import { useState, useEffect } from 'react'
import { useBooks } from '../../../hooks/useBooks'
import { Ionicons } from '@expo/vector-icons'
import { Colors } from '../../../constants/Colors'

import Spacer from '../../../components/Spacer'
import ThemedText from '../../../components/ThemedText'
import ThemedView from '../../../components/ThemedView'
import ThemedCard from '../../../components/ThemedCard'
import ThemedButton from '../../../components/ThemedButton'

const BookDetails = () => {
  const { id } = useLocalSearchParams()
  const { fetchBookById } = useBooks()
  const [book, setBook] = useState(null)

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
        <ThemedText style={styles.title}>{book?.title}</ThemedText>
        <ThemedText>Written by: {book?.author}</ThemedText>
        <Spacer/>

        <ThemedText style={styles.description}>{book?.description}</ThemedText>
        <Spacer/>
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
        textAlign: 'center',
        fontSize: 18
    },
    description: {
        fontSize: 16,
        lineHeight: 22
    }   
})