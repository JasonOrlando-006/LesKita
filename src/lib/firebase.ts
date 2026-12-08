import AsyncStorage from '@react-native-async-storage/async-storage';
import { getApp, getApps, initializeApp } from 'firebase/app';
import { getAuth, getReactNativePersistence, initializeAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';
import { Platform } from 'react-native';

const firebaseConfig = {
  apiKey: 'AIzaSyD9WtsAEobaS4qQ-D3z-ByGdKGJ5PVfvQo',
  authDomain: 'leskita.firebaseapp.com',
  projectId: 'leskita',
  storageBucket: 'leskita.firebasestorage.app',
  messagingSenderId: '826915862685',
  appId: '1:826915862685:web:1443f2cfdbe8ec3d333c74',
  measurementId: 'G-PT7DJCN77K',
};

const isNew = getApps().length === 0;
const app = isNew ? initializeApp(firebaseConfig) : getApp();

//untuk simpan data login di local storage, agar tidak perlu login lagi
export const auth =
  Platform.OS === 'web' //jika platform web, maka pakai getAuth saja, login tidak disimpan di local storage
    ? getAuth(app)
    : isNew
      ? initializeAuth(app, { persistence: getReactNativePersistence(AsyncStorage) }) //jika platform mobile, maka pakai initializeAuth dengan persistence AsyncStorage, agar login disimpan di local storage
      : getAuth(app);

export const db = getFirestore(app);
