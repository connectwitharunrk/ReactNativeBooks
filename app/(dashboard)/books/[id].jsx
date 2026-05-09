import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { useLocalSearchParams } from 'expo-router'

import Spacer from '../../../components/Spacer'
import ThemedText from '../../../components/ThemedText'
import ThemedView from '../../../components/ThemedView'
import ThemedCard from '../../../components/ThemedCard'
import ThemedButton from '../../../components/ThemedButton'

const BookDetails = () => {
  const { id } = useLocalSearchParams()

  return (
    <ThemedView safe={true} style={styles.container}>
        <Spacer/>
        <ThemedText title={true} style={styles.heading}>
            Book Details -  {id}
        </ThemedText>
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
    heading: {
        fontWeight: 'bold', 
        textAlign: 'center',
        fontSize: 18
    }
})