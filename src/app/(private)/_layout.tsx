import { Stack } from 'expo-router'

export default function PrivateLayout() {
  return  ( 
   <Stack screenOptions={{ headerShown: false }}>
    <Stack.Screen options={{ headerShown: false }} name="home" />
    <Stack.Screen options={{ headerShown: false }} name="profile" />
  </Stack>
  )
}