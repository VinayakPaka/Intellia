import React from 'react';
import { View, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors } from '../constants/colors';
import { MainTabParamList } from './types';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';

// Import screens
import AIAssistScreen from '../screens/AIAssistScreen';
import TasksScreen from '../screens/TasksScreen';
import CalendarScreen from '../screens/CalendarScreen';
import RemindersScreen from '../screens/RemindersScreen';
import VaultScreen from '../screens/VaultScreen';
import ProfileScreen from '../screens/ProfileScreen';

const Tab = createBottomTabNavigator<MainTabParamList>();

interface TabIconProps {
    name: keyof typeof Ionicons.glyphMap;
    focused: boolean;
}

const TabIcon: React.FC<TabIconProps> = ({ name, focused }) => {
    return (
        <View style={[styles.iconContainer, focused ? styles.iconContainerFocused : undefined]}>
            <Ionicons
                name={name}
                size={24}
                color={focused ? colors.primary : colors.textMuted}
            />
        </View>
    );
};

export const TabNavigator: React.FC = () => {
    return (
        <Tab.Navigator
            screenOptions={{
                headerShown: false,
                tabBarStyle: styles.tabBar,
                tabBarActiveTintColor: colors.primary,
                tabBarInactiveTintColor: colors.textMuted,
                tabBarLabelStyle: styles.tabBarLabel,
                tabBarItemStyle: styles.tabBarItem,
            }}
        >
            <Tab.Screen
                name="AIAssist"
                component={AIAssistScreen}
                options={{
                    tabBarLabel: 'AI Assist',
                    tabBarIcon: ({ focused }) => (
                        <TabIcon name={focused ? 'sparkles' : 'sparkles-outline'} focused={focused} />
                    ),
                }}
            />
            <Tab.Screen
                name="Tasks"
                component={TasksScreen}
                options={{
                    tabBarLabel: 'Tasks',
                    tabBarIcon: ({ focused }) => (
                        <TabIcon name={focused ? 'checkbox' : 'checkbox-outline'} focused={focused} />
                    ),
                }}
            />
            <Tab.Screen
                name="Calendar"
                component={CalendarScreen}
                options={{
                    tabBarLabel: 'Calendar',
                    tabBarIcon: ({ focused }) => (
                        <TabIcon name={focused ? 'calendar' : 'calendar-outline'} focused={focused} />
                    ),
                }}
            />
            <Tab.Screen
                name="Reminders"
                component={RemindersScreen}
                options={{
                    tabBarLabel: 'Reminders',
                    tabBarIcon: ({ focused }) => (
                        <TabIcon name={focused ? 'alarm' : 'alarm-outline'} focused={focused} />
                    ),
                }}
            />
            <Tab.Screen
                name="Vault"
                component={VaultScreen}
                options={{
                    tabBarLabel: 'Vault',
                    tabBarIcon: ({ focused }) => (
                        <TabIcon name={focused ? 'lock-closed' : 'lock-closed-outline'} focused={focused} />
                    ),
                }}
            />
            <Tab.Screen
                name="Profile"
                component={ProfileScreen}
                options={{
                    tabBarLabel: 'Profile',
                    tabBarIcon: ({ focused }) => (
                        <TabIcon name={focused ? 'person' : 'person-outline'} focused={focused} />
                    ),
                }}
            />
        </Tab.Navigator>
    );
};

const styles = StyleSheet.create({
    tabBar: {
        backgroundColor: colors.backgroundCard,
        borderTopWidth: 1,
        borderTopColor: colors.border,
        height: 80,
        paddingBottom: 20,
        paddingTop: 8,
    },
    tabBarLabel: {
        fontSize: 11,
        fontWeight: '500',
        marginTop: 4,
    },
    tabBarItem: {
        paddingTop: 4,
    },
    iconContainer: {
        padding: 4,
        borderRadius: 8,
    },
    iconContainerFocused: {
        backgroundColor: `${colors.primary}20`,
    },
});

export default TabNavigator;
