import React from 'react';
import { View, Text, Image } from 'react-native';
import StatusBadge from './StatusBadge';
import { COLORS } from '../utils/constants';

export default function UploadCard({ item }: any) {
  return (
    <View
      style={{
        backgroundColor: COLORS.card,
        borderRadius: 12,
        padding: 12,
        marginBottom: 16,
        elevation: 3,
      }}
    >
      <Image
        source={{ uri: item.imageUrl }}
        style={{
          width: '100%',
          height: 180,
          borderRadius: 10,
          marginBottom: 10,
        }}
      />

      <StatusBadge status={item.status} />

      <Text style={{ marginTop: 6, color: COLORS.text }}>
        📍 {item.latitude.toFixed(4)}, {item.longitude.toFixed(4)}
      </Text>

      <Text style={{ color: COLORS.muted, fontSize: 12 }}>
        ⏱ {new Date(item.capturedAt).toLocaleString()}
      </Text>

      {item.status === 'rejected' && (
        <Text
          style={{
            marginTop: 6,
            color: COLORS.danger,
            fontSize: 13,
          }}
        >
          ❌ {item.rejectionReason}
        </Text>
      )}
    </View>
  );
}
