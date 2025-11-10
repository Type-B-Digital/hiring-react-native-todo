// src/Context/TaskContext.js
import React, { createContext, useState, useEffect, useContext } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { db } from '../Firebase/firebaseConfig';
import {
  collection,
  getDocs,
  addDoc,
  updateDoc,
  deleteDoc,
  doc,
} from 'firebase/firestore';
import { AuthContext } from './AuthContext';

export const TaskContext = createContext();

export const TaskProvider = ({ children }) => {
  const [tasks, setTasks] = useState([]);
  const { user } = useContext(AuthContext); // get user from AuthContext
  const TASKS_KEY = 'TASKS';

  // Helper to get user tasks collection ref
  const getUserTasksCollection = () => {
    if (!user?.email) throw new Error('No user email');
    return collection(db, 'users', user.email, 'tasks');
  };

  const fetchTasksFromFirestore = async () => {
    try {
      if (!user?.email) return;
      const querySnapshot = await getDocs(getUserTasksCollection());
      const taskList = querySnapshot.docs.map(doc => ({
        ...doc.data(),
        id: doc.id,
      }));
      setTasks(taskList);
      await AsyncStorage.setItem(TASKS_KEY, JSON.stringify(taskList));
    } catch (e) {
      console.error('Error fetching tasks from Firestore:', e);
    }
  };

  useEffect(() => {
    fetchTasksFromFirestore();
    // Optionally, clear tasks on logout
    // return () => setTasks([]);
  }, [user?.email]);

  const addTask = async (task) => {
    try {
      const docRef = await addDoc(getUserTasksCollection(), task);
      const taskWithId = { ...task, id: docRef.id };
      const updatedTasks = [...tasks, taskWithId];
      setTasks(updatedTasks);
      await AsyncStorage.setItem(TASKS_KEY, JSON.stringify(updatedTasks));
    } catch (e) {
      console.error('Error adding task to Firestore:', e);
    }
  };

  const updateTask = async (id, updatedData) => {
    try {
      const taskDoc = doc(db, 'users', user.email, 'tasks', id);
      await updateDoc(taskDoc, updatedData);

      const updatedTasks = tasks.map(task =>
        task.id === id ? { ...task, ...updatedData } : task
      );
      setTasks(updatedTasks);
      await AsyncStorage.setItem(TASKS_KEY, JSON.stringify(updatedTasks));
    } catch (e) {
      console.error('Error updating task in Firestore:', e);
    }
  };

  const deleteTask = async (id) => {
    try {
      await deleteDoc(doc(db, 'users', user.email, 'tasks', id));
      const updatedTasks = Array.isArray(tasks) ? tasks.filter(task => task.id !== id) : [];
      setTasks(updatedTasks);
      await AsyncStorage.setItem(TASKS_KEY, JSON.stringify(updatedTasks));
    } catch (e) {
      console.error('Error deleting task from Firestore:', e);
    }
  };

  const clearTasks = async () => {
    setTasks([]);
    await AsyncStorage.removeItem(TASKS_KEY);
  };

  return (
    <TaskContext.Provider
      value={{ tasks, setTasks, addTask, updateTask, deleteTask, clearTasks, fetchTasksFromFirestore }}
    >
      {children}
    </TaskContext.Provider>
  );
};
