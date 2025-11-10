import React, { useContext, useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Image,
  SafeAreaView,
  TouchableOpacity,
  ActivityIndicator
} from 'react-native';
import { Feather } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { TaskContext } from '../Context/TaskContext';
import { AuthContext } from '../Context/AuthContext';
import CustomCard from '../Components/TaskCard/Card';
import FilterBar from '../Components/Filter';
import { TextStyles } from '../Styles/TextStyles';
import { Colors } from '../Styles/Colors';
import emptyScreenImage from '../../assets/Images/checklist.png';

const HomeScreen = () => {
  const { tasks, updateTask } = useContext(TaskContext);
  const navigation = useNavigation();

  // Filter state
  const [filterModal, setFilterModal] = useState(false);
  const [selectedPriorities, setSelectedPriorities] = useState([]);
  const [completedFilter, setCompletedFilter] = useState(null);

  // Loading
  const [isLoading, setIsLoading] = useState(true);
  useEffect(() => {
    if (tasks.length === 0) {
      setIsLoading(true);
      const timer = setTimeout(() => setIsLoading(false), 2000);
      return () => clearTimeout(timer);
    } else {
      setIsLoading(false);
    }
  }, [tasks]);

  // Filtering logic
  const sortedTasks = [...tasks].sort((a, b) => new Date(b.date) - new Date(a.date));
  const filteredTasks = sortedTasks.filter(task => {
    let pass = true;
    if (selectedPriorities.length > 0) {
      pass = pass && selectedPriorities.includes(task.priority);
    }
    if (completedFilter !== null) {
      pass = pass && !!task.completed === completedFilter;
    }
    return pass;
  });

  // Toggle complete handler (persisted)
  const handleToggleComplete = (task) => {
    updateTask(task.id, { completed: !task.completed });
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* FilterBar at the top */}
      <FilterBar
        visible={filterModal}
        onOpen={() => setFilterModal(true)}
        onClose={() => setFilterModal(false)}
        selectedPriorities={selectedPriorities}
        setSelectedPriorities={setSelectedPriorities}
        completedFilter={completedFilter}
        setCompletedFilter={setCompletedFilter}
      />

      {/* Empty Screen MSG */}
      {filteredTasks.length === 0 ? (
        isLoading ? (
          <View style={{ alignItems: 'center', justifyContent: 'center', flex: 1 }}>
            <ActivityIndicator size="large" color={Colors.Neutral20} />
          </View>
        ) : (
          <View style={{ alignItems: 'center', justifyContent: 'center' }}>
            <Image
              source={emptyScreenImage}
              style={{ width: 180, height: 180, marginBottom: 16 }}
            />
            <Text style={TextStyles.R20N10}>No tasks available</Text>
            <TouchableOpacity
              style={styles.addButton}
              activeOpacity={0.6}
              onPress={() => navigation.navigate('AddTask')}
            >
              <Feather name="plus" size={32} color={Colors.Neutral10} />
            </TouchableOpacity>
          </View>
        )
      ) : (
        <View style={{ flex: 1 }}>
          {filteredTasks.map((item, index) => (
            <TouchableOpacity
              key={item.id ? item.id : index}
              onPress={() => navigation.navigate("ViewTask", { item, index })}
              activeOpacity={0.7}
              style={{ width: "100%" }}
            >
              <CustomCard
                title={item.title}
                date={item.date}
                time={item.time}
                priority={item.priority}
                description={item.description}
                completed={!!item.completed}
                onToggleComplete={() => handleToggleComplete(item)}
              />
            </TouchableOpacity>
          ))}
          {/* Floating Add Button */}
          <TouchableOpacity
            style={styles.FloatingAddBtn}
            activeOpacity={0.6}
            onPress={() => navigation.navigate('AddTask')}
          >
            <Feather name="plus" size={32} color={Colors.Neutral10} />
          </TouchableOpacity>
        </View>
      )}
    </SafeAreaView>
  );
};

export default HomeScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.Neutral100,
  },
  addButton: {
    backgroundColor: Colors.Neutral90,
    width: 80,
    height: 80,
    borderRadius: 40,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 16,
  },
  FloatingAddBtn: {
    backgroundColor: Colors.Neutral90,
    width: 72,
    height: 72,
    borderRadius: 36,
    alignItems: 'center',
    justifyContent: 'center',
    position: 'absolute',
    bottom: 16,
    right: 16,
  },
});
