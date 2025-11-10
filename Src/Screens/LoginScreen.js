import React, { useState, useContext } from 'react';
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
import { signInWithEmailAndPassword } from "firebase/auth";
import { auth } from "../Firebase/firebaseConfig";

// Context
import { AuthContext } from '../Context/AuthContext';

// Custom Components
import { Colors } from '../Styles/Colors';
import { TextStyles } from '../Styles/TextStyles';
import { loginSchema } from "../Components/Validation/validationSchemas";

const LoginScreen = ({ navigation }) => {

    const { login } = useContext(AuthContext);

    const { control, handleSubmit, formState: { errors }, watch, reset } = useForm({
        resolver: zodResolver(loginSchema),
        defaultValues: {
            email: "",
            password: ""
        }
    });

    // Login Function
    const onSubmit = async (data) => {
        try {
            const userCredential = await signInWithEmailAndPassword(auth, data.email, data.password);
            login({ email: data.email });
            Toast.show({
                type: 'success',
                text1: 'Login successful! Welcome back.',
            });
        } catch (error) {
            Toast.show({
                type: 'error',
                text1: 'Login failed!',
                text2: error.message,
            });
        }
    };


    const emailValue = watch("email");
    const passwordValue = watch("password");

    // Check All Values
    const allValuesFilled = emailValue.trim() !== '' && passwordValue.trim() !== '';

    // Reset fields when the screen is focused
    useFocusEffect(
        useCallback(() => {
            reset({
                email: "",
                password: ""
            });
        }, [reset])
    );

    return (
        <SafeAreaView style={styles.container}>
            {/* Title */}
            <View style={{ paddingBottom: hp(4), paddingTop: hp(9.6) }}>
                <Text style={[TextStyles.B32N10, { marginBottom: hp(1) }]}>Welcome Back</Text>
                <Text style={TextStyles.F16Weight500N50}>Login to manage your daily to-dos seamlessly.</Text>
            </View>

            {/* Email Input */}
            <Text style={TextStyles.R16N20}>Email Address</Text>
            <Controller
                control={control}
                name="email"
                render={({ field: { onChange, value } }) => (
                    <TextInput
                        style={styles.input}
                        placeholder="Email"
                        placeholderTextColor={Colors.Neutral60}
                        value={value}
                        onChangeText={onChange}
                        autoCapitalize="none"
                    />
                )}
            />
            {errors.email && <Text style={{ color: "red" }}>{errors.email.message}</Text>}

            {/* Password Input */}
            <Text style={[TextStyles.R16N20, { marginTop: hp(1.7) }]}>Password</Text>
            <Controller
                control={control}
                name="password"
                render={({ field: { onChange, value } }) => (
                    <TextInput
                        style={styles.input}
                        placeholder="Password"
                        placeholderTextColor={Colors.Neutral60}
                        value={value}
                        onChangeText={onChange}
                        secureTextEntry
                    />
                )}
            />
            {errors.password && <Text style={{ color: "red" }}>{errors.password.message}</Text>}

            {/* Forgot Password */}
            <TouchableOpacity
                style={{ alignSelf: 'flex-end', marginVertical: hp(3) }}
                activeOpacity={0.6}
                onPress={() => navigation.navigate('ForgotPassword')}
            >
                <Text style={TextStyles.F16Weight500Blue}>Forgot Password?</Text>
            </TouchableOpacity>

            {/* Sign In Button */}
            <TouchableOpacity
                style={[styles.button, { opacity: allValuesFilled ? 0.9 : 0.5 }]}
                activeOpacity={0.7}
                disabled={!allValuesFilled}
                onPress={handleSubmit(onSubmit)}
            >
                <Text style={TextStyles.R16N10}>Sign In</Text>
            </TouchableOpacity>

            {/* Sign Up */}
            <Text style={[TextStyles.F16Weight500N50, { textAlign: "center" }]}>Or</Text>
            <View style={styles.signupContainer}>
                <Text style={TextStyles.F16Weight500N50}>Don't have an account? </Text>
                <TouchableOpacity
                    activeOpacity={0.6}
                    onPress={() => navigation.navigate('SignUp')}
                >
                    <Text style={TextStyles.F16Weight500Blue}>Sign Up</Text>
                </TouchableOpacity>
            </View>
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#121212',
        padding: hp(3)
    },
    input: {
        backgroundColor: Colors.Primary100,
        color: '#FFFFFF',
        fontSize: hp(2),
        height: hp(6),
        padding: hp(1.5),
        marginTop: hp(1),
        borderRadius: hp(1),
        justifyContent: 'center',
    },
    button: {
        backgroundColor: Colors.PrimaryBlue,
        padding: hp(2),
        borderRadius: hp(2),
        alignItems: 'center',
        marginBottom: hp(2),
    },
    signupContainer: {
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
        marginTop: hp(2)
    }
});

export default LoginScreen;