import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import InputField from '../../components/InputField';
import { login } from '../../api/auth.api';
import { useAuthStore } from '../../store/auth.store';
import AsyncStorage from '@react-native-async-storage/async-storage';

export default function LoginScreen({ navigation }: any) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const setUser = useAuthStore(state => state.setUser);

  const handleLogin = async () => {
   try {
    const res = await login({ email, password });
    console.log('Login Response:', res.data);
    await AsyncStorage.setItem('user', JSON.stringify(res.data.user));
    await AsyncStorage.setItem('token', res.data.token);
    setUser(res.data.user);
   } catch (error) {
    console.log(error,'errorrr!!!!!')
   }
  };

  return (
    <LinearGradient
      colors={['#8E2DE2', '#FF416C']}
      style={styles.container}
    >
      <View style={styles.card}>
        <Text style={styles.title}> RentHunt</Text>
        <Text style={styles.subtitle}>
          Enter your credentials to access your account
        </Text>

        <InputField
          label="Email"
          placeholder="you@example.com"
          value={email}
          onChangeText={setEmail}
          autoCapitalize="none"
        />

        <InputField
          label="Password"
          placeholder="Enter your password"
          value={password}
          onChangeText={setPassword}
          secureTextEntry
        />

        <TouchableOpacity onPress={handleLogin}>
          <LinearGradient
            colors={['#A020F0', '#FF1493']}
            style={styles.button}
          >
            <Text style={styles.buttonText}>Login</Text>
          </LinearGradient>
        </TouchableOpacity>

        <TouchableOpacity onPress={() => navigation.navigate('UserSignup')}>
          <Text style={styles.signup}>
            Don't have an account?{' '}
            <Text style={{ color: '#A020F0', fontWeight: '600' }}>
              Sign up
            </Text>
          </Text>
        </TouchableOpacity>
      </View>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    padding: 20,
  },
  card: {
    backgroundColor: '#FFF5F8',
    borderRadius: 20,
    padding: 24,
  },
  title: {
    fontSize: 28,
    fontWeight: '700',
    color: '#A020F0',
    marginBottom: 8,
  },
  subtitle: {
    color: '#555',
    marginBottom: 20,
  },
  button: {
    paddingVertical: 14,
    borderRadius: 12,
    marginTop: 20,
  },
  buttonText: {
    color: '#fff',
    textAlign: 'center',
    fontSize: 16,
    fontWeight: '700',
  },
  signup: {
    marginTop: 20,
    textAlign: 'center',
    color: '#333',
  },
});
