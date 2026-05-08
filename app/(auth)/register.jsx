import { StyleSheet, Text, TouchableWithoutFeedback, Keyboard } from 'react-native'

import { Link } from 'expo-router'
import ThemedView from '../../components/ThemedView'
import ThemedText from '../../components/ThemedText'
import ThemedButton from '../../components/ThemedButton'
import Spacer from '../../components/Spacer'
import ThemedTextInput from '../../components/ThemedTextInput'
import { useState } from 'react'
import { Colors } from '../../constants/Colors'
import useUser from '../../hooks/useUser'

const Register = () => {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState(null)

  const { register } = useUser()

  const handleSubmit = async () => {    
    // Handle registration logic here
    Keyboard.dismiss()
    setError(null) // Clear previous errors
    try {
        await register(email, password)
    } catch (error) {
        setError(error.message) // Display error message to the user
    }
  }

  return (
    <TouchableWithoutFeedback onPress={Keyboard.dismiss}>     
    <ThemedView style={styles.container}>

        <Spacer/>
        <ThemedText title={true} style={styles.title}>
            Register for an Account
        </ThemedText>

        <ThemedTextInput
            style={{ width: '80%', marginBottom: 20 }}
            placeholder="Email"
            keyboardType="email-address"
            value={email}
            onChangeText={setEmail}
        />
        <ThemedTextInput
            style={{ width: '80%', marginBottom: 20 }}   
            placeholder="Password"
            value={password}
            onChangeText={setPassword}
            secureTextEntry
        />

        <ThemedButton onPress={handleSubmit}>
            <Text style={ {textAlign: 'center', color: 'white'} }>
                Register
            </Text>
        </ThemedButton>

        <Spacer/>
        {error && <Text style={styles.error}>{error}</Text>}

        <Spacer height={100}/>
        <Link href="/login">
            <ThemedText style={ {textAlign: 'center'} }>
                Already have an account? Login
            </ThemedText>
        </Link>
    </ThemedView>    
    </TouchableWithoutFeedback>
  )
}

export default Register

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',   
        alignItems: 'center'
    },
    title: {
        textAlign: 'center',
        fontSize: 18,
        marginBottom: 30,
    },
    error: {
        color: Colors.warning,
        padding: 10,
        backgroundColor: '#f5c1c8',
        borderColor: Colors.warning,
        borderWidth: 1,
        borderRadius: 5,
        marginHorizontal: 10,
    }
})