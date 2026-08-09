import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signInWithPopup,
  signOut,
  sendPasswordResetEmail,
  onAuthStateChanged,
  User as FirebaseUser,
  updateProfile
} from 'firebase/auth';
import { auth, googleProvider } from './config';
import { createUserDoc, createOrEnsureProfileDoc, getProfileDoc } from './firestore';

export async function signUpWithEmail(email: string, password: string, displayName: string) {
  try {
    const userCredential = await createUserWithEmailAndPassword(auth, email, password);
    const user = userCredential.user;

    if (displayName) {
      await updateProfile(user, { displayName });
    }

    // Create user and profile documents in Firestore
    await createUserDoc(user.uid, {
      email: user.email || email,
      displayName: displayName || user.email?.split('@')[0] || 'Creator',
    });

    const profile = await createOrEnsureProfileDoc(user.uid, {
      name: displayName || user.email?.split('@')[0] || 'Creator',
      username: (displayName || email.split('@')[0]).toLowerCase().replace(/[^a-z0-9]/g, ''),
    });

    return { user, profile };
  } catch (error: any) {
    console.error('Firebase signUp error:', error);
    throw error;
  }
}

export async function signInWithEmail(email: string, password: string) {
  try {
    const userCredential = await signInWithEmailAndPassword(auth, email, password);
    const user = userCredential.user;

    await createUserDoc(user.uid, {
      email: user.email || email,
      displayName: user.displayName || email.split('@')[0],
      photoURL: user.photoURL || '',
    });

    let profile = await getProfileDoc(user.uid);
    if (!profile) {
      profile = await createOrEnsureProfileDoc(user.uid, {
        name: user.displayName || email.split('@')[0],
        avatarUrl: user.photoURL || undefined,
      });
    }

    return { user, profile };
  } catch (error: any) {
    console.error('Firebase signIn error:', error);
    throw error;
  }
}

export async function signInWithGoogle() {
  try {
    const userCredential = await signInWithPopup(auth, googleProvider);
    const user = userCredential.user;

    await createUserDoc(user.uid, {
      email: user.email || '',
      displayName: user.displayName || user.email?.split('@')[0] || 'Creator',
      photoURL: user.photoURL || '',
    });

    let profile = await getProfileDoc(user.uid);
    if (!profile) {
      profile = await createOrEnsureProfileDoc(user.uid, {
        name: user.displayName || user.email?.split('@')[0] || 'Creator',
        avatarUrl: user.photoURL || undefined,
      });
    }

    return { user, profile };
  } catch (error: any) {
    console.error('Firebase Google signIn error:', error);
    throw error;
  }
}

export async function signOutUser() {
  try {
    await signOut(auth);
  } catch (error) {
    console.error('Firebase signOut error:', error);
    throw error;
  }
}

export async function resetPassword(email: string) {
  try {
    await sendPasswordResetEmail(auth, email);
  } catch (error) {
    console.error('Firebase resetPassword error:', error);
    throw error;
  }
}

export function subscribeToAuthState(callback: (user: FirebaseUser | null) => void) {
  return onAuthStateChanged(auth, callback);
}
