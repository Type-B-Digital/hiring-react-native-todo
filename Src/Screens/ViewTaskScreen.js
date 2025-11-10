import React, { useState, useContext, useCallback } from 'react';
import {
    View,
    Text,
    TextInput,
    TouchableOpacity,
    StyleSheet,
    SafeAreaView,
} from 'react-native';
import { Picker } from '@react-native-picker/picker';
import DateTimePickerModal from 'react-native-modal-datetime-picker';
import { heightPercentageToDP as hp } from 'react-native-responsive-screen';
import { Feather } from '@expo/vector-icons';
import { useNavigation, useRoute, useFocusEffect } from '@react-navigation/native';
import Toast from 'react-native-toast-message';

// Context
import { TaskContext } from '../Context/TaskContext';
import { Colors } from '../Styles/Colors';
import { TextStyles } from '../Styles/TextStyles';

const ViewTaskScreen = () => {
    const { params } = useRoute();
    const navigation = useNavigation();
    const { task, item, index } = params;
    const taskData = task || item;

    const { updateTask, deleteTask } = useContext(TaskContext);

    const [form, setForm] = useState({
        title: taskData?.title || '',
        description: taskData?.description || '',
        date: taskData?.date ? new Date(taskData.date) : null,
        time: taskData?.time ? new Date(taskData.time) : null,
        priority: taskData?.priority || null,
    });
    const [showPicker, setShowPicker] = useState(null);

    useFocusEffect(
        useCallback(() => {
            setForm({
                title: taskData?.title || '',
                description: taskData?.description || '',
                date: taskData?.date ? new Date(taskData.date) : null,
                time: taskData?.time ? new Date(taskData.time) : null,
                priority: taskData?.priority || null,
            });
            setShowPicker(null);
        }, [taskData])
    );

    const handleChange = (key, value) =>
        setForm(prev => ({ ...prev, [key]: value }));

    const allFieldsFilled =
        form.title && form.description && form.date && form.time && form.priority;

    const handleSave = async () => {
        if (!allFieldsFilled) {
            Toast.show({
                type: 'error',
                text1: 'All fields are required.',
            });
            return;
        }

        try {
            await updateTask(taskData.id, {
                ...form,
                date: form.date.toISOString(),
                time: form.time.toISOString(),
            });
            Toast.show({
                type: 'success',
                text1: 'Task updated successfully!',
            });
            navigation.goBack();
        } catch (err) {
            Toast.show({
                type: 'error',
                text1: 'Failed to update task',
                text2: err.message,
            });
        }
    };

    const handleDelete = async () => {
        try {
            await deleteTask(taskData.id);
            Toast.show({
                type: 'success',
                text1: 'Task deleted.',
            });
            navigation.goBack();
        } catch (err) {
            Toast.show({
                type: 'error',
                text1: 'Failed to delete task',
                text2: err.message,
            });
        }
    };

    return (
        <SafeAreaView style={styles.container}>
            {/* Title */}
            <Text style={[TextStyles.F16Weight500N40, { marginBottom: hp(1) }]}>Task Title</Text>
            <TextInput
                style={styles.input}
                value={form.title}
                onChangeText={text => handleChange('title', text)}
                placeholder="Enter task title"
                placeholderTextColor={Colors.Neutral60}
            />

            {/* Description */}
            <Text style={[TextStyles.F16Weight500N40, { marginBottom: hp(1) }]}>Task Description</Text>
            <TextInput
                style={[styles.input, styles.textArea]}
                value={form.description}
                onChangeText={text => handleChange('description', text)}
                multiline
                placeholder="Enter task description"
                placeholderTextColor={Colors.Neutral60}
            />

            {/* Date and Time */}
            <Text style={[TextStyles.F16Weight500N40, { marginBottom: hp(1) }]}>Date and Time</Text>
            <View style={{ flexDirection: 'row', gap: 10, marginBottom: hp(2) }}>
                {/* Date Input */}
                <TouchableOpacity
                    style={[styles.input, { flex: 1, marginBottom: 0 }]}
                    onPress={() => setShowPicker('date')}
                    activeOpacity={0.7}
                >
                    <Text style={{ color: form.date ? Colors.Neutral20 : Colors.Neutral60, fontSize: 18 }}>
                        {form.date ? new Date(form.date).toLocaleDateString() : 'Select date'}
                    </Text>
                </TouchableOpacity>
                {/* Time Input */}
                <TouchableOpacity
                    style={[styles.input, { flex: 1, marginBottom: 0 }]}
                    onPress={() => setShowPicker('time')}
                    activeOpacity={0.7}
                >
                    <Text style={{ color: form.time ? Colors.Neutral20 : Colors.Neutral60, fontSize: 18 }}>
                        {form.time ? new Date(form.time).toLocaleTimeString() : 'Select time'}
                    </Text>
                </TouchableOpacity>
            </View>

            {/* Priority Input */}
            <Text style={[TextStyles.F16Weight500N40, { marginBottom: hp(1) }]}>Priority</Text>
            <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: hp(2) }}>
                <View style={styles.priorityInput}>
                    <Picker
                        selectedValue={form.priority}
                        style={{ color: Colors.Neutral20, height: hp(6), fontSize: hp(2) }}
                        dropdownIconColor={Colors.Neutral40}
                        onValueChange={itemValue => handleChange('priority', itemValue)}
                        mode="dropdown"
                    >
                        <Picker.Item label="Select priority" value={null} color={Colors.Neutral60} />
                        <Picker.Item label="Low" value="low" />
                        <Picker.Item label="Medium" value="medium" />
                        <Picker.Item label="High" value="high" />
                    </Picker>
                </View>
                <Feather name="flag" size={hp(3)} color={Colors.Neutral60} />
            </View>

            {/* Date and Time Picker */}
            <DateTimePickerModal
                isVisible={showPicker === 'date'}
                mode="date"
                date={form.date || new Date()}
                onConfirm={date => {
                    setShowPicker(null);
                    handleChange('date', date);
                }}
                onCancel={() => setShowPicker(null)}
                display='spinner'
                themeVariant="dark"
            />
            <DateTimePickerModal
                isVisible={showPicker === 'time'}
                mode="time"
                date={form.time || new Date()}
                onConfirm={time => {
                    setShowPicker(null);
                    handleChange('time', time);
                }}
                onCancel={() => setShowPicker(null)}
                themeVariant="dark"
                display={'spinner'}
                is24Hour={true}
            />

            {/* Save & Delete Buttons */}
            <TouchableOpacity
                style={[styles.saveButton, { opacity: allFieldsFilled ? 0.9 : 0.5 }]}
                activeOpacity={0.6}
                onPress={handleSave}
            >
                <Text style={TextStyles.R16N10}>Save Changes</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.deleteButton} onPress={handleDelete}>
                <Text style={TextStyles.R16N10}>Delete Task</Text>
            </TouchableOpacity>
        </SafeAreaView>
    );
};

export default ViewTaskScreen;

const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: hp(2),
        backgroundColor: '#121212',
    },
    input: {
        backgroundColor: Colors.Primary100,
        color: '#FFFFFF',
        fontSize: hp(2),
        height: hp(6),
        padding: hp(1.5),
        marginBottom: hp(2),
        borderRadius: hp(1),
        justifyContent: 'center',
    },
    textArea: {
        height: hp(15),
        textAlignVertical: 'top',
    },
    priorityInput: {
        width: hp(22),
        marginRight: hp(1),
        backgroundColor: Colors.Primary100,
        borderRadius: hp(1),
        justifyContent: 'center'
    },
    saveButton: {
        backgroundColor: "#00C2FF",
        padding: hp(2),
        borderRadius: hp(1),
        alignItems: 'center',
        marginBottom: hp(1),
    },
    deleteButton: {
        backgroundColor: "#f44336",
        padding: hp(2),
        borderRadius: hp(1),
        alignItems: 'center',
    },
});
