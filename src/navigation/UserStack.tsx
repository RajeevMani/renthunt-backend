// import React from 'react';
// import { createNativeStackNavigator } from '@react-navigation/native-stack';

// import HomeScreen from '../screens/user/HomeScreen';
// import CaptureScreen from '../screens/user/CaptureScreen';
// import MyUploadsScreen from '../screens/user/MyUploadsScreen';

// export type UserStackParamList = {
//   Home: undefined;
//   Capture: undefined;
//   MyUploads: undefined;
// };

// const Stack = createNativeStackNavigator<UserStackParamList>();

// export default function UserStack() {
//   return (
//     <Stack.Navigator
//       screenOptions={{
//         headerTitleAlign: 'center',
//         headerStyle: {
//           backgroundColor: '#4F46E5',
//         },
//         headerTintColor: '#fff',
//         headerTitleStyle: {
//           fontWeight: '600',
//         },
//       }}
//     >
//       <Stack.Screen
//         name="Home"
//         component={HomeScreen}
//         options={{
//           title: 'Dashboard',
//           headerShown: false,
//         }}
//       />

//       <Stack.Screen
//         name="Capture"
//         component={CaptureScreen}
//         options={{
//           title: 'Capture To-Let',
//         }}
//       />

//       <Stack.Screen
//         name="MyUploads"
//         component={MyUploadsScreen}
//         options={{
//           title: 'My Uploads',
//         }}
//       />
//     </Stack.Navigator>
//   );
// }
import * as React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import HomeScreen from '../screens/user/HomeScreen';
import CaptureScreen from '../screens/user/CaptureScreen';
import MyUploadsScreen from '../screens/user/MyUploadsScreen';

/**
 * Define route params for type safety
 */
export type UserStackParamList = {
  Home: undefined;
  Capture: undefined;
  MyUploads: undefined;
};

const Stack = createNativeStackNavigator<UserStackParamList>();

export default function UserStack() {
  return (
    <Stack.Navigator
      screenOptions={{
        headerTitleAlign: 'center',
        headerStyle: {
          backgroundColor: '#4F46E5',
        },
        headerTintColor: '#ffffff',
        headerTitleStyle: {
          fontWeight: '600',
        },
      }}
    >
      <Stack.Screen
        name="Home"
        component={HomeScreen}
        options={{
          headerShown: false, // Home handles its own header UI
        }}
      />

      <Stack.Screen
        name="Capture"
        component={CaptureScreen}
        options={{
          title: 'Capture To-Let',
        }}
      />

      <Stack.Screen
        name="MyUploads"
        component={MyUploadsScreen}
        options={{
          title: 'My Uploads',
        }}
      />
    </Stack.Navigator>
  );
}
