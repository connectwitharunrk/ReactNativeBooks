import { StyleSheet, Pressable, Text } from 'react-native'
import { Colors } from '../../constants/Colors'
import { Link } from 'expo-router'

import ThemedView from '../../components/ThemedView'
import ThemedText from '../../components/ThemedText'
import Spacer from '../../components/Spacer'
import ThemedButton from '../../components/ThemedButton'

const Login = () => {

    const handleSubmit = () => {    
        // Handle login logic here
        console.log('Login button pressed')
    }
  return (
    <ThemedView style={styles.container}>

        <Spacer/>
        <ThemedText title={true} style={styles.title}>
            Login to Your Account
        </ThemedText>

        <ThemedButton onPress={handleSubmit}>
            <Text style={ {textAlign: 'center', color: 'white'} }>
                Login
            </Text>
        </ThemedButton>

        <Spacer height={100}/>
        <Link href="/register">
            <ThemedText style={ {textAlign: 'center'} }>
                Register instead
            </ThemedText>
        </Link>
    </ThemedView>    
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
    }
})