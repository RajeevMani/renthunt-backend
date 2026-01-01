import React, { useState } from 'react';
import { Text, TouchableOpacity, Alert } from 'react-native';
import AuthContainer from '../../components/AuthContainer';
import InputField from '../../components/InputField';
import PrimaryButton from '../../components/PrimaryButton';
import { login } from '../../api/auth.api';
import { useAuthStore } from '../../store/auth.store';
import AsyncStorage from '@react-native-async-storage/async-storage';

export default function AdminLoginScreen({ navigation }: any) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const setUser = useAuthStore(state => state.setUser);

  const handleLogin = async () => {
    try {
      const res = await login({ email, password });

      if (res.data.user.role !== 'admin') {
        return Alert.alert('Access Denied', 'Not an admin account');
      }

      await AsyncStorage.setItem('token', res.data.token);
      await AsyncStorage.setItem('user', JSON.stringify(res.data.user));
      setUser(res.data.user);
    } catch (err) {
      Alert.alert('Login Failed');
    }
  };

  return (
    <AuthContainer>
      <Text style={{ fontSize: 28, fontWeight: '700' }}>Admin Login</Text>

      <InputField label="Email" value={email} onChangeText={setEmail} />
      <InputField
        label="Password"
        value={password}
        onChangeText={setPassword}
        secureTextEntry
      />

      <PrimaryButton title="Login" onPress={handleLogin} />

      <TouchableOpacity onPress={() => navigation.navigate('AdminSignup')}>
        <Text style={{ textAlign: 'center', marginTop: 20 }}>
          Create Admin Account
        </Text>
      </TouchableOpacity>
    </AuthContainer>
  );
}
