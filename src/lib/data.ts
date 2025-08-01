

// This is a mock database for development purposes.
// It simulates a real database by storing data in memory.

export type User = {
    id: string;
    name: string;
    email: string;
    phone: string;
    type: 'student' | 'teacher' | 'admin';
    status: 'active' | 'pending' | 'inactive';
    created_at: string;
    avatar_url: string;
    password?: string; // Only for creation, not stored
    isFollower?: boolean; // For teacher's perspective on students
    isFollowing?: boolean; // For student's perspective on teachers
    subscription_end_date?: string;
    gender?: 'male' | 'female';
    description?: string; // For teachers
    descriptionStatus?: 'approved' | 'pending' | 'rejected'; // For teachers
    specialty?: string; // For teachers
    achievements?: string[]; // For teachers
    code_validity?: number; // Used for user creation flow, -1 for unlimited
};

export type Code = {
    code: string;
    type: 'student' | 'teacher' | 'admin';
    validity: number; // in days, -1 for unlimited
    used_by: string | null;
    status: 'used' | 'active' | 'expired' | 'banned';
    created_at: string;
};

export type Notification = {
    id: string;
    sender: { id: string, name: string; avatar: string };
    time: string;
    type: 'approval_request' | 'new_registration' | 'general';
    title: string;
    details: string;
    isRead: boolean;
    payload?: { // To hold data for approval requests
        type: 'description' | 'avatar',
        oldData: any,
        newData: any,
    }
};

export type Session = {
    id: string;
    teacher_id: string;
    teacher?: User; 
    title: string;
    time: string;
    listeners?: number;
    date?: string;
    status: 'active' | 'ended';
    session_link?: string;
    created_at: string;
};

export type Teacher = User & {
    type: 'teacher';
    specialty: string;
    description: string;
    achievements: string[];
    isFollowing: boolean;
};


// --- MOCK DATA ---

let users: User[] = [
    { id: '1', name: 'الأدمن الرئيسي', email: 'admin@example.com', phone: '01000000000', type: 'admin', status: 'active', created_at: '2023-01-01T10:00:00Z', avatar_url: '/image/logo.png' },
    { id: '2', name: 'محمد عبدالله', email: 'student@example.com', phone: '01111111111', type: 'student', status: 'active', created_at: '2024-05-15T11:00:00Z', avatar_url: 'https://placehold.co/100x100.png', subscription_end_date: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString() },
    { id: '3', name: 'أحمد علي', email: 'teacher@example.com', phone: '01222222222', type: 'teacher', status: 'active', created_at: '2024-03-20T12:00:00Z', avatar_url: 'https://placehold.co/100x100.png', specialty: 'تجويد وقراءات', description: 'معلم متخصص في القرآن الكريم وعلومه، حاصل على إجازات متعددة وله خبرة طويلة في تدريس التجويد والقراءات للطلاب من مختلف الأعمار والمستويات.', descriptionStatus: 'approved', achievements: ['إجازة في القراءات'], isFollowing: true, subscription_end_date: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString()  },
    { id: '4', name: 'فاطمة الزهراء', email: 'teacher2@example.com', phone: '01555555555', type: 'teacher', status: 'active', created_at: '2024-04-10T13:00:00Z', avatar_url: 'https://placehold.co/100x100.png', specialty: 'تفسير وعلوم قرآن', description: 'معلمة متخصصة في علوم القرآن والتفسير، بخبرة تمتد لأكثر من 5 سنوات في التدريس عبر الإنترنت. حاصلة على درجة الماجستير في التفسير وعلوم القرآن. أسلوبها في التدريس يركز على الفهم العميق للآيات وتطبيقها في الحياة اليومية.', descriptionStatus: 'pending', achievements: ['دكتوراة في التفسير'], isFollowing: false, subscription_end_date: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString()  },
    { id: '5', name: 'علي حسن', email: 'student2@example.com', phone: '01012345678', type: 'student', status: 'active', created_at: '2024-06-01T14:00:00Z', avatar_url: 'https://placehold.co/100x100.png', subscription_end_date: new Date(Date.now() + 15 * 24 * 60 * 60 * 1000).toISOString() },
    { id: '6', name: 'زينب محمد', email: 'student3@example.com', phone: '01198765432', type: 'student', status: 'pending', created_at: '2024-06-10T15:00:00Z', avatar_url: 'https://placehold.co/100x100.png', subscription_end_date: new Date(Date.now() + 5 * 24 * 60 * 60 * 1000).toISOString() },
    { id: '7', name: 'خالد إبراهيم', email: 'teacher3@example.com', phone: '01234567890', type: 'teacher', status: 'pending', created_at: '2024-05-25T16:00:00Z', avatar_url: 'https://placehold.co/100x100.png', specialty: 'تحفيظ وتلقين', description: 'معلم لتحفيظ الأطفال.', descriptionStatus: 'rejected', achievements: [], isFollowing: false, subscription_end_date: new Date(Date.now() + 60 * 24 * 60 * 60 * 1000).toISOString() },
    { id: '8', name: 'سارة يوسف', email: 'student4@example.com', phone: '01567890123', type: 'student', status: 'inactive', created_at: '2024-02-15T17:00:00Z', avatar_url: 'https://placehold.co/100x100.png', subscription_end_date: new Date(Date.now() - 10 * 24 * 60 * 60 * 1000).toISOString() },
];

