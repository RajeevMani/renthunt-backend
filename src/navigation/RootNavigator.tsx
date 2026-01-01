// import React, { useEffect } from 'react';
// import { ActivityIndicator, View } from 'react-native';
// import AuthStack from './AuthStack';
// import UserStack from './UserStack';
// import AdminStack from './AdminStack';
// import { useAuthStore } from '../store/auth.store';

// export default function RootNavigator() {
//   const { role, loading, loadUser } = useAuthStore();

//   useEffect(() => {
//     loadUser();
//   }, []);

//   if (loading) {
//     return (
//       <View style={{ flex: 1, justifyContent: 'center' }}>
//         <ActivityIndicator size="large" />
//       </View>
//     );
//   }

//   if (!role) return <AuthStack />;
//   if (role === 'admin') return <AdminStack />;
//   return <UserStack />;
// } this code is commented out
import React, { useEffect } from 'react';
import { ActivityIndicator, View } from 'react-native';
import AuthStack from './AuthStack';
import UserStack from './UserStack';
import AdminStack from './AdminStack';
import { useAuthStore } from '../store/auth.store';

export default function RootNavigator() {
  const role = useAuthStore(state => state.role);
  const loading = useAuthStore(state => state.loading);
  const loadUser = useAuthStore(state => state.loadUser);

  useEffect(() => {
    loadUser();
  }, []);

  if (loading) {
    return (
      <View style={{ flex: 1, justifyContent: 'center' }}>
        <ActivityIndicator size="large" />
      </View>
    );
  }

  if (!role) return <AuthStack />;
  if (role === 'admin') return <AdminStack />;
  return <UserStack />;
}
