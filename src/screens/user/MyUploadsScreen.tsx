// import React, { useEffect, useState } from 'react';
// import {
//   View,
//   Text,
//   Image,
//   FlatList,
//   ActivityIndicator,
//   RefreshControl,
// } from 'react-native';
// import { getMyUploads } from '../../api/tolet.api';

// import { COLORS } from '../../utils/constants';

// export default function MyUploadsScreen() {
//   const [data, setData] = useState<any[]>([]);
//   const [loading, setLoading] = useState(true);
//   const [refreshing, setRefreshing] = useState(false);

//   const fetchUploads = async () => {
//     try {
//      const res = await getMyUploads();

//       setData(res.data);
//     } catch (err) {
//       console.log('FETCH UPLOADS ERROR:', err);
//     } finally {
//       setLoading(false);
//       setRefreshing(false);
//     }
//   };

//   useEffect(() => {
//     fetchUploads();
//   }, []);

//   if (loading) {
//     return (
//       <View style={{ flex: 1, justifyContent: 'center' }}>
//         <ActivityIndicator size="large" color={COLORS.primary} />
//       </View>
//     );
//   }

//   return (
//     <FlatList
//       data={data}
//       keyExtractor={item => item._id}
//       refreshControl={
//         <RefreshControl refreshing={refreshing} onRefresh={fetchUploads} />
//       }
//       contentContainerStyle={{ padding: 16 }}
//       renderItem={({ item }) => (
//         <View
//           style={{
//             backgroundColor: COLORS.card,
//             borderRadius: 12,
//             marginBottom: 16,
//             padding: 12,
//           }}
//         >
//           <Image
//             source={{ uri: item.imageUrl }}
//             style={{
//               width: '100%',
//               height: 220,
//               borderRadius: 10,
//             }}
//           />

//           <Text style={{ marginTop: 8 }}>
//             📍 {item.latitude}, {item.longitude}
//           </Text>

//           <Text
//             style={{
//               marginTop: 4,
//               fontWeight: '600',
//               color:
//                 item.status === 'approved'
//                   ? 'green'
//                   : item.status === 'rejected'
//                   ? 'red'
//                   : 'orange',
//             }}
//           >
//             Status: {item.status.toUpperCase()}
//           </Text>
//         </View>
//       )}
//     />
//   );
// }
import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  Image,
  FlatList,
  ActivityIndicator,
  RefreshControl,
  StyleSheet,
} from 'react-native';
import { getMyUploads } from '../../api/tolet.api';
import { COLORS } from '../../utils/constants';

/** ✅ LOCAL FALLBACK IMAGE */
const FALLBACK_IMAGE = require('../../assets/broken-image.jpg');

export default function MyUploadsScreen() {
  const [data, setData] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  const fetchUploads = async () => {
    try {
      const res = await getMyUploads();
      setData(res.data || []);
    } catch (err) {
      console.log('FETCH UPLOADS ERROR:', err);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useEffect(() => {
    fetchUploads();
  }, []);

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color={COLORS.primary} />
      </View>
    );
  }

  return (
    <FlatList
      data={data}
      keyExtractor={item => item._id}
      refreshControl={
        <RefreshControl refreshing={refreshing} onRefresh={fetchUploads} />
      }
      contentContainerStyle={{ padding: 16 }}
      renderItem={({ item }) => {
        const imageSource =
          item.imageUrl && item.imageUrl.startsWith('http')
            ? { uri: item.imageUrl }
            : FALLBACK_IMAGE;

        return (
          <View style={styles.card}>
            <Image
              source={imageSource}
              style={styles.image}
              resizeMode="cover"
              onError={() => {
                console.log('Image failed → fallback used');
              }}
            />

            <Text style={styles.location}>
              📍 {item.latitude}, {item.longitude}
            </Text>

            <Text
              style={[
                styles.status,
                {
                  color:
                    item.status === 'approved'
                      ? '#16a34a'
                      : item.status === 'rejected'
                      ? '#dc2626'
                      : '#f59e0b',
                },
              ]}
            >
              Status: {item.status.toUpperCase()}
            </Text>
          </View>
        );
      }}
    />
  );
}

const styles = StyleSheet.create({
  center: {
    flex: 1,
    justifyContent: 'center',
  },
  card: {
    backgroundColor: COLORS.card,
    borderRadius: 14,
    marginBottom: 16,
    padding: 12,
  },
  image: {
    width: '100%',
    height: 220,
    borderRadius: 12,
    backgroundColor: '#e5e7eb',
  },
  location: {
    marginTop: 8,
    fontSize: 13,
  },
  status: {
    marginTop: 4,
    fontWeight: '700',
  },
});
