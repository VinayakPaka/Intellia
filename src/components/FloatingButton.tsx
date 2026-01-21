import React from 'react';
import { StyleSheet, TouchableOpacity, ViewStyle } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { colors } from '../constants/colors';
import { shadows } from '../constants/spacing';

interface FloatingButtonProps {
    icon: keyof typeof Ionicons.glyphMap;
    onPress: () => void;
    size?: 'sm' | 'md' | 'lg';
    style?: ViewStyle;
    disabled?: boolean;
}

export const FloatingButton: React.FC<FloatingButtonProps> = ({
    icon,
    onPress,
    size = 'md',
    style,
    disabled = false,
}) => {
    const getSize = () => {
        switch (size) {
            case 'sm':
                return { button: 48, icon: 22 };
            case 'lg':
                return { button: 72, icon: 32 };
            default:
                return { button: 60, icon: 28 };
        }
    };

    const sizeConfig = getSize();

    return (
        <TouchableOpacity
            onPress={onPress}
            disabled={disabled}
            activeOpacity={0.8}
            style={[
                styles.container,
                {
                    width: sizeConfig.button,
                    height: sizeConfig.button,
                    borderRadius: sizeConfig.button / 2,
                },
                disabled && styles.disabled,
                style,
            ]}
        >
            <LinearGradient
                colors={[colors.primary, colors.primaryDark]}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
                style={[
                    styles.gradient,
                    {
                        width: sizeConfig.button,
                        height: sizeConfig.button,
                        borderRadius: sizeConfig.button / 2,
                    },
                ]}
            >
                <Ionicons name={icon} size={sizeConfig.icon} color={colors.white} />
            </LinearGradient>
        </TouchableOpacity>
    );
};

const styles = StyleSheet.create({
    container: {
        position: 'absolute',
        bottom: 24,
        right: 24,
        ...shadows.lg,
    },
    gradient: {
        alignItems: 'center',
        justifyContent: 'center',
    },
    disabled: {
        opacity: 0.5,
    },
});

export default FloatingButton;
