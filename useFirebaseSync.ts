import { useEffect, useRef } from 'react';
import { useStore } from '../store';
import { auth, db } from '../firebase';
import { onAuthStateChanged } from 'firebase/auth';
import { doc, getDoc, setDoc } from 'firebase/firestore';

export function useFirebaseSync() {
  const syncTimeout = useRef<NodeJS.Timeout | null>(null);
  const isHydrating = useRef(false);

  useEffect(() => {
    // 1. Listen for auth changes and hydrate data
    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      if (user) {
        try {
          isHydrating.current = true;
          const userDoc = await getDoc(doc(db, 'user_data', user.uid));
          if (userDoc.exists()) {
            const data = userDoc.data();
            // Load savedUsers for this user and also update current session if matching
            if (data.state) {
               // Update Zustand
               useStore.setState((state) => {
                 const merged = { ...state, ...data.state };
                 return merged;
               });
            }
          }
        } catch (error) {
          console.error("Error fetching user data from Firebase:", error);
        } finally {
          isHydrating.current = false;
        }
      }
    });

    return unsubscribe;
  }, []);

  useEffect(() => {
    // 2. Subscribe to store changes and save to Firebase, debounced
    const unsubscribeStore = useStore.subscribe((state) => {
      // Don't sync if we are currently hydrating from Firebase or there is no user logged in
      if (isHydrating.current || !auth.currentUser) return;

      if (syncTimeout.current) {
        clearTimeout(syncTimeout.current);
      }

      syncTimeout.current = setTimeout(async () => {
        try {
           const uid = auth.currentUser?.uid;
           if (!uid) return;

           // Only pick the important data to sync
           const dataToSync = {
             userName: state.userName,
             xp: state.xp,
             level: state.level,
             streak: state.streak,
             lastActiveDate: state.lastActiveDate,
             stars: state.stars,
             ttsCredits: state.ttsCredits,
             lastTtsCreditResetDate: state.lastTtsCreditResetDate,
             tasbihCount: state.tasbihCount,
             activityLog: state.activityLog,
             joinedChallenges: state.joinedChallenges,
             activeKhatmah: state.activeKhatmah,
             khatmahHistory: state.khatmahHistory,
             quranBookmarks: state.quranBookmarks,
           };

           await setDoc(doc(db, 'user_data', uid), {
             state: dataToSync,
             updatedAt: new Date().toISOString()
           }, { merge: true });
        } catch (e) {
           console.error("Firebase sync error:", e);
        }
      }, 3000); // Debounce saves by 3s
    });

    return unsubscribeStore;
  }, []);
}
