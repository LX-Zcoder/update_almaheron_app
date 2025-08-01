
import { Timestamp } from "firebase/firestore";

export type User = {
    uid: string;
    name: string;
    email: string;
    phone: string;
    type: 'student' | 'teacher' | 'admin';
    status: 'active' | 'pending' | 'inactive';
    createdAt: Timestamp;
    avatarUrl: string;
    gender?: 'male' | 'female';
    // Teacher specific
    description?: string; 
    descriptionStatus?: 'approved' | 'pending' | 'rejected';
    specialty?: string;
    achievements?: string[];
    // Student specific
    subscriptionEndDate?: Timestamp;
    followedTeachers?: string[]; // array of teacher uids
};

export type Code = {
    id: string; // The code itself
    type: 'student' | 'teacher' | 'admin';
    validity: number; // in days, -1 for unlimited
    usedBy: string | null; // user uid
    status: 'used' | 'active' | 'expired' | 'banned';
    createdAt: Timestamp;
};

export type Notification = {
    id: string;
    sender: { uid: string, name: string; avatar: string };
    createdAt: Timestamp;
    type: 'approval_request' | 'new_registration' | 'general';
    title: string;
    details: string;
    isRead: boolean;
    payload?: { 
        type: 'description' | 'avatar',
        teacherId: string;
        oldData: any,
        newData: any,
    }
};

export type Session = {
    id: string;
    teacherId: string;
    teacherName: string;
    teacherAvatar: string;
    title: string;
    listeners: number;
    status: 'active' | 'ended';
    sessionLink?: string;
    createdAt: Timestamp;
    endedAt?: Timestamp;
};

// This represents the custom claims that will be set on a user in Firebase Auth
export interface UserRole {
  role: 'admin' | 'teacher' | 'student';
}
