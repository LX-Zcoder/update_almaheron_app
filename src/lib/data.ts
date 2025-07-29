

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

    getStudents: async (): Promise<User[]> => {
       const { data, error } = await supabase.from('users').select('*').eq('type', 'student');
       if (error) {
            console.error('Error fetching students:', error);
            return [];
        }
        return data.map(u => ({...u, isFollower: Math.random() > 0.5 })) as User[]; // Add mock follower status
    },

    getRecentSessions: async (): Promise<Session[]> => {
        // This is a placeholder.
        console.warn("getRecentSessions is not implemented for Supabase yet.");
        return [];
    },
    
    getTeachers: async (): Promise<Teacher[]> => {
       const { data, error } = await supabase.from('users').select('*').eq('type', 'teacher');
        if (error) {
            console.error('Error fetching teachers:', error);
            return [];
        }
        return data.map(u => ({
            id: u.id,
            name: u.name,
            avatar: u.avatar_url,
            specialty: 'تجويد وقراءات', // Mock data
            isFollowing: Math.random() > 0.5, // Mock data
            description: 'معلم متخصص في القرآن الكريم.', // Mock data
            achievements: ['إجازة في القراءات العشر'], // Mock data
        })) as Teacher[];
    },

    getTeacherById: async (id: string): Promise<Teacher | undefined> => {
        const { data, error } = await supabase.from('users').select('*').eq('id', id).single();
        if (error || !data) {
             console.error('Error fetching teacher by id:', error);
            return undefined;
        }
        return {
            id: data.id,
            name: data.name,
            avatar: data.avatar_url,
            specialty: 'تجويد وقراءات', // Mock data
            isFollowing: Math.random() > 0.5, // Mock data
            description: 'معلم متخصص في القرآن الكريم وعلومه، حاصل على إجازات متعددة وله خبرة طويلة في تدريس التجويد والقراءات للطلاب من مختلف الأعمار والمستويات. يهدف إلى تبسيط العلوم الشرعية وجعلها في متناول الجميع.', // Mock data
            achievements: ['إجازة في القراءات العشر من طريق الشاطبية والدرة.', 'خبرة 10 سنوات في التدريس عبر الإنترنت.', 'أكثر من 50 طالباً خاتماً على يديه.'], // Mock data
        } as Teacher;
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
    
    getCurrentUser: async (): Promise<User | null> => {
        const { data: { session }, error: sessionError } = await supabase.auth.getSession();
        if (sessionError || !session?.user) {
            return null;
        }

        const { data: userData, error: userError } = await supabase
            .from('users')
            .select('*')
            .eq('id', session.user.id)
            .single();

        if (userError || !userData) {
            return null;
        }
        
        return userData as User;
    },

    updateUser: async (updatedUser: User) => {
        const { error } = await supabase.from('users').update({
            name: updatedUser.name,
            email: updatedUser.email,
            phone: updatedUser.phone,
            avatar_url: updatedUser.avatar_url,
        }).eq('id', updatedUser.id);
        
        if (error) {
            console.error("Error updating user:", error);
        }
    },
};

export { supabase };
