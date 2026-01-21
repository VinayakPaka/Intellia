import { Platform } from 'react-native';

export const API_URL = Platform.OS === 'android'
    ? 'http://192.168.29.117:3000/api'
    : 'http://localhost:3000/api';
