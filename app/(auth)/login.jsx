import { 
    StyleSheet, 
    Pressable, 
    Text, 
    TextInput, 
    TouchableWithoutFeedback, 
    Keyboard
 } from 'react-native'
import { Colors } from '../../constants/Colors'
import { Link } from 'expo-router'

import ThemedView from '../../components/ThemedView'
import ThemedText from '../../components/ThemedText'
import Spacer from '../../components/Spacer'
import ThemedButton from '../../components/ThemedButton'
import ThemedTextInput from '../../components/ThemedTextInput'
import { Activity, useState } from 'react'
import useUser from '../../hooks/useUser'

const Login = () => {

    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [error, setError] = useState(null)

    const { login } = useUser()

    const handleSubmit = async () => {    
        // Handle login logic here
        Keyboard.dismiss()
        setError(null) // Clear previous errors
        try {
            await login(email, password)  
        } catch (error) {
            console.error('Login error:', error)
            setError(error.message) // Display error message to the user
        }
    }
  return (
    <TouchableWithoutFeedback onPress={Keyboard.dismiss}>       
    <ThemedView style={styles.container}>

        <Spacer/>
        <ThemedText title={true} style={styles.title}>
            Login to Your Account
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
                Login
            </Text>
        </ThemedButton>

        <Spacer/>
        {error && <Text style={styles.error}>{error}</Text>}
        <Spacer height={100}/>
        <Link href="/register">
            <ThemedText style={ {textAlign: 'center'} }>
                Register instead
            </ThemedText>
        </Link>
    </ThemedView>    
    </TouchableWithoutFeedback>
  )
}

export default Login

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
    btn: {
        backgroundColor: Colors.primary,
        padding: 15,
        borderRadius: 5,
    },
    pressed: {
        opacity: 0.8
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