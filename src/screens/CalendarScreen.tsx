import React, { useState, useEffect } from 'react';
import {
    View,
    Text,
    StyleSheet,
    TouchableOpacity,
    FlatList,
    Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { Calendar, DateData } from 'react-native-calendars';
import { colors } from '../constants/colors';
import { typography } from '../constants/typography';
import { spacing, borderRadius } from '../constants/spacing';
import { Card, FloatingButton, Modal, Input, Button } from '../components';
import { eventStorage, CalendarEvent } from '../storage/eventStorage';
import { format, parseISO, isToday } from 'date-fns';

export const CalendarScreen: React.FC = () => {
    const [events, setEvents] = useState<CalendarEvent[]>([]);
    const [selectedDate, setSelectedDate] = useState(format(new Date(), 'yyyy-MM-dd'));
    const [modalVisible, setModalVisible] = useState(false);
    const [editingEvent, setEditingEvent] = useState<CalendarEvent | null>(null);
    const [title, setTitle] = useState('');
    const [description, setDescription] = useState('');
    const [startTime, setStartTime] = useState('09:00');
    const [endTime, setEndTime] = useState('10:00');
    const [eventColor, setEventColor] = useState(colors.primary);

    const colorOptions = [colors.primary, colors.secondary, colors.accent, colors.success, colors.warning];

    useEffect(() => { loadEvents(); }, []);

    const loadEvents = async () => {
        const loadedEvents = await eventStorage.getEvents();
        setEvents(loadedEvents);
    };

    const resetForm = () => {
        setTitle(''); setDescription(''); setStartTime('09:00'); setEndTime('10:00');
        setEventColor(colors.primary); setEditingEvent(null);
    };

    const handleSave = async () => {
        if (!title.trim()) { Alert.alert('Error', 'Please enter an event title'); return; }
        const eventData = { title: title.trim(), description: description.trim(), date: selectedDate, startTime, endTime, color: eventColor };
        if (editingEvent) { await eventStorage.updateEvent(editingEvent.id, eventData); }
        else { await eventStorage.addEvent(eventData); }
        resetForm(); setModalVisible(false); loadEvents();
    };

    const handleEdit = (event: CalendarEvent) => {
        setEditingEvent(event); setTitle(event.title); setDescription(event.description || '');
        setStartTime(event.startTime); setEndTime(event.endTime); setEventColor(event.color || colors.primary);
        setSelectedDate(event.date); setModalVisible(true);
    };

    const handleDelete = async (eventId: string) => {
        Alert.alert('Delete Event', 'Are you sure?', [{ text: 'Cancel', style: 'cancel' },
        { text: 'Delete', style: 'destructive', onPress: async () => { await eventStorage.deleteEvent(eventId); loadEvents(); } }]);
    };

    const getMarkedDates = () => {
        const marked: { [key: string]: any } = {};
        events.forEach((event) => {
            if (!marked[event.date]) { marked[event.date] = { dots: [{ color: event.color || colors.primary }] }; }
            else { marked[event.date].dots.push({ color: event.color || colors.primary }); }
        });
        marked[selectedDate] = { ...marked[selectedDate], selected: true, selectedColor: colors.primary };
        return marked;
    };

    const selectedDateEvents = events.filter((e) => e.date === selectedDate);

    return (
        <SafeAreaView style={styles.container}>
            <View style={styles.header}>
                <Text style={styles.title}>Calendar</Text>
                <Text style={styles.subtitle}>{isToday(parseISO(selectedDate)) ? 'Today' : format(parseISO(selectedDate), 'EEEE, MMMM d')}</Text>
            </View>
            <Calendar current={selectedDate} onDayPress={(day: DateData) => setSelectedDate(day.dateString)} markingType="multi-dot" markedDates={getMarkedDates()}
                theme={{ backgroundColor: colors.background, calendarBackground: colors.background, textSectionTitleColor: colors.textSecondary, selectedDayBackgroundColor: colors.primary, selectedDayTextColor: colors.white, todayTextColor: colors.primary, dayTextColor: colors.textPrimary, textDisabledColor: colors.textMuted, monthTextColor: colors.textPrimary, arrowColor: colors.primary }} style={styles.calendar} />
            <View style={styles.eventsSection}>
                <Text style={styles.eventsTitle}>{selectedDateEvents.length} Events</Text>
                <FlatList data={selectedDateEvents} keyExtractor={(item) => item.id} contentContainerStyle={styles.eventsList}
                    renderItem={({ item }) => (
                        <Card style={[styles.eventCard, { borderLeftColor: item.color || colors.primary }]}>
                            <View style={styles.eventHeader}>
                                <Text style={styles.eventTime}>{item.startTime} - {item.endTime}</Text>
                                <View style={styles.eventActions}>
                                    <TouchableOpacity onPress={() => handleEdit(item)}><Ionicons name="pencil-outline" size={16} color={colors.textSecondary} /></TouchableOpacity>
                                    <TouchableOpacity onPress={() => handleDelete(item.id)} style={{ marginLeft: 8 }}><Ionicons name="trash-outline" size={16} color={colors.error} /></TouchableOpacity>
                                </View>
                            </View>
                            <Text style={styles.eventTitle}>{item.title}</Text>
                            {item.description && <Text style={styles.eventDescription}>{item.description}</Text>}
                        </Card>
                    )}
                    ListEmptyComponent={<View style={styles.emptyEvents}><Ionicons name="calendar-clear-outline" size={40} color={colors.textMuted} /><Text style={styles.emptyText}>No events</Text></View>} />
            </View>
            <FloatingButton icon="add" onPress={() => { resetForm(); setModalVisible(true); }} />
            <Modal visible={modalVisible} onClose={() => { setModalVisible(false); resetForm(); }} title={editingEvent ? 'Edit Event' : 'New Event'}>
                <Input label="Title" placeholder="Event title" value={title} onChangeText={setTitle} required />
                <Input label="Description" placeholder="Optional" value={description} onChangeText={setDescription} multiline={true} />
                <View style={styles.timeRow}>
                    <View style={{ flex: 1, marginRight: 8 }}><Input label="Start" placeholder="HH:MM" value={startTime} onChangeText={setStartTime} /></View>
                    <View style={{ flex: 1 }}><Input label="End" placeholder="HH:MM" value={endTime} onChangeText={setEndTime} /></View>
                </View>
                <Text style={styles.formLabel}>Color</Text>
                <View style={styles.colorPicker}>
                    {colorOptions.map((color) => (<TouchableOpacity key={color} onPress={() => setEventColor(color)} style={[styles.colorOption, { backgroundColor: color }, eventColor === color && styles.colorSelected]}>{eventColor === color && <Ionicons name="checkmark" size={16} color={colors.white} />}</TouchableOpacity>))}
                </View>
                <View style={styles.modalButtons}>
                    <Button title="Cancel" variant="ghost" onPress={() => { setModalVisible(false); resetForm(); }} style={{ flex: 1, marginRight: 8 }} />
                    <Button title={editingEvent ? 'Update' : 'Create'} onPress={handleSave} style={{ flex: 1 }} />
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
    calendar: { marginHorizontal: spacing.md, borderRadius: borderRadius.xl },
    eventsSection: { flex: 1, paddingHorizontal: spacing.lg, paddingTop: spacing.lg },
    eventsTitle: { ...typography.label, color: colors.textSecondary, marginBottom: spacing.md },
    eventsList: { paddingBottom: 100 },
    eventCard: { marginBottom: spacing.md, borderLeftWidth: 4, paddingLeft: spacing.md },
    eventHeader: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: spacing.xs },
    eventTime: { ...typography.labelSmall, color: colors.textSecondary },
    eventActions: { flexDirection: 'row' },
    eventTitle: { ...typography.label, color: colors.textPrimary },
    eventDescription: { ...typography.bodySmall, color: colors.textSecondary, marginTop: spacing.xs },
    emptyEvents: { alignItems: 'center', paddingVertical: spacing['3xl'] },
    emptyText: { ...typography.body, color: colors.textMuted, marginTop: spacing.md },
    timeRow: { flexDirection: 'row' },
    formLabel: { ...typography.label, color: colors.textPrimary, marginBottom: spacing.sm },
    colorPicker: { flexDirection: 'row', marginBottom: spacing.lg },
    colorOption: { width: 40, height: 40, borderRadius: 20, marginRight: spacing.md, alignItems: 'center', justifyContent: 'center' },
    colorSelected: { borderWidth: 3, borderColor: colors.white },
    modalButtons: { flexDirection: 'row', marginTop: spacing.lg },
});

export default CalendarScreen;
