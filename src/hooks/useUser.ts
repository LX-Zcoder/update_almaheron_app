
import { useState, useEffect } from 'react';
import { useAuthState } from 'react-firebase-hooks/auth';
import { doc, onSnapshot, getDoc } from 'firebase/firestore';
import { auth, db } from '@/lib/firebase';
import type { User } from '@/lib/types';

export function useUserData() {
  const [userAuth, loadingAuth] = useAuthState(auth);
  const [userData, setUserData] = useState<User | null>(null);
  const [loadingUser, setLoadingUser] = useState(true);

  useEffect(() => {
    let unsubscribe;

    if (userAuth) {
      const userRef = doc(db, 'users', userAuth.uid);
      unsubscribe = onSnapshot(userRef, (doc) => {
        if (doc.exists()) {
          setUserData({ uid: doc.id, ...doc.data() } as User);
        } else {
          setUserData(null);
        }
        setLoadingUser(false);
      });
    } else {
      setUserData(null);
      setLoadingUser(false);
    }

    return () => unsubscribe && unsubscribe();
  }, [userAuth]);
  
  return { userAuth, userData, loading: loadingAuth || loadingUser };
}