let codes: Code[] = [
    { code: 'ACTIVE12', type: 'student', validity: 30, used_by: null, status: 'active', created_at: '2023-01-01' },
    { code: 'USEDCODE', type: 'teacher', validity: 15, used_by: '3', status: 'used', created_at: '2023-01-02' },
    { code: 'NEWSTU24', type: 'student', validity: 90, used_by: null, status: 'active', created_at: '2023-05-10' },
    { code: 'EXPIRED1', type: 'student', validity: 30, used_by: null, status: 'expired', created_at: '2023-03-01' },
    { code: 'BANNEDCD', type: 'admin', validity: 365, used_by: null, status: 'banned', created_at: '2023-02-01' },
];

let sessions: Session[] = [
    { id: '1', teacher_id: '3', title: 'تسميع سورة البقرة', time: '8:00 م', listeners: 15, date: '2023-10-26', status: 'ended', session_link: '#', created_at: new Date().toISOString() },
    { id: '2', teacher_id: '3', title: 'شرح أحكام النون الساكنة', time: '9:00 م', listeners: 22, date: '2023-10-27', status: 'ended', session_link: '#', created_at: new Date(Date.now() - 1000 * 60 * 60 * 24 * 2).toISOString() },
    { id: '3', teacher_id: '4', title: 'مقدمة في علوم القرآن', time: '7:00 م', listeners: 30, date: '2023-10-28', status: 'ended', session_link: '#', created_at: new Date().toISOString() },
];

let notifications: Notification[] = [];


let currentUserId: string | null = null; 

// --- MOCK API ---

