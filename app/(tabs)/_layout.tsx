/**
 * Bottom Tabs Layout
 * 
 * This file defines the tab bar navigation for the main app.
 * After users log in, they'll see a bottom tab bar with multiple screens.
 * 
 * Key Concepts:
 * - Tabs are a common mobile navigation pattern
 * - Each tab represents a different section of the app
 * - Users can switch between tabs by tapping
 * - The (tabs) folder name with parentheses creates a group in expo-router
 */

import { Tabs } from 'expo-router';
import React from 'react';

export default function TabsLayout() {
  return (
    /**
     * Tabs Navigator
     * 
     * Configuration:
     * - screenOptions: Global options for all tab screens
     * - Each Tab.Screen represents one tab in the bottom bar
     */
    <Tabs
      screenOptions={{
        // Style options for the tab bar
        tabBarActiveTintColor: '#4A90E2', // Active tab color (blue)
        tabBarInactiveTintColor: '#999', // Inactive tab color (gray)
        tabBarStyle: {
          backgroundColor: '#FFFFFF', // Tab bar background
          borderTopWidth: 1,
          borderTopColor: '#E0E0E0',
          paddingBottom: 5,
          paddingTop: 5,
          height: 60,
        },
        tabBarLabelStyle: {
          fontSize: 12,
          fontWeight: '600',
        },
        // Header style
        headerStyle: {
          backgroundColor: '#4A90E2',
        },
        headerTintColor: '#FFFFFF',
        headerTitleStyle: {
          fontWeight: 'bold',
        },
      }}
    >
      {/* 
        Home Tab
        - name: matches the filename (index.tsx becomes 'index')
        - options: configuration for this specific tab
      */}
      <Tabs.Screen
        name="index"
        options={{
          title: 'Home',
          tabBarLabel: 'Home',
          // In a production app, you would use Expo Icons here
          // Example: tabBarIcon: ({ color }) => <Ionicons name="home" size={24} color={color} />
          headerTitle: 'Home',
        }}
      />

      {/* 
        Profile Tab
        Additional screen to demonstrate multiple tabs
      */}
      <Tabs.Screen
        name="profile"
        options={{
          title: 'Profile',
          tabBarLabel: 'Profile',
          headerTitle: 'My Profile',
        }}
      />

      {/* 
        Settings Tab
        Another example tab
      */}
      <Tabs.Screen
        name="settings"
        options={{
          title: 'Settings',
          tabBarLabel: 'Settings',
          headerTitle: 'Settings',
        }}
      />
    </Tabs>
  );
}
