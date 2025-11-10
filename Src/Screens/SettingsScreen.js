import React, { useContext } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  TouchableOpacity,
  Alert,
} from 'react-native';
import { Feather } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { heightPercentageToDP as hp } from 'react-native-responsive-screen';

// Contexts
import { AuthContext } from '../Context/AuthContext';
import { TaskContext } from '../Context/TaskContext';

// Styles
import { TextStyles } from '../Styles/TextStyles';
import { Colors } from '../Styles/Colors';

const SettingsScreen = () => {
  const navigation = useNavigation();
  const { user, logout } = useContext(AuthContext);
  const { clearTasks } = useContext(TaskContext);

  const handleLogout = () => {
    Alert.alert('Logout', 'Are you sure you want to log out?', [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Logout',
        style: 'destructive',
        onPress: () => {
          clearTasks();
          logout();
        },
      },
    ]);
  };

  const handleClearTasks = () => {
    Alert.alert('Clear All Tasks', 'This will delete all your tasks. Continue?', [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Clear',
        style: 'destructive',
        onPress: () => clearTasks(),
      },
    ]);
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.infoBox}>
        <Feather name="user" size={hp(3)} color={Colors.Neutral10} />
        <Text style={[TextStyles.R16N10, {color: Colors.Neutral10}]}>{user?.email || 'No user logged in'}</Text>
      </View>

      <TouchableOpacity style={styles.dangerButton} onPress={handleClearTasks}>
        <Feather name="trash-2" size={hp(3)} color={Colors.Neutral10} />
        <Text style={[styles.buttonText, {color: Colors.Neutral10}]}>Clear All Tasks</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.button} onPress={handleLogout}>
        <Feather name="log-out" size={hp(3)} color={Colors.Neutral10} />
        <Text style={[styles.buttonText, {color: Colors.Neutral10}]}>Logout</Text>
      </TouchableOpacity>

    </SafeAreaView>
  );
};

export default SettingsScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.Neutral100,
    padding: hp(2),
  },
  infoBox: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: hp(1.5),
    marginVertical: hp(4),
    marginHorizontal: hp(1)
  },
  button: {
    backgroundColor: '#e22b2bff',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: hp(1),
    paddingVertical: hp(2),
    marginVertical: hp(1),
    marginHorizontal: hp(1),
    borderRadius: hp(1),
  },
  dangerButton: {
    backgroundColor: '#e22b2bff',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: hp(1),
    paddingVertical: hp(2),
    marginVertical: hp(1),
    marginHorizontal: hp(1),
    borderRadius: hp(1),
  },
  buttonText: {
    ...TextStyles.R16N10,
  },
});
