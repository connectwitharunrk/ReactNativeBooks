import { StyleSheet, FlatList, Pressable } from 'react-native'

import Spacer from '../../components/Spacer'
import ThemedText from '../../components/ThemedText'
import ThemedView from '../../components/ThemedView'
import ThemedCard from '../../components/ThemedCard'

import { Colors } from '../../constants/Colors'
import useBooks from '../../hooks/useBooks'
import { useRouter } from 'expo-router'
import { useState } from 'react'  
  
const Books = () => {
  const { books } = useBooks()
  const router = useRouter()

  return (
    <ThemedView style={styles.container} safe={true}>
        
        <Spacer/>
        <ThemedText title={true} style={styles.heading}>
            Your Books
        </ThemedText>
        
        <Spacer/>

        <FlatList
            data={books}
            keyExtractor={(item) => item.$id}
            renderItem={({ item }) => (
                <Pressable onPress={() => router.push(`/books/${item.$id}`)}>
                    <ThemedCard style={styles.card}>
                        <ThemedText style={styles.title}>{item.title}</ThemedText>
                        <ThemedText style={styles.author}>
                            Written by {item.author}
                        </ThemedText>
                    </ThemedCard>
                </Pressable>
            )}
            contentContainerStyle={styles.list}
            ListEmptyComponent={
                <ThemedText style={styles.emptyText}>
                    No books added yet. Start by adding a new book!
                </ThemedText>
            }
        />
    </ThemedView>
  )
}

export default Books

const styles = StyleSheet.create({
    container: {
        flex: 1,
        alignItems: 'stretch'
    },
    heading: {
        fontWeight: 'bold',
        textAlign: 'center',
        fontSize: 18,
    },
    list: {
        marginTop: 40,
    },
    card: {
        width: '90%',
        marginVertical: 10,
        marginHorizontal: "5%",
        padding: 10,
        paddingLeft: 14,
        borderLeftColor: Colors.primary,
        borderLeftWidth: 4,
    },
    title: {
        fontSize: 20,
        fontWeight: 'bold',
        marginBottom: 10
    },
    emptyText: {
        fontSize: 16,   
        textAlign: 'center',
        marginTop: 40,
    },
})