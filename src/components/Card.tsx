import React from 'react';
import {
    View,
    Text,
    StyleSheet,
    TouchableOpacity,
    ViewStyle,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { colors } from '../constants/colors';
import { borderRadius, spacing, shadows } from '../constants/spacing';

interface CardProps {
    children: React.ReactNode;
    title?: string;
    subtitle?: string;
    onPress?: () => void;
    variant?: 'default' | 'gradient' | 'outlined';
    style?: ViewStyle;
    headerRight?: React.ReactNode;
}

export const Card: React.FC<CardProps> = ({
    children,
    title,
    subtitle,
    onPress,
    variant = 'default',
    style,
    headerRight,
}) => {
    const content = (
        <>
            {(title || subtitle || headerRight) && (
                <View style={styles.header}>
                    <View style={styles.headerText}>
                        {title && <Text style={styles.title}>{title}</Text>}
                        {subtitle && <Text style={styles.subtitle}>{subtitle}</Text>}
                    </View>
                    {headerRight}
                </View>
            )}
            <View>{children}</View>
        </>
    );

    if (variant === 'gradient') {
        if (onPress) {
            return (
                <TouchableOpacity onPress={onPress} activeOpacity={0.9} style={style}>
                    <LinearGradient
                        colors={[colors.surfaceLight, colors.surface]}
                        start={{ x: 0, y: 0 }}
                        end={{ x: 1, y: 1 }}
                        style={[styles.card, styles.cardGradient]}
                    >
                        {content}
                    </LinearGradient>
                </TouchableOpacity>
            );
        }
        return (
            <View style={style}>
                <LinearGradient
                    colors={[colors.surfaceLight, colors.surface]}
                    start={{ x: 0, y: 0 }}
                    end={{ x: 1, y: 1 }}
                    style={[styles.card, styles.cardGradient]}
                >
                    {content}
                </LinearGradient>
            </View>
        );
    }

    if (variant === 'outlined') {
        if (onPress) {
            return (
                <TouchableOpacity
                    onPress={onPress}
                    activeOpacity={0.8}
                    style={[styles.card, styles.cardOutlined, style]}
                >
                    {content}
                </TouchableOpacity>
            );
        }
        return <View style={[styles.card, styles.cardOutlined, style]}>{content}</View>;
    }

    if (onPress) {
        return (
            <TouchableOpacity
                onPress={onPress}
                activeOpacity={0.8}
                style={[styles.card, style]}
            >
                {content}
            </TouchableOpacity>
        );
    }

    return <View style={[styles.card, style]}>{content}</View>;
};

const styles = StyleSheet.create({
    card: {
        backgroundColor: colors.backgroundCard,
        borderRadius: borderRadius.xl,
        padding: 16,
        ...shadows.md,
    },
    cardGradient: {
        borderWidth: 1,
        borderColor: colors.border,
    },
    cardOutlined: {
        backgroundColor: 'transparent',
        borderWidth: 1.5,
        borderColor: colors.border,
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'flex-start',
        marginBottom: 12,
    },
    headerText: {
        flex: 1,
    },
    title: {
        fontSize: 18,
        fontWeight: '600',
        color: colors.textPrimary,
    },
    subtitle: {
        fontSize: 12,
        color: colors.textSecondary,
        marginTop: 4,
    },
});

export default Card;
