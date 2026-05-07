import * as admin from 'firebase-admin';

let adminApp;

try {
  if (!admin.apps.length) {
    adminApp = admin.initializeApp({
      credential: admin.credential.applicationDefault(),
    });
  } else {
    adminApp = admin.app();
  }
} catch (error) {
  console.error('Firebase admin init error', error);
}

export const adminDb = admin.firestore();
export const adminAuth = admin.auth();