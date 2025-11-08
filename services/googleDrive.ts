import NetInfo from '@react-native-community/netinfo';
import * as AuthSession from 'expo-auth-session';
import * as WebBrowser from 'expo-web-browser';
import { Platform } from 'react-native';
import { FormSubmission } from '../types/form';

WebBrowser.maybeCompleteAuthSession();

const GOOGLE_DRIVE_SCOPE = 'https://www.googleapis.com/auth/drive.file';

// Replace with your Google OAuth Client IDs
const GOOGLE_CLIENT_ID_WEB = 'YOUR_WEB_CLIENT_ID.apps.googleusercontent.com';
const GOOGLE_CLIENT_ID_IOS = 'YOUR_IOS_CLIENT_ID.apps.googleusercontent.com';
const GOOGLE_CLIENT_ID_ANDROID = 'YOUR_ANDROID_CLIENT_ID.apps.googleusercontent.com';

const getClientId = () => {
  if (Platform.OS === 'web') return GOOGLE_CLIENT_ID_WEB;
  if (Platform.OS === 'ios') return GOOGLE_CLIENT_ID_IOS;
  return GOOGLE_CLIENT_ID_ANDROID;
};

const redirectUri = AuthSession.makeRedirectUri({
  scheme: 'formapp',
  preferLocalhost: true,
});

export const GoogleDriveService = {
  async checkInternetConnection(): Promise<boolean> {
    const state = await NetInfo.fetch();
    return state.isConnected ?? false;
  },

  async authenticate(): Promise<string | null> {
    try {
      const discovery = {
        authorizationEndpoint: 'https://accounts.google.com/o/oauth2/v2/auth',
        tokenEndpoint: 'https://oauth2.googleapis.com/token',
      };

      const [request, response, promptAsync] = AuthSession.useAuthRequest(
        {
          clientId: getClientId(),
          scopes: [GOOGLE_DRIVE_SCOPE],
          redirectUri,
        },
        discovery
      );

      // Note: This is a simplified version. In a real app, you'd need to handle this properly
      // For now, return null - user needs to configure OAuth
      console.log('OAuth not configured. Please add your Google OAuth Client IDs.');
      return null;
    } catch (error) {
      console.error('Authentication error:', error);
      return null;
    }
  },

  async uploadToGoogleDrive(
    accessToken: string,
    submissions: FormSubmission[]
  ): Promise<boolean> {
    try {
      const hasInternet = await this.checkInternetConnection();
      if (!hasInternet) {
        throw new Error('No internet connection');
      }

      const fileName = `form_submissions_${new Date().toISOString()}.json`;
      const fileContent = JSON.stringify(submissions, null, 2);
      const blob = new Blob([fileContent], { type: 'application/json' });

      const metadata = {
        name: fileName,
        mimeType: 'application/json',
      };

      const form = new FormData();
      form.append('metadata', new Blob([JSON.stringify(metadata)], { type: 'application/json' }));
      form.append('file', blob);

      const response = await fetch(
        'https://www.googleapis.com/upload/drive/v3/files?uploadType=multipart',
        {
          method: 'POST',
          headers: {
            Authorization: `Bearer ${accessToken}`,
          },
          body: form,
        }
      );

      if (!response.ok) {
        throw new Error('Upload failed');
      }

      return true;
    } catch (error) {
      console.error('Upload error:', error);
      return false;
    }
  },

  async syncUnsyncedSubmissions(
    accessToken: string,
    submissions: FormSubmission[]
  ): Promise<string[]> {
    const unsynced = submissions.filter(sub => !sub.synced);
    
    if (unsynced.length === 0) {
      return [];
    }

    const success = await this.uploadToGoogleDrive(accessToken, unsynced);
    
    if (success) {
      return unsynced.map(sub => sub.id);
    }
    
    return [];
  }
};
