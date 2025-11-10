import React, { useContext } from 'react';
import {
  StatusBar,
  ActivityIndicator,
  View
} from 'react-native';
import { NavigationContainer, DarkTheme } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons, FontAwesome6 } from '@expo/vector-icons';
import { heightPercentageToDP as hp } from 'react-native-responsive-screen';
import Toast, { BaseToast, ErrorToast } from 'react-native-toast-message';

// Context
import { TaskProvider } from './Src/Context/TaskContext';
import { AuthProvider, AuthContext } from './Src/Context/AuthContext';

// Styles
import { Colors } from './Src/Styles/Colors';

// Screens
import HomeScreen from './Src/Screens/HomeScreen';
import SettingsScreen from './Src/Screens/SettingsScreen';
import AddTaskScreen from './Src/Screens/AddTaskScreen';
import ViewTaskScreen from './Src/Screens/ViewTaskScreen';
import LoginScreen from './Src/Screens/LoginScreen';
import SignUpScreen from './Src/Screens/SignUpScreen';
import ForgotPasswordScreen from './Src/Screens/ForgotPasswordScreen';

const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

function BottomTabs() {
  return (
    <Tab.Navigator
      screenOptions={{
        headerTitleAlign: 'center',
        headerTitleStyle: {
          fontSize: Math.round(hp(2.5)),
          color: Colors.Neutral10,
          fontWeight: '600',
        },
        tabBarStyle: {
          backgroundColor: '#363636',
          height: hp(8.4),
          paddingTop: hp(1)
        },
        tabBarActiveTintColor: '#FFFFFF',
        tabBarInactiveTintColor: '#888',
        headerStyle: {
          backgroundColor: '#121212',
          elevation: 0,
        },
        headerTintColor: '#fff',
      }}
    >
      <Tab.Screen
        name="Home"
        component={HomeScreen}
        options={{
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="home" size={size} color={color} />
          ),
        }}
      />
      <Tab.Screen
        name="Settings"
        component={SettingsScreen}
        options={{
          tabBarIcon: ({ color, size }) => (
            <FontAwesome6 name="user-large" size={size} color={color} />
          ),
        }}
      />
    </Tab.Navigator>
  );
}

function RootNavigator() {
  const { user, loading } = useContext(AuthContext);

  // Show loader while checking AsyncStorage
  if (loading) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#121212' }}>
        <ActivityIndicator size="large" color="#fff" />
      </View>
    );
  }

  return (
    <Stack.Navigator
      screenOptions={{
        headerStyle: { backgroundColor: '#121212' },
        headerTintColor: Colors.Neutral10,
        headerTitleAlign: 'center',
        headerTitleStyle: { fontWeight: '600', fontSize: Math.round(hp(2.5)) },
      }}
    >
      {user ? (
        <>
          <Stack.Screen name="Main" component={BottomTabs} options={{ headerShown: false }} />
          <Stack.Screen name="AddTask"
            component={AddTaskScreen}
            options={{
              title: 'Add Task',
              animation: 'fade_from_bottom',
            }}
          />
          <Stack.Screen name="ViewTask"
            component={ViewTaskScreen}
            options={{
              title: 'View Task',
              animation: 'fade_from_bottom',
            }}
          />
        </>
      ) : (
        <>
          <Stack.Screen name="Login" component={LoginScreen} options={{ headerShown: false, animation: "fade_from_bottom" }} />
          <Stack.Screen name="SignUp" component={SignUpScreen} options={{ headerShown: false, animation: "fade_from_bottom" }} />
          <Stack.Screen name="ForgotPassword" component={ForgotPasswordScreen} options={{ headerShown: false, animation: "fade_from_bottom" }} />
        </>
      )}
    </Stack.Navigator>
  );
}

export default function App() {
  const toastConfig = {
    success: (props) => (
      <BaseToast
        {...props}
        style={{ borderLeftColor: '#4caf50', backgroundColor: Colors.Primary100 }}
        contentContainerStyle={{ paddingHorizontal: 15 }}
        text1Style={{ color: 'white', fontWeight: 'bold' }}
        text2Style={{ color: 'lightgray' }}
      />
    ),
    error: (props) => (
      <ErrorToast
        {...props}
        style={{ borderLeftColor: '#f44336', backgroundColor: Colors.Primary100 }}
        contentContainerStyle={{ paddingHorizontal: 15 }}
        text1Style={{ color: 'white', fontWeight: 'bold' }}
        text2Style={{ color: 'lightgray' }}
      />
    ),
  };

  return (
    <AuthProvider>
      <TaskProvider>
        <NavigationContainer theme={DarkTheme}>
          <StatusBar
            barStyle="light-content"
            backgroundColor="#121212"
            translucent={false}
          />
          <RootNavigator />
        </NavigationContainer>
        <Toast config={toastConfig} />
      </TaskProvider>
    </AuthProvider>
  );
}
