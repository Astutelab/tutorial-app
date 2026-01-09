# Expo Tutorial App

A beautiful React Native tutorial app built with Expo, featuring authentication flow and bottom tab navigation. This project is designed for learning purposes with extensive code comments and explanations.

## 📱 Features

- **Splash Screen**: Welcome screen with navigation to login/signup
- **Authentication Flow**: 
  - Login page with email/password validation
  - Signup page with form validation and password confirmation
- **Bottom Tab Navigation**: Three tabs (Home, Profile, Settings)
- **Beautiful UI**: Modern, clean design with consistent styling
- **Fully Commented**: Every component includes detailed explanations for learning

## 🚀 Getting Started

### Prerequisites

- Node.js (v14 or newer)
- npm or yarn
- Expo Go app on your mobile device (optional, for testing on real device)

### Installation

1. Clone the repository or navigate to the project directory:
```bash
cd expo-tutorial
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm start
```

4. Run on your preferred platform:
```bash
npm run android  # For Android
npm run ios      # For iOS (Mac only)
npm run web      # For web browser
```

## 📂 Project Structure

```
expo-tutorial/
├── app/                      # Main application directory (Expo Router)
│   ├── (tabs)/              # Tab navigation group
│   │   ├── _layout.tsx      # Tab bar configuration
│   │   ├── index.tsx        # Home screen
│   │   ├── profile.tsx      # Profile screen
│   │   └── settings.tsx     # Settings screen
│   ├── _layout.tsx          # Root layout with stack navigation
│   ├── index.tsx            # Splash/welcome screen
│   ├── login.tsx            # Login screen
│   └── signup.tsx           # Signup screen
├── assets/                   # Images, fonts, and other static files
├── .github/                  # GitHub configuration
│   └── copilot-instructions.md
├── app.json                  # Expo configuration
├── package.json              # Dependencies and scripts
├── tsconfig.json             # TypeScript configuration
└── babel.config.js           # Babel configuration
```

## 🎓 Learning Path

### 1. Start with the Splash Screen ([app/index.tsx](app/index.tsx))
- Basic React Native components
- Navigation with Expo Router
- Styling with StyleSheet

### 2. Authentication Screens
- **Login** ([app/login.tsx](app/login.tsx)): Form handling, state management, validation
- **Signup** ([app/signup.tsx](app/signup.tsx)): Multiple form fields, password confirmation

### 3. Tab Navigation ([app/(tabs)/_layout.tsx](app/(tabs)/_layout.tsx))
- Bottom tab bar setup
- Navigation configuration
- Screen options

### 4. Main App Screens
- **Home** ([app/(tabs)/index.tsx](app/(tabs)/index.tsx)): Card-based layout
- **Profile** ([app/(tabs)/profile.tsx](app/(tabs)/profile.tsx)): User information display
- **Settings** ([app/(tabs)/settings.tsx](app/(tabs)/settings.tsx)): Toggle switches, list items

## 🔑 Key Concepts Covered

### React Native Basics
- **Components**: View, Text, TextInput, TouchableOpacity, ScrollView
- **Styling**: StyleSheet API, Flexbox layout
- **State Management**: useState hook
- **Navigation**: Expo Router with Stack and Tabs

### Form Handling
- Controlled components
- Input validation
- Error handling
- User feedback with Alert

### Navigation Patterns
- Stack navigation (authentication flow)
- Tab navigation (main app)
- Navigation methods (push, replace, back)

### UI/UX Design
- Consistent color scheme
- Responsive layouts
- Touch feedback
- Shadow and elevation effects
- Platform-specific behavior

## 🎨 Customization

### Colors
The app uses a blue theme (`#4A90E2`). To change:
1. Find all instances of `#4A90E2` in the code
2. Replace with your preferred color
3. Update complementary colors as needed

### Add New Screens
1. Create a new `.tsx` file in the `app` directory
2. Export a default component
3. Add a `<Stack.Screen>` in [app/_layout.tsx](app/_layout.tsx)
4. Navigate using `router.push('/your-screen')`

### Add New Tabs
1. Create a new `.tsx` file in `app/(tabs)/`
2. Add a `<Tabs.Screen>` in [app/(tabs)/_layout.tsx](app/(tabs)/_layout.tsx)
3. Configure tab bar options

## 📱 Testing

### On Physical Device
1. Install Expo Go app from App Store/Play Store
2. Run `npm start`
3. Scan the QR code with your device

### On Emulator/Simulator
- **Android**: Run `npm run android` (requires Android Studio)
- **iOS**: Run `npm run ios` (requires Xcode on Mac)

### In Browser
- Run `npm run web`
- Note: Some features may work differently on web

## 🔧 Common Issues

### Port Already in Use
```bash
# Kill the process using port 8081
npx kill-port 8081
npm start
```

### Metro Bundler Cache Issues
```bash
# Clear Metro cache
npx expo start -c
```

### Dependencies Issues
```bash
# Clean install
rm -rf node_modules
npm install
```

## 📚 Further Learning

- [React Native Documentation](https://reactnative.dev/)
- [Expo Documentation](https://docs.expo.dev/)
- [React Navigation](https://reactnavigation.org/)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)

## 🤝 Contributing

This is a tutorial project. Feel free to:
- Fork and modify for your own learning
- Add more features to practice
- Improve documentation
- Share your learnings

## 📄 License

This project is open source and available for educational purposes.

## 💡 Next Steps

After completing this tutorial, try:
1. Adding authentication with a real backend (Firebase, Supabase)
2. Implementing data persistence with AsyncStorage
3. Adding more screens and navigation flows
4. Integrating APIs
5. Adding animations with Reanimated
6. Implementing state management (Context API, Redux)
7. Adding unit and integration tests

---

Happy Learning! 🚀

For questions or issues, check the code comments - they're there to help you understand every part of the app.