export const db = {
    // --- Auth ---
    login: (email: string, password?: string): { user: User | null, error?: string } => {
        const user = users.find(u => u.email === email);
        if (user) {
            if (user.status === 'inactive') {
                return { user: null, error: "هذا الحساب معطل. يرجى التواصل مع الإدارة." };
            }
            currentUserId = user.id;
            return { user };
        }
        return { user: null, error: "البريد الإلكتروني أو كلمة المرور غير صحيحة." };
    },
    register: (details: Partial<User>): { user: User | null, error?: string } => {
        if (users.some(u => u.email === details.email)) {
            return { user: null, error: "البريد الإلكتروني مستخدم بالفعل." };
        }
        const newUser: User = {
            id: String(users.length + 1),
            name: details.name || '',
            email: details.email || '',
            phone: details.phone || '',
            type: details.type || 'student',
            status: 'active',
            created_at: new Date().toISOString(),
            avatar_url: details.avatar_url || 'https://placehold.co/100x100.png',
            subscription_end_date: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString(),
        };
        users.push(newUser);
        currentUserId = newUser.id;
        return { user: newUser };
    },
    logout: () => {
        currentUserId = null;
    },
    getCurrentUser: (): User | null => {
        if (!currentUserId) {
            // Simulate being logged in for dev, remove or comment out for production testing
             currentUserId = '3'; // Default to teacher
        }
        return users.find(u => u.id === currentUserId) || null;
    },
    updateAuthUser: (updates: {email?: string, password?: string}) => {
        if (!currentUserId) return { error: "No user logged in"};
        const user = users.find(u => u.id === currentUserId);
        if (user && updates.email) {
            user.email = updates.email;
        }
        // In a real DB, you'd hash and save the password. Here we just acknowledge it.
        return { data: user, error: null };
    },
    
    // --- Users ---
    getUsers: (): User[] => users,
    getUserById: (userId: string): User | undefined => {
        return users.find(u => u.id === userId);
    },
    addUser: (user: Partial<User>) => {
        if (users.some(u => u.email === user.email)) {
             return { data: null, error: "البريد الإلكتروني مستخدم بالفعل." };
        }

        const newUser: User = {
            id: String(Date.now()), // Use timestamp for unique ID
            name: user.name || 'مستخدم جديد',
            email: user.email || `new${users.length}@example.com`,
            phone: user.phone || '01000000000',
            type: user.type || 'student',
            status: user.status || 'pending',
            created_at: new Date().toISOString(),
            avatar_url: user.avatar_url || `https://placehold.co/100x100.png`,
            subscription_end_date: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString()
        };
        users.push(newUser);
        
        // Generate associated invite code
        db.addCode({
            type: newUser.type,
            validity: user.code_validity, // -1 for unlimited, or a number of days
            used_by: newUser.id,
            status: 'used'
        });

        return { data: newUser, error: null };
    },
    updateUser: (user: Partial<User> & { id: string }) => {
        const index = users.findIndex(u => u.id === user.id);
        if (index !== -1) {
            users[index] = { ...users[index], ...user };
            return { data: users[index], error: null };
        }
        return { data: null, error: "User not found" };
    },
    deleteUser: (userId: string) => {
        const initialLength = users.length;
        users = users.filter(u => u.id !== userId);
        if (users.length < initialLength) {
            return { data: { success: true }, error: null };
        }
        return { data: null, error: "User not found" };
    },
    getStudents: (teacherId: string): User[] => {
        // Mock followers for a specific teacher
        const teacherFollows = teacherId === '3' ? ['2', '5'] : ['8'];
        return users.filter(u => u.type === 'student').map(s => ({
            ...s,
            isFollower: teacherFollows.includes(s.id)
        }));
    },
    
    // --- Codes ---
    getCodes: (): Code[] => codes,
    addCode: (code: Partial<Code>) => {
        const newCode: Code = {
            code: code.code || Math.random().toString(36).substring(2, 10).toUpperCase(),
            type: code.type || 'student',
            validity: code.validity === -1 ? -1 : (code.validity || 30), // Handle unlimited
            used_by: code.used_by || null,
            status: code.status || 'active',
            created_at: new Date().toISOString(),
        };
        codes.unshift(newCode);
        return { data: newCode, error: null };
    },
    deleteCode: (code: string) => {
        codes = codes.filter(c => c.code !== code);
    },

    // --- Notifications & Approvals ---
    createChangeRequest: (teacherId: string, type: 'avatar' | 'description', data: any) => {
        const teacher = users.find(u => u.id === teacherId);
        if (!teacher) return;
        
        const newNotification: Notification = {
            id: String(Date.now()),
            sender: { id: teacherId, name: teacher.name, avatar: teacher.avatar_url },
            time: new Date().toLocaleTimeString('ar-EG', { hour: '2-digit', minute: '2-digit' }),
            type: 'approval_request',
            title: `طلب تحديث ${type === 'avatar' ? 'الصورة الشخصية' : 'الوصف'}`,
            details: '',
            isRead: false,
            payload: {
                type: type,
                oldData: {
                    description: teacher.description,
                    avatar_url: teacher.avatar_url,
                },
                newData: {
                    description: data.description,
                    avatar_url: data.avatar_url,
                }
            }
        };

        if (type === 'description') {
            newNotification.payload!.newData.description = data.description;
        } else {
            newNotification.payload!.newData.avatar_url = data.avatar_url;
        }

        notifications.unshift(newNotification);

        // Set teacher's profile to pending
        teacher.descriptionStatus = 'pending';
    },
    getNotifications: (): Notification[] => {
        return notifications.sort((a, b) => Number(b.id) - Number(a.id));
    },
    updateNotification: (id: string, action: 'approve' | 'reject', payload?: any) => {
        const index = notifications.findIndex(n => n.id === id);
        if (index > -1) {
            const teacherId = notifications[index].sender.id;
            const teacher = users.find(u => u.id === teacherId);

            if (teacher) {
                if (action === 'approve') {
                    if (payload.type === 'description') {
                        teacher.description = payload.newData.description;
                        teacher.descriptionStatus = 'approved';
                    } else if (payload.type === 'avatar') {
                        teacher.avatar_url = payload.newData.avatar_url;
                        teacher.descriptionStatus = 'approved'; // Assuming avatar approval also means profile is fine
                    }
                } else if (action === 'reject') {
                    teacher.descriptionStatus = 'rejected';
                }
            }
            notifications.splice(index, 1);
        }
    },
    markAllNotificationsAsRead: () => {
        notifications.forEach(n => {
             if (n.type !== 'approval_request') {
                n.isRead = true;
            }
        });
    },


    // --- Sessions ---
    getRecentSessions: (teacherId?: string): Session[] => {
        let relevantSessions = teacherId ? sessions.filter(s => s.teacher_id === teacherId) : sessions;
        return relevantSessions.map(s => ({
            ...s,
            teacher: users.find(u => u.id === s.teacher_id)
        })).sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime()).slice(0, 5);
    },
    createSession: (session: Partial<Session> & { teacher_id: string }) => {
        const newSession: Session = {
            id: String(sessions.length + 1),
            title: session.title || 'حلقة جديدة',
            teacher_id: session.teacher_id,
            status: 'active',
            session_link: session.session_link,
            time: new Date().toLocaleTimeString('ar-EG'),
            date: new Date().toISOString(),
            listeners: 0,
            created_at: new Date().toISOString()
        };
        sessions.unshift(newSession);
        return { data: newSession, error: null };
    },
    endSession: (sessionId: string) => {
        const session = sessions.find(s => s.id === sessionId);
        if (session) {
            session.status = 'ended';
        }
    },


    // --- Teachers ---
    getTeachers: (): Teacher[] => {
        return users.filter(u => u.type === 'teacher').map(u => ({
            ...u,
            type: 'teacher',
            specialty: (u as any).specialty || 'تجويد وقراءات',
            description: (u as any).description || 'معلم متخصص.',
            achievements: (u as any).achievements || ['إجازة في القراءات العشر'],
            isFollowing: (u as any).isFollowing ?? Math.random() > 0.5,
        }));
    },
    getTeacherById: (id: string): Teacher | undefined => {
        const user = users.find(u => u.id === id && u.type === 'teacher');
        if (!user) return undefined;
        return {
            ...user,
            type: 'teacher',
            specialty: (user as any).specialty || 'تجويد وقراءات',
            description: (user as any).description || 'معلم متخصص في القرآن الكريم وعلومه، حاصل على إجازات متعددة وله خبرة طويلة في تدريس التجويد والقراءات للطلاب من مختلف الأعمار والمستويات. يهدف إلى تبسيط العلوم الشرعية وجعلها في متناول الجميع.',
            achievements: (user as any).achievements || ['إجازة في القراءات العشر من طريق الشاطبية والدرة.', 'خبرة 10 سنوات في التدريس عبر الإنترنت.', 'أكثر من 50 طالباً خاتماً على يديه.'],
            isFollowing: (user as any).isFollowing ?? Math.random() > 0.5,
        };
    },
    getTeacherStats: (teacherId: string) => {
        const weekAgo = new Date(Date.now() - 7 * 24 * 60 * 60 * 1000);
        const sessionsThisWeek = sessions.filter(s => s.teacher_id === teacherId && s.date && new Date(s.date) >= weekAgo).length;
        const totalSessions = sessions.filter(s => s.teacher_id === teacherId).length;
        const followers = db.getStudents(teacherId).filter(s => s.isFollower).length;

        return {
            followers,
            sessionsThisWeek,
            totalSessions
        };
    },

    // --- Student ---
    getStudentStats: () => ({
        followedTeachers: 5,
        sessionsThisWeek: 3,
        dailyAverage: '25 د'
    }),
};
