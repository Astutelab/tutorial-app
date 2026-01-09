/**
 * Home Screen (Main App Screen)
 * 
 * This is the main screen users see after logging in.
 * It's part of the bottom tab navigation.
 * 
 * Key Concepts:
 * - This is the default tab (index) in the tabs navigator
 * - Shows a welcome message and user information
 * - Demonstrates basic UI elements and layout
 */

import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { useRouter } from 'expo-router';

export default function HomeScreen() {
  const router = useRouter();

  /**
   * Handle Logout Function
   * 
   * In production:
   * - Clear authentication token from storage
   * - Clear any user data from state
   * - Make API call to invalidate session
   * - Navigate back to login screen
   */
  const handleLogout = () => {
    // Clear auth token (in production)
    // await AsyncStorage.removeItem('authToken');
    
    // Navigate back to splash/login
    router.replace('/');
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.content}>
        {/* Welcome Section */}
        <View style={styles.welcomeSection}>
          <Text style={styles.welcomeText}>Welcome to Your Home Screen!</Text>
          <Text style={styles.subtitle}>
            This is the main screen of your app after authentication.
          </Text>
        </View>

        {/* Info Cards */}
        <View style={styles.cardsContainer}>
          {/* Card 1 */}
          <View style={styles.card}>
            <Text style={styles.cardTitle}>📱 React Native</Text>
            <Text style={styles.cardDescription}>
              Build native mobile apps using React. Write once, run on iOS and Android.
            </Text>
          </View>

          {/* Card 2 */}
          <View style={styles.card}>
            <Text style={styles.cardTitle}>🚀 Expo</Text>
            <Text style={styles.cardDescription}>
              Expo is a framework and platform for universal React applications. It makes
              development faster and easier.
            </Text>
          </View>

          {/* Card 3 */}
          <View style={styles.card}>
            <Text style={styles.cardTitle}>📚 Tutorial</Text>
            <Text style={styles.cardDescription}>
              This app demonstrates authentication flow, navigation, and basic UI components
              with detailed comments.
            </Text>
          </View>
        </View>

        {/* Quick Actions Section */}
        <View style={styles.actionsSection}>
          <Text style={styles.sectionTitle}>Quick Actions</Text>
          
          <TouchableOpacity style={styles.actionButton}>
            <Text style={styles.actionButtonText}>View Tutorial</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.actionButton}>
            <Text style={styles.actionButtonText}>Check Documentation</Text>
          </TouchableOpacity>

          {/* Logout Button */}
          <TouchableOpacity
            style={[styles.actionButton, styles.logoutButton]}
            onPress={handleLogout}
          >
            <Text style={styles.logoutButtonText}>Logout</Text>
          </TouchableOpacity>
        </View>
      </View>
    </ScrollView>
  );
}

/**
 * Styles for Home Screen
 * 
 * Design patterns used:
 * - Card-based layout for content organization
 * - Consistent spacing and padding
 * - Clear visual hierarchy
 * - Interactive elements with proper sizing
 */
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F5F5',
  },
  content: {
    padding: 20,
  },
  welcomeSection: {
    backgroundColor: '#FFFFFF',
    padding: 20,
    borderRadius: 15,
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  welcomeText: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 10,
  },
  subtitle: {
    fontSize: 16,
    color: '#666',
    lineHeight: 22,
  },
  cardsContainer: {
    marginBottom: 20,
  },
  card: {
    backgroundColor: '#FFFFFF',
    padding: 20,
    borderRadius: 15,
    marginBottom: 15,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 10,
  },
  cardDescription: {
    fontSize: 14,
    color: '#666',
    lineHeight: 20,
  },
  actionsSection: {
    marginTop: 10,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 15,
  },
  actionButton: {
    backgroundColor: '#4A90E2',
    padding: 15,
    borderRadius: 10,
    alignItems: 'center',
    marginBottom: 10,
  },
  actionButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
  },
  logoutButton: {
    backgroundColor: '#FF6B6B',
    marginTop: 10,
  },
  logoutButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
  },
});
