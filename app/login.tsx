/**
 * Login Screen
 * 
 * This screen handles user authentication (login).
 * In a real app, you would:
 * 1. Validate the input
 * 2. Make an API call to your backend
 * 3. Store the authentication token
 * 4. Navigate to the main app
 * 
 * Key Concepts:
 * - State management with useState
 * - Text input handling
 * - Form validation
 * - Navigation after successful login
 */

import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  Alert,
} from 'react-native';
import { useRouter } from 'expo-router';

export default function LoginScreen() {
  // useRouter hook for navigation
  const router = useRouter();

  /**
   * useState Hook
   * - Creates a state variable and a function to update it
   * - Syntax: const [value, setValue] = useState(initialValue)
   * - When state changes, the component re-renders
   */
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  /**
   * Handle Login Function
   * 
   * In a production app, this would:
   * 1. Validate the input (email format, password length, etc.)
   * 2. Call your authentication API
   * 3. Handle success/error responses
   * 4. Store authentication token (AsyncStorage, SecureStore, etc.)
   * 5. Navigate to the main app
   * 
   * For this tutorial, we'll simulate a successful login
   */
  const handleLogin = () => {
    // Basic validation
    if (!email || !password) {
      Alert.alert('Error', 'Please fill in all fields');
      return;
    }

    // Email format validation (simple regex)
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      Alert.alert('Error', 'Please enter a valid email address');
      return;
    }

    // Simulate successful login
    // In production: replace this with actual API call
    console.log('Login attempted with:', { email, password });
    
    // Navigate to the main app (tabs)
    // router.replace() replaces the current route (user can't go back to login)
    router.replace('/(tabs)');
  };

  return (
    /**
     * KeyboardAvoidingView: Automatically adjusts when keyboard appears
     * - behavior: How to adjust (padding, height, position)
     * - Platform.OS checks the current platform (iOS, Android, web)
     */
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      {/* ScrollView: Makes content scrollable if it exceeds screen size */}
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        keyboardShouldPersistTaps="handled" // Allows taps on buttons when keyboard is open
      >
        <View style={styles.content}>
          {/* Header Section */}
          <View style={styles.header}>
            <Text style={styles.title}>Welcome Back!</Text>
            <Text style={styles.subtitle}>Login to your account</Text>
          </View>

          {/* Form Section */}
          <View style={styles.form}>
            {/* 
              Email Input
              TextInput is the React Native component for text input
              Properties:
              - style: Visual styling
              - placeholder: Hint text when empty
              - value: Current input value (controlled component)
              - onChangeText: Called when text changes
              - keyboardType: Optimizes keyboard layout for email
              - autoCapitalize: Controls auto-capitalization
              - autoComplete: Enables browser/system autofill
            */}
            <View style={styles.inputContainer}>
              <Text style={styles.label}>Email</Text>
              <TextInput
                style={styles.input}
                placeholder="Enter your email"
                placeholderTextColor="#999"
                value={email}
                onChangeText={setEmail} // Updates state when text changes
                keyboardType="email-address"
                autoCapitalize="none"
                autoComplete="email"
              />
            </View>

            {/* Password Input */}
            <View style={styles.inputContainer}>
              <Text style={styles.label}>Password</Text>
              <TextInput
                style={styles.input}
                placeholder="Enter your password"
                placeholderTextColor="#999"
                value={password}
                onChangeText={setPassword}
                secureTextEntry // Hides password text
                autoComplete="password"
              />
            </View>

            {/* Forgot Password Link */}
            <TouchableOpacity style={styles.forgotPassword}>
              <Text style={styles.forgotPasswordText}>Forgot Password?</Text>
            </TouchableOpacity>

            {/* Login Button */}
            <TouchableOpacity
              style={styles.loginButton}
              onPress={handleLogin}
            >
              <Text style={styles.loginButtonText}>Login</Text>
            </TouchableOpacity>

            {/* Signup Link */}
            <View style={styles.signupContainer}>
              <Text style={styles.signupText}>Don't have an account? </Text>
              <TouchableOpacity onPress={() => router.push('/signup')}>
                <Text style={styles.signupLink}>Sign Up</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

/**
 * Styles for Login Screen
 * 
 * Design Notes:
 * - Using a light color scheme
 * - Consistent spacing and padding
 * - Accessible touch targets (minimum 44x44 points)
 * - Clear visual hierarchy
 */
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F5F5',
  },
  scrollContent: {
    flexGrow: 1,
    justifyContent: 'center',
  },
  content: {
    padding: 20,
  },
  header: {
    marginBottom: 40,
    alignItems: 'center',
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 10,
  },
  subtitle: {
    fontSize: 16,
    color: '#666',
  },
  form: {
    width: '100%',
  },
  inputContainer: {
    marginBottom: 20,
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    color: '#333',
    marginBottom: 8,
  },
  input: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#DDD',
    borderRadius: 10,
    padding: 15,
    fontSize: 16,
    color: '#333',
  },
  forgotPassword: {
    alignSelf: 'flex-end',
    marginBottom: 20,
  },
  forgotPasswordText: {
    color: '#4A90E2',
    fontSize: 14,
    fontWeight: '600',
  },
  loginButton: {
    backgroundColor: '#4A90E2',
    paddingVertical: 15,
    borderRadius: 10,
    alignItems: 'center',
    marginBottom: 20,
    // Shadow for iOS
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    // Elevation for Android
    elevation: 5,
  },
  loginButtonText: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: '600',
  },
  signupContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  },
  signupText: {
    color: '#666',
    fontSize: 14,
  },
  signupLink: {
    color: '#4A90E2',
    fontSize: 14,
    fontWeight: '600',
  },
});
