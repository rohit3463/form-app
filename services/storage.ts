import AsyncStorage from '@react-native-async-storage/async-storage';
import { Platform } from 'react-native';
import { FormSubmission, FormTemplate } from '../types/form';

// For web, use IndexedDB via localforage
let localforage: any = null;
let localforageInitialized = false;

const initLocalForage = () => {
  if (Platform.OS === 'web' && !localforageInitialized && typeof window !== 'undefined') {
    try {
      localforage = require('localforage');
      localforage.config({
        name: 'FormApp',
        storeName: 'formSubmissions',
        driver: localforage.INDEXEDDB,
      });
      localforageInitialized = true;
      console.log('LocalForage initialized for web');
    } catch (error) {
      console.error('Error initializing localforage:', error);
    }
  }
  return localforage;
};

const STORAGE_KEYS = {
  FORM_TEMPLATE: '@form_template',
  SUBMISSIONS: '@form_submissions',
};

export const StorageService = {
  // Form Template
  async saveFormTemplate(template: FormTemplate): Promise<void> {
    const data = JSON.stringify(template);
    const lf = initLocalForage();
    if (Platform.OS === 'web' && lf) {
      await lf.setItem(STORAGE_KEYS.FORM_TEMPLATE, data);
    } else {
      await AsyncStorage.setItem(STORAGE_KEYS.FORM_TEMPLATE, data);
    }
  },

  async getFormTemplate(): Promise<FormTemplate | null> {
    try {
      let data: string | null;
      const lf = initLocalForage();
      if (Platform.OS === 'web' && lf) {
        data = await lf.getItem(STORAGE_KEYS.FORM_TEMPLATE);
      } else {
        data = await AsyncStorage.getItem(STORAGE_KEYS.FORM_TEMPLATE);
      }
      return data ? JSON.parse(data) : null;
    } catch (error) {
      console.error('Error loading form template:', error);
      return null;
    }
  },

  // Form Submissions
  async saveSubmission(submission: FormSubmission): Promise<void> {
    const submissions = await this.getAllSubmissions();
    submissions.push(submission);
    const data = JSON.stringify(submissions);
    
    const lf = initLocalForage();
    if (Platform.OS === 'web' && lf) {
      await lf.setItem(STORAGE_KEYS.SUBMISSIONS, data);
    } else {
      await AsyncStorage.setItem(STORAGE_KEYS.SUBMISSIONS, data);
    }
  },

  async getAllSubmissions(): Promise<FormSubmission[]> {
    try {
      let data: string | null;
      const lf = initLocalForage();
      if (Platform.OS === 'web' && lf) {
        console.log('Getting submissions from localforage (web)');
        data = await lf.getItem(STORAGE_KEYS.SUBMISSIONS);
        console.log('Retrieved data from localforage:', data ? `${data.substring(0, 100)}...` : 'null');
      } else {
        console.log('Getting submissions from AsyncStorage (mobile)');
        data = await AsyncStorage.getItem(STORAGE_KEYS.SUBMISSIONS);
      }
      const submissions = data ? JSON.parse(data) : [];
      console.log('Parsed submissions count:', submissions.length);
      return submissions;
    } catch (error) {
      console.error('Error loading submissions:', error);
      return [];
    }
  },

  async updateSubmissionSyncStatus(submissionId: string, synced: boolean): Promise<void> {
    const submissions = await this.getAllSubmissions();
    const updated = submissions.map(sub => 
      sub.id === submissionId ? { ...sub, synced } : sub
    );
    const data = JSON.stringify(updated);
    
    const lf = initLocalForage();
    if (Platform.OS === 'web' && lf) {
      await lf.setItem(STORAGE_KEYS.SUBMISSIONS, data);
    } else {
      await AsyncStorage.setItem(STORAGE_KEYS.SUBMISSIONS, data);
    }
  },

  async deleteSubmission(submissionId: string): Promise<void> {
    console.log('Deleting submission:', submissionId);
    const submissions = await this.getAllSubmissions();
    console.log('Current submissions before delete:', submissions.length);
    const filtered = submissions.filter(sub => sub.id !== submissionId);
    console.log('Submissions after filter:', filtered.length);
    const data = JSON.stringify(filtered);
    
    const lf = initLocalForage();
    if (Platform.OS === 'web' && lf) {
      await lf.setItem(STORAGE_KEYS.SUBMISSIONS, data);
      console.log('Saved to localforage (web)');
    } else {
      await AsyncStorage.setItem(STORAGE_KEYS.SUBMISSIONS, data);
      console.log('Saved to AsyncStorage (mobile)');
    }
    
    // Verify the deletion
    const verification = await this.getAllSubmissions();
    console.log('Verification - submissions count after delete:', verification.length);
  },

  async clearAllSubmissions(): Promise<void> {
    console.log('Clearing all submissions');
    const data = JSON.stringify([]);
    
    const lf = initLocalForage();
    if (Platform.OS === 'web' && lf) {
      await lf.setItem(STORAGE_KEYS.SUBMISSIONS, data);
      console.log('Cleared from localforage (web)');
    } else {
      await AsyncStorage.setItem(STORAGE_KEYS.SUBMISSIONS, data);
      console.log('Cleared from AsyncStorage (mobile)');
    }
    
    // Verify the clear
    const verification = await this.getAllSubmissions();
    console.log('Verification - submissions count after clear:', verification.length);
  },

  async clearAllData(): Promise<void> {
    const lf = initLocalForage();
    if (Platform.OS === 'web' && lf) {
      await lf.clear();
    } else {
      await AsyncStorage.clear();
    }
  }
};
