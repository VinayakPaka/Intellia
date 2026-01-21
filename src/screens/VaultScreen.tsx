import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import * as LocalAuthentication from 'expo-local-authentication';
import { colors, gradients } from '../constants/colors';
import { typography } from '../constants/typography';
import { spacing, borderRadius } from '../constants/spacing';
import { Card, FloatingButton, Modal, Input, Button } from '../components';
import { vaultStorage, VaultItem } from '../storage/vaultStorage';

type Category = 'app' | 'website' | 'note' | 'other';
const categoryIcons: Record<Category, keyof typeof Ionicons.glyphMap> = { app: 'apps', website: 'globe', note: 'document-text', other: 'folder' };

export const VaultScreen: React.FC = () => {
    const [isUnlocked, setIsUnlocked] = useState(false);
    const [items, setItems] = useState<VaultItem[]>([]);
    const [modalVisible, setModalVisible] = useState(false);
    const [editingItem, setEditingItem] = useState<VaultItem | null>(null);
    const [showPassword, setShowPassword] = useState<string | null>(null);
    const [title, setTitle] = useState('');
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [url, setUrl] = useState('');
    const [notes, setNotes] = useState('');
    const [category, setCategory] = useState<Category>('app');

    useEffect(() => { if (isUnlocked) loadItems(); }, [isUnlocked]);

    const authenticate = async () => {
        const hasHardware = await LocalAuthentication.hasHardwareAsync();
        if (!hasHardware) { setIsUnlocked(true); return; }
        const result = await LocalAuthentication.authenticateAsync({ promptMessage: 'Unlock Vault', fallbackLabel: 'Use Passcode' });
        if (result.success) setIsUnlocked(true);
        else Alert.alert('Authentication Failed', 'Please try again');
    };

    const loadItems = async () => {
        const data = await vaultStorage.getItems();
        setItems(data);
    };

    const resetForm = () => {
        setTitle(''); setUsername(''); setPassword(''); setUrl(''); setNotes(''); setCategory('app'); setEditingItem(null);
    };

    const generatePassword = () => {
        const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZabcdefghjkmnpqrstuvwxyz23456789!@#$%^&*';
        let pwd = '';
        for (let i = 0; i < 16; i++) pwd += chars[Math.floor(Math.random() * chars.length)];
        setPassword(pwd);
    };

    const handleSave = async () => {
        if (!title.trim() || !password.trim()) { Alert.alert('Error', 'Title and password required'); return; }
        const data = { title: title.trim(), username: username.trim(), password: password.trim(), url: url.trim(), notes: notes.trim(), category };
        if (editingItem) await vaultStorage.updateItem(editingItem.id, data);
        else await vaultStorage.addItem(data);
        resetForm(); setModalVisible(false); loadItems();
    };

    const handleEdit = (item: VaultItem) => {
        setEditingItem(item); setTitle(item.title); setUsername(item.username || ''); setPassword(item.password);
        setUrl(item.url || ''); setNotes(item.notes || ''); setCategory(item.category); setModalVisible(true);
    };

    const handleDelete = (id: string) => {
        Alert.alert('Delete', 'Delete this item?', [{ text: 'Cancel', style: 'cancel' },
        { text: 'Delete', style: 'destructive', onPress: async () => { await vaultStorage.deleteItem(id); loadItems(); } }]);
    };

    if (!isUnlocked) {
        return (
            <SafeAreaView style={styles.container}>
                <View style={styles.lockScreen}>
                    <LinearGradient colors={gradients.primary as any} style={styles.lockIcon}>
                        <Ionicons name="lock-closed" size={48} color={colors.white} />
                    </LinearGradient>
                    <Text style={styles.lockTitle}>Secure Vault</Text>
                    <Text style={styles.lockSubtitle}>Your passwords are protected</Text>
                    <Button title="Unlock with Biometrics" onPress={authenticate} style={styles.unlockButton} icon={<Ionicons name="finger-print" size={20} color={colors.white} />} />
                </View>
            </SafeAreaView>
        );
    }

    return (
        <SafeAreaView style={styles.container}>
            <View style={styles.header}>
                <View>
                    <Text style={styles.title}>Secure Vault</Text>
                    <Text style={styles.subtitle}>{items.length} items stored</Text>
                </View>
                <TouchableOpacity onPress={() => setIsUnlocked(false)}><Ionicons name="lock-closed-outline" size={24} color={colors.textSecondary} /></TouchableOpacity>
            </View>
            <FlatList data={items} keyExtractor={(item) => item.id} contentContainerStyle={styles.listContent}
                renderItem={({ item }) => (
                    <Card style={styles.itemCard} onPress={() => handleEdit(item)}>
                        <View style={styles.itemRow}>
                            <View style={[styles.categoryIcon, { backgroundColor: `${colors.primary}20` }]}>
                                <Ionicons name={categoryIcons[item.category]} size={20} color={colors.primary} />
                            </View>
                            <View style={styles.itemInfo}>
                                <Text style={styles.itemTitle}>{item.title}</Text>
                                {item.username && <Text style={styles.itemUsername}>{item.username}</Text>}
                            </View>
                            <View style={styles.itemActions}>
                                <TouchableOpacity onPress={() => setShowPassword(showPassword === item.id ? null : item.id)}>
                                    <Ionicons name={showPassword === item.id ? 'eye-off' : 'eye'} size={20} color={colors.textSecondary} />
                                </TouchableOpacity>
                                <TouchableOpacity onPress={() => handleDelete(item.id)} style={{ marginLeft: 12 }}>
                                    <Ionicons name="trash-outline" size={20} color={colors.error} />
                                </TouchableOpacity>
                            </View>
                        </View>
                        {showPassword === item.id && (
                            <View style={styles.passwordReveal}>
                                <Text style={styles.passwordText}>{item.password}</Text>
                            </View>
                        )}
                    </Card>
                )}
                ListEmptyComponent={<View style={styles.empty}><Ionicons name="key-outline" size={64} color={colors.textMuted} /><Text style={styles.emptyTitle}>No passwords saved</Text></View>} />
            <FloatingButton icon="add" onPress={() => { resetForm(); setModalVisible(true); }} />
            <Modal visible={modalVisible} onClose={() => { setModalVisible(false); resetForm(); }} title={editingItem ? 'Edit Item' : 'New Item'}>
                <Input label="Title" placeholder="e.g., Gmail" value={title} onChangeText={setTitle} required />
                <Input label="Username/Email" placeholder="Optional" value={username} onChangeText={setUsername} icon="person-outline" />
                <View style={styles.passwordRow}>
                    <View style={{ flex: 1 }}><Input label="Password" placeholder="Enter password" value={password} onChangeText={setPassword} isPassword required /></View>
                    <TouchableOpacity onPress={generatePassword} style={styles.generateBtn}><Ionicons name="refresh" size={20} color={colors.primary} /></TouchableOpacity>
                </View>
                <Input label="URL" placeholder="Optional" value={url} onChangeText={setUrl} icon="link-outline" />
                <Input label="Notes" placeholder="Optional" value={notes} onChangeText={setNotes} multiline={true} />
                <Text style={styles.formLabel}>Category</Text>
                <View style={styles.categoryPicker}>
                    {(['app', 'website', 'note', 'other'] as Category[]).map(c => (
                        <TouchableOpacity key={c} onPress={() => setCategory(c)} style={[styles.categoryOption, category === c && styles.categoryActive]}>
                            <Ionicons name={categoryIcons[c]} size={18} color={category === c ? colors.white : colors.textSecondary} />
                            <Text style={[styles.categoryText, category === c && styles.categoryTextActive]}>{c}</Text>
                        </TouchableOpacity>
                    ))}
                </View>
                <View style={styles.buttons}>
                    <Button title="Cancel" variant="ghost" onPress={() => { setModalVisible(false); resetForm(); }} style={{ flex: 1, marginRight: 8 }} />
                    <Button title={editingItem ? 'Update' : 'Save'} onPress={handleSave} style={{ flex: 1 }} />
                </View>
            </Modal>
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: colors.background },
    lockScreen: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: spacing.xl },
    lockIcon: { width: 100, height: 100, borderRadius: 50, alignItems: 'center', justifyContent: 'center', marginBottom: spacing.xl },
    lockTitle: { ...typography.h3, color: colors.textPrimary, marginBottom: spacing.sm },
    lockSubtitle: { ...typography.body, color: colors.textSecondary, marginBottom: spacing['3xl'] },
    unlockButton: { width: '100%' },
    header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: spacing.xl, paddingVertical: spacing.lg },
    title: { ...typography.h3, color: colors.textPrimary },
    subtitle: { ...typography.bodySmall, color: colors.textSecondary, marginTop: spacing.xs },
    listContent: { padding: spacing.lg, paddingBottom: 100 },
    itemCard: { marginBottom: spacing.md },
    itemRow: { flexDirection: 'row', alignItems: 'center' },
    categoryIcon: { width: 44, height: 44, borderRadius: 12, alignItems: 'center', justifyContent: 'center', marginRight: spacing.md },
    itemInfo: { flex: 1 },
    itemTitle: { ...typography.label, color: colors.textPrimary },
    itemUsername: { ...typography.bodySmall, color: colors.textSecondary, marginTop: 2 },
    itemActions: { flexDirection: 'row' },
    passwordReveal: { marginTop: spacing.md, padding: spacing.md, backgroundColor: colors.surface, borderRadius: borderRadius.lg },
    passwordText: { ...typography.body, color: colors.accent, fontFamily: 'monospace' },
    empty: { alignItems: 'center', paddingVertical: spacing['6xl'] },
    emptyTitle: { ...typography.h5, color: colors.textSecondary, marginTop: spacing.lg },
    formLabel: { ...typography.label, color: colors.textPrimary, marginBottom: spacing.sm },
    passwordRow: { flexDirection: 'row', alignItems: 'flex-end' },
    generateBtn: { width: 48, height: 52, alignItems: 'center', justifyContent: 'center', backgroundColor: colors.surface, borderRadius: borderRadius.lg, marginLeft: spacing.sm, marginBottom: spacing.lg },
    categoryPicker: { flexDirection: 'row', marginBottom: spacing.lg },
    categoryOption: { flex: 1, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', paddingVertical: spacing.sm, backgroundColor: colors.surface, borderRadius: borderRadius.lg, marginRight: spacing.sm },
    categoryActive: { backgroundColor: colors.primary },
    categoryText: { ...typography.caption, color: colors.textSecondary, marginLeft: 4, textTransform: 'capitalize' },
    categoryTextActive: { color: colors.white },
    buttons: { flexDirection: 'row', marginTop: spacing.lg },
});

export default VaultScreen;
