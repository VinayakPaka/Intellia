import React, { useState, useEffect, useRef } from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity, Alert, Switch, Platform, Vibration } from 'react-native';
import DateTimePicker from '@react-native-community/datetimepicker';
import { Audio } from 'expo-av';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { colors } from '../constants/colors';
import { typography } from '../constants/typography';
import { spacing, borderRadius } from '../constants/spacing';
import { Card, FloatingButton, Modal, Input, Button } from '../components';
import { reminderStorage, Reminder } from '../storage/reminderStorage';
import { format } from 'date-fns';

export const RemindersScreen: React.FC = () => {
    const [reminders, setReminders] = useState<Reminder[]>([]);
    const [modalVisible, setModalVisible] = useState(false);
    const [editingReminder, setEditingReminder] = useState<Reminder | null>(null);
    const [title, setTitle] = useState('');
    const [date, setDate] = useState(format(new Date(), 'yyyy-MM-dd'));
    const [time, setTime] = useState('09:00');
    const [repeatEnabled, setRepeatEnabled] = useState(false);
    const [repeatType, setRepeatType] = useState<'daily' | 'weekly' | 'monthly'>('daily');
    const [showDatePicker, setShowDatePicker] = useState(false);
    const [showTimePicker, setShowTimePicker] = useState(false);

    // In-app alarm state
    const [alarmTriggered, setAlarmTriggered] = useState(false);
    const [currentAlarm, setCurrentAlarm] = useState<Reminder | null>(null);
    const soundRef = useRef<Audio.Sound | null>(null);
    const intervalRef = useRef<NodeJS.Timeout | null>(null);

    useEffect(() => {
        loadReminders();
        setupAudio();
        startAlarmChecker();

        return () => {
            if (intervalRef.current) clearInterval(intervalRef.current);
            if (soundRef.current) soundRef.current.unloadAsync();
        };
    }, []);

    const setupAudio = async () => {
        try {
            await Audio.setAudioModeAsync({
                allowsRecordingIOS: false,
                playsInSilentModeIOS: true,
                shouldDuckAndroid: false,
                staysActiveInBackground: false,
            });
        } catch (error) {
            console.log('Error setting up audio:', error);
        }
    };

    const playAlarmSound = async () => {
        try {
            // Vibrate the device in a repeating pattern
            Vibration.vibrate([0, 500, 200, 500, 200, 500, 200, 500], true);
        } catch (error) {
            console.log('Error with vibration:', error);
        }
    };

    const stopAlarmSound = async () => {
        Vibration.cancel();
        if (soundRef.current) {
            await soundRef.current.stopAsync();
            await soundRef.current.unloadAsync();
            soundRef.current = null;
        }
    };

    const startAlarmChecker = () => {
        // Check every 10 seconds for due reminders
        intervalRef.current = setInterval(() => {
            checkReminders();
        }, 10000);
    };

    const checkReminders = async () => {
        const allReminders = await reminderStorage.getReminders();
        const now = new Date();
        const currentTime = format(now, 'HH:mm');
        const currentDate = format(now, 'yyyy-MM-dd');

        for (const reminder of allReminders) {
            if (!reminder.isCompleted && reminder.date === currentDate && reminder.time === currentTime) {
                triggerAlarm(reminder);
                break;
            }
        }
    };

    const triggerAlarm = async (reminder: Reminder) => {
        setCurrentAlarm(reminder);
        setAlarmTriggered(true);
        await playAlarmSound();
    };

    const dismissAlarm = async () => {
        await stopAlarmSound();
        if (currentAlarm) {
            await reminderStorage.updateReminder(currentAlarm.id, { isCompleted: true });
            loadReminders();
        }
        setAlarmTriggered(false);
        setCurrentAlarm(null);
    };

    const snoozeAlarm = async (minutes: number) => {
        await stopAlarmSound();
        if (currentAlarm) {
            const newTime = new Date();
            newTime.setMinutes(newTime.getMinutes() + minutes);
            await reminderStorage.updateReminder(currentAlarm.id, {
                time: format(newTime, 'HH:mm'),
                date: format(newTime, 'yyyy-MM-dd')
            });
            loadReminders();
            Alert.alert('Snoozed', `Reminder snoozed for ${minutes} minutes`);
        }
        setAlarmTriggered(false);
        setCurrentAlarm(null);
    };

    const loadReminders = async () => {
        const data = await reminderStorage.getReminders();
        setReminders(data.sort((a, b) => new Date(`${a.date} ${a.time}`).getTime() - new Date(`${b.date} ${b.time}`).getTime()));
    };

    const resetForm = () => {
        setTitle(''); setDate(format(new Date(), 'yyyy-MM-dd')); setTime('09:00');
        setRepeatEnabled(false); setRepeatType('daily'); setEditingReminder(null);
    };

    const handleSave = async () => {
        if (!title.trim()) { Alert.alert('Error', 'Please enter a reminder title'); return; }
        const data = { title: title.trim(), date, time, isCompleted: false, repeat: repeatEnabled ? repeatType : undefined };

        if (editingReminder) { await reminderStorage.updateReminder(editingReminder.id, data); }
        else { await reminderStorage.addReminder(data); }

        Alert.alert('Reminder Set', `Alarm will trigger at ${time} on ${date}`);
        resetForm(); setModalVisible(false); loadReminders();
    };

    const handleEdit = (r: Reminder) => {
        setEditingReminder(r); setTitle(r.title); setDate(r.date); setTime(r.time);
        setRepeatEnabled(!!r.repeat); setRepeatType(r.repeat || 'daily'); setModalVisible(true);
    };

    const handleDelete = async (id: string) => {
        Alert.alert('Delete', 'Delete this reminder?', [{ text: 'Cancel', style: 'cancel' },
        { text: 'Delete', style: 'destructive', onPress: async () => { await reminderStorage.deleteReminder(id); loadReminders(); } }]);
    };

    const toggleComplete = async (r: Reminder) => {
        await reminderStorage.updateReminder(r.id, { isCompleted: !r.isCompleted });
        loadReminders();
    };

    const upcomingReminders = reminders.filter(r => !r.isCompleted);
    const completedReminders = reminders.filter(r => r.isCompleted);

    return (
        <SafeAreaView style={styles.container}>
            <View style={styles.header}>
                <Text style={styles.title}>Reminders</Text>
                <Text style={styles.subtitle}>{upcomingReminders.length} upcoming</Text>
            </View>
            <FlatList data={reminders} keyExtractor={(item) => item.id} contentContainerStyle={styles.listContent}
                renderItem={({ item }) => (
                    <Card style={StyleSheet.flatten([styles.reminderCard, item.isCompleted && styles.completedCard])}>
                        <View style={styles.reminderRow}>
                            <TouchableOpacity
                                onPress={() => toggleComplete(item)}
                                style={item.isCompleted ? [styles.checkbox, styles.checkboxDone] : styles.checkbox}
                            >
                                {item.isCompleted && <Ionicons name="checkmark" size={14} color={colors.white} />}
                            </TouchableOpacity>
                            <View style={styles.reminderInfo}>
                                <Text style={[styles.reminderTitle, item.isCompleted && styles.textDone]}>{item.title}</Text>
                                <View style={styles.reminderMeta}>
                                    <Ionicons name="calendar-outline" size={12} color={colors.textMuted} />
                                    <Text style={styles.reminderDate}>{item.date}</Text>
                                    <Ionicons name="time-outline" size={12} color={colors.textMuted} style={{ marginLeft: 8 }} />
                                    <Text style={styles.reminderDate}>{item.time}</Text>
                                    {item.repeat && (<><Ionicons name="repeat" size={12} color={colors.accent} style={{ marginLeft: 8 }} /><Text style={[styles.reminderDate, { color: colors.accent }]}>{item.repeat}</Text></>)}
                                </View>
                            </View>
                            <View style={styles.actions}>
                                <TouchableOpacity onPress={() => handleEdit(item)}><Ionicons name="pencil-outline" size={18} color={colors.textSecondary} /></TouchableOpacity>
                                <TouchableOpacity onPress={() => handleDelete(item.id)} style={{ marginLeft: 8 }}><Ionicons name="trash-outline" size={18} color={colors.error} /></TouchableOpacity>
                            </View>
                        </View>
                    </Card>
                )}
                ListEmptyComponent={<View style={styles.empty}><Ionicons name="alarm-outline" size={64} color={colors.textMuted} /><Text style={styles.emptyTitle}>No reminders</Text><Text style={styles.emptySubtitle}>Tap + to add one</Text></View>} />
            <FloatingButton icon="add" onPress={() => { resetForm(); setModalVisible(true); }} />
            <Modal visible={modalVisible} onClose={() => { setModalVisible(false); resetForm(); }} title={editingReminder ? 'Edit Reminder' : 'New Reminder'}>
                <Input label="Title" placeholder="Reminder title" value={title} onChangeText={setTitle} required />

                <Text style={styles.formLabel}>Date</Text>
                <TouchableOpacity style={styles.dateButton} onPress={() => setShowDatePicker(true)}>
                    <Ionicons name="calendar-outline" size={20} color={colors.textSecondary} />
                    <Text style={styles.dateButtonText}>{date}</Text>
                </TouchableOpacity>

                <Text style={styles.formLabel}>Time</Text>
                <TouchableOpacity style={styles.dateButton} onPress={() => setShowTimePicker(true)}>
                    <Ionicons name="time-outline" size={20} color={colors.textSecondary} />
                    <Text style={styles.dateButtonText}>{time}</Text>
                </TouchableOpacity>

                {(showDatePicker || showTimePicker) && (
                    <DateTimePicker
                        value={showDatePicker ? new Date(date) : new Date(`${date}T${time}:00`)}
                        mode={showDatePicker ? 'date' : 'time'}
                        display={Platform.OS === 'ios' ? 'spinner' : 'default'}
                        onChange={(event, selectedDate) => {
                            if (showDatePicker) {
                                setShowDatePicker(false);
                                if (selectedDate) setDate(format(selectedDate, 'yyyy-MM-dd'));
                            } else {
                                setShowTimePicker(false);
                                if (selectedDate) setTime(format(selectedDate, 'HH:mm'));
                            }
                        }}
                    />
                )}
                <View style={styles.repeatRow}>
                    <Text style={styles.formLabel}>Repeat</Text>
                    <Switch value={repeatEnabled} onValueChange={setRepeatEnabled} trackColor={{ true: colors.primary }} />
                </View>
                {repeatEnabled && (
                    <View style={styles.repeatOptions}>
                        {(['daily', 'weekly', 'monthly'] as const).map(t => (
                            <TouchableOpacity key={t} onPress={() => setRepeatType(t)} style={[styles.repeatOption, repeatType === t && styles.repeatActive]}>
                                <Text style={[styles.repeatText, repeatType === t && styles.repeatTextActive]}>{t}</Text>
                            </TouchableOpacity>
                        ))}
                    </View>
                )}
                <View style={styles.buttons}>
                    <Button title="Cancel" variant="ghost" onPress={() => { setModalVisible(false); resetForm(); }} style={{ flex: 1, marginRight: 8 }} />
                    <Button title={editingReminder ? 'Update' : 'Create'} onPress={handleSave} style={{ flex: 1 }} />
                </View>
            </Modal>

            {/* Alarm Triggered Modal */}
            <Modal visible={alarmTriggered} onClose={dismissAlarm} title="⏰ Alarm!">
                <View style={styles.alarmModalContent}>
                    <Ionicons name="alarm" size={64} color={colors.primary} />
                    <Text style={styles.alarmTitle}>{currentAlarm?.title}</Text>
                    <Text style={styles.alarmTime}>{currentAlarm?.time} - {currentAlarm?.date}</Text>
                    <View style={styles.alarmButtons}>
                        <Button
                            title="Snooze 5 min"
                            variant="ghost"
                            onPress={() => snoozeAlarm(5)}
                            style={{ flex: 1, marginRight: 8 }}
                        />
                        <Button
                            title="Dismiss"
                            onPress={dismissAlarm}
                            style={{ flex: 1 }}
                        />
                    </View>
                </View>
            </Modal>
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: colors.background },
    header: { paddingHorizontal: spacing.xl, paddingVertical: spacing.lg },
    title: { ...typography.h3, color: colors.textPrimary },
    subtitle: { ...typography.bodySmall, color: colors.textSecondary, marginTop: spacing.xs },
    listContent: { padding: spacing.lg, paddingBottom: 100 },
    reminderCard: { marginBottom: spacing.md },
    completedCard: { opacity: 0.6 },
    reminderRow: { flexDirection: 'row', alignItems: 'center' },
    checkbox: { width: 22, height: 22, borderRadius: 11, borderWidth: 2, borderColor: colors.border, marginRight: spacing.md, alignItems: 'center', justifyContent: 'center' },
    checkboxDone: { backgroundColor: colors.success, borderColor: colors.success },
    reminderInfo: { flex: 1 },
    reminderTitle: { ...typography.label, color: colors.textPrimary },
    textDone: { textDecorationLine: 'line-through', color: colors.textMuted },
    reminderMeta: { flexDirection: 'row', alignItems: 'center', marginTop: spacing.xs },
    reminderDate: { ...typography.caption, color: colors.textMuted, marginLeft: 4 },
    actions: { flexDirection: 'row' },
    empty: { alignItems: 'center', paddingVertical: spacing['6xl'] },
    emptyTitle: { ...typography.h5, color: colors.textSecondary, marginTop: spacing.lg },
    emptySubtitle: { ...typography.body, color: colors.textMuted, marginTop: spacing.sm },
    formLabel: { ...typography.label, color: colors.textPrimary, marginBottom: spacing.xs, marginTop: spacing.xs },
    dateButton: { flexDirection: 'row', alignItems: 'center', backgroundColor: colors.surface, borderRadius: borderRadius.lg, padding: spacing.md, borderWidth: 1, borderColor: colors.border, marginBottom: spacing.md },
    dateButtonText: { ...typography.body, color: colors.textPrimary, marginLeft: spacing.sm },
    repeatRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: spacing.md, marginTop: spacing.sm },
    repeatOptions: { flexDirection: 'row', marginBottom: spacing.lg },
    repeatOption: { flex: 1, paddingVertical: spacing.sm, alignItems: 'center', backgroundColor: colors.surface, borderRadius: borderRadius.lg, marginRight: spacing.sm },
    repeatActive: { backgroundColor: colors.primary },
    repeatText: { ...typography.labelSmall, color: colors.textSecondary },
    repeatTextActive: { color: colors.white },
    buttons: { flexDirection: 'row', marginTop: spacing.lg },
    alarmModalContent: { alignItems: 'center', paddingVertical: spacing.xl },
    alarmTitle: { ...typography.h4, color: colors.textPrimary, marginTop: spacing.lg, textAlign: 'center' },
    alarmTime: { ...typography.body, color: colors.textSecondary, marginTop: spacing.sm },
    alarmButtons: { flexDirection: 'row', marginTop: spacing.xl, width: '100%' },
});

export default RemindersScreen;
