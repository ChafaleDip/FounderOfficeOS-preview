import AsyncStorage from '@react-native-async-storage/async-storage';
import {registerUser, AppUser} from './api';

const STORAGE_KEY = 'founderoffice.currentUser';

export async function getStoredUser(): Promise<AppUser | null> {
  const raw = await AsyncStorage.getItem(STORAGE_KEY);
  return raw ? JSON.parse(raw) : null;
}

export async function signIn(fullName: string, email: string, role: string): Promise<AppUser> {
  const user = await registerUser(fullName, email, role);
  await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(user));
  return user;
}

export async function signOut(): Promise<void> {
  await AsyncStorage.removeItem(STORAGE_KEY);
}
