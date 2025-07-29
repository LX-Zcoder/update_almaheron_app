

import { createClient } from './supabase/client';
import { User as AuthUser } from '@supabase/supabase-js';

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
    teacher_id: string;
    teacher?: User; // Optional, can be populated with a join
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
    
    deleteUser: async (userId: string): Promise<{error?: any}> => {
        const { error } = await supabase.from('users').delete().eq('id', userId);
        if (error) {
            console.error('Error deleting user:', error);
        }
        // You might want to delete the user from auth.users as well, which requires admin privileges
        // const { error: authError } = await supabase.auth.admin.deleteUser(userId);
        return { error };
    },

    getCodes: async (): Promise<Code[]> => {
       const { data, error } = await supabase.from('codes').select('*');
        if (error) {
            console.error('Error fetching codes:', error);
            return [];
        }
        return data as Code[];
    },
    
     addCode: async (code: Omit<Code, 'created_at' | 'used_by' | 'status'>): Promise<{data?: Code, error?: any}> => {
        const { data, error } = await supabase.from('codes').insert([{
            ...code,
            status: 'active',
            used_by: null,
        }]).select().single();
        
        if (error) {
            console.error("Error adding code:", error);
        }
        return { data, error };
    },

    deleteCode: async (code: string): Promise<{error?: any}> => {
        const { error } = await supabase.from('codes').delete().eq('code', code);
        if (error) {
            console.error("Error deleting code:", error);
        }
        return { error };
    },
    
    getNotifications: (): Notification[] => {
       // This is mock data, replace with Supabase call when ready
       return [
            { id: '1', sender: { name: 'أحمد علي', avatar: 'https://placehold.co/100x100.png' }, time: 'منذ 5 دقائق', type: 'approval_request', title: 'طلب موافقة على الوصف', details: 'طلب المعلم أحمد علي الموافقة على تحديث وصفه الشخصي.', isRead: false },
            { id: '2', sender: { name: 'فاطمة الزهراء', avatar: 'https://placehold.co/100x100.png' }, time: 'منذ ساعتين', type: 'new_registration', title: 'تسجيل طالب جديد', details: 'قام الطالب الجديد "خالد" بالتسجيل في المنصة.', isRead: true },
       ];
    },

    getStudents: async (): Promise<User[]> => {
       const { data, error } = await supabase.from('users').select('*').eq('type', 'student');
       if (error) {
            console.error('Error fetching students:', error);
            return [];
        }
        return data.map(u => ({...u, isFollower: Math.random() > 0.5 })) as User[]; // Add mock follower status
    },

    getRecentSessions: async (teacherId?: string): Promise<Session[]> => {
       let query = supabase.from('sessions').select(`
            *,
            teacher:users(*)
        `).order('created_at', { ascending: false }).limit(5);

        if (teacherId) {
            query = query.eq('teacher_id', teacherId);
        }

       const { data, error } = await query;
        if (error) {
            console.error('Error fetching recent sessions:', error);
            return [];
        }
        return data as Session[];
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

    createSession: async (session: Omit<Session, 'id' | 'teacher' | 'date' | 'listeners' | 'time'> & { teacher_id: string }): Promise<{data?: Session, error?: any}> => {
        const { data, error } = await supabase.from('sessions').insert([
            { ...session, status: 'active' }
        ]).select().single();
        
        if (error) {
            console.error('Error creating session:', error);
        }
        return { data, error };
    },

    getStudentStats: async (): Promise<{ followedTeachers: number; sessionsThisWeek: number; dailyAverage: string; }> => {
        await new Promise(resolve => setTimeout(resolve, 500)); // Mock delay
        return {
            followedTeachers: 5,
            sessionsThisWeek: 3,
            dailyAverage: '25 د'
        };
    },
    
    getCurrentUser: async (): Promise<(User & { auth: AuthUser }) | null> => {
        const { data: { session }, error: sessionError } = await supabase.auth.getSession();
        if (sessionError || !session?.user) {
            console.error("No active session", sessionError);
            return null;
        }

        const { data: userData, error: userError } = await supabase
            .from('users')
            .select('*')
            .eq('id', session.user.id)
            .single();

        if (userError || !userData) {
            console.error("User not found in db", userError);
            return null;
        }
        
        return { ...userData, auth: session.user } as (User & { auth: AuthUser });
    },

    updateUser: async (user: Partial<User> & { id: string }) => {
        const { id, ...updateData } = user;
        const { error } = await supabase.from('users').update(updateData).eq('id', id);
        if (error) {
            console.error("Error updating user:", error);
        }
        return { error };
    },

    updateAuthUser: async (updates: {email?: string, password?: string}) => {
        const { data, error } = await supabase.auth.updateUser(updates);
        if (error) {
            console.error("Error updating auth user:", error);
        }
        return { data, error };
    },
    
    logout: async () => {
        await supabase.auth.signOut();
    },
};

export { supabase };
