import React, { useState } from 'react';
import { View, Text, TouchableOpacity, Modal, StyleSheet } from 'react-native';
import { Feather } from '@expo/vector-icons';
import { Colors } from '.././Styles/Colors';

const priorities = ['low', 'medium', 'high'];

const FilterBar = ({
  visible,
  onOpen,
  onClose,
  selectedPriorities,
  setSelectedPriorities,
  completedFilter,
  setCompletedFilter,
}) => {
  const togglePriority = (level) => {
    if (selectedPriorities.includes(level)) {
      setSelectedPriorities(selectedPriorities.filter(p => p !== level));
    } else {
      setSelectedPriorities([...selectedPriorities, level]);
    }
  };

  return (
    <>
      <TouchableOpacity
        style={styles.filterBtn}
        onPress={onOpen}
        activeOpacity={0.7}
      >
        <Feather name="filter" size={20} color="#fff" />
        <Text style={{ color: '#fff', marginLeft: 8 }}>Filter</Text>
      </TouchableOpacity>
      <Modal visible={visible} transparent animationType="fade">
        <View style={styles.modalBg}>
          <View style={styles.modalBox}>
            <Text style={styles.modalTitle}>Filter Tasks</Text>
            <Text style={styles.sectionTitle}>Priority</Text>
            <View style={{ flexDirection: 'row', marginBottom: 16 }}>
              {priorities.map(level => (
                <TouchableOpacity
                  key={level}
                  style={[
                    styles.chip,
                    selectedPriorities.includes(level) && styles.chipActive
                  ]}
                  onPress={() => togglePriority(level)}
                >
                  <Text style={{
                    color: selectedPriorities.includes(level) ? '#fff' : Colors.Neutral80,
                    textTransform: 'capitalize'
                  }}>{level}</Text>
                </TouchableOpacity>
              ))}
            </View>
            <Text style={styles.sectionTitle}>Status</Text>
            <View style={{ flexDirection: 'row', marginBottom: 16 }}>
              <TouchableOpacity
                style={[
                  styles.chip,
                  completedFilter === true && styles.chipActive
                ]}
                onPress={() => setCompletedFilter(completedFilter === true ? null : true)}
              >
                <Text style={{
                  color: completedFilter === true ? '#fff' : Colors.Neutral80
                }}>Completed</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={[
                  styles.chip,
                  completedFilter === false && styles.chipActive
                ]}
                onPress={() => setCompletedFilter(completedFilter === false ? null : false)}
              >
                <Text style={{
                  color: completedFilter === false ? '#fff' : Colors.Neutral80
                }}>Incompleted</Text>
              </TouchableOpacity>
            </View>
            <TouchableOpacity
              style={styles.resetBtn}
              onPress={() => {
                setSelectedPriorities([]);
                setCompletedFilter(null);
              }}
            >
              <Text style={{ color: Colors.Primary100 }}>Reset</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={styles.closeBtn}
              onPress={onClose}
            >
              <Text style={{ color: '#fff' }}>Apply</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </>
  );
};

const styles = StyleSheet.create({
  filterBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.Primary100,
    padding: 10,
    borderRadius: 8,
    alignSelf: 'flex-end',
    margin: 12,
  },
  modalBg: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.35)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalBox: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 24,
    width: 300,
    alignItems: 'stretch',
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 16,
    color: Colors.Neutral100,
  },
  sectionTitle: {
    fontWeight: '600',
    marginBottom: 8,
    color: Colors.Neutral100,
  },
  chip: {
    backgroundColor: Colors.Neutral20,
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 16,
    marginRight: 8,
    marginBottom: 4,
  },
  chipActive: {
    backgroundColor: Colors.Primary100,
  },
  resetBtn: {
    alignSelf: 'flex-start',
    marginBottom: 12,
  },
  closeBtn: {
    backgroundColor: Colors.Primary100,
    padding: 12,
    borderRadius: 8,
    alignItems: 'center',
  },
});

export default FilterBar;