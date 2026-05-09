import { StatusBar, StyleSheet, Text, useColorScheme, View } from 'react-native'
import React from 'react'
import { Slot, Stack } from 'expo-router'
import { Colors } from '../constants/Colors'
import { UserProvider } from '../contexts/UserContext'
import { BooksProvider } from '../constants/BooksContext'

const RootLayout = () => {

  const colorScheme = useColorScheme()
  const theme = Colors[colorScheme] ?? Colors.light
  console.log(colorScheme)  

  return (
    <UserProvider>
      <BooksProvider>
      <StatusBar barStyle={colorScheme === 'dark' ? 'light-content' : 'dark-content'}/>
        <Stack screenOptions={{
          headerStyle: {
              backgroundColor: theme.navBackground,
          },
          headerTintColor: theme.title,
          }}>
          <Stack.Screen name='index' options={{ title: 'Home', headerShown: false }}/>
          <Stack.Screen name='(auth)' options={{ headerShown: false }}/>
          <Stack.Screen name='(dashboard)' options={{ headerShown: false }}/>

        </Stack>
      </BooksProvider>
    </UserProvider>
  )
}

export default RootLayout

const styles = StyleSheet.create({})