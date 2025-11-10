import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView
} from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import { useCallback } from 'react';
import { heightPercentageToDP as hp } from 'react-native-responsive-screen';
import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import Toast from 'react-native-toast-message';

// Firebase
import { sendPasswordResetEmail } from "firebase/auth";
import { auth } from "../Firebase/firebaseConfig";

// Styles
import { Colors } from '../Styles/Colors';
import { TextStyles } from '../Styles/TextStyles';
import { forgotSchema } from "../Components/Validation/validationSchemas";

const ForgotPasswordScreen = ({ navigation }) => {

  const {
    control,
    handleSubmit,
    formState: { errors },
    watch,
    reset
  } = useForm({
    resolver: zodResolver(forgotSchema),
    defaultValues: { email: "" },
  });

  const onSubmit = async (data) => {
    try {
      await sendPasswordResetEmail(auth, data.email);
      Toast.show({
        type: 'success',
        text1: 'Password reset email sent!',
      });
    } catch (error) {
      Toast.show({
        type: 'error',
        text1: 'Error',
        text2: error.message,
      });
    }
  };

  const emailValue = watch("email");
  const isEmailFilled = typeof emailValue === "string" && emailValue.trim() !== "";

  // Reset fields when the screen is focused
  useFocusEffect(
    useCallback(() => {
      reset({
        email: ""
      });
    }, [reset])
  );

  return (
    <SafeAreaView style={styles.container}>
      {/* Title */}
      <View style={{ paddingBottom: hp(4), paddingTop: hp(9.6) }}>
        <Text style={[TextStyles.B32N10, { marginBottom: hp(1) }]}>Forgot Password</Text>
        <Text style={TextStyles.F16Weight500N50}>Enter your email to receive a reset link.</Text>
      </View>

      {/* Email Input */}
      <Text style={TextStyles.R16N20}>Email Address</Text>
      <Controller
        control={control}
        name="email"
        render={({ field: { onChange, value } }) => (
          <TextInput
            style={styles.input}
            placeholder="Enter your email"
            placeholderTextColor={Colors.Neutral60}
            value={value}
            onChangeText={onChange}
            autoCapitalize="none"
          />
        )}
      />
      {errors.email && <Text style={{ color: "red" }}>{errors.email.message}</Text>}

      {/* Send Reset Link Button */}
      <TouchableOpacity
        style={[styles.button, { opacity: emailValue ? 0.9 : 0.5 }]}
        onPress={handleSubmit(onSubmit)}
        disabled={!isEmailFilled}
        activeOpacity={0.7}
      >
        <Text style={TextStyles.R16N10}>Send Reset Link</Text>
      </TouchableOpacity>

      {/* Back to Login */}
      <Text style={[TextStyles.F16Weight500N50, { textAlign: "center" }]}>Or</Text>
      <View style={styles.signupContainer}>
        <Text style={TextStyles.F16Weight500N50}>Remember your password? </Text>
        <TouchableOpacity
          activeOpacity={0.6}
          onPress={() => navigation.goBack()}
        >
          <Text style={TextStyles.F16Weight500Blue}>Login</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#121212', padding: hp(3) },
  input: {
    backgroundColor: Colors.Primary100,
    color: Colors.Neutral20,
    borderRadius: hp(1),
    padding: hp(1.5),
    marginTop: hp(1),
    fontSize: hp(2),
  },
  button: {
    backgroundColor: Colors.PrimaryBlue,
    padding: hp(2),
    borderRadius: hp(1),
    alignItems: 'center',
    marginBottom: hp(2),
    marginTop: hp(4)
  },
  signupContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: hp(2)
  },
  link: {
    color: Colors.PrimaryBlue,
    textAlign: 'center',
    marginTop: hp(1),
  },
});

export default ForgotPasswordScreen;