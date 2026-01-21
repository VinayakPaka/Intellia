import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { StatusBar } from 'expo-status-bar';
import { RootStackParamList } from './types';
import TabNavigator from './TabNavigator';

const Stack = createNativeStackNavigator<RootStackParamList>();

export const AppNavigator: React.FC = () => {
    // For now, skip auth and go directly to main app
    // Authentication can be added later
    const isAuthenticated = true;

    return (
        <>
            <StatusBar style="light" />
            <NavigationContainer>
                <Stack.Navigator screenOptions={{ headerShown: false }}>
                    {isAuthenticated ? (
                        <Stack.Screen name="Main" component={TabNavigator} />
                    ) : (
                        <Stack.Screen name="Auth" component={TabNavigator} />
                    )}
                </Stack.Navigator>
            </NavigationContainer>
        </>
    );
};

export default AppNavigator;
