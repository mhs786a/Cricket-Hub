// Firebase Service for storing contact form data
// Uncomment and configure when you add Firebase to your project

/*
import { initializeApp } from 'firebase/app';
import { getFirestore, collection, addDoc } from 'firebase/firestore';

// Your Firebase configuration
const firebaseConfig = {
  apiKey: process.env.REACT_APP_FIREBASE_API_KEY,
  authDomain: process.env.REACT_APP_FIREBASE_AUTH_DOMAIN,
  projectId: process.env.REACT_APP_FIREBASE_PROJECT_ID,
  storageBucket: process.env.REACT_APP_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: process.env.REACT_APP_FIREBASE_MESSAGING_SENDER_ID,
  appId: process.env.REACT_APP_FIREBASE_APP_ID
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const db = getFirestore(app);
*/

/**
 * Submit contact form to Firebase Firestore
 */
export const submitContactForm = async (formData) => {
  try {
    // Check if we're in browser environment
    if (typeof window !== 'undefined' && window.localStorage) {
      // Store in localStorage as fallback
      const submissions = JSON.parse(localStorage.getItem('contactSubmissions') || '[]');
      const newSubmission = {
        ...formData,
        timestamp: new Date().toISOString(),
        id: Date.now()
      };
      submissions.push(newSubmission);
      localStorage.setItem('contactSubmissions', JSON.stringify(submissions));
      
      console.log('Form submitted:', formData);
      return newSubmission.id;
    }
    
    // When Firebase is configured, uncomment this:
    /*
    const docRef = await addDoc(collection(db, 'contacts'), {
      ...formData,
      timestamp: new Date(),
      status: 'new'
    });
    console.log('Document written with ID: ', docRef.id);
    return docRef.id;
    */
    
    return Date.now();
  } catch (error) {
    console.error('Error submitting form:', error);
    throw error;
  }
};

/**
 * Get all contact submissions (for admin)
 */
export const getContactSubmissions = () => {
  try {
    if (typeof window !== 'undefined' && window.localStorage) {
      const submissions = JSON.parse(localStorage.getItem('contactSubmissions') || '[]');
      return submissions;
    }
    return [];
  } catch (error) {
    console.error('Error getting submissions:', error);
    return [];
  }
};

/**
 * Save user preferences to Firebase
 */
export const saveUserPreferences = async (preferences) => {
  try {
    if (typeof window !== 'undefined' && window.localStorage) {
      localStorage.setItem('userPreferences', JSON.stringify(preferences));
      console.log('Preferences saved:', preferences);
    }
    
    // Firebase implementation (uncomment when ready):
    /*
    await addDoc(collection(db, 'preferences'), {
      ...preferences,
      timestamp: new Date()
    });
    */
  } catch (error) {
    console.error('Error saving preferences:', error);
    throw error;
  }
};

/**
 * Get user preferences
 */
export const getUserPreferences = () => {
  try {
    if (typeof window !== 'undefined' && window.localStorage) {
      const preferences = localStorage.getItem('userPreferences');
      return preferences ? JSON.parse(preferences) : null;
    }
    return null;
  } catch (error) {
    console.error('Error getting preferences:', error);
    return null;
  }
};