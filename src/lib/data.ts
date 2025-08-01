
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
    { id: '3', name: 'أحمد علي', email: 'teacher@example.com', phone: '01222222222', type: 'teacher', status: 'active', created_at: '2024-03-20T12:00:00Z', avatar_url: 'https://placehold.co/100x100.png', specialty: 'تجويد وقراءات', description: 'معلم متخصص...', achievements: ['إجازة في القراءات'], isFollowing: true, subscription_end_date: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString()  },
    { id: '4', name: 'فاطمة الزهراء', email: 'teacher2@example.com', phone: '01555555555', type: 'teacher', status: 'active', created_at: '2024-04-10T13:00:00Z', avatar_url: 'https://placehold.co/100x100.png', specialty: 'تفسير وعلوم قرآن', description: 'معلمة متخصصة...', achievements: ['دكتوراة في التفسير'], isFollowing: false, subscription_end_date: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString()  },
    { id: '5', name: 'علي حسن', email: 'student2@example.com', phone: '01012345678', type: 'student', status: 'active', created_at: '2024-06-01T14:00:00Z', avatar_url: 'https://placehold.co/100x100.png', subscription_end_date: new Date(Date.now() + 15 * 24 * 60 * 60 * 1000).toISOString() },
    { id: '6', name: 'زينب محمد', email: 'student3@example.com', phone: '01198765432', type: 'student', status: 'pending', created_at: '2024-06-10T15:00:00Z', avatar_url: 'https://placehold.co/100x100.png', subscription_end_date: new Date(Date.now() + 5 * 24 * 60 * 60 * 1000).toISOString() },
    { id: '7', name: 'خالد إبراهيم', email: 'teacher3@example.com', phone: '01234567890', type: 'teacher', status: 'pending', created_at: '2024-05-25T16:00:00Z', avatar_url: 'https://placehold.co/100x100.png', specialty: 'تحفيظ وتلقين', description: 'معلم لتحفيظ الأطفال.', achievements: [], isFollowing: false, subscription_end_date: new Date(Date.now() + 60 * 24 * 60 * 60 * 1000).toISOString() },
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
    { id: '2', teacher_id: '3', title: 'شرح أحكام النون الساكنة', time: '9:00 م', listeners: 22, date: '2023-10-27', status: 'active', session_link: '#', created_at: new Date().toISOString() },
    { id: '3', teacher_id: '4', title: 'مقدمة في علوم القرآن', time: '7:00 م', listeners: 30, date: '2023-10-28', status: 'ended', session_link: '#', created_at: new Date().toISOString() },
];

let notifications: Notification[] = [
    { id: '1', sender: { id: '3', name: 'أحمد علي', avatar: 'https://placehold.co/100x100.png' }, time: 'منذ 5 دقائق', type: 'approval_request', title: 'طلب موافقة على الوصف', details: 'طلب المعلم أحمد علي الموافقة على تحديث وصفه الشخصي.', isRead: false },
    { id: '2', sender: { id: '4', name: 'فاطمة الزهراء', avatar: 'https://placehold.co/100x100.png' }, time: 'منذ ساعة', type: 'approval_request', title: 'طلب موافقة على صورة الملف الشخصي', details: 'طلبت المعلمة فاطمة الزهراء الموافقة على تغيير صورتها الشخصية.', isRead: false },
    { id: '3', sender: { id: '6', name: 'زينب محمد', avatar: 'https://placehold.co/100x100.png' }, time: 'منذ ساعتين', type: 'new_registration', title: 'تسجيل طالب جديد', details: 'قام الطالب الجديد "زينب محمد" بالتسجيل في المنصة.', isRead: true },
];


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
             currentUserId = '1'; // Default to admin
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
    getStudents: (): User[] => {
        const teacher = db.getCurrentUser();
        const teacherFollows = ['2']; // Mock: teacher with id 3 follows student with id 2
        return users.filter(u => u.type === 'student').map(s => ({
            ...s,
            isFollower: teacher?.id === '3' ? teacherFollows.includes(s.id) : Math.random() > 0.5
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

    // --- Notifications ---
    getNotifications: (): Notification[] => {
        return notifications.sort((a, b) => Number(b.id) - Number(a.id));
    },
    updateNotification: (id: string, action: 'approve' | 'reject' | 'read') => {
        const index = notifications.findIndex(n => n.id === id);
        if (index > -1) {
            // In a real app, you'd update the teacher's profile or description status
            // Here, we just remove the notification for simplicity after action
            if (action === 'approve' || action === 'reject') {
                notifications.splice(index, 1);
            } else {
                notifications[index].isRead = true;
            }
        }
    },
    markAllNotificationsAsRead: () => {
        notifications.forEach(n => n.isRead = true);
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

    // --- Student ---
    getStudentStats: () => ({
        followedTeachers: 5,
        sessionsThisWeek: 3,
        dailyAverage: '25 د'
    }),
    
    // -- Dashboard --
    getDashboardData: () => {
        const monthlyRegistrations = [
            { name: 'يناير', students: 12, teachers: 2 },
            { name: 'فبراير', students: 19, teachers: 5 },
            { name: 'مارس', students: 3, teachers: 1 },
            { name: 'أبريل', students: 25, teachers: 7 },
            { name: 'مايو', students: 15, teachers: 4 },
            { name: 'يونيو', students: 30, teachers: 8 },
        ];
        const userDistribution = [
            { name: 'الطلاب', value: users.filter(u => u.type === 'student').length },
            { name: 'المعلمين', value: users.filter(u => u.type === 'teacher').length },
            { name: 'الأدمن', value: users.filter(u => u.type === 'admin').length },
        ];
        return { monthlyRegistrations, userDistribution };
    }
};
