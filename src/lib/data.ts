
import { initializeApp, getApps, getApp } from "firebase/app";
import { getAuth, createUserWithEmailAndPassword, signInWithEmailAndPassword, onAuthStateChanged, signOut } from "firebase/auth";
import { getFirestore, collection, doc, setDoc, getDoc, getDocs, updateDoc, query, where } from "firebase/firestore";
import { getStorage } from "firebase/storage";


// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
  authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN,
  projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
  storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
  appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID,
  measurementId: process.env.NEXT_PUBLIC_FIREBASE_MEASUREMENT_ID
};

// Initialize Firebase
const app = !getApps().length ? initializeApp(firebaseConfig) : getApp();
const auth = getAuth(app);
const firestore = getFirestore(app);
const storage = getStorage(app);


// Data types from the old structure
export type User = {
    id: string; // Firestore uses string IDs
    name: string;
    email: string;
    phone: string;
    type: 'student' | 'teacher' | 'admin';
    status: 'active' | 'pending' | 'inactive';
    createdAt: string;
    avatar: string;
    isFollower?: boolean;
    subscriptionEndDate?: string;
};

export type Code = {
    code: string;
    type: 'student' | 'teacher' | 'admin';
    validity: number;
    usedBy: string | null;
    status: 'used' | 'active' | 'expired' | 'banned';
    createdAt: string;
};

export type Notification = {
    id: string;
    sender: { name: string; avatar: string };
    time: string;
    type: 'approval_request' | 'new_registration' | 'general';
    title: string;
    details: string;
    isRead: boolean;
};

export type Session = {
    id: string;
    teacher: { name: string; avatar: string };
    title: string;
    time: string;
    listeners?: number;
    date?: string;
    status: 'active' | 'ended';
    sessionLink?: string;
};

export type Teacher = {
    id: string;
    name: string;
    avatar: string;
    specialty: string;
    followers: number;
    sessions: number;
    isFollowing: boolean;
    description: string;
    achievements: string[];
    subscriptionEndDate?: string;
};

let currentUser: User | null = null;


// Data access functions - now async to work with Firestore
export const db = {
    getUsers: async (): Promise<User[]> => {
        const usersCol = collection(firestore, 'users');
        const userSnapshot = await getDocs(usersCol);
        const userList = userSnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as User));
        return userList;
    },

    getCodes: async (): Promise<Code[]> => {
        const codesCol = collection(firestore, 'codes');
        const codeSnapshot = await getDocs(codesCol);
        return codeSnapshot.docs.map(doc => doc.data() as Code);
    },
    
    getNotifications: async (): Promise<Notification[]> => {
        const notificationsCol = collection(firestore, 'notifications');
        const notificationSnapshot = await getDocs(notificationsCol);
        return notificationSnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Notification));
    },

    getStudents: async (): Promise<User[]> => {
        const usersRef = collection(firestore, "users");
        const q = query(usersRef, where("type", "==", "student"));
        const querySnapshot = await getDocs(q);
        return querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as User));
    },

    getRecentSessions: async (): Promise<Session[]> => {
        const sessionsCol = collection(firestore, 'sessions');
        const sessionSnapshot = await getDocs(sessionsCol);
        return sessionSnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Session));
    },
    
    getTeachers: async (): Promise<Teacher[]> => {
        const teachersCol = collection(firestore, 'teachers');
        const teacherSnapshot = await getDocs(teachersCol);
        return teacherSnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Teacher));
    },

    getTeacherById: async (id: string): Promise<Teacher | undefined> => {
        const docRef = doc(firestore, "teachers", id);
        const docSnap = await getDoc(docRef);
        if (docSnap.exists()) {
            return { id: docSnap.id, ...docSnap.data() } as Teacher;
        }
        return undefined;
    },

    getTeacherRecentSessions: async (): Promise<Session[]> => {
        // This is a placeholder. You'd likely query by teacher ID and order by date.
        return await db.getRecentSessions();
    },

    login: async (emailOrPhone: string, password_param: string): Promise<User | undefined> => {
       try {
            const userCredential = await signInWithEmailAndPassword(auth, emailOrPhone, password_param);
            const user = userCredential.user;

            const docRef = doc(firestore, "users", user.uid);
            const docSnap = await getDoc(docRef);

            if (docSnap.exists()) {
                currentUser = { id: docSnap.id, ...docSnap.data() } as User;
                return currentUser;
            }
            return undefined;
        } catch (error) {
            console.error("Error signing in: ", error);
            return undefined;
        }
    },

    registerUser: async (userData: Omit<User, 'id' | 'status' | 'createdAt' | 'subscriptionEndDate' | 'password'> & {password: string}): Promise<User | undefined> => {
        try {
            const userCredential = await createUserWithEmailAndPassword(auth, userData.email, userData.password);
            const user = userCredential.user;

            const newUser: Omit<User, 'id'> = {
                name: userData.name,
                email: userData.email,
                phone: userData.phone,
                type: userData.type,
                avatar: userData.avatar || 'https://placehold.co/100x100.png',
                status: 'active',
                createdAt: new Date().toISOString(),
                subscriptionEndDate: new Date(Date.now() + 1 * 24 * 60 * 60 * 1000).toISOString(), // 1 day free trial
            };

            await setDoc(doc(firestore, "users", user.uid), newUser);
            
            currentUser = { ...newUser, id: user.uid };
            return currentUser;

        } catch (error) {
            console.error("Error registering user: ", error);
            return undefined;
        }
    },

    logout: async () => {
        await signOut(auth);
        currentUser = null;
    },
    
    getCurrentUser: (): User | null => {
        // This is synchronous and might not be up-to-date.
        // For real-time auth state, onAuthStateChanged should be used in the UI layer.
        return currentUser;
    },

    updateUser: async (updatedUser: User) => {
        const userRef = doc(firestore, "users", updatedUser.id);
        try {
            await updateDoc(userRef, { ...updatedUser });
            if (currentUser && currentUser.id === updatedUser.id) {
                currentUser = updatedUser;
            }
            return true;
        } catch (error) {
            console.error("Error updating user: ", error);
            return false;
        }
    },

    // A placeholder to get a single student - you'd likely use getCurrentUser
    getStudentById: async (id: string): Promise<User | undefined> => {
        const docRef = doc(firestore, "users", id);
        const docSnap = await getDoc(docRef);
        if (docSnap.exists() && docSnap.data().type === 'student') {
            return { id: docSnap.id, ...docSnap.data() } as User;
        }
        return undefined;
    },

    // A placeholder to get a single teacher - you'd likely use getCurrentUser
    getTeacher: async (id: string): Promise<User | undefined> => {
         const docRef = doc(firestore, "users", id);
        const docSnap = await getDoc(docRef);
        if (docSnap.exists() && docSnap.data().type === 'teacher') {
            return { id: docSnap.id, ...docSnap.data() } as User;
        }
        return undefined;
    }
};

export { auth, firestore, storage };
