/**
 * CometChat One-to-One Chat React Native App
 * A focused direct messaging interface for private conversations
 *
 * @format
 */

import React, { useEffect, useState } from "react";
import { 
  StatusBar, 
  StyleSheet, 
  useColorScheme, 
  View, 
  Text,
  Platform,
  PermissionsAndroid,
  Alert
} from 'react-native';
import {
  SafeAreaProvider,
} from 'react-native-safe-area-context';
import {
  CometChatUIKit,
  UIKitSettings,
  CometChatUiKitConstants,
} from "@cometchat/chat-uikit-react-native";
import { CometChat } from "@cometchat/chat-sdk-react-native";

import OneToOneChat from "./src/components/OneToOneChat";
import { COMETCHAT_CONFIG } from "./src/config/cometchat";

/**
 * App
 * ---
 * The root component:
 *  1. Initializes the CometChat UI Kit.
 *  2. Logs the specified user in automatically.
 *  3. Shows a direct one-to-one chat interface with the target user.
 */
function App() {
  const isDarkMode = useColorScheme() === 'dark';
  
  /* ------------------------------------------------------------------ */
  /* Local state                                                         */
  /* ------------------------------------------------------------------ */
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [loggedIn, setLoggedIn] = useState(false);
  const [targetUser, setTargetUser] = useState<CometChat.User | undefined>(undefined);

  /* ------------------------------------------------------------------ */
  /* Request permissions (Android only)                                 */
  /* ------------------------------------------------------------------ */
  const requestPermissions = async () => {
    if (Platform.OS === 'android') {
      try {
        await PermissionsAndroid.requestMultiple([
          PermissionsAndroid.PERMISSIONS.CAMERA,
          PermissionsAndroid.PERMISSIONS.RECORD_AUDIO,
          PermissionsAndroid.PERMISSIONS.WRITE_EXTERNAL_STORAGE,
        ]);
      } catch (error) {
        console.warn('Permission request failed:', error);
      }
    }
  };

  /* ------------------------------------------------------------------ */
  /* Initialize CometChat and login user                                */
  /* ------------------------------------------------------------------ */
  useEffect(() => {
    const init = async () => {
      try {
        setIsLoading(true);
        setError(null);
        
        // Request permissions first
        await requestPermissions();

        // Initialize CometChat UI Kit
        const uiKitSettings: UIKitSettings = {
          appId: COMETCHAT_CONFIG.APP_ID,
          authKey: COMETCHAT_CONFIG.AUTH_KEY,
          region: COMETCHAT_CONFIG.REGION,
          subscriptionType: "ALL_USERS",
        };

        await CometChatUIKit.init(uiKitSettings);
        console.log("CometChat UI Kit initialized successfully");

        // Check if user is already logged in
        const loggedInUser = await CometChat.getLoggedinUser();
        if (loggedInUser) {
          console.log("User already logged in:", loggedInUser.getName());
          setLoggedIn(true);
        } else {
          // Login the specified user
          const user = await CometChat.login(COMETCHAT_CONFIG.LOGIN_USER, COMETCHAT_CONFIG.AUTH_KEY);
          console.log("Login successful:", user.getName());
          setLoggedIn(true);
        }

        // Fetch the target user for one-to-one chat
        const user = await CometChat.getUser(COMETCHAT_CONFIG.TARGET_USER);
        console.log("Target user fetched:", user.getName());
        setTargetUser(user);
      } catch (err: any) {
        console.error("Initialization failed:", err);
        setError(err?.message || "Failed to initialize CometChat");
        
        // Show user-friendly error
        Alert.alert(
          "Connection Error",
          "Unable to connect to CometChat. Please check your credentials and internet connection.",
          [
            { 
              text: "Retry", 
              onPress: () => {
                setError(null);
                init();
              }
            },
            { text: "OK", style: "cancel" }
          ]
        );
      } finally {
        setIsLoading(false);
      }
    };

    init();
  }, []);

  /* ------------------------------------------------------------------ */
  /* Ready to chat                                                      */
  /* ------------------------------------------------------------------ */

  /* ------------------------------------------------------------------ */
  /* Render methods                                                      */
  /* ------------------------------------------------------------------ */
  const renderLoadingState = () => (
    <View style={styles.centerContainer}>
      <Text style={styles.loadingText}>Initializing CometChat...</Text>
      <Text style={styles.loadingSubText}>Setting up your chat experience</Text>
    </View>
  );

  const renderErrorState = () => (
    <View style={styles.centerContainer}>
      <Text style={styles.errorTitle}>Connection Error</Text>
      <Text style={styles.errorText}>{error}</Text>
      <Text style={styles.errorSubText}>
        Please check your CometChat credentials and internet connection
      </Text>
    </View>
  );

  /* ------------------------------------------------------------------ */
  /* Main render                                                         */
  /* ------------------------------------------------------------------ */
  return (
    <SafeAreaProvider>
      <StatusBar barStyle={isDarkMode ? 'light-content' : 'dark-content'} />
      <View style={styles.container}>
        {isLoading ? (
          renderLoadingState()
        ) : error ? (
          renderErrorState()
        ) : loggedIn && targetUser ? (
          // Show one-to-one chat interface directly
          <OneToOneChat
            user={targetUser}
          />
        ) : (
          <View style={styles.centerContainer}>
            <Text style={styles.loadingText}>Setting up your conversation...</Text>
            <Text style={styles.loadingSubText}>Loading chat with {COMETCHAT_CONFIG.TARGET_USER}</Text>
          </View>
        )}
      </View>
    </SafeAreaProvider>
  );
}

/* -------------------------------------------------------------------------- */
/* Styles                                                                     */
/* -------------------------------------------------------------------------- */
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  centerContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 20,
    backgroundColor: '#f5f5f5',
  },
  loadingText: {
    fontSize: 18,
    color: '#333333',
    fontWeight: '600',
    textAlign: 'center',
    marginBottom: 8,
  },
  loadingSubText: {
    fontSize: 14,
    color: '#666666',
    textAlign: 'center',
  },
  errorTitle: {
    fontSize: 20,
    color: '#d32f2f',
    fontWeight: '700',
    textAlign: 'center',
    marginBottom: 12,
  },
  errorText: {
    fontSize: 16,
    color: '#333333',
    textAlign: 'center',
    marginBottom: 8,
    lineHeight: 22,
  },
  errorSubText: {
    fontSize: 14,
    color: '#666666',
    textAlign: 'center',
    lineHeight: 20,
  },
});

export default App;
