/**
 * Instructions for Setting Up CometChat One-to-One Chat
 * =====================================================
 * 
 * Follow these steps to get your one-to-one chat app running:
 */

/**
 * STEP 1: Get CometChat Credentials
 * ---------------------------------
 * 1. Go to https://cometchat.com and sign up for a free account
 * 2. Create a new app in the dashboard
 * 3. Copy the following credentials:
 *    - App ID: Found on the dashboard main page
 *    - Auth Key: Go to API Keys section and copy the Auth Key
 *    - Region: us, eu, or in (based on your app's region)
 */

/**
 * STEP 2: Update Configuration
 * ----------------------------
 * Open src/config/cometchat.ts and replace the placeholders:
 * 
 * export const COMETCHAT_CONFIG = {
 *   APP_ID: "your-actual-app-id",
 *   AUTH_KEY: "your-actual-auth-key", 
 *   REGION: "us", // or "eu" or "in"
 *   DEMO_USER: "cometchat-uid-1",
 * };
 */

/**
 * STEP 3: Create Test Users
 * -------------------------
 * In your CometChat dashboard:
 * 1. Go to Users section
 * 2. Create test users with UIDs like:
 *    - cometchat-uid-1 (this will be your demo user)
 *    - cometchat-uid-2
 *    - user1
 *    - user2
 * 3. Optionally add names and avatars
 */

/**
 * STEP 4: Install Dependencies & Run
 * ----------------------------------
 * npm install
 * npm run pods (iOS only)
 * npm start
 * npm run android (or npm run ios)
 */

/**
 * STEP 5: Test the App
 * --------------------
 * 1. App will login as the demo user automatically
 * 2. You'll see a list of users you can chat with
 * 3. Tap on any user to start a one-to-one conversation
 * 4. Send messages, photos, and try the features!
 */

/**
 * Troubleshooting
 * ---------------
 * - "CometChat initialization failed": Check your credentials
 * - "No users found": Create users in CometChat dashboard
 * - Build errors: Run npm run clean and try again
 * 
 * For more help, check:
 * - README.md
 * - QUICKSTART.md  
 * - https://www.cometchat.com/docs
 */

export const SETUP_COMPLETE = "🎉 You're ready to chat!";