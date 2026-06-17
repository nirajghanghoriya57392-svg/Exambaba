import { useState, useEffect } from 'react';
import { useAuthState } from 'react-firebase-hooks/auth';
import { signInWithPopup, GoogleAuthProvider, signOut } from 'firebase/auth';
import { doc, getDoc, setDoc } from 'firebase/firestore';
import { auth, db, ADMIN_EMAILS } from '../lib/firebase';

export const useAuth = () => {
  const [user, loading] = useAuthState(auth);
  const [isAdmin, setIsAdmin] = useState(false);
  const [roleLoading, setRoleLoading] = useState(true);

  useEffect(() => {
    const checkAdminStatus = async () => {
      if (!user) {
        setIsAdmin(false);
        setRoleLoading(false);
        return;
      }

      // 1. Check hardcoded emails for immediate access
      if (user.email && ADMIN_EMAILS.includes(user.email)) {
        setIsAdmin(true);
        setRoleLoading(false);
        // Still proceed to sync doc
      }

      // 2. Check/Sync Firestore Document
      try {
        const userRef = doc(db, 'users', user.uid);
        const userDoc = await getDoc(userRef);

        if (!userDoc.exists()) {
          // Initialize user doc if it doesn't exist
          await setDoc(userRef, {
            id: user.uid,
            email: user.email,
            displayName: user.displayName,
            photoURL: user.photoURL,
            role: (user.email && ADMIN_EMAILS.includes(user.email)) ? 'admin' : 'user',
            createdAt: Date.now(),
            savedJobs: []
          });
          if (user.email && ADMIN_EMAILS.includes(user.email)) setIsAdmin(true);
        } else {
          const data = userDoc.data();
          if (data.role === 'admin' || (user.email && ADMIN_EMAILS.includes(user.email))) {
            setIsAdmin(true);
          } else {
            setIsAdmin(false);
          }
        }
      } catch (error) {
        console.error("Error checking user role:", error);
      } finally {
        setRoleLoading(false);
      }
    };

    if (!loading) {
      checkAdminStatus();
    }
  }, [user, loading]);

  const login = async () => {
    const provider = new GoogleAuthProvider();
    try {
      await signInWithPopup(auth, provider);
    } catch (error) {
      console.error("Login failed:", error);
      throw error;
    }
  };

  const logout = async () => {
    try {
      await signOut(auth);
    } catch (error) {
      console.error("Logout failed:", error);
      throw error;
    }
  };

  return {
    user,
    loading: loading || roleLoading,
    isAdmin,
    login,
    logout
  };
};
