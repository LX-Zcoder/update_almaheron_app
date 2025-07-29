

import { createClient } from './supabase/client';

// Initialize Supabase client
const supabase = createClient();

// Data types from the old structure
export type User = {
    id: string;
    name: string;
    email: string;
    phone: string;
    type: 'student' | 'teacher' | 'admin';
    status: 'active' | 'pending' | 'inactive';
    created_at: string;
    avatar_url: string;
    isFollower?: boolean;
    subscription_end_date?: string;
};

export type Code = {
    code: string;
    type: 'student' | 'teacher' | 'admin';
    validity: number;
    used_by: string | null;
    status: 'used' | 'active' | 'expired' | 'banned';
    created_at: string;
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
    teacher: User;
    title: string;
    time: string;
    listeners?: number;
    date?: string;
    status: 'active' | 'ended';
    session_link?: string;
};

export type Teacher = {
    id: string; // This will be the user's UUID from auth.users
    name: string;
    avatar: string;
    specialty: string;
    // followers and sessions can be calculated or stored in a separate table
    isFollowing: boolean; // This will need to be determined based on the current user
    description: string;
    achievements: string[];
    subscription_end_date?: string;
};

let currentUser: User | null = null;


// Data access functions - now async to work with Supabase
export const db = {
    getUsers: async (): Promise<User[]> => {
        const { data, error } = await supabase.from('users').select('*');
        if (error) {
            console.error('Error fetching users:', error);
            return [];
        }
        return data as User[];
    },

    getCodes: async (): Promise<Code[]> => {
       const { data, error } = await supabase.from('codes').select('*');
        if (error) {
            console.error('Error fetching codes:', error);
            return [];
        }
        return data as Code[];
    },
    
    getNotifications: (): Notification[] => {
       return [];
    },

    getStudents: (): User[] => {
       return [];
    },

    getRecentSessions: async (): Promise<Session[]> => {
        // This is a placeholder.
        console.warn("getRecentSessions is not implemented for Supabase yet.");
        return [];
    },
    
    getTeachers: (): Teacher[] => {
       return [];
    },

    getTeacherById: (id: number): Teacher | undefined => {
       return undefined;
    },

    getTeacherRecentSessions: async (): Promise<Session[]> => {
        // This is a placeholder.
        return await db.getRecentSessions();
    },

    getStudentStats: async (): Promise<{ followedTeachers: number; sessionsThisWeek: number; dailyAverage: string; }> => {
        // This is a placeholder for now. In a real implementation, you would make Supabase calls.
        console.warn("getStudentStats is using mock data.");
        
        // Mock API call delay
        await new Promise(resolve => setTimeout(resolve, 1000));
        
        return {
            followedTeachers: 0,
            sessionsThisWeek: 0,
            dailyAverage: '0.0'
        };
    },

    login: async (email: string, password_param: string): Promise<User | undefined> => {
       const { data: authData, error: authError } = await supabase.auth.signInWithPassword({
           email: email,
           password: password_param,
       });

       if (authError || !authData.user) {
           console.error("Error signing in:", authError?.message);
           return undefined;
       }

       const { data: userData, error: userError } = await supabase
           .from('users')
           .select('*')
           .eq('id', authData.user.id)
           .single();
       
       if (userError || !userData) {
           console.error("Error fetching user profile:", userError?.message);
           // Even if profile fetch fails, we should sign out to avoid inconsistent state
           await supabase.auth.signOut();
           return undefined;
       }
       
       currentUser = userData as User;
       return currentUser;
    },

    logout: async () => {
        await supabase.auth.signOut();
        currentUser = null;
    },
    
    getCurrentUser: (): User | null => {
        return null;
    },

    updateUser: (updatedUser: User) => {

    },

    getStudentById: (id: number): User | undefined => {
        return undefined;
    },

    getTeacher: (id: number): User | undefined => {
        return undefined;
    }
};

export { supabase };
