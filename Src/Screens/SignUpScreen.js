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
import { createUserWithEmailAndPassword } from "firebase/auth";
import { auth } from "../Firebase/firebaseConfig";

// Context
import { AuthContext } from '../Context/AuthContext';

// Custom Components
import { Colors } from '../Styles/Colors';
import { TextStyles } from '../Styles/TextStyles';
import { signUpSchema } from "../Components/Validation/validationSchemas";

const SignUpScreen = ({ navigation }) => {
    // Context
    const { login } = useContext(AuthContext);

    // State
    const {
        control,
        handleSubmit,
        formState: { errors },
        watch,
        reset
    } = useForm({
        resolver: zodResolver(signUpSchema),
        defaultValues: {
            email: '',
            password: '',
            confirmPassword: '',
            userName: '',
        },
    });

    const onSubmit = async (data) => {
        try {
            const userCredential = await createUserWithEmailAndPassword(auth, data.email, data.password);
            login({ email: data.email });
            Toast.show({
                type: 'success',
                text1: 'Account created successfully!',
            });
            // navigation.navigate("Main");
        } catch (error) {
            Toast.show({
                type: 'error',
                text1: ' Sign-up failed!',
                text2: error.message,
            });
        }
    };

    // All Values Check
    const watchedFields = watch();
    const allValuesFilled = ['email', 'password', 'confirmPassword', 'userName'].every(
        key => typeof watchedFields[key] === 'string' && watchedFields[key].trim() !== ''
    );

    // Reset fields when the screen is focused
    useFocusEffect(
        useCallback(() => {
            reset({
                email: '',
                password: '',
                confirmPassword: '',
                userName: '',
            });
        }, [reset])
    );

    return (
        <SafeAreaView style={styles.container}>
            {/* Title */}
            <View style={{ paddingBottom: hp(4), paddingTop: hp(9.6) }}>
                <Text style={[TextStyles.B32N10, { marginBottom: hp(1) }]}>Create Account</Text>
                <Text style={TextStyles.F16Weight500N50}>Sign up to start managing your daily to-dos.</Text>
            </View>

            {/* UserName Input */}
            <Text style={TextStyles.R16N20}>User Name</Text>
            <Controller
                control={control}
                name="userName"
                render={({ field: { onChange, value } }) => (
                    <TextInput
                        style={styles.input}
                        placeholder="User Name"
                        placeholderTextColor={Colors.Neutral60}
                        value={value}
                        onChangeText={onChange}
                    />
                )}
            />
            {errors.userName && <Text style={{ color: "red" }}>{errors.userName.message}</Text>}

            {/* Email Input */}
            <Text style={[TextStyles.R16N20, { marginTop: hp(1.7) }]}>Email Address</Text>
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

            {/* Confirm Password Input */}
            <Text style={[TextStyles.R16N20, { marginTop: hp(1.7) }]}>Confirm Password</Text>
            <Controller
                control={control}
                name="confirmPassword"
                render={({ field: { onChange, value } }) => (
                    <TextInput
                        style={styles.input}
                        placeholder="Confirm Password"
                        placeholderTextColor={Colors.Neutral60}
                        value={value}
                        onChangeText={onChange}
                        secureTextEntry
                    />
                )}
            />
            {errors.confirmPassword && <Text style={{ color: "red" }}>{errors.confirmPassword.message}</Text>}

            {/* Sign Up Button */}
            <TouchableOpacity
                style={[styles.button, { opacity: allValuesFilled ? 0.9 : 0.5 }]}
                activeOpacity={0.7}
                disabled={!allValuesFilled}
                onPress={handleSubmit(onSubmit)}
            >
                <Text style={TextStyles.R16N10}>Sign Up</Text>
            </TouchableOpacity>


            {/* Login Link */}
            <Text style={[TextStyles.F16Weight500N50, { textAlign: "center" }]}>Or</Text>
            <View style={styles.signupContainer}>
                <Text style={TextStyles.F16Weight500N50}>Already have an account? </Text>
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
        marginTop: hp(3)
    },
    signupContainer: {
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
        marginTop: hp(2)
    }
});

export default SignUpScreen;