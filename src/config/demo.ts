/**
 * Demo Configuration Helper
 * This file helps you get started quickly with demo data
 */

export const DEMO_CONFIG = {
  // Demo users you can create in your CometChat dashboard
  DEMO_USERS: [
    {
      uid: "cometchat-uid-1",
      name: "John Doe",
      avatar: "https://data-us.cometchat.com/assets/images/avatars/male1.png",
    },
    {
      uid: "cometchat-uid-2", 
      name: "Jane Smith",
      avatar: "https://data-us.cometchat.com/assets/images/avatars/female1.png",
    },
    {
      uid: "cometchat-uid-3",
      name: "Mike Johnson", 
      avatar: "https://data-us.cometchat.com/assets/images/avatars/male2.png",
    },
    {
      uid: "cometchat-uid-4",
      name: "Sarah Wilson",
      avatar: "https://data-us.cometchat.com/assets/images/avatars/female2.png",
    },
  ],
  
  // Sample credentials format (replace with your actual credentials)
  SAMPLE_CREDENTIALS: {
    APP_ID: "12345678901234567890",
    AUTH_KEY: "abc123def456ghi789jkl012mno345pqr678stu901",
    REGION: "us",  // or "eu" or "in"
  },
};

/**
 * Quick setup instructions
 */
export const SETUP_INSTRUCTIONS = {
  STEPS: [
    "1. Create a CometChat account at https://cometchat.com",
    "2. Create a new app in the dashboard",
    "3. Copy your App ID, Auth Key, and Region",
    "4. Update src/config/cometchat.ts with your credentials", 
    "5. Create test users in the dashboard using the UIDs above",
    "6. Run the app with npm start && npm run android/ios",
  ],
  
  DASHBOARD_URL: "https://cometchat.com/dashboard",
  DOCS_URL: "https://www.cometchat.com/docs/react-native-uikit/overview",
};