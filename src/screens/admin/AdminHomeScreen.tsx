
import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { logout } from '../../services/auth.service';

export default function AdminHomeScreen({ navigation }: any) {
  return (
    <View style={styles.container}>
      <LinearGradient
        colors={['#111827', '#1F2933']}
        style={styles.header}
      >
        <Text style={styles.title}>Admin Panel</Text>
        <Text style={styles.subtitle}>
          Manage Users & Uploads
        </Text>
      </LinearGradient>

      <View style={styles.content}>
        {/* ✅ GO TO USERS LIST */}
        <TouchableOpacity
          style={styles.card}
          onPress={() => navigation.navigate('AdminUsers')}
        >
          <Text style={styles.cardText}>👥 View Users</Text>
        </TouchableOpacity>

        <TouchableOpacity
          onPress={logout}
          style={styles.logoutBtn}
        >
          <Text style={styles.logoutText}>Logout</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F3F4F6',
  },
  header: {
    paddingTop: 60,
    paddingBottom: 40,
    paddingHorizontal: 20,
    borderBottomLeftRadius: 30,
    borderBottomRightRadius: 30,
  },
  title: {
    color: '#fff',
    fontSize: 26,
    fontWeight: '800',
  },
  subtitle: {
    color: '#d1d5db',
    marginTop: 6,
  },
  content: {
    padding: 20,
  },
  card: {
    backgroundColor: '#2563EB',
    padding: 18,
    borderRadius: 14,
  },
  cardText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '700',
  },
  logoutBtn: {
    marginTop: 40,
    alignSelf: 'center',
  },
  logoutText: {
    color: '#DC2626',
    fontWeight: '700',
  },
});
