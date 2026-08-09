import { ref, uploadBytes, getDownloadURL } from 'firebase/storage';
import { storage } from './config';

export async function uploadAvatar(uid: string, file: File): Promise<string> {
  try {
    const fileExt = file.name.split('.').pop() || 'jpg';
    const filePath = `users/${uid}/avatar/avatar_${Date.now()}.${fileExt}`;
    const storageRef = ref(storage, filePath);
    await uploadBytes(storageRef, file);
    const downloadUrl = await getDownloadURL(storageRef);
    return downloadUrl;
  } catch (error) {
    console.error('Error uploading avatar:', error);
    throw error;
  }
}

export async function uploadProductImage(uid: string, file: File): Promise<string> {
  try {
    const fileExt = file.name.split('.').pop() || 'jpg';
    const filePath = `users/${uid}/products/images/prod_${Date.now()}.${fileExt}`;
    const storageRef = ref(storage, filePath);
    await uploadBytes(storageRef, file);
    const downloadUrl = await getDownloadURL(storageRef);
    return downloadUrl;
  } catch (error) {
    console.error('Error uploading product image:', error);
    throw error;
  }
}

export async function uploadProductFile(uid: string, file: File): Promise<string> {
  try {
    const fileExt = file.name.split('.').pop() || 'pdf';
    const filePath = `users/${uid}/products/files/file_${Date.now()}.${fileExt}`;
    const storageRef = ref(storage, filePath);
    await uploadBytes(storageRef, file);
    const downloadUrl = await getDownloadURL(storageRef);
    return downloadUrl;
  } catch (error) {
    console.error('Error uploading digital product file:', error);
    throw error;
  }
}
