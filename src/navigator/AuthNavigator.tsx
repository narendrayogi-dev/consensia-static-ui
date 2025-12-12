import { View, Text } from 'react-native'
import React from 'react'
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import OnBoarding from '../screens/Auth/OnBoarding';
import Login from '../screens/Auth/Login';
import Register from '../screens/Auth/Register';
import ForgotPassword from '../screens/Auth/ForgotPassword';
import VerificationPassword from '../screens/Auth/Verification';
import ResetPassword from '../screens/Auth/ResetPassword';


const Stack = createNativeStackNavigator();
const AuthNavigator = () => {
  return (
   <Stack.Navigator screenOptions={{
    headerShown:false, 
   }}>
    <Stack.Screen name='Onboarding' component={OnBoarding}/>
    <Stack.Screen name='Login' component={Login}/>
    <Stack.Screen name='Register' component={Register}/>
    <Stack.Screen name='ForgotPassword' component={ForgotPassword}/>
    <Stack.Screen name='VerificationPassword' component={VerificationPassword}/>
    <Stack.Screen name='ResetPassword' component={ResetPassword}/>
   </Stack.Navigator>
  )
}

export default AuthNavigator