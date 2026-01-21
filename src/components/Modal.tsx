import React from 'react';
import {
    View,
    Text,
    StyleSheet,
    Modal as RNModal,
    TouchableOpacity,
    TouchableWithoutFeedback,
    ViewStyle,
    KeyboardAvoidingView,
    Platform,
    ScrollView,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors } from '../constants/colors';
import { typography } from '../constants/typography';
import { borderRadius, spacing } from '../constants/spacing';

interface ModalProps {
    visible: boolean;
    onClose: () => void;
    title?: string;
    children: React.ReactNode;
    showCloseButton?: boolean;
    size?: 'sm' | 'md' | 'lg' | 'full';
    style?: ViewStyle;
}

export const Modal: React.FC<ModalProps> = ({
    visible,
    onClose,
    title,
    children,
    showCloseButton = true,
    size = 'md',
    style,
}) => {
    const getModalWidth = () => {
        switch (size) {
            case 'sm':
                return '75%';
            case 'lg':
                return '95%';
            case 'full':
                return '100%';
            default:
                return '90%';
        }
    };

    return (
        <RNModal
            visible={visible}
            transparent
            animationType="fade"
            onRequestClose={onClose}
            statusBarTranslucent
        >
            <TouchableWithoutFeedback onPress={onClose}>
                <View style={styles.overlay}>
                    <TouchableWithoutFeedback>
                        <KeyboardAvoidingView
                            behavior={Platform.OS === 'ios' ? 'padding' : undefined}
                            style={[
                                styles.container,
                                { width: getModalWidth() },
                                size === 'full' && styles.containerFull,
                                style,
                            ]}
                        >
                            {(title || showCloseButton) && (
                                <View style={styles.header}>
                                    {title && <Text style={styles.title}>{title}</Text>}
                                    {showCloseButton && (
                                        <TouchableOpacity
                                            onPress={onClose}
                                            style={styles.closeButton}
                                            hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
                                        >
                                            <Ionicons name="close" size={24} color={colors.textSecondary} />
                                        </TouchableOpacity>
                                    )}
                                </View>
                            )}
                            <ScrollView
                                showsVerticalScrollIndicator={false}
                                contentContainerStyle={styles.content}
                                keyboardShouldPersistTaps="handled"
                            >
                                {children}
                            </ScrollView>
                        </KeyboardAvoidingView>
                    </TouchableWithoutFeedback>
                </View>
            </TouchableWithoutFeedback>
        </RNModal>
    );
};

const styles = StyleSheet.create({
    overlay: {
        flex: 1,
        backgroundColor: colors.overlay,
        justifyContent: 'center',
        alignItems: 'center',
        padding: spacing.lg,
    },
    container: {
        backgroundColor: colors.backgroundCard,
        borderRadius: borderRadius['2xl'],
        maxHeight: '85%',
        overflow: 'hidden',
    },
    containerFull: {
        height: '100%',
        borderRadius: 0,
        maxHeight: '100%',
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingHorizontal: spacing.xl,
        paddingTop: spacing.xl,
        paddingBottom: spacing.md,
    },
    title: {
        ...typography.h4,
        color: colors.textPrimary,
        flex: 1,
    },
    closeButton: {
        padding: spacing.xs,
        marginLeft: spacing.md,
    },
    content: {
        paddingHorizontal: spacing.xl,
        paddingBottom: spacing.xl,
    },
});

export default Modal;
