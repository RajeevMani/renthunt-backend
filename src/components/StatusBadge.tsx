import React from 'react';
import { View, Text } from 'react-native';

export default function StatusBadge({ status }: { status: string }) {
  const bg =
    status === 'approved'
      ? '#16a34a'
      : status === 'rejected'
      ? '#dc2626'
      : '#f59e0b';

  return (
    <View
      style={{
        backgroundColor: bg,
        paddingHorizontal: 10,
        paddingVertical: 4,
        borderRadius: 6,
        alignSelf: 'flex-start',
      }}
    >
      <Text style={{ color: '#fff', fontSize: 12, fontWeight: '600' }}>
        {status.toUpperCase()}
      </Text>
    </View>
  );
}
