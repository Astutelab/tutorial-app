/**
 * Main App Entry Point with Expo Router
 * 
 * This is the root layout file for our Expo app using Expo Router.
 * Expo Router uses file-based routing similar to Next.js.
 * 
 * Key Concepts:
 * - This file defines the navigation structure for the entire app
 * - Stack navigation is used here to manage different screens
 * - The _layout.tsx file in any folder defines the layout for that folder's routes
 */

import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';

export default function RootLayout() {
  return (
    <>
      {/* StatusBar controls the appearance of the status bar at the top of the screen */}
      <StatusBar style="auto" />
      
      {/* 
        Stack Navigator: Manages screen transitions with a stack-based history
        - Each screen is pushed onto the stack
        - Back button pops screens off the stack
      */}
      <Stack
        screenOptions={{
          // These options apply to all screens in this stack
          headerShown: false, // Hide the default header for a cleaner look
        }}
      >
        {/* 
          Define each screen in the stack
          The 'name' prop should match the filename (without extension) in the app directory
        */}
        <Stack.Screen 
          name="index" 
          options={{
            // Custom options for the splash/index screen
            headerShown: false,
          }}
        />
        <Stack.Screen 
          name="login" 
          options={{
            // Login screen configuration
            headerShown: false,
          }}
        />
        <Stack.Screen 
          name="signup" 
          options={{
            // Signup screen configuration
            headerShown: false,
          }}
        />
        <Stack.Screen 
          name="(tabs)" 
          options={{
            // Tabs screen (main app) configuration
            headerShown: false,
          }}
        />
      </Stack>
    </>
  );
}
