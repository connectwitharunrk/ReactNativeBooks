import { Keyboard, StyleSheet, TouchableWithoutFeedback } from 'react-native'

import Spacer from '../../components/Spacer'
import ThemedText from '../../components/ThemedText'
import ThemedView from '../../components/ThemedView'
import ThemedTextInput from '../../components/ThemedTextInput'
import ThemedButton from '../../components/ThemedButton'

import useBooks from '../../hooks/useBooks'
import { useRouter } from 'expo-router'
import { useState } from 'react'    

const Create = () => {
    const [title, setTitle] = useState('')
    const [author, setAuthor] = useState('')
    const [description, setDescription] = useState('')
    const [loading, setLoading] = useState(false)

    const { createBook } = useBooks()
    const router = useRouter()

    const handleSubmit = async () => {
        if (!title || !author) {
            alert('Please fill in both title and author')
            return
        }
        setLoading(true)
        try {
            await createBook({ title, author, description })

            setTitle('')
            setAuthor('')
            setDescription('')

            router.replace('/books')
        } catch (error) {
            console.error("Error creating book:", error)
            alert('Failed to add book. Please try again.')
        } finally {
            setLoading(false)
        }
    }

  return (
    <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
        <ThemedView style={styles.container}>
            <ThemedText title={true} style={styles.heading}>
                Add a New Book
            </ThemedText>
            <Spacer/>
            <ThemedTextInput
                placeholder="Title"
                value={title}   
                onChangeText={setTitle}
                style={styles.input}
            />
            <Spacer/>
            <ThemedTextInput
                placeholder="Author"
                value={author}
                onChangeText={setAuthor}
                style={styles.input}
            />
            <Spacer/>
            <ThemedTextInput
                placeholder="Description"
                value={description}
                onChangeText={setDescription}
                style={styles.multiline}
                multiline={true}
            />
            <Spacer/>
            <ThemedButton onPress={handleSubmit} disabled={loading}>
                <ThemedText style={{ color: 'white' }}>
                    { loading ? 'Adding...' : 'Add Book' }
                </ThemedText>
            </ThemedButton>
        </ThemedView>
    </TouchableWithoutFeedback>
  )
}

export default Create

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center'
    },
    heading: {
        fontWeight: 'bold',
        textAlign: 'center',
        fontSize: 18,
    },
    input: {
        padding: 20,
        borderRadius: 6,
        minHeight: 100,
        alignSelf: 'stretch',
        marginHorizontal: 40
    },
    multiline: {
        padding: 20,
        borderRadius: 6,
        minHeight: 100,
        alignSelf: 'stretch',
        marginHorizontal: 40
    }
})