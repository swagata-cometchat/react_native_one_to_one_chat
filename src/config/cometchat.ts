/**
 * CometChat Configuration
 * Replace these values with your actual CometChat credentials
 */
export const COMETCHAT_CONFIG = {
  APP_ID: "<Your_App_ID>", // Replace with your CometChat App ID
  AUTH_KEY: "<Your_Auth_Key>", // Replace with your App Auth Key
  REGION: "<Your_Region>", // Replace with your App Region (us, eu, in)
  
  // Login user - the user who will be logged in automatically
  LOGIN_USER: "<Your_Login_User_UID>",
  
  // Target user - the user to chat with (one-to-one conversation)
  TARGET_USER: "<Your_Target_User_UID>",
};

// UI Configuration for One-to-One Chat
export const UI_CONFIG = {
  THEME: {
    PRIMARY_COLOR: "#3399FF",
    SECONDARY_COLOR: "#F0F8FF",
    SUCCESS_COLOR: "#4CAF50",
    ERROR_COLOR: "#F44336",
    WARNING_COLOR: "#FF9800",
    BACKGROUND_COLOR: "#F5F5F5",
    SURFACE_COLOR: "#FFFFFF",
    TEXT_PRIMARY: "#212121",
    TEXT_SECONDARY: "#757575",
    BORDER_COLOR: "#E0E0E0",
  },
  LAYOUT: {
    HEADER_HEIGHT: 60,
    COMPOSER_MIN_HEIGHT: 60,
    MESSAGE_BUBBLE_RADIUS: 12,
  },
};