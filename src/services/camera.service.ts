import { launchCamera } from 'react-native-image-picker';

export const captureImage = async () => {
  const res = await launchCamera({ mediaType: 'photo' });
  if (!res.assets) return null;
  return res.assets[0];
};
