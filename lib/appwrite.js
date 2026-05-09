import { Client, Account, Avatars, Databases } from "react-native-appwrite"

export const client = new Client()
    .setEndpoint('https://sgp.cloud.appwrite.io/v1') // Your Appwrite Endpoint
    .setProject('69fca7ba0033d74e6c52') // Your Appwrite Project ID
    .setPlatform('com.arunrk.shelfie') // Set the platform to React Native

export const account = new Account(client)
export const avatars = new Avatars(client)
export const databases = new Databases(client)