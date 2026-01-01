import React from 'react';
import { View } from 'react-native';
import { COLORS } from '../utils/constants';

export default function AuthContainer({ children }: any) {
  return (
    <View
      style={{
        flex: 1,
        backgroundColor: COLORS.background,
        padding: 24,
        justifyContent: 'center',
      }}
    >
      {children}
    </View>
  );
}
