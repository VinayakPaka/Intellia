import React, { useState } from 'react';
import { View, StyleSheet, ActivityIndicator } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { StatusBar } from 'expo-status-bar';
import { colors } from './src/constants/colors';

// Import Screens and Navigation
import { LoginScreen, RegisterScreen } from './src/screens/AuthScreens';
import TabNavigator from './src/navigation/TabNavigator';
import { AuthProvider, useAuth } from './src/context/AuthContext';

const Stack = createNativeStackNavigator();

// Create a child component to consume UseAuth
const NavigationContent = () => {
    const { token, isLoading, login, register } = useAuth();
    const [authScreen, setAuthScreen] = useState<'login' | 'register'>('login');

    if (isLoading) {
        return (
            <View style={styles.loadingContainer}>
                <ActivityIndicator size="large" color={colors.primary} />
            </View>
        );
    }

    return (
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
    );
};

export default function App() {
    return (
        <SafeAreaProvider>
            <StatusBar style="light" />
            <AuthProvider>
                <NavigationContent />
            </AuthProvider>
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
