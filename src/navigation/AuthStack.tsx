import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import LoginSelectorScreen from '../screens/auth/LoginSelectorScreen';
import LoginScreen from '../screens/auth/LoginScreen';
import SignupScreen from '../screens/auth/SignupScreen';
import AdminLoginScreen from '../screens/auth/AdminLoginScreen';
import AdminSignupScreen from '../screens/auth/AdminSignupScreen';

const Stack = createNativeStackNavigator();

export default function AuthStack() {
  return (
   <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="ChooseLogin" component={LoginSelectorScreen} />
  <Stack.Screen name="UserLogin" component={LoginScreen} />
  <Stack.Screen name="AdminLogin" component={AdminLoginScreen} />
  <Stack.Screen name="UserSignup" component={SignupScreen} />
  <Stack.Screen name="AdminSignup" component={AdminSignupScreen} />
    </Stack.Navigator>
  );
}
