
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
    avatar_url: string;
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
    
    getNotifications: async (): Promise<Notification[]> => {
        // This is a placeholder as the structure in Supabase might be different
        // For now, returning an empty array.
        console.warn("getNotifications is not implemented for Supabase yet.");
        return [];
    },

    getStudents: async (): Promise<User[]> => {
        const { data, error } = await supabase.from('users').select('*').eq('type', 'student');
        if (error) {
            console.error('Error fetching students:', error);
            return [];
        }
        return data as User[];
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
        // This is a simplified mapping. In a real app, you'd join with a profiles or teachers table.
        const teachers = data.map(user => ({
            id: user.id,
            name: user.name,
            avatar_url: user.avatar_url,
            specialty: 'تخصص غير محدد', // Placeholder
            isFollowing: false, // Placeholder
            description: 'وصف غير متوفر', // Placeholder
            achievements: [], // Placeholder
        })) as unknown as Teacher[];

        return teachers;
    },

    getTeacherById: async (id: string): Promise<Teacher | undefined> => {
       const { data, error } = await supabase.from('users').select('*').eq('id', id).single();
       if (error || !data) {
           console.error('Error fetching teacher by ID:', error);
           return undefined;
       }
        // This is a simplified mapping.
        const teacher = {
            id: data.id,
            name: data.name,
            avatar_url: data.avatar_url,
            specialty: 'تخصص غير محدد',
            isFollowing: false,
            description: 'وصف غير متوفر',
            achievements: [],
        } as unknown as Teacher;

       return teacher;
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

    registerUser: async (userData: Omit<User, 'id' | 'status' | 'created_at' | 'subscription_end_date' | 'avatar_url'> & {password: string, avatar: string}): Promise<User | { error: string }> => {
        const { data: authData, error: authError } = await supabase.auth.signUp({
            email: userData.email,
            password: userData.password,
            options: {
                data: {
                    name: userData.name,
                    phone: userData.phone,
                    type: userData.type,
                    avatar_url: userData.avatar,
                },
                // Temporarily disable email confirmation for development
                emailRedirectTo: undefined,
            }
        });
        
        if (authError) {
            console.error("Supabase SignUp Error:", authError);
            if (authError.message.includes('User already registered')) {
                 return { error: "البريد الإلكتروني أو رقم الهاتف مستخدم بالفعل." };
            }
             if (authError.message.includes('Error sending confirmation email')) {
                 return { error: "تم إنشاء الحساب، ولكن تعذر إرسال بريد التحقق. قد تكون هناك مشكلة في خدمة البريد. يرجى التواصل مع الدعم." };
            }
            return { error: `حدث خطأ أثناء التسجيل: ${authError.message}` };
        }

        if (!authData.user) {
             return { error: "لم يتم إرجاع مستخدم بعد التسجيل، يرجى المحاولة مرة أخرى." };
        }

        // The public.users table should be populated by a trigger on auth.users table.
        // We'll fetch the profile to confirm.
        const { data: profileData, error: profileError } = await supabase
            .from('users')
            .select('*')
            .eq('id', authData.user.id)
            .single();

        if (profileError || !profileData) {
            console.error("Could not fetch profile for new user after signup:", profileError?.message);
             // At this point, the user exists in auth.users but not public.users. This is a critical state.
            return { error: "فشل إنشاء ملفك الشخصي. يرجى التواصل مع الدعم." };
        }
        
        currentUser = profileData as User;
        return currentUser;
    },

    logout: async () => {
        await supabase.auth.signOut();
        currentUser = null;
    },
    
    getCurrentUser: async (): Promise<User | null> => {
        if (currentUser) return currentUser;

        const { data: { session } } = await supabase.auth.getSession();
        if (!session) {
            return null;
        }

        const { data: userData, error } = await supabase
            .from('users')
            .select('*')
            .eq('id', session.user.id)
            .single();
        
        if (error || !userData) {
            console.error('Error fetching current user from Supabase:', error?.message);
            return null;
        }

        currentUser = userData as User;
        return currentUser;
    },

    updateUser: async (updatedUser: User) => {
        const { data, error } = await supabase
            .from('users')
            .update({ ...updatedUser })
            .eq('id', updatedUser.id)
            .select()
            .single();
        
        if (error) {
            console.error("Error updating user:", error);
            return false;
        }
        
        if (currentUser && currentUser.id === updatedUser.id) {
            currentUser = data as User;
        }
        return true;
    },

    getStudentById: async (id: string): Promise<User | undefined> => {
        const { data, error } = await supabase.from('users').select('*').eq('id', id).eq('type', 'student').single();
        if (error) {
            console.error('Error fetching student by ID:', error);
            return undefined;
        }
        return data as User;
    },

    getTeacher: async (id: string): Promise<User | undefined> => {
         const { data, error } = await supabase.from('users').select('*').eq('id', id).eq('type', 'teacher').single();
        if (error) {
            console.error('Error fetching teacher by ID:', error);
            return undefined;
        }
        return data as User;
    }
};

export { supabase };
