import React, { useState, useContext } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView
} from 'react-native';
import { heightPercentageToDP as hp } from 'react-native-responsive-screen';
import DateTimePickerModal from "react-native-modal-datetime-picker";
import { useFocusEffect } from '@react-navigation/native';
import { useCallback } from 'react';
import { Feather } from '@expo/vector-icons';
import { Picker } from '@react-native-picker/picker';
import Toast from 'react-native-toast-message';

// Context
import { TaskContext } from '../Context/TaskContext';

// Custom Components
import { Colors } from '../Styles/Colors';
import { TextStyles } from '../Styles/TextStyles';

const AddTaskScreen = ({ navigation }) => {
  const [form, setForm] = useState({
    title: '',
    description: '',
    date: null,
    time: null,
    priority: null,
  });
  const [showPicker, setShowPicker] = useState(null);

  // Context
  const { addTask } = useContext(TaskContext);

  // Update handlers
  const handleChange = (key, value) => setForm(prev => ({ ...prev, [key]: value }));

  const handleAddTask = () => {
    if (!AllValuesCheck) {
      Toast.show({
        type: 'error',
        text1: 'Fill all fields before adding.',
      });
      return;
    }

    try {
      addTask(form);
      Toast.show({
        type: 'success',
        text1: 'Task added successfully!',
      });
      navigation.goBack();
    } catch (error) {
      Toast.show({
        type: 'error',
        text1: 'Failed to add task',
        text2: error.message || 'Please try again later.',
      });
    }
  };

  // All Values check
  const AllValuesCheck = form.title && form.description && form.date && form.time && form.priority;

  // Reset fields when the screen is focused
  useFocusEffect(
    useCallback(() => {
      setForm({
        title: '',
        description: '',
        date: null,
        time: null,
        priority: null,
      });
      setShowPicker(null);
    }, [])
  );

  return (
    <SafeAreaView style={styles.container}>

      {/* Title */}
      <Text style={[TextStyles.F16Weight500N40, { marginBottom: hp(1) }]}>Task Title</Text>
      <TextInput
        style={styles.input}
        placeholder="Enter task title"
        placeholderTextColor={Colors.Neutral60}
        value={form.title}
        onChangeText={text => handleChange('title', text)}
      />

      {/* Description */}
      <Text style={[TextStyles.F16Weight500N40, { marginBottom: hp(1) }]}>Task Description</Text>
      <TextInput
        style={[styles.input, styles.textArea]}
        placeholder="Enter task description"
        placeholderTextColor={Colors.Neutral60}
        value={form.description}
        onChangeText={text => handleChange('description', text)}
        multiline
      />

      {/* Date and Time */}
      <Text style={[TextStyles.F16Weight500N40, { marginBottom: hp(1) }]}>
        Date and Time
      </Text>
      <View style={{ flexDirection: 'row', gap: 10, marginBottom: hp(2) }}>
        {/* Date Input */}
        <TouchableOpacity
          style={[styles.input, { flex: 1, marginBottom: 0 }]}
          onPress={() => setShowPicker('date')}
          activeOpacity={0.7}
        >
          <Text style={{ color: form.date ? Colors.Neutral20 : Colors.Neutral60, fontSize: 18 }}>
            {form.date ? form.date.toLocaleDateString() : 'Select date'}
          </Text>
        </TouchableOpacity>
        {/* Time Input */}
        <TouchableOpacity
          style={[styles.input, { flex: 1, marginBottom: 0 }]}
          onPress={() => setShowPicker('time')}
          activeOpacity={0.7}
        >
          <Text style={{ color: form.time ? Colors.Neutral20 : Colors.Neutral60, fontSize: 18 }}>
            {form.time ? form.time.toLocaleTimeString() : 'Select time'}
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

      {/* Add Task Button */}
      <TouchableOpacity
        style={[styles.addButton, { opacity: AllValuesCheck ? 0.9 : 0.5 }]}
        activeOpacity={0.6}
        onPress={handleAddTask}
      >
        <Text style={TextStyles.R16N10}>Add Task</Text>
      </TouchableOpacity>

    </SafeAreaView>
  );
};

export default AddTaskScreen;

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
  addButton: {
    backgroundColor: "#00C2FF",
    padding: hp(2),
    borderRadius: hp(1),
    alignItems: 'center',
  },
});