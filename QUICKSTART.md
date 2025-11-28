# 🚀 Quick Start Guide - One-to-One Chat

Get your React Native one-to-one chat app running in **5 minutes**!

## **Step 1: Get CometChat Credentials** ⚙️

1. Visit [CometChat Dashboard](https://app.cometchat.com/)
2. Create a new app or select existing app
3. Copy your credentials:
   - **App ID** (from dashboard home)
   - **Auth Key** (from API Keys section)
   - **Region** (us, eu, or in)

## **Step 2: Configure the App** 📝

Open `src/config/cometchat.ts` and update:

```typescript
export const COMETCHAT_CONFIG = {
  APP_ID: "your-app-id-here",        // ← Paste your App ID
  AUTH_KEY: "your-auth-key-here",    // ← Paste your Auth Key  
  REGION: "us",                      // ← Your app's region
  
  // Login user - who will be automatically logged in
  LOGIN_USER: "cometchat-uid-1",
  
  // Target user - who to chat with
  TARGET_USER: "cometchat-uid-2",
};
```

## **Step 3: Create Test Users** 👥

In your CometChat Dashboard:
1. Go to **Users** section
2. Click **Create User**
3. Create these users:
   - **UID**: `cometchat-uid-1`, **Name**: `User One`
   - **UID**: `cometchat-uid-2`, **Name**: `User Two`

## **Step 4: Install & Run** 🏃‍♂️

```bash
# Install dependencies
npm install

# iOS only - install pods
cd ios && pod install && cd ..

# Start the app
npm start

# Run on your platform
npm run android
# or
npm run ios
```

## **That's it! 🎉**

Your app will:
- ✅ Automatically login as `cometchat-uid-1`
- ✅ Open a direct chat with `cometchat-uid-2`  
- ✅ Show real-time messaging interface
- ✅ Support media, emojis, and reactions

## **Next Steps** ➡️

### **Customize Users**
Change `LOGIN_USER` and `TARGET_USER` in the config to use different users.

### **Test Features**
- Send text messages
- Share photos/files  
- Use emojis and reactions
- Try voice/video calls (if enabled)

### **Troubleshooting** 🔧
- **App won't start?** Check your credentials are correct
- **No messages showing?** Ensure both users exist in dashboard
- **Build errors?** Run `npm install` and restart Metro

**Happy chatting! 💬**