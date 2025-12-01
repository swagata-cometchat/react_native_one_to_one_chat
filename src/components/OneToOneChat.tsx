import React, { useEffect, useState } from "react";
import { View, StyleSheet, Text } from "react-native";
import {
  CometChatMessageHeader,
  CometChatMessageList,
  CometChatMessageComposer,
} from "@cometchat/chat-uikit-react-native";
import { CometChat } from "@cometchat/chat-sdk-react-native";
import { UI_CONFIG } from "../config/cometchat";

/**
 * OneToOneChat
 * ------------
 * A dedicated one-to-one chat interface that combines:
 * - CometChatMessageHeader (with user info and status)
 * - CometChatMessageList (scrollable message history)
 * - CometChatMessageComposer (input field and media controls)
 *
 * This component provides a focused direct messaging experience.
 */
interface OneToOneChatProps {
  user: CometChat.User;
}

const OneToOneChat: React.FC<OneToOneChatProps> = ({ user }) => {
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Initialize chat data
  useEffect(() => {
    const initializeChat = async () => {
      try {
        setIsLoading(true);
        setError(null);
        
        // Validate user object
        if (!user) {
          throw new Error("User object is required");
        }

        // Optional: Pre-fetch recent messages or perform any setup
        console.log(`Initializing chat with ${user?.getName() || user?.getUid() || 'Unknown User'}`);
        
        // Simulate brief loading for smooth transition
        setTimeout(() => {
          setIsLoading(false);
        }, 500);
      } catch (err: any) {
        console.error("Chat initialization error:", err);
        setError(err?.message || "Failed to initialize chat");
        setIsLoading(false);
      }
    };

    initializeChat();
  }, [user]);

  // Get user display name
  const getUserDisplayName = (): string => {
    return user?.getName() || user?.getUid() || "Unknown User";
  };

  // Render loading state
  if (isLoading) {
    return (
      <View style={[styles.container, styles.centerContent]}>
        <Text style={styles.loadingText}>
          Loading chat with {getUserDisplayName()}...
        </Text>
      </View>
    );
  }

  // Render error state
  if (error) {
    return (
      <View style={[styles.container, styles.centerContent]}>
        <Text style={styles.errorTitle}>Chat Error</Text>
        <Text style={styles.errorText}>{error}</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      {/* Chat Header - Shows user info and status */}
      <CometChatMessageHeader
        user={user}
      />

      {/* Message List - Scrollable chat history */}
      <CometChatMessageList 
        user={user}
      />

      {/* Message Composer - Input field and controls */}
      <CometChatMessageComposer 
        user={user}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: UI_CONFIG.THEME.BACKGROUND_COLOR,
  },
  centerContent: {
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 20,
  },
  
  // Loading state styles
  loadingText: {
    fontSize: 16,
    color: UI_CONFIG.THEME.TEXT_SECONDARY,
    textAlign: 'center',
    fontWeight: '500',
  },
  
  // Error state styles
  errorTitle: {
    fontSize: 18,
    color: UI_CONFIG.THEME.ERROR_COLOR,
    fontWeight: '600',
    textAlign: 'center',
    marginBottom: 8,
  },
  errorText: {
    fontSize: 14,
    color: UI_CONFIG.THEME.TEXT_SECONDARY,
    textAlign: 'center',
    lineHeight: 20,
  },
});

export default OneToOneChat;