import React, { useState, useEffect, createContext, useContext } from 'react';
import { View, StyleSheet, ActivityIndicator } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { StatusBar } from 'expo-status-bar';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { colors } from './src/constants/colors';

// Import Screens and Navigation
import { LoginScreen, RegisterScreen } from './src/screens/AuthScreens';
import TabNavigator from './src/navigation/TabNavigator';

// Auth Context
interface AuthContextType {
    user: any;
    token: string | null;
    login: (email: string, password: string) => Promise<void>;
    register: (name: string, email: string, password: string) => Promise<void>;
    logout: () => void;
}

const AuthContext = createContext<AuthContextType | null>(null);

const Stack = createNativeStackNavigator();

export default function App() {
    const [user, setUser] = useState<any>(null);
    const [token, setToken] = useState<string | null>(null);
    const [loading, setLoading] = useState(true);
    const [authScreen, setAuthScreen] = useState<'login' | 'register'>('login');

    useEffect(() => {
        checkAuth();
    }, []);

    const checkAuth = async () => {
        try {
            const savedToken = await AsyncStorage.getItem('token');
            const savedUser = await AsyncStorage.getItem('user');
            if (savedToken && savedUser) {
                setToken(savedToken);
                setUser(JSON.parse(savedUser));
            }
        } catch (error) {
            console.log('Auth check error:', error);
        } finally {
            setLoading(false);
        }
    };

    const login = async (email: string, password: string) => {
        // In production, sync with backend: process.env.EXPO_PUBLIC_API_URL
        try {
            // Simulate API call delay
            await new Promise(resolve => setTimeout(resolve, 800));

            const mockUser = { id: '1', name: 'User', email };
            const mockToken = 'demo_token_' + Date.now();

            await AsyncStorage.setItem('token', mockToken);
            await AsyncStorage.setItem('user', JSON.stringify(mockUser));

            setToken(mockToken);
            setUser(mockUser);
        } catch (error) {
            throw new Error('Login failed. Please try again.');
        }
    };

    const register = async (name: string, email: string, password: string) => {
        try {
            await new Promise(resolve => setTimeout(resolve, 800));

            const mockUser = { id: '1', name, email };
            const mockToken = 'demo_token_' + Date.now();

            await AsyncStorage.setItem('token', mockToken);
            await AsyncStorage.setItem('user', JSON.stringify(mockUser));

            setToken(mockToken);
            setUser(mockUser);
        } catch (error) {
            throw new Error('Registration failed. Please try again.');
        }
    };

    const logout = async () => {
        await AsyncStorage.removeItem('token');
        await AsyncStorage.removeItem('user');
        setToken(null);
        setUser(null);
    };

    if (loading) {
        return (
            <View style={styles.loadingContainer}>
                <ActivityIndicator size="large" color={colors.primary} />
            </View>
        );
    }

    return (
        <SafeAreaProvider>
            <StatusBar style="light" />
            <AuthContext.Provider value={{ user, token, login, register, logout }}>
                <NavigationContainer>
                    {token ? (
                        <Stack.Navigator screenOptions={{ headerShown: false }}>
                            <Stack.Screen name="Main" component={TabNavigator} />
                        </Stack.Navigator>
                    ) : (
                        // Auth Stack
                        authScreen === 'login' ? (
                            <LoginScreen
                                onLogin={login}
                                onNavigateToRegister={() => setAuthScreen('register')}
                            />
                        ) : (
                            <RegisterScreen
                                onRegister={register}
                                onNavigateToLogin={() => setAuthScreen('login')}
                            />
                        )
                    )}
                </NavigationContainer>
            </AuthContext.Provider>
        </SafeAreaProvider>
    );
}

const styles = StyleSheet.create({
    loadingContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: colors.background,
    },
});

export const useAuth = () => {
    const context = useContext(AuthContext);
    if (!context) throw new Error('useAuth must be used within AuthProvider');
    return context;
};
