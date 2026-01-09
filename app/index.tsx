/**
 * Splash/Welcome Screen
 * 
 * This is the initial screen users see when they open the app.
 * It serves as an entry point to direct users to login or signup.
 * 
 * Key React Native Components Used:
 * - View: Container component (like a <div> in web)
 * - Text: Component for displaying text
 * - TouchableOpacity: Pressable component with opacity feedback
 * - StyleSheet: API for creating styles (similar to CSS)
 */

import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';

export default function SplashScreen() {
  // useRouter hook provides navigation methods
  // Similar to useNavigate in React Router
  const router = useRouter();

  return (
    <View style={styles.container}>
      {/* Main content container */}
      <View style={styles.content}>
        {/* App Title */}
        <Text style={styles.title}>Welcome to Tutorial App</Text>
        
        {/* App Description */}
        <Text style={styles.subtitle}>
          Learn React Native with this tutorial app
        </Text>

        {/* Button Container for spacing */}
        <View style={styles.buttonContainer}>
          {/* 
            Login Button
            TouchableOpacity provides visual feedback when pressed
            onPress is the event handler (like onClick in web)
          */}
          <TouchableOpacity
            style={styles.primaryButton}
            onPress={() => router.push('/login')}
          >
            <Text style={styles.primaryButtonText}>Login</Text>
          </TouchableOpacity>

          {/* Signup Button with different styling */}
          <TouchableOpacity
            style={styles.secondaryButton}
            onPress={() => router.push('/signup')}
          >
            <Text style={styles.secondaryButtonText}>Sign Up</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
}

/**
 * StyleSheet.create() is the React Native way to create styles
 * Benefits:
 * - Performance optimization
 * - Style validation
 * - Code completion in IDEs
 * 
 * Note: React Native uses Flexbox for layout by default
 * - flex: 1 means "take up all available space"
 * - flexDirection: 'column' is the default (stack items vertically)
 */
const styles = StyleSheet.create({
  container: {
    flex: 1, // Take full screen height
    backgroundColor: '#4A90E2', // Blue background
    justifyContent: 'center', // Center content vertically
    alignItems: 'center', // Center content horizontally
  },
  content: {
    width: '80%', // 80% of parent width
    alignItems: 'center',
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginBottom: 10,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 16,
    color: '#FFFFFF',
    marginBottom: 40,
    textAlign: 'center',
    opacity: 0.9, // Slightly transparent
  },
  buttonContainer: {
    width: '100%',
    gap: 15, // Space between buttons
  },
  primaryButton: {
    backgroundColor: '#FFFFFF',
    paddingVertical: 15,
    paddingHorizontal: 30,
    borderRadius: 25, // Rounded corners
    alignItems: 'center',
    // Shadow for iOS
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    // Elevation for Android
    elevation: 5,
  },
  primaryButtonText: {
    color: '#4A90E2',
    fontSize: 18,
    fontWeight: '600',
  },
  secondaryButton: {
    backgroundColor: 'transparent',
    paddingVertical: 15,
    paddingHorizontal: 30,
    borderRadius: 25,
    alignItems: 'center',
    borderWidth: 2, // Border thickness
    borderColor: '#FFFFFF',
  },
  secondaryButtonText: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: '600',
  },
});
