import React, { useState } from 'react';
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  Alert,
  ActivityIndicator,
} from 'react-native';
import { launchCamera } from 'react-native-image-picker';
import { requestCameraPermission } from '../../utils/permissions';
import AsyncStorage from '@react-native-async-storage/async-storage';

export default function CaptureScreen() {
  const [image, setImage] = useState<any>(null);
  const [uploading, setUploading] = useState(false);

  // 📸 OPEN CAMERA
  const openCamera = async () => {
    const allowed = await requestCameraPermission();
    if (!allowed) {
      Alert.alert('Camera permission denied');
      return;
    }

    launchCamera(
      {
        mediaType: 'photo',
        cameraType: 'back',
        quality: 0.8,
        saveToPhotos: false,
      },
      response => {
        if (response.didCancel) return;

        if (response.errorCode) {
          Alert.alert('Camera Error', response.errorMessage);
          return;
        }

        if (response.assets?.length) {
          setImage(response.assets[0]);
        }
      }
    );
  };

  // ☁️ UPLOAD → CLOUDINARY → BACKEND → MONGODB
  const uploadToCloudinary = async () => {
    if (!image) return Alert.alert('No image selected');

    setUploading(true);

    try {
      // 1️⃣ Upload to Cloudinary
      const data = new FormData();
      data.append('file', {
        uri: image.uri,
        type: image.type || 'image/jpeg',
        name: image.fileName || 'photo.jpg',
      } as any);

      data.append('upload_preset', 'renthunt_unsigned');
      data.append('cloud_name', 'dwtmja3mj');

      const cloudRes = await fetch(
        'https://api.cloudinary.com/v1_1/dwtmja3mj/image/upload',
        {
          method: 'POST',
          body: data,
        }
      );

      const cloudResult = await cloudRes.json();

      if (!cloudResult.secure_url) {
        throw new Error('Cloudinary upload failed');
      }

      const imageUrl = cloudResult.secure_url;
      console.log('IMAGE URL:', imageUrl);

      // 2️⃣ Send image URL to BACKEND
      const token = await AsyncStorage.getItem('token');

      await fetch('http://10.0.2.2:5000/api/tolet', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          imageUrl,
          latitude: 37.42,
          longitude: -122.08,
        }),
      });

      Alert.alert('Success', 'Image uploaded & saved');
      setImage(null);
    } catch (err) {
      console.log(err);
      Alert.alert('Upload failed');
    } finally {
      setUploading(false);
    }
  };

  return (
    <View style={{ flex: 1, padding: 20 }}>
      {!image ? (
        <TouchableOpacity
          onPress={openCamera}
          style={{
            flex: 1,
            borderRadius: 12,
            backgroundColor: '#6366F1',
            justifyContent: 'center',
            alignItems: 'center',
          }}
        >
          <Text style={{ color: '#fff', fontSize: 18 }}>
            📸 Open Camera
          </Text>
        </TouchableOpacity>
      ) : (
        <>
          <Image
            source={{ uri: image.uri }}
            style={{
              width: '100%',
              height: 300,
              borderRadius: 12,
            }}
          />

          <TouchableOpacity
            onPress={uploadToCloudinary}
            style={{
              marginTop: 20,
              backgroundColor: '#22C55E',
              padding: 14,
              borderRadius: 10,
              alignItems: 'center',
            }}
          >
            {uploading ? (
              <ActivityIndicator color="#fff" />
            ) : (
              <Text style={{ color: '#fff', fontSize: 16 }}>
                Upload
              </Text>
            )}
          </TouchableOpacity>
        </>
      )}
    </View>
  );
}
