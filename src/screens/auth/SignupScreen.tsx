import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Alert,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import InputField from '../../components/InputField';
import PrimaryButton from '../../components/PrimaryButton';
import { signup } from '../../api/auth.api';

export default function SignupScreen({ navigation }: any) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSignup = async () => {
    try {
      setLoading(true);
      await signup({ name, email, password });
      Alert.alert('Success', 'Account created successfully');
      navigation.navigate('UserLogin')
    } catch (e: any) {
      Alert.alert(
        'Signup Failed',
        e?.response?.data?.message || 'Something went wrong'
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <LinearGradient
      colors={['#8E2DE2', '#FF416C']}
      style={styles.container}
    >
      <View style={styles.card}>
        <Text style={styles.title}>Create Account</Text>
        <Text style={styles.subtitle}>
          Sign up to start posting To-Let boards
        </Text>

        <InputField
          label="Name"
          placeholder="Your full name"
          value={name}
          onChangeText={setName}
        />

        <InputField
          label="Email"
          placeholder="you@example.com"
          value={email}
          onChangeText={setEmail}
          autoCapitalize="none"
        />

        <InputField
          label="Password"
          placeholder="Create a password"
          value={password}
          onChangeText={setPassword}
          secureTextEntry
        />

        <PrimaryButton
          title={loading ? 'Creating...' : 'Sign Up'}
          onPress={handleSignup}
          disabled={loading}
        />

        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Text style={styles.loginText}>
            Already have an account?{' '}
            <Text style={styles.link}>Login</Text>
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
  loginText: {
    marginTop: 20,
    textAlign: 'center',
    color: '#333',
  },
  link: {
    color: '#A020F0',
    fontWeight: '600',
  },
});
