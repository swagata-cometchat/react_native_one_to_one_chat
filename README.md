# Building A One To One Chat Experience - React Native

The **One-to-One Chat** feature provides a streamlined **direct messaging interface**, making it ideal for **support chats, dating apps, and private messaging platforms**. This React Native setup eliminates distractions by focusing solely on a **dedicated chat window**.

![One-to-One Chat Preview](https://via.placeholder.com/400x300/3399FF/FFFFFF?text=One-to-One+Chat)

> **Tip:** You can **clone** this project, insert your **CometChat credentials** (App ID, Region, Auth Key) in the configuration, and immediately preview how the UI and messages respond in real time.

---

## **User Interface Preview**

### **Key Components**

1. **Chat Header** – Displays recipient details with profile picture and online status.
2. **Message View** – Shows real-time chat history with message bubbles.
3. **Message Input Box** – Enables users to send messages, media, emojis, and reactions.

---

## **Quick Setup Guide**

### **Step 1: Configure Your CometChat Credentials**

Open `src/config/cometchat.ts` and replace with your actual credentials:

   ```typescript
   export const COMETCHAT_CONFIG = {
     APP_ID: "YOUR_COMETCHAT_APP_ID",
     AUTH_KEY: "YOUR_COMETCHAT_AUTH_KEY", 
     REGION: "YOUR_COMETCHAT_REGION", // us, eu, or in
     DEMO_USER: "cometchat-uid-1", // Replace with existing user UID
   };
   ```

2. **Get your CometChat credentials:**
   - **App ID**: Found in your CometChat Dashboard
   - **Auth Key**: Located in the API Keys section
   - **Region**: Your app's region (us, eu, or in)

### Running the App

1. **Start Metro bundler:**
   ```bash
   npm start
   ```

2. **Run on Android:**
   ```bash
   npm run android
```typescript
export const COMETCHAT_CONFIG = {
  APP_ID: "your-app-id-here",
  AUTH_KEY: "your-auth-key-here", 
  REGION: "us", // us, eu, or in
  
  // Login user - the user who will be logged in automatically
  LOGIN_USER: "cometchat-uid-1",
  
  // Target user - the user to chat with (one-to-one conversation)
  TARGET_USER: "cometchat-uid-2",
};
```

### **Step 2: Create Users in CometChat Dashboard**

1. Go to your [CometChat Dashboard](https://app.cometchat.com/)
2. Navigate to **Users** section
3. Create at least two users:
   - `cometchat-uid-1` (will be the logged-in user)
   - `cometchat-uid-2` (will be the target user to chat with)
4. Add names and profile pictures if desired

### **Step 3: Install Dependencies**

```bash
npm install
```

For iOS, also run:
```bash
cd ios && pod install && cd ..
```

### **Step 4: Run the Application**

```bash
# Start Metro bundler
npm start

# Run on Android
npm run android

# Run on iOS  
npm run ios
```

---

## **Implementation Details**

### **Main App Component**

The main `App.tsx` component handles:
- **CometChat initialization** with your credentials
- **Automatic user login** using the specified LOGIN_USER
- **Target user fetching** to establish the one-to-one conversation
- **Direct chat interface** without user selection screens

```tsx
// App.tsx - Key implementation
export default function App() {
  const [targetUser, setTargetUser] = useState<CometChat.User>();
  
  useEffect(() => {
    // Initialize CometChat
    const uiKitSettings: UIKitSettings = {
      appId: COMETCHAT_CONFIG.APP_ID,
      authKey: COMETCHAT_CONFIG.AUTH_KEY,
      region: COMETCHAT_CONFIG.REGION,
      subscriptionType: "ALL_USERS",
    };
    
    await CometChatUIKit.init(uiKitSettings);
    
    // Login user automatically
    await CometChat.login(COMETCHAT_CONFIG.LOGIN_USER, COMETCHAT_CONFIG.AUTH_KEY);
    
    // Fetch target user for chat
    const user = await CometChat.getUser(COMETCHAT_CONFIG.TARGET_USER);
    setTargetUser(user);
  }, []);

  return targetUser ? <OneToOneChat user={targetUser} /> : <LoadingScreen />;
}
```

### **Chat Interface Components**

#### **Step 1: Implement the Chat Header**

- Display **profile picture, name, and online status**.
- Shows recipient information clearly.

```tsx
<CometChatMessageHeader user={targetUser} />
```

#### **Step 2: Build the Message View**

- Load **chat history** and **real-time messages**.
- Ensure **smooth scrolling and timestamp visibility**.

```tsx
<CometChatMessageList user={targetUser} />
```

#### **Step 3: Add the Message Composer**

- Include a **text input field**.
- Support **media uploads, file attachments, emojis, and reactions**.

```tsx
<CometChatMessageComposer user={targetUser} />
```

### **Complete OneToOneChat Implementation**

```tsx
// src/components/OneToOneChat.tsx
import React from 'react';
import { View } from 'react-native';
import {
  CometChatMessageHeader,
  CometChatMessageList,
  CometChatMessageComposer,
} from '@cometchat/chat-uikit-react-native';

interface OneToOneChatProps {
  user: CometChat.User;
}

const OneToOneChat: React.FC<OneToOneChatProps> = ({ user }) => {
  return (
    <View style={{ flex: 1 }}>
      {/* Chat Header */}
      <CometChatMessageHeader user={user} />
      
      {/* Message List */}
      <CometChatMessageList user={user} />
      
      {/* Message Composer */}
      <CometChatMessageComposer user={user} />
    </View>
  );
};

export default OneToOneChat;
```

---

## **Features**

### **✅ Implemented Features**
- ✅ **One-to-One Chat Interface** - Direct messaging without distractions
- ✅ **Real-time Messaging** - Instant message delivery and receipt
- ✅ **Message History** - Load and display previous conversations
- ✅ **Media Sharing** - Send photos, files, and attachments
- ✅ **Emoji Support** - Express with emojis and reactions
- ✅ **Online Status** - See when users are online/offline
- ✅ **Message Status** - Delivered, read receipt indicators
- ✅ **Typing Indicators** - See when someone is typing
- ✅ **Message Reactions** - React to messages with emojis
- ✅ **Auto Login** - Seamless user authentication
- ✅ **Error Handling** - Graceful error management

### **🎨 UI/UX Features**
- ✅ **Modern Design** - Clean, professional interface
- ✅ **Responsive Layout** - Works on all screen sizes
- ✅ **Loading States** - Smooth transitions and feedback
- ✅ **Dark/Light Theme Support** - Adaptive to device settings
- ✅ **Accessibility** - Screen reader friendly

---

## **Project Structure**

```
react_native_one_to_one_chat/
├── App.tsx                           # Main application component
├── src/
│   ├── components/
│   │   └── OneToOneChat.tsx          # Chat interface component
│   └── config/
│       └── cometchat.ts              # CometChat configuration
├── package.json                      # Dependencies and scripts
├── README.md                         # This documentation
├── QUICKSTART.md                     # Quick setup guide
└── SETUP.ts                          # Setup instructions
```

---

## **Troubleshooting**

### **Common Issues**

1. **"CometChat initialization failed"**
   - ✅ Check your App ID, Auth Key, and Region in `cometchat.ts`
   - ✅ Ensure your CometChat app is active

2. **"User login failed"**
   - ✅ Verify the LOGIN_USER exists in your CometChat dashboard
   - ✅ Check that the Auth Key has proper permissions

3. **"Target user not found"**
   - ✅ Create the TARGET_USER in your CometChat dashboard
   - ✅ Ensure the user UID matches exactly

4. **Build errors**
   - ✅ Run `npm install` to ensure dependencies are installed
   - ✅ For iOS: `cd ios && pod install && cd ..`
   - ✅ Clear Metro cache: `npm start -- --reset-cache`

### **Getting Help**

- 📖 [CometChat Documentation](https://www.cometchat.com/docs)
- 🎯 [React Native UI Kit Guide](https://www.cometchat.com/docs/react-native-uikit/overview)
- 💬 [CometChat Support](https://help.cometchat.com)

---

## **Next Steps**

### **Enhance the User Experience**

* **[Advanced Customizations](https://www.cometchat.com/docs/react-native-uikit/theme)** – Personalize the chat UI to align with your brand
* **[Voice & Video Calling](https://www.cometchat.com/docs/react-native-uikit/calls)** – Add voice and video call capabilities
* **[Message Extensions](https://www.cometchat.com/docs/react-native-uikit/extensions)** – Add polls, stickers, and collaborative features
* **[Push Notifications](https://www.cometchat.com/docs/react-native-uikit/push-notifications)** – Keep users engaged with notifications

---

> 🚀 **Ready to chat!** Your one-to-one messaging app is now configured and ready for real-time conversations.