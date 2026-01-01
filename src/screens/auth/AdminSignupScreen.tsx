import React, { useState } from 'react';
import { Alert, Text } from 'react-native';
import AuthContainer from '../../components/AuthContainer';
import InputField from '../../components/InputField';
import PrimaryButton from '../../components/PrimaryButton';
import { signup } from '../../api/auth.api';

export default function AdminSignupScreen({ navigation }: any) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSignup = async () => {
    try {
      await signup({
        name,
        email,
        password,
        role: 'admin',
      } as any);

      Alert.alert('Success', 'Admin account created');
      navigation.replace('AdminLogin');
    } catch (err) {
      Alert.alert('Signup Failed');
    }
  };

  return (
    <AuthContainer>
      <Text style={{ fontSize: 26, fontWeight: '700' }}>
        Admin Signup
      </Text>

      <InputField label="Name" value={name} onChangeText={setName} />
      <InputField label="Email" value={email} onChangeText={setEmail} />
      <InputField
        label="Password"
        value={password}
        onChangeText={setPassword}
        secureTextEntry
      />

      <PrimaryButton title="Create Admin" onPress={handleSignup} />
    </AuthContainer>
  );
}
