
import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  Image,
  FlatList,
  TouchableOpacity,
  Alert,
  StyleSheet,
} from 'react-native';
import { getUserUploads, updateStatus } from '../../api/tolet.api';

export default function AdminUserUploadsScreen({ route }: any) {
  // ✅ SAFE PARAM ACCESS (THIS WAS THE BUG)
  const userId = route?.params?.userId;

  const [uploads, setUploads] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  // ✅ PREVENT BLANK SCREEN IF userId IS MISSING
  if (!userId) {
    return (
      <View style={styles.center}>
        <Text style={{ color: 'red', fontSize: 16 }}>
          User ID missing. Please go back and select a user again.
        </Text>
      </View>
    );
  }

  const fetchUploads = async () => {
    try {
      const res = await getUserUploads(userId);
      setUploads(res.data);
    } catch (err) {
      Alert.alert('Error', 'Failed to load uploads');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUploads();
  }, []);

  const approve = async (id: string) => {
    try {
      await updateStatus(id, 'approved');
      fetchUploads();
    } catch {
      Alert.alert('Error', 'Approval failed');
    }
  };

  const reject = async (id: string) => {
    Alert.prompt(
      'Reject Upload',
      'Enter rejection reason',
      async reason => {
        if (!reason) return;

        try {
          await updateStatus(id, 'rejected', reason);
          fetchUploads();
        } catch {
          Alert.alert('Error', 'Rejection failed');
        }
      }
    );
  };

  if (loading) {
    return (
      <View style={styles.center}>
        <Text>Loading uploads...</Text>
      </View>
    );
  }

  if (uploads.length === 0) {
    return (
      <View style={styles.center}>
        <Text>No uploads found for this user.</Text>
      </View>
    );
  }

  return (
    <FlatList
      data={uploads}
      keyExtractor={item => item._id}
      contentContainerStyle={styles.container}
      renderItem={({ item }) => (
        <View style={styles.card}>
          <Image
            source={{ uri: item.imageUrl }}
            style={styles.image}
          />

          <Text style={styles.text}>
            📍 {item.latitude}, {item.longitude}
          </Text>

          <Text style={styles.status}>
            Status: {item.status.toUpperCase()}
          </Text>

          {item.status === 'pending' && (
            <View style={styles.actions}>
              <TouchableOpacity
                style={[styles.btn, styles.approve]}
                onPress={() => approve(item._id)}
              >
                <Text style={styles.btnText}>Approve</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={[styles.btn, styles.reject]}
                onPress={() => reject(item._id)}
              >
                <Text style={styles.btnText}>Reject</Text>
              </TouchableOpacity>
            </View>
          )}
        </View>
      )}
    />
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 16,
  },
  center: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  card: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 12,
    marginBottom: 16,
    elevation: 3,
  },
  image: {
    width: '100%',
    height: 220,
    borderRadius: 10,
  },
  text: {
    marginTop: 8,
  },
  status: {
    marginTop: 6,
    fontWeight: '600',
  },
  actions: {
    flexDirection: 'row',
    marginTop: 12,
    justifyContent: 'space-between',
  },
  btn: {
    flex: 1,
    padding: 12,
    borderRadius: 8,
    alignItems: 'center',
  },
  approve: {
    backgroundColor: '#16a34a',
    marginRight: 8,
  },
  reject: {
    backgroundColor: '#dc2626',
    marginLeft: 8,
  },
  btnText: {
    color: '#fff',
    fontWeight: '600',
  },
});
