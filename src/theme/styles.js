import { StyleSheet } from 'react-native';
import { COLORS } from '../theme/colors';
import { FONTS } from './fonts';

export const styles = StyleSheet.create({
  home: {
    home_container: {
      flex: 1,
      position: 'relative',
      backgroundColor: COLORS.background,
    },
  },
  splash: {
    container: {
      flex: 1,
      backgroundColor: COLORS.teal,
      alignItems: 'center',
      justifyContent: 'center',
    },
    logoText: {
      fontFamily: FONTS.bold,
      fontSize: 50,
      color: COLORS.background,
      letterSpacing: 2,
    },
  },
  backdrop: {
    container: {
      position: 'absolute',
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      justifyContent: 'center',
      alignItems: 'center',
      zIndex: 10,
    },
    btn: {
      position: 'absolute',
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      backgroundColor: 'rgba(0, 0, 0, 0.4)',
    },
  },
  input: {
    container: {
      minHeight: 56,
      width: '100%',
      backgroundColor: COLORS.inputBackground,
      justifyContent: 'space-between',
      flexDirection: 'row',
      alignItems: 'center',
      paddingHorizontal: 8,
      zIndex: 15,
    },
    input: {
      width: '86%',
      fontSize: 18,
      lineHeight: 24,
      fontFamily: FONTS.regular,
      color: COLORS.textPrimary,
    },
    btn: {
      height: 40,
      width: 40,
      borderRadius: 6,
      alignItems: 'center',
      justifyContent: 'center',
      borderColor: COLORS.teal,
      borderWidth: 0.5,
    },
  },
  add: {
    container: {
      position: 'absolute',
      bottom: 40,
      right: 16,
      zIndex: 15,
    },
    btn: {
      height: 56,
      width: 56,
      borderRadius: 100,
      backgroundColor: COLORS.teal,
      alignItems: 'center',
      justifyContent: 'center',
    },
  },
  task: {
    container: {
      minHeight: 60,
      width: '100%',
      backgroundColor: COLORS.inputBackground,
      marginBottom: 2,
      flexDirection: 'row',
      paddingHorizontal: 8,
      alignItems: 'center',
      justifyContent: 'space-between',
      paddingVertical: 4,
    },
    btn: {
      height: 24,
      width: 24,
      borderRadius: 6,
      borderWidth: 0.5,
      borderColor: COLORS.teal,
      alignItems: 'center',
      justifyContent: 'center',
    },
    completed: {
      backgroundColor: COLORS?.teal,
    },
    text: {
      width: '78%',
      fontFamily: FONTS.regular,
      fontSize: 16,
      lineHeight: 20,
      paddingHorizontal: 8,
      paddingVertical: 4,
    },
    text_completed: {
      textDecorationLine: 'line-through',
      opacity: 0.5,
    },
    btn2: {
      height: 40,
      width: 40,
      borderRadius: 6,
      borderWidth: 0.5,
      borderColor: COLORS.teal,
      alignItems: 'center',
      justifyContent: 'center',
    },
    btn2_completed: {
      borderColor: COLORS.megenta,
    },
  },
});
