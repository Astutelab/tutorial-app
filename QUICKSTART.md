# Quick Start Guide

## 🚀 Running the App

### Step 1: Start the Development Server
```bash
npm start
```

This will start Metro Bundler and show you a QR code.

### Step 2: Choose Your Platform

#### Option A: Test on Your Phone (Easiest)
1. Install **Expo Go** app:
   - iOS: Download from App Store
   - Android: Download from Play Store
2. Scan the QR code with:
   - iOS: Camera app
   - Android: Expo Go app

#### Option B: Use iOS Simulator (Mac Only)
```bash
npm run ios
```
Requires Xcode installed.

#### Option C: Use Android Emulator
```bash
npm run android
```
Requires Android Studio installed.

#### Option D: Run in Web Browser
```bash
npm run web
```
Some features may work differently on web.

## 📱 Testing the App Flow

### 1. Splash Screen
- First screen you see
- Two buttons: Login and Sign Up

### 2. Login Page
- Enter any email and password (6+ characters)
- Click "Login" to enter the app
- Or click "Sign Up" to go to signup

### 3. Signup Page
- Fill in all fields
- Password must be 6+ characters
- Passwords must match
- After signup, returns to login

### 4. Main App (After Login)
- **Home Tab**: Welcome screen with cards and logout button
- **Profile Tab**: User profile with stats
- **Settings Tab**: App settings with toggles

## 🎓 Learning Resources

Each file includes detailed comments explaining:
- What each component does
- How React Native concepts work
- Why certain patterns are used
- Production considerations

## 🐛 Troubleshooting

### Metro Bundler Issues
```bash
# Clear cache and restart
npx expo start -c
```

### Port Already in Use
```bash
# Kill process on port 8081
npx kill-port 8081
```

### Dependencies Issues
```bash
# Clean reinstall
rm -rf node_modules
npm install
```

### TypeScript Errors in IDE
These will resolve once Expo starts. The tsconfig.json extends Expo's base config which loads at runtime.

## 📖 Code Structure

Start reading in this order:
1. [app/index.tsx](app/index.tsx) - Splash screen basics
2. [app/login.tsx](app/login.tsx) - Form handling
3. [app/(tabs)/_layout.tsx](app/(tabs)/_layout.tsx) - Navigation setup
4. [app/(tabs)/index.tsx](app/(tabs)/index.tsx) - Main app screen

Every file has extensive comments to help you learn!

## 💡 Next Steps After Learning

1. Add real authentication with Firebase or Supabase
2. Implement data persistence with AsyncStorage
3. Add more screens and features
4. Integrate with REST APIs
5. Add animations with Reanimated
6. Implement state management (Context API, Redux)

Happy Learning! 🎉
