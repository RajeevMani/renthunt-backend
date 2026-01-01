import React from 'react';
import { TextInput, View, Text } from 'react-native';
import { COLORS } from '../utils/constants';

export default function InputField({ label, ...props }: any) {
  return (
    <View style={{ marginBottom: 16 }}>
      <Text style={{ marginBottom: 6, color: COLORS.muted }}>{label}</Text>
      <TextInput
        {...props}
        style={{
          backgroundColor: '#fff',
          padding: 12,
          borderRadius: 8,
          borderWidth: 1,
          borderColor: '#E5E7EB',
        }}
      />
    </View>
  );
}
