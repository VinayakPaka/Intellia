import React, { useState, useRef, useEffect } from 'react';
import {
    View,
    Text,
    StyleSheet,
    TextInput,
    ScrollView,
    TouchableOpacity,
    KeyboardAvoidingView,
    Platform,
    ActivityIndicator,
    Keyboard,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { colors, gradients } from '../constants/colors';
import { aiService } from '../services/aiService';

type AIAction = 'rephrase' | 'meaning' | 'translate' | 'simplify';

interface Message {
    id: string;
    type: 'user' | 'assistant';
    content: string;
    action?: AIAction;
    timestamp: Date;
}

const actionButtons: { action: AIAction; label: string; icon: keyof typeof Ionicons.glyphMap }[] = [
    { action: 'meaning', label: 'Meaning', icon: 'book-outline' },
    { action: 'rephrase', label: 'Rephrase', icon: 'reload-outline' },
    { action: 'translate', label: 'Translate', icon: 'language-outline' },
    { action: 'simplify', label: 'Simplify', icon: 'leaf-outline' },
];

export const AIAssistScreen: React.FC = () => {
    const insets = useSafeAreaInsets();
    const [inputText, setInputText] = useState('');
    const [messages, setMessages] = useState<Message[]>([]);
    const [isLoading, setIsLoading] = useState(false);
    const [selectedAction, setSelectedAction] = useState<AIAction>('meaning');
    const scrollViewRef = useRef<ScrollView>(null);

    const handleAction = async () => {
        if (!inputText.trim()) return;

        const userMessage: Message = {
            id: Date.now().toString(),
            type: 'user',
            content: inputText.trim(),
            action: selectedAction,
            timestamp: new Date(),
        };

        setMessages((prev) => [...prev, userMessage]);
        setIsLoading(true);
        Keyboard.dismiss();

        try {
            const response = await aiService.processText(inputText.trim(), selectedAction);
            const assistantMessage: Message = {
                id: (Date.now() + 1).toString(),
                type: 'assistant',
                content: response,
                timestamp: new Date(),
            };
            setMessages((prev) => [...prev, assistantMessage]);
        } catch (error) {
            const errorMessage: Message = {
                id: (Date.now() + 1).toString(),
                type: 'assistant',
                content: 'Sorry, I encountered an error. Please try again.',
                timestamp: new Date(),
            };
            setMessages((prev) => [...prev, errorMessage]);
        } finally {
            setIsLoading(false);
            setInputText('');
        }
    };

    useEffect(() => {
        setTimeout(() => {
            scrollViewRef.current?.scrollToEnd({ animated: true });
        }, 100);
    }, [messages]);

    const clearChat = () => {
        setMessages([]);
    };

    return (
        <View style={[styles.container, { paddingTop: insets.top }]}>
            <KeyboardAvoidingView
                style={{ flex: 1 }}
                behavior={Platform.OS === 'ios' ? 'padding' : undefined}
                keyboardVerticalOffset={Platform.OS === 'ios' ? 60 : 0}
            >
                <View style={styles.header}>
                    <View>
                        <Text style={styles.title}>AI Assist</Text>
                        <Text style={styles.subtitle}>Your intelligent assistant</Text>
                    </View>
                    {messages.length > 0 && (
                        <TouchableOpacity onPress={clearChat} style={styles.clearButton}>
                            <Ionicons name="trash-outline" size={20} color={colors.textSecondary} />
                        </TouchableOpacity>
                    )}
                </View>

                <View style={styles.actionsContainer}>
                    <ScrollView horizontal={true} showsHorizontalScrollIndicator={false}>
                        {actionButtons.map((btn) => (
                            <TouchableOpacity
                                key={btn.action}
                                onPress={() => setSelectedAction(btn.action)}
                                activeOpacity={0.7}
                            >
                                <LinearGradient
                                    colors={selectedAction === btn.action ? [colors.primary, colors.primaryDark] : [colors.surface, colors.surface]}
                                    style={[styles.actionButton, selectedAction !== btn.action ? styles.actionButtonInactive : undefined]}
                                >
                                    <Ionicons
                                        name={btn.icon}
                                        size={18}
                                        color={selectedAction === btn.action ? colors.white : colors.textSecondary}
                                    />
                                    <Text style={[styles.actionButtonText, selectedAction === btn.action ? styles.actionButtonTextActive : undefined]}>
                                        {btn.label}
                                    </Text>
                                </LinearGradient>
                            </TouchableOpacity>
                        ))}
                    </ScrollView>
                </View>

                <ScrollView
                    ref={scrollViewRef}
                    style={styles.messagesContainer}
                    contentContainerStyle={styles.messagesContent}
                    showsVerticalScrollIndicator={false}
                    keyboardShouldPersistTaps="handled"
                >
                    {messages.length === 0 ? (
                        <View style={styles.emptyState}>
                            <LinearGradient colors={gradients.primary as any} style={styles.emptyIcon}>
                                <Ionicons name="sparkles" size={40} color={colors.white} />
                            </LinearGradient>
                            <Text style={styles.emptyTitle}>How can I help you?</Text>
                            <Text style={styles.emptySubtitle}>
                                Enter any text below and select an action to get AI-powered assistance
                            </Text>
                        </View>
                    ) : (
                        messages.map((message) => (
                            <View
                                key={message.id}
                                style={[styles.messageBubble, message.type === 'user' ? styles.userMessage : styles.assistantMessage]}
                            >
                                {message.type === 'user' && message.action && (
                                    <Text style={styles.messageAction}>
                                        {actionButtons.find((a) => a.action === message.action)?.label}
                                    </Text>
                                )}
                                <Text style={[styles.messageText, message.type === 'user' ? styles.userMessageText : undefined]}>
                                    {message.content}
                                </Text>
                            </View>
                        ))
                    )}
                    {isLoading && (
                        <View style={styles.loadingContainer}>
                            <ActivityIndicator color={colors.primary} size="small" />
                            <Text style={styles.loadingText}>Thinking...</Text>
                        </View>
                    )}
                </ScrollView>

                <View style={[styles.inputContainer, { paddingBottom: Math.max(insets.bottom, 16) }]}>
                    <TextInput
                        style={styles.input}
                        placeholder="Enter text to analyze..."
                        placeholderTextColor={colors.textMuted}
                        value={inputText}
                        onChangeText={setInputText}
                        multiline={true}
                        maxLength={1000}
                    />
                    <TouchableOpacity
                        onPress={handleAction}
                        disabled={!inputText.trim() || isLoading}
                        style={[styles.sendButton, (!inputText.trim() || isLoading) ? styles.sendButtonDisabled : undefined]}
                    >
                        <LinearGradient colors={[colors.primary, colors.primaryDark]} style={styles.sendButtonGradient}>
                            <Ionicons name="send" size={20} color={colors.white} />
                        </LinearGradient>
                    </TouchableOpacity>
                </View>
            </KeyboardAvoidingView>
        </View>
    );
};

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: colors.background },
    header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: 20, paddingVertical: 16 },
    title: { fontSize: 24, fontWeight: '600', color: colors.textPrimary },
    subtitle: { fontSize: 12, color: colors.textSecondary, marginTop: 4 },
    clearButton: { padding: 8 },
    actionsContainer: { paddingHorizontal: 16, paddingBottom: 12 },
    actionButton: { flexDirection: 'row', alignItems: 'center', paddingVertical: 8, paddingHorizontal: 16, borderRadius: 20, marginRight: 8 },
    actionButtonInactive: { borderWidth: 1, borderColor: colors.border },
    actionButtonText: { fontSize: 12, fontWeight: '500', color: colors.textSecondary, marginLeft: 8 },
    actionButtonTextActive: { color: colors.white },
    messagesContainer: { flex: 1 },
    messagesContent: { padding: 16, paddingBottom: 32 },
    emptyState: { flex: 1, alignItems: 'center', justifyContent: 'center', paddingVertical: 64 },
    emptyIcon: { width: 80, height: 80, borderRadius: 40, alignItems: 'center', justifyContent: 'center', marginBottom: 20 },
    emptyTitle: { fontSize: 20, fontWeight: '600', color: colors.textPrimary, textAlign: 'center', marginBottom: 8 },
    emptySubtitle: { fontSize: 14, color: colors.textSecondary, textAlign: 'center', paddingHorizontal: 32 },
    messageBubble: { maxWidth: '85%', padding: 16, borderRadius: 16, marginBottom: 12 },
    userMessage: { alignSelf: 'flex-end', backgroundColor: colors.primary, borderBottomRightRadius: 4 },
    assistantMessage: { alignSelf: 'flex-start', backgroundColor: colors.backgroundCard, borderBottomLeftRadius: 4 },
    messageAction: { fontSize: 10, color: colors.white, opacity: 0.8, marginBottom: 4, textTransform: 'uppercase', letterSpacing: 0.5 },
    messageText: { fontSize: 14, color: colors.textPrimary, lineHeight: 22 },
    userMessageText: { color: colors.white },
    loadingContainer: { flexDirection: 'row', alignItems: 'center', paddingVertical: 12, paddingHorizontal: 16 },
    loadingText: { fontSize: 12, color: colors.textSecondary, marginLeft: 8 },
    inputContainer: { flexDirection: 'row', alignItems: 'flex-end', padding: 16, backgroundColor: colors.backgroundCard, borderTopWidth: 1, borderTopColor: colors.border },
    input: { flex: 1, backgroundColor: colors.surface, borderRadius: 16, paddingHorizontal: 16, paddingVertical: 12, color: colors.textPrimary, fontSize: 14, maxHeight: 120, marginRight: 8 },
    sendButton: { width: 48, height: 48 },
    sendButtonDisabled: { opacity: 0.5 },
    sendButtonGradient: { width: 48, height: 48, borderRadius: 24, alignItems: 'center', justifyContent: 'center' },
});

export default AIAssistScreen;
