import React, { useState, useEffect } from 'react';
import {
    View,
    Text,
    StyleSheet,
    FlatList,
    TouchableOpacity,
    Alert,
    Platform,
} from 'react-native';
import DateTimePicker from '@react-native-community/datetimepicker';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { colors } from '../constants/colors';
import { typography } from '../constants/typography';
import { spacing, borderRadius } from '../constants/spacing';
import { Card, FloatingButton, Modal, Input, Button } from '../components';
import { taskStorage, Task } from '../storage/taskStorage';

type Priority = 'low' | 'medium' | 'high';
type Status = 'pending' | 'in_progress' | 'completed';

const priorityColors = {
    low: colors.priorityLow,
    medium: colors.priorityMedium,
    high: colors.priorityHigh,
};

const statusLabels = {
    pending: 'To Do',
    in_progress: 'In Progress',
    completed: 'Done',
};

export const TasksScreen: React.FC = () => {
    const [tasks, setTasks] = useState<Task[]>([]);
    const [modalVisible, setModalVisible] = useState(false);
    const [editingTask, setEditingTask] = useState<Task | null>(null);
    const [filter, setFilter] = useState<Status | 'all'>('all');
    const [showDatePicker, setShowDatePicker] = useState(false);

    // Form state
    const [title, setTitle] = useState('');
    const [description, setDescription] = useState('');
    const [priority, setPriority] = useState<Priority>('medium');
    const [dueDate, setDueDate] = useState('');

    useEffect(() => {
        loadTasks();
    }, []);

    const loadTasks = async () => {
        const loadedTasks = await taskStorage.getTasks();
        setTasks(loadedTasks);
    };

    const resetForm = () => {
        setTitle('');
        setDescription('');
        setPriority('medium');
        setDueDate('');
        setEditingTask(null);
    };

    const handleSave = async () => {
        if (!title.trim()) {
            Alert.alert('Error', 'Please enter a task title');
            return;
        }

        const taskData: Omit<Task, 'id' | 'createdAt' | 'updatedAt'> = {
            title: title.trim(),
            description: description.trim(),
            priority,
            status: editingTask?.status || 'pending',
            dueDate: dueDate || undefined,
        };

        if (editingTask) {
            await taskStorage.updateTask(editingTask.id, taskData);
        } else {
            await taskStorage.addTask(taskData);
        }

        resetForm();
        setModalVisible(false);
        loadTasks();
    };

    const handleEdit = (task: Task) => {
        setEditingTask(task);
        setTitle(task.title);
        setDescription(task.description || '');
        setPriority(task.priority);
        setDueDate(task.dueDate || '');
        setModalVisible(true);
    };

    const handleDelete = async (taskId: string) => {
        Alert.alert('Delete Task', 'Are you sure you want to delete this task?', [
            { text: 'Cancel', style: 'cancel' },
            {
                text: 'Delete',
                style: 'destructive',
                onPress: async () => {
                    await taskStorage.deleteTask(taskId);
                    loadTasks();
                },
            },
        ]);
    };

    const handleStatusChange = async (task: Task) => {
        const statusOrder: Status[] = ['pending', 'in_progress', 'completed'];
        const currentIndex = statusOrder.indexOf(task.status);
        const nextStatus = statusOrder[(currentIndex + 1) % statusOrder.length];

        await taskStorage.updateTask(task.id, { status: nextStatus });
        loadTasks();
    };

    const filteredTasks = filter === 'all'
        ? tasks
        : tasks.filter((t) => t.status === filter);

    const renderTask = ({ item }: { item: Task }) => (
        <Card
            style={styles.taskCard}
            onPress={() => handleStatusChange(item)}
        >
            <View style={styles.taskHeader}>
                <View style={styles.taskTitleContainer}>
                    <TouchableOpacity
                        onPress={() => handleStatusChange(item)}
                        style={[
                            styles.checkbox,
                            item.status === 'completed' && styles.checkboxCompleted,
                        ]}
                    >
                        {item.status === 'completed' && (
                            <Ionicons name="checkmark" size={14} color={colors.white} />
                        )}
                    </TouchableOpacity>
                    <View style={styles.taskInfo}>
                        <Text
                            style={[
                                styles.taskTitle,
                                item.status === 'completed' && styles.taskTitleCompleted,
                            ]}
                        >
                            {item.title}
                        </Text>
                        {item.description && (
                            <Text style={styles.taskDescription} numberOfLines={2}>
                                {item.description}
                            </Text>
                        )}
                    </View>
                </View>
                <View style={styles.taskActions}>
                    <TouchableOpacity onPress={() => handleEdit(item)} style={styles.actionIcon}>
                        <Ionicons name="pencil-outline" size={18} color={colors.textSecondary} />
                    </TouchableOpacity>
                    <TouchableOpacity onPress={() => handleDelete(item.id)} style={styles.actionIcon}>
                        <Ionicons name="trash-outline" size={18} color={colors.error} />
                    </TouchableOpacity>
                </View>
            </View>

            <View style={styles.taskMeta}>
                <View
                    style={[
                        styles.priorityBadge,
                        { backgroundColor: `${priorityColors[item.priority]}20` },
                    ]}
                >
                    <View
                        style={[styles.priorityDot, { backgroundColor: priorityColors[item.priority] }]}
                    />
                    <Text style={[styles.priorityText, { color: priorityColors[item.priority] }]}>
                        {item.priority}
                    </Text>
                </View>

                <View style={styles.statusBadge}>
                    <Text style={styles.statusText}>{statusLabels[item.status]}</Text>
                </View>

                {item.dueDate && (
                    <View style={styles.dueDateContainer}>
                        <Ionicons name="calendar-outline" size={12} color={colors.textMuted} />
                        <Text style={styles.dueDate}>{item.dueDate}</Text>
                    </View>
                )}
            </View>
        </Card>
    );

    return (
        <SafeAreaView style={styles.container}>
            {/* Header */}
            <View style={styles.header}>
                <View>
                    <Text style={styles.title}>Tasks</Text>
                    <Text style={styles.subtitle}>
                        {tasks.filter((t) => t.status !== 'completed').length} tasks remaining
                    </Text>
                </View>
            </View>

            {/* Filters */}
            <View style={styles.filtersContainer}>
                {(['all', 'pending', 'in_progress', 'completed'] as const).map((f) => (
                    <TouchableOpacity
                        key={f}
                        onPress={() => setFilter(f)}
                        style={[styles.filterButton, filter === f && styles.filterButtonActive]}
                    >
                        <Text
                            style={[styles.filterText, filter === f && styles.filterTextActive]}
                        >
                            {f === 'all' ? 'All' : statusLabels[f as Status]}
                        </Text>
                    </TouchableOpacity>
                ))}
            </View>

            {/* Task List */}
            <FlatList
                data={filteredTasks}
                renderItem={renderTask}
                keyExtractor={(item) => item.id}
                contentContainerStyle={styles.listContent}
                showsVerticalScrollIndicator={false}
                ListEmptyComponent={
                    <View style={styles.emptyState}>
                        <Ionicons name="checkbox-outline" size={64} color={colors.textMuted} />
                        <Text style={styles.emptyTitle}>No tasks yet</Text>
                        <Text style={styles.emptySubtitle}>
                            Tap the + button to add your first task
                        </Text>
                    </View>
                }
            />

            {/* Add Task FAB */}
            <FloatingButton
                icon="add"
                onPress={() => {
                    resetForm();
                    setModalVisible(true);
                }}
            />

            {/* Add/Edit Task Modal */}
            <Modal
                visible={modalVisible}
                onClose={() => {
                    setModalVisible(false);
                    resetForm();
                }}
                title={editingTask ? 'Edit Task' : 'New Task'}
            >
                <Input
                    label="Title"
                    placeholder="Enter task title"
                    value={title}
                    onChangeText={setTitle}
                    required
                />

                <Input
                    label="Description"
                    placeholder="Enter task description (optional)"
                    value={description}
                    onChangeText={setDescription}
                    multiline={true}
                    numberOfLines={3}
                />

                <Text style={styles.formLabel}>Priority</Text>
                <View style={styles.prioritySelector}>
                    {(['low', 'medium', 'high'] as Priority[]).map((p) => (
                        <TouchableOpacity
                            key={p}
                            onPress={() => setPriority(p)}
                            style={[
                                styles.priorityOption,
                                priority === p && { backgroundColor: `${priorityColors[p]}30` },
                            ]}
                        >
                            <View
                                style={[styles.priorityDot, { backgroundColor: priorityColors[p] }]}
                            />
                            <Text
                                style={[
                                    styles.priorityOptionText,
                                    priority === p && { color: priorityColors[p] },
                                ]}
                            >
                                {p.charAt(0).toUpperCase() + p.slice(1)}
                            </Text>
                        </TouchableOpacity>
                    ))}
                </View>

                <Text style={styles.formLabel}>Due Date</Text>
                <TouchableOpacity
                    style={styles.dateButton}
                    onPress={() => setShowDatePicker(true)}
                >
                    <Ionicons name="calendar-outline" size={20} color={colors.textSecondary} />
                    <Text style={[styles.dateButtonText, !dueDate && styles.placeholderText]}>
                        {dueDate || 'Select Due Date'}
                    </Text>
                </TouchableOpacity>

                {showDatePicker && (
                    <DateTimePicker
                        value={dueDate ? new Date(dueDate) : new Date()}
                        mode="date"
                        display={Platform.OS === 'ios' ? 'spinner' : 'default'}
                        onChange={(event, selectedDate) => {
                            setShowDatePicker(false);
                            if (selectedDate) {
                                setDueDate(selectedDate.toISOString().split('T')[0]);
                            }
                        }}
                    />
                )}

                <View style={styles.modalButtons}>
                    <Button
                        title="Cancel"
                        variant="ghost"
                        onPress={() => {
                            setModalVisible(false);
                            resetForm();
                        }}
                        style={styles.cancelButton}
                    />
                    <Button
                        title={editingTask ? 'Update' : 'Create'}
                        onPress={handleSave}
                        style={styles.saveButton}
                    />
                </View>
            </Modal>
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
        paddingVertical: spacing.lg,
    },
    title: {
        ...typography.h3,
        color: colors.textPrimary,
    },
    subtitle: {
        ...typography.bodySmall,
        color: colors.textSecondary,
        marginTop: spacing.xs,
    },
    filtersContainer: {
        flexDirection: 'row',
        paddingHorizontal: spacing.lg,
        paddingBottom: spacing.md,
    },
    filterButton: {
        paddingVertical: spacing.sm,
        paddingHorizontal: spacing.md,
        marginRight: spacing.sm,
        borderRadius: borderRadius.full,
        backgroundColor: colors.surface,
    },
    filterButtonActive: {
        backgroundColor: colors.primary,
    },
    filterText: {
        ...typography.labelSmall,
        color: colors.textSecondary,
    },
    filterTextActive: {
        color: colors.white,
    },
    listContent: {
        padding: spacing.lg,
        paddingBottom: 100,
    },
    taskCard: {
        marginBottom: spacing.md,
    },
    taskHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'flex-start',
    },
    taskTitleContainer: {
        flex: 1,
        flexDirection: 'row',
        alignItems: 'flex-start',
    },
    checkbox: {
        width: 22,
        height: 22,
        borderRadius: 6,
        borderWidth: 2,
        borderColor: colors.border,
        marginRight: spacing.md,
        marginTop: 2,
        alignItems: 'center',
        justifyContent: 'center',
    },
    checkboxCompleted: {
        backgroundColor: colors.success,
        borderColor: colors.success,
    },
    taskInfo: {
        flex: 1,
    },
    taskTitle: {
        ...typography.label,
        color: colors.textPrimary,
    },
    taskTitleCompleted: {
        textDecorationLine: 'line-through',
        color: colors.textMuted,
    },
    taskDescription: {
        ...typography.bodySmall,
        color: colors.textSecondary,
        marginTop: spacing.xs,
    },
    taskActions: {
        flexDirection: 'row',
        marginLeft: spacing.sm,
    },
    actionIcon: {
        padding: spacing.xs,
        marginLeft: spacing.xs,
    },
    taskMeta: {
        flexDirection: 'row',
        alignItems: 'center',
        marginTop: spacing.md,
        flexWrap: 'wrap',
        gap: spacing.sm,
    },
    priorityBadge: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingVertical: spacing.xs,
        paddingHorizontal: spacing.sm,
        borderRadius: borderRadius.full,
    },
    priorityDot: {
        width: 6,
        height: 6,
        borderRadius: 3,
        marginRight: spacing.xs,
    },
    priorityText: {
        ...typography.caption,
        textTransform: 'capitalize',
        fontWeight: '600',
    },
    statusBadge: {
        paddingVertical: spacing.xs,
        paddingHorizontal: spacing.sm,
        borderRadius: borderRadius.full,
        backgroundColor: colors.surface,
    },
    statusText: {
        ...typography.caption,
        color: colors.textSecondary,
    },
    dueDateContainer: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    dueDate: {
        ...typography.caption,
        color: colors.textMuted,
        marginLeft: spacing.xs,
    },
    emptyState: {
        alignItems: 'center',
        justifyContent: 'center',
        paddingVertical: spacing['6xl'],
    },
    emptyTitle: {
        ...typography.h5,
        color: colors.textSecondary,
        marginTop: spacing.lg,
    },
    emptySubtitle: {
        ...typography.body,
        color: colors.textMuted,
        marginTop: spacing.sm,
        textAlign: 'center',
    },
    formLabel: {
        ...typography.label,
        color: colors.textPrimary,
        marginBottom: spacing.sm,
    },
    prioritySelector: {
        flexDirection: 'row',
        marginBottom: spacing.lg,
    },
    priorityOption: {
        flex: 1,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        paddingVertical: spacing.md,
        marginRight: spacing.sm,
        borderRadius: borderRadius.lg,
        backgroundColor: colors.surface,
    },
    dateButton: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: colors.surface,
        borderRadius: borderRadius.lg,
        padding: spacing.md,
        borderWidth: 1,
        borderColor: colors.border,
        marginBottom: spacing.lg,
    },
    dateButtonText: {
        ...typography.body,
        color: colors.textPrimary,
        marginLeft: spacing.sm,
    },
    placeholderText: {
        color: colors.textMuted,
    },
    priorityOptionText: {
        ...typography.labelSmall,
        color: colors.textSecondary,
    },
    modalButtons: {
        flexDirection: 'row',
        marginTop: spacing.lg,
    },
    cancelButton: {
        flex: 1,
        marginRight: spacing.sm,
    },
    saveButton: {
        flex: 1,
    },
});

export default TasksScreen;
