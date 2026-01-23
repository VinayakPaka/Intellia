import { Platform } from 'react-native';

export const API_URL = Platform.OS === 'android'
    ? 'http://10.51.10.15:3000/api'
    : 'http://localhost:3000/api';
