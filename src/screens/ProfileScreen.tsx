import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, Alert, Image } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { colors } from '../constants/colors';
import { typography } from '../constants/typography';
import { spacing, borderRadius } from '../constants/spacing';
import { useAuth } from '../context/AuthContext';

export const ProfileScreen: React.FC = () => {
    const { user, logout } = useAuth();

    const handleLogout = () => {
        Alert.alert(
            "Logout",
            "Are you sure you want to logout?",
            [
                { text: "Cancel", style: "cancel" },
                { text: "Logout", style: "destructive", onPress: logout }
            ]
        );
    };

    const menuItems = [
        {
            icon: 'person-outline',
            label: 'My Account',
            action: () => Alert.alert(
                'My Account',
                `Name: ${user?.name || 'N/A'}\nEmail: ${user?.email || 'N/A'}\n\nAccount settings allow you to update your profile information.`,
                [{ text: 'OK' }]
            )
        },
        {
            icon: 'notifications-outline',
            label: 'Notifications',
            action: () => Alert.alert(
                'Notifications',
                'Notification Preferences:\n\n• In-app reminders: Enabled\n• Vibration alerts: Enabled\n• Sound: System default\n\nNote: Push notifications require a development build.',
                [{ text: 'OK' }]
            )
        },
        {
            icon: 'shield-checkmark-outline',
            label: 'Privacy & Security',
            action: () => Alert.alert(
                'Privacy & Security',
                'Security Features:\n\n✓ Password encrypted with bcrypt\n✓ JWT token authentication\n✓ Vault protected with biometrics\n✓ Secure local storage for sensitive data\n\nYour data is stored securely on our servers.',
                [{ text: 'OK' }]
            )
        },
        {
            icon: 'help-circle-outline',
            label: 'Help & Support',
            action: () => Alert.alert(
                'Help & Support',
                'Need assistance?\n\n📧 Email: support@intellia.app\n📱 In-app feedback coming soon\n\nFAQ:\n• AI Assist works with any text input\n• Tasks sync across devices when logged in\n• Vault uses device biometrics for security',
                [{ text: 'OK' }]
            )
        },
        {
            icon: 'information-circle-outline',
            label: 'About App',
            action: () => Alert.alert(
                'About Intellia',
                'Intellia v1.0.0\n\nAI-Powered Productivity App\n\n© 2026 Intellia\n\nBuilt with:\n• React Native & Expo\n• Node.js & MongoDB\n• Perplexity AI\n\nCourse Project - Mobile App Development',
                [{ text: 'OK' }]
            )
        },
    ];

    return (
        <SafeAreaView style={styles.container}>
            <View style={styles.header}>
                <Text style={styles.headerTitle}>Profile</Text>
            </View>

            <ScrollView contentContainerStyle={styles.content}>
                {/* User Info Card */}
                <LinearGradient
                    colors={[colors.primary, colors.primaryDark]}
                    style={styles.profileCard}
                >
                    <View style={styles.avatarContainer}>
                        <Text style={styles.avatarText}>
                            {user?.name ? user.name.charAt(0).toUpperCase() : 'U'}
                        </Text>
                    </View>
                    <View style={styles.userInfo}>
                        <Text style={styles.userName}>{user?.name || 'User Name'}</Text>
                        <Text style={styles.userEmail}>{user?.email || 'user@example.com'}</Text>
                    </View>
                </LinearGradient>

                {/* Settings Menu */}
                <View style={styles.menuContainer}>
                    <Text style={styles.sectionTitle}>Settings</Text>
                    {menuItems.map((item, index) => (
                        <TouchableOpacity
                            key={index}
                            style={styles.menuItem}
                            onPress={item.action}
                        >
                            <View style={styles.menuIconContainer}>
                                <Ionicons name={item.icon as any} size={22} color={colors.primary} />
                            </View>
                            <Text style={styles.menuLabel}>{item.label}</Text>
                            <Ionicons name="chevron-forward" size={20} color={colors.textSecondary} />
                        </TouchableOpacity>
                    ))}
                </View>

                {/* Logout Button */}
                <TouchableOpacity style={styles.logoutButton} onPress={handleLogout}>
                    <Ionicons name="log-out-outline" size={20} color={colors.error} />
                    <Text style={styles.logoutText}>Logout</Text>
                </TouchableOpacity>

                <Text style={styles.versionText}>Version 1.0.0</Text>
            </ScrollView>
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: colors.background,
    },
    header: {
        paddingHorizontal: spacing.xl,
        paddingVertical: spacing.md,
    },
    headerTitle: {
        ...typography.h3,
        color: colors.textPrimary,
    },
    content: {
        padding: spacing.lg,
        paddingBottom: 100,
    },
    profileCard: {
        flexDirection: 'row',
        alignItems: 'center',
        padding: spacing.xl,
        borderRadius: borderRadius.xl,
        marginBottom: spacing.xl,
    },
    avatarContainer: {
        width: 60,
        height: 60,
        borderRadius: 30,
        backgroundColor: 'rgba(255,255,255,0.2)',
        alignItems: 'center',
        justifyContent: 'center',
        marginRight: spacing.lg,
    },
    avatarText: {
        fontSize: 24,
        fontWeight: 'bold',
        color: colors.white,
    },
    userInfo: {
        flex: 1,
    },
    userName: {
        fontSize: 18,
        fontWeight: 'bold',
        color: colors.white,
        marginBottom: 4,
    },
    userEmail: {
        fontSize: 14,
        color: 'rgba(255,255,255,0.8)',
    },
    sectionTitle: {
        ...typography.label,
        color: colors.textSecondary,
        marginBottom: spacing.md,
        marginLeft: spacing.xs,
    },
    menuContainer: {
        backgroundColor: colors.surface,
        borderRadius: borderRadius.xl,
        paddingVertical: spacing.sm,
        marginBottom: spacing.xl,
    },
    menuItem: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingVertical: spacing.md,
        paddingHorizontal: spacing.lg,
        borderBottomWidth: 1,
        borderBottomColor: colors.background,
    },
    menuIconContainer: {
        width: 36,
        height: 36,
        borderRadius: 18,
        backgroundColor: `${colors.primary}15`,
        alignItems: 'center',
        justifyContent: 'center',
        marginRight: spacing.md,
    },
    menuLabel: {
        flex: 1,
        ...typography.body,
        color: colors.textPrimary,
    },
    logoutButton: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        padding: spacing.md,
        backgroundColor: `${colors.error}10`,
        borderRadius: borderRadius.lg,
        marginBottom: spacing.xl,
    },
    logoutText: {
        ...typography.bodyBold,
        color: colors.error,
        marginLeft: spacing.sm,
    },
    versionText: {
        ...typography.caption,
        color: colors.textMuted,
        textAlign: 'center',
    },
});

export default ProfileScreen;
