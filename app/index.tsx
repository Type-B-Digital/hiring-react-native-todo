import { Ionicons } from "@expo/vector-icons";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useEffect, useRef, useState } from "react";
import {
  Dimensions,
  FlatList,
  Keyboard,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import Animated, {
  FadeIn,
  FadeInDown,
  FadeOut,
  useAnimatedStyle,
  useSharedValue,
  withSpring,
  withTiming,
} from "react-native-reanimated";
import {
  SafeAreaView,
  useSafeAreaInsets,
} from "react-native-safe-area-context";
import Toast from "react-native-toast-message";

interface Task {
  id: string;
  title: string;
  completed: boolean;
}

const STORAGE_KEY = "@todos";

export default function Index() {
  const [todos, setTodos] = useState<Task[]>([]);
  const [isInputVisible, setIsInputVisible] = useState(false);
  const [inputText, setInputText] = useState("");
  const [editingTodoId, setEditingTodoId] = useState<string | null>(null);
  const [keyboardHeight, setKeyboardHeight] = useState(0);
  const isInitialLoad = useRef(true);
  const insets = useSafeAreaInsets();
  const inputOpacity = useSharedValue(0);
  const inputTranslateY = useSharedValue(-20);

  useEffect(() => {
    loadTodos();
  }, []);

  useEffect(() => {
    if (isInitialLoad.current) {
      isInitialLoad.current = false;
      return;
    }
    saveTodos();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [todos]);

  useEffect(() => {
    if (isInputVisible) {
      inputOpacity.value = withTiming(1, { duration: 300 });
      inputTranslateY.value = withSpring(0, { damping: 15, stiffness: 150 });
    } else {
      inputOpacity.value = withTiming(0, { duration: 200 });
      inputTranslateY.value = withTiming(-20, { duration: 200 });
    }
  }, [isInputVisible, inputOpacity, inputTranslateY]);

  useEffect(() => {
    const showSubscription = Keyboard.addListener("keyboardDidShow", (e) => {
      setKeyboardHeight(e.endCoordinates.height);
    });
    const hideSubscription = Keyboard.addListener("keyboardDidHide", () => {
      setKeyboardHeight(0);
    });

    return () => {
      showSubscription.remove();
      hideSubscription.remove();
    };
  }, []);

  const loadTodos = async () => {
    try {
      const storedTodos = await AsyncStorage.getItem(STORAGE_KEY);
      if (storedTodos) {
        setTodos(JSON.parse(storedTodos));
      }
    } catch (error) {
      console.error("Error loading todos:", error);
      setTodos([]);
    }
  };

  const saveTodos = async () => {
    try {
      await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(todos));
    } catch (error) {
      console.error("Error saving todos:", error);
    }
  };

  const toggleInput = () => {
    if (isInputVisible) {
      setIsInputVisible(false);
      setInputText("");
      setEditingTodoId(null);
      Keyboard.dismiss();
    } else {
      setIsInputVisible(true);
      setInputText("");
      setEditingTodoId(null);
    }
  };

  const handleAddTodo = () => {
    if (inputText.trim()) {
      const newTodo: Task = {
        id: Date.now().toString(),
        title: inputText.trim(),
        completed: false,
      };
      setTodos([newTodo, ...todos]);
      setInputText("");
      setIsInputVisible(false);
      setEditingTodoId(null);
      Keyboard.dismiss();
      Toast.show({
        type: "success",
        text1: "Task added",
        text2: newTodo.title,
        position: "bottom",
        visibilityTime: 1500,
      });
    }
  };

  const handleUpdateTodo = () => {
    if (inputText.trim() && editingTodoId) {
      const updatedTitle = inputText.trim();
      setTodos(
        todos.map((todo) =>
          todo.id === editingTodoId ? { ...todo, title: updatedTitle } : todo
        )
      );
      setInputText("");
      setIsInputVisible(false);
      setEditingTodoId(null);
      Keyboard.dismiss();
      Toast.show({
        type: "success",
        text1: "Task updated",
        text2: updatedTitle,
        position: "bottom",
        visibilityTime: 1500,
      });
    }
  };

  const handleDeleteTodo = () => {
    if (editingTodoId) {
      const deletedTodo = todos.find((todo) => todo.id === editingTodoId);
      setTodos(todos.filter((todo) => todo.id !== editingTodoId));
      setInputText("");
      setIsInputVisible(false);
      setEditingTodoId(null);
      Keyboard.dismiss();
      Toast.show({
        type: "error",
        text1: "Task deleted",
        text2: deletedTodo?.title || "Task",
        position: "bottom",
        visibilityTime: 1500,
      });
    }
  };

  const handleToggleComplete = (id: string) => {
    const todo = todos.find((t) => t.id === id);
    if (todo) {
      const newCompletedState = !todo.completed;
      setTodos(
        todos.map((t) =>
          t.id === id ? { ...t, completed: newCompletedState } : t
        )
      );
      Toast.show({
        type: "info",
        text1: newCompletedState ? "Task completed" : "Task uncompleted",
        text2: todo.title,
        position: "bottom",
        visibilityTime: 1500,
      });
    }
  };

  const handleEditTodo = (todo: Task) => {
    setInputText(todo.title);
    setEditingTodoId(todo.id);
    setIsInputVisible(true);
  };

  const handleSubmit = () => {
    if (editingTodoId) {
      handleUpdateTodo();
    } else {
      handleAddTodo();
    }
  };

  const inputAnimatedStyle = useAnimatedStyle(() => {
    return {
      opacity: inputOpacity.value,
      transform: [{ translateY: inputTranslateY.value }],
    };
  });

  return (
    <SafeAreaView className="flex-1 bg-white">
      <View className="pt-10 flex-1">
        <Text className="font-neue-bold px-7 text-[2rem] text-black mb-5">
          tasked
        </Text>

        {isInputVisible && (
          <Animated.View
            style={inputAnimatedStyle}
            className="flex-row items-center mb-5"
          >
            <TextInput
              className="flex-1 bg-gray-200 pl-7 pr-20 py-5 text-lg h-16 font-dmsans text-black"
              placeholder=""
              placeholderTextColor="#9CA3AF"
              autoFocus
              keyboardType="default"
              value={inputText}
              onChangeText={setInputText}
              onSubmitEditing={handleSubmit}
              returnKeyType="done"
              blurOnSubmit={false}
            />
            {editingTodoId && (
              <Animated.View
                entering={FadeIn.duration(200)}
                className="ml-2 bg-red-500 absolute right-7 rounded-full w-10 h-10 items-center justify-center"
              >
                <TouchableOpacity
                  onPress={handleDeleteTodo}
                  className="w-full h-full items-center justify-center"
                >
                  <Ionicons name="trash" size={20} color="#FFFFFF" />
                </TouchableOpacity>
              </Animated.View>
            )}
          </Animated.View>
        )}

        {/* Task List */}
        <FlatList
          data={todos}
          keyExtractor={(item) => item.id}
          renderItem={({ item, index }) => (
            <Animated.View
              entering={FadeInDown.delay(index * 50).duration(300)}
              exiting={FadeOut.duration(200)}
              className="flex-row items-center"
            >
              <TouchableOpacity
                onPress={() => handleToggleComplete(item.id)}
                className="mr-4"
              >
                <Animated.View
                  entering={FadeIn.duration(200)}
                  className={
                    item.completed
                      ? "bg-aqua size-6 rounded-[6px] items-center justify-center"
                      : "bg-black size-6 rounded-[6px]"
                  }
                >
                  {item.completed && (
                    <Ionicons name="checkmark" size={16} color="#FFFFFF" />
                  )}
                </Animated.View>
              </TouchableOpacity>
              <TouchableOpacity
                onPress={() => handleEditTodo(item)}
                className="flex-1"
              >
                <Text
                  className={`text-lg font-dmsans ${
                    item.completed
                      ? "text-[#555555] line-through"
                      : "text-black"
                  }`}
                >
                  {item.title}
                </Text>
              </TouchableOpacity>
            </Animated.View>
          )}
          ListEmptyComponent={
            <Text className="text-start text-black">No tasks yet</Text>
          }
          contentContainerClassName="pb-20 gap-7 px-7 pt-4"
        />

        {/* Add/Close Task Button */}
        <TouchableOpacity
          className="absolute right-5 bg-aqua rounded-full size-12 items-center justify-center shadow-lg"
          style={
            keyboardHeight > 0
              ? {
                  top:
                    Dimensions.get("window").height -
                    keyboardHeight -
                    48 -
                    insets.bottom,
                }
              : {
                  bottom: 32 + insets.bottom,
                }
          }
          onPress={toggleInput}
        >
          <Ionicons
            name={isInputVisible ? "close" : "add"}
            size={28}
            color="#FFFFFF"
          />
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}
