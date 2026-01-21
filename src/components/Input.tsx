import React, { useState } from 'react';
import {
    View,
    TextInput,
    Text,
    StyleSheet,
    TouchableOpacity,
    ViewStyle,
    TextStyle,
    TextInputProps,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors } from '../constants/colors';
import { borderRadius, spacing } from '../constants/spacing';

interface InputProps extends TextInputProps {
    label?: string;
    error?: string;
    hint?: string;
    icon?: keyof typeof Ionicons.glyphMap;
    iconPosition?: 'left' | 'right';
    isPassword?: boolean;
    containerStyle?: ViewStyle;
    inputStyle?: TextStyle;
    required?: boolean;
}

export const Input: React.FC<InputProps> = ({
    label,
    error,
    hint,
    icon,
    iconPosition = 'left',
    isPassword = false,
    containerStyle,
    inputStyle,
    required = false,
    multiline,
    ...props
}) => {
    const [isFocused, setIsFocused] = useState(false);
    const [showPassword, setShowPassword] = useState(false);

    const getBorderColor = () => {
        if (error) return colors.error;
        if (isFocused) return colors.primary;
        return colors.border;
    };

    return (
        <View style={[styles.container, containerStyle]}>
            {label && (
                <View style={styles.labelContainer}>
                    <Text style={styles.label}>{label}</Text>
                    {required && <Text style={styles.required}>*</Text>}
                </View>
            )}

            <View
                style={[
                    styles.inputWrapper,
                    { borderColor: getBorderColor() },
                    isFocused && styles.inputWrapperFocused,
                    error ? styles.inputWrapperError : undefined,
                ]}
            >
                {icon && iconPosition === 'left' && (
                    <Ionicons
                        name={icon}
                        size={20}
                        color={isFocused ? colors.primary : colors.textMuted}
                        style={styles.iconLeft}
                    />
                )}

                <TextInput
                    {...props}
                    multiline={multiline === true}
                    style={[
                        styles.input,
                        icon && iconPosition === 'left' ? styles.inputWithIconLeft : undefined,
                        (icon && iconPosition === 'right') || isPassword ? styles.inputWithIconRight : undefined,
                        multiline ? styles.multilineInput : undefined,
                        inputStyle,
                    ]}
                    placeholderTextColor={colors.textMuted}
                    secureTextEntry={isPassword && !showPassword}
                    onFocus={(e) => {
                        setIsFocused(true);
                        props.onFocus?.(e);
                    }}
                    onBlur={(e) => {
                        setIsFocused(false);
                        props.onBlur?.(e);
                    }}
                />

                {isPassword && (
                    <TouchableOpacity
                        onPress={() => setShowPassword(!showPassword)}
                        style={styles.iconRight}
                    >
                        <Ionicons
                            name={showPassword ? 'eye-off-outline' : 'eye-outline'}
                            size={20}
                            color={colors.textMuted}
                        />
                    </TouchableOpacity>
                )}

                {icon && iconPosition === 'right' && !isPassword && (
                    <Ionicons
                        name={icon}
                        size={20}
                        color={isFocused ? colors.primary : colors.textMuted}
                        style={styles.iconRight}
                    />
                )}
            </View>

            {error && (
                <View style={styles.errorContainer}>
                    <Ionicons name="alert-circle" size={14} color={colors.error} />
                    <Text style={styles.errorText}>{error}</Text>
                </View>
            )}

            {hint && !error && (
                <Text style={styles.hintText}>{hint}</Text>
            )}
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        marginBottom: 16,
    },
    labelContainer: {
        flexDirection: 'row',
        marginBottom: 8,
    },
    label: {
        fontSize: 14,
        fontWeight: '500',
        color: colors.textPrimary,
    },
    required: {
        color: colors.error,
        marginLeft: 4,
    },
    inputWrapper: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: colors.surface,
        borderWidth: 1.5,
        borderRadius: borderRadius.lg,
        paddingHorizontal: 16,
    },
    inputWrapperFocused: {
        backgroundColor: colors.surfaceLight,
        borderWidth: 2,
    },
    inputWrapperError: {
        borderColor: colors.error,
    },
    input: {
        flex: 1,
        height: 52,
        color: colors.textPrimary,
        fontSize: 14,
    },
    multilineInput: {
        height: 100,
        textAlignVertical: 'top',
        paddingTop: 12,
    },
    inputWithIconLeft: {
        paddingLeft: 8,
    },
    inputWithIconRight: {
        paddingRight: 8,
    },
    iconLeft: {
        marginRight: 4,
    },
    iconRight: {
        marginLeft: 4,
        padding: 4,
    },
    errorContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        marginTop: 8,
    },
    errorText: {
        fontSize: 12,
        color: colors.error,
        marginLeft: 4,
    },
    hintText: {
        fontSize: 12,
        color: colors.textMuted,
        marginTop: 8,
    },
});

export default Input;
