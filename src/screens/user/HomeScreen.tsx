import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Alert,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { logout } from '../../services/auth.service';

export default function HomeScreen({ navigation }: any) {
  const handleLogout = async () => {
    Alert.alert(
      'Logout',
      'Are you sure you want to logout?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Logout',
          style: 'destructive',
          onPress: logout,
        },
      ]
    );
  };

  return (
    <View style={styles.container}>
      {/* Header */}
      <LinearGradient
        colors={['#8E2DE2', '#FF416C']}
        style={styles.header}
      >
        <Text style={styles.headerText}>Rent Hunt</Text>
        <Text style={styles.subHeader}>
          Find & Upload To-Let Boards
        </Text>
      </LinearGradient>

      {/* Cards */}
      <View style={styles.content}>
        {/* Capture Card */}
        <TouchableOpacity
          activeOpacity={0.9}
          style={styles.card}
          onPress={() => navigation.navigate('Capture')}
        >
          <LinearGradient
            colors={['#6A11CB', '#2575FC']}
            style={styles.cardGradient}
          >
            <Text style={styles.cardTitle}>
              📸 Capture To-Let
            </Text>
            <Text style={styles.cardDesc}>
              Take a photo & upload location
            </Text>
          </LinearGradient>
        </TouchableOpacity>

        {/* My Uploads Card */}
        <TouchableOpacity
          activeOpacity={0.9}
          style={styles.card}
          onPress={() => navigation.navigate('MyUploads')}
        >
          <LinearGradient
            colors={['#11998E', '#38EF7D']}
            style={styles.cardGradient}
          >
            <Text style={styles.cardTitle}>
              📂 My Uploads
            </Text>
            <Text style={styles.cardDesc}>
              Check approval status
            </Text>
          </LinearGradient>
        </TouchableOpacity>

        {/* Logout */}
        <TouchableOpacity
          onPress={handleLogout}
          style={styles.logoutBtn}
        >
          <Text style={styles.logoutText}>Logout</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

/* ===================== STYLES ===================== */

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#EEF2F6',
  },

  header: {
    paddingTop: 60,
    paddingBottom: 40,
    paddingHorizontal: 20,
    borderBottomLeftRadius: 30,
    borderBottomRightRadius: 30,
  },

  headerText: {
    color: '#fff',
    fontSize: 26,
    fontWeight: '700',
  },

  subHeader: {
    color: '#f1f1f1',
    marginTop: 6,
    fontSize: 14,
  },

  content: {
    padding: 20,
  },

  card: {
    marginBottom: 16,
    borderRadius: 16,
    overflow: 'hidden',
    elevation: 4,
  },

  cardGradient: {
    padding: 22,
    borderRadius: 16,
  },

  cardTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#fff',
  },

  cardDesc: {
    marginTop: 6,
    color: '#f0f0f0',
    fontSize: 13,
  },

  logoutBtn: {
    marginTop: 30,
    alignSelf: 'center',
  },

  logoutText: {
    color: '#dc2626',
    fontSize: 14,
    fontWeight: '600',
  },
});
