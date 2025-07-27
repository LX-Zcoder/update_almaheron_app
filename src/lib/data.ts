

// In-memory database
export type User = {
    id: number;
    name: string;
    email: string;
    phone: string;
    type: 'student' | 'teacher' | 'admin';
    status: 'active' | 'pending' | 'inactive';
    createdAt: string;
    avatar: string;
    password?: string;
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
    id: number;
    sender: { name: string; avatar: string };
    time: string;
    type: 'approval_request' | 'new_registration' | 'general';
    title: string;
    details: string;
    isRead: boolean;
};

export type Session = {
    id: number;
    teacher: { name: string; avatar: string };
    title: string;
    time: string;
    listeners?: number;
    date?: string;
    status: 'active' | 'ended';
    sessionLink?: string;
};

export type Teacher = {
    id: number;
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

let users: User[] = [
    {
        id: 1,
        name: 'أحمد محمود',
        email: 'student@example.com',
        phone: '01012345678',
        type: 'student',
        status: 'active',
        createdAt: '2023-10-25',
        avatar: 'https://placehold.co/100x100.png',
        password: 'password123',
        isFollower: true,
        subscriptionEndDate: new Date(Date.now() + 25 * 24 * 60 * 60 * 1000).toISOString(),
    },
    {
        id: 2,
        name: 'فاطمة الزهراء',
        email: 'teacher@example.com',
        phone: '01123456789',
        type: 'teacher',
        status: 'active',
        createdAt: '2023-10-24',
        avatar: 'https://placehold.co/100x100.png',
        password: 'password123',
        subscriptionEndDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString(),
    },
    {
        id: 3,
        name: 'علي حسن',
        email: 'ali.hassan@example.com',
        phone: '01234567890',
        type: 'student',
        status: 'pending',
        createdAt: '2023-10-23',
        avatar: 'https://placehold.co/100x100.png',
        isFollower: false,
        subscriptionEndDate: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(), // Expired
    },
    {
        id: 4,
        name: 'سارة إبراهيم',
        email: 'sara.ibrahim@example.com',
        phone: '01543210987',
        type: 'teacher',
        status: 'inactive',
        createdAt: '2023-10-22',
        avatar: 'https://placehold.co/100x100.png',
        subscriptionEndDate: new Date(Date.now() + 10 * 24 * 60 * 60 * 1000).toISOString(),
    },
    {
        id: 5,
        name: 'الأدمن الرئيسي',
        email: 'admin@example.com',
        phone: '01098765432',
        type: 'admin',
        status: 'active',
        createdAt: '2023-10-21',
        avatar: 'https://placehold.co/100x100.png',
        password: 'password123',
    },
     {
        id: 6,
        name: 'مريم عمر',
        email: 'maryam.omar@example.com',
        phone: '01011122233',
        type: 'student',
        status: 'active',
        createdAt: '2023-11-05',
        avatar: 'https://placehold.co/100x100.png',
        isFollower: true,
        subscriptionEndDate: new Date(Date.now() + 5 * 24 * 60 * 60 * 1000).toISOString(),
    },
    {
        id: 7,
        name: 'يوسف خالد',
        email: 'youssef.khaled@example.com',
        phone: '01244455566',
        type: 'student',
        status: 'active',
        createdAt: '2023-11-10',
        avatar: 'https://placehold.co/100x100.png',
        isFollower: false,
        subscriptionEndDate: new Date(Date.now() + 60 * 24 * 60 * 60 * 1000).toISOString(),
    },
];

const codes: Code[] = [
  {
    code: 'XF3E89K1',
    type: 'student',
    validity: 30,
    usedBy: 'أحمد محمود',
    status: 'used',
    createdAt: '2023-10-20',
  },
  {
    code: 'PLM567N2',
    type: 'teacher',
    validity: 15,
    usedBy: null,
    status: 'active',
    createdAt: '2023-10-22',
  },
  {
    code: 'QWERTYUI',
    type: 'student',
    validity: 7,
    usedBy: null,
    status: 'expired',
    createdAt: '2023-09-15',
  },
  {
    code: 'ASDFGHJK',
    type: 'admin',
    validity: 999,
    usedBy: 'علي حسن',
    status: 'used',
    createdAt: '2023-01-01',
  },
  {
    code: 'ZXCVBNM0',
    type: 'student',
    validity: 30,
    usedBy: null,
    status: 'banned',
    createdAt: '2023-10-18',
  },
];

const notifications: Notification[] = [
    {
        id: 1,
        sender: { name: 'المعلمة فاطمة', avatar: 'https://placehold.co/100x100.png' },
        time: 'منذ 5 دقائق',
        type: 'approval_request',
        title: 'طلب موافقة على تحديث الوصف',
        details: 'الرجاء مراجعة الوصف المهني الجديد والموافقة عليه.',
        isRead: false
    },
    {
        id: 2,
        sender: { name: 'الطالب علي حسن', avatar: 'https://placehold.co/100x100.png' },
        time: 'منذ ساعة',
        type: 'new_registration',
        title: 'تسجيل مستخدم جديد',
        details: 'انضم الطالب علي حسن إلى الأكاديمية.',
        isRead: false
    },
    {
        id: 3,
        sender: { name: 'الإدارة', avatar: 'https://placehold.co/100x100.png' },
        time: 'منذ يومين',
        type: 'general',
        title: 'تحديث جديد في التطبيق',
        details: 'تم إضافة ميزات جديدة لتحسين تجربة المستخدم.',
        isRead: true
    },
    {
        id: 4,
        sender: { name: 'المعلم خالد', avatar: 'https://placehold.co/100x100.png' },
        time: 'منذ 3 أيام',
        type: 'approval_request',
        title: 'طلب موافقة على تحديث الوصف',
        details: 'قمت بتحديث خبراتي الرجاء المراجعة.',
        isRead: true
    },
    {
        id: 5,
        sender: { name: 'المعلمة فاطمة', avatar: 'https://placehold.co/100x100.png' },
        time: 'الآن',
        type: 'approval_request',
        title: 'طلب تغيير الصورة الشخصية',
        details: 'الرجاء مراجعة الصورة الشخصية الجديدة والموافقة عليها.',
        isRead: false,
    },
];

const sessions: Session[] = [
    { id: 1, teacher: { name: 'المعلمة فاطمة', avatar: 'https://placehold.co/100x100.png' }, title: 'تسميع سورة الكهف', time: 'الآن', status: 'active', sessionLink: 'https://meet.google.com' },
    { id: 2, teacher: { name: 'المعلم خالد', avatar: 'https://placehold.co/100x100.png' }, title: 'مراجعة أحكام التجويد', time: 'منذ يوم', status: 'ended' },
    { id: 3, teacher: { name: 'المعلمة عائشة', avatar: 'https://placehold.co/100x100.png' }, title: 'شرح الآيات 1-20 من سورة الرحمن', time: 'منذ 3 أيام', status: 'ended' },
];

let teachers: Teacher[] = [
  { id: 1, name: 'المعلمة فاطمة', avatar: 'https://placehold.co/100x100.png', specialty: 'تجويد وقراءات', followers: 120, sessions: 45, isFollowing: true, description: 'خبيرة في تعليم القرآن الكريم وتجويده للأطفال والكبار، مع خبرة تمتد لأكثر من 10 سنوات في هذا المجال. أستخدم أساليب تعليمية مبتكرة ومبسطة تناسب جميع المستويات.', achievements: ['إجازة في القراءات العشر', 'شهادة في علوم القرآن من جامعة الأزهر', 'تدريب أكثر من 500 طالب'] },
  { id: 2, name: 'المعلم خالد', avatar: 'https://placehold.co/100x100.png', specialty: 'تفسير وعلوم قرآن', followers: 85, sessions: 30, isFollowing: false, description: 'باحث ومختص في تفسير القرآن وعلومه. أقدم شروحات معمقة وميسرة لأسرار البيان القرآني، مع التركيز على الجانب العملي والتطبيقي في حياة المسلم.', achievements: ['ماجستير في التفسير وعلوم القرآن', 'مؤلف كتاب "نفحات من البيان القرآني"', 'مشاركة في العديد من المؤتمرات الدولية'], subscriptionEndDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString(), },
  { id: 3, name: 'المعلمة عائشة', avatar: 'https://placehold.co/100x100.png', specialty: 'تحفيظ وتسميع', followers: 250, sessions: 112, isFollowing: true, description: 'متخصصة في تحفيظ القرآن الكريم مع متابعة دقيقة ومستمرة. أعتمد على برامج تحفيظ فردية وجماعية تتناسب مع قدرات كل طالب، مع التركيز على التثبيت والمراجعة.', achievements: ['إجازة في رواية حفص عن عاصم', 'خبرة 8 سنوات في دور التحفيظ', 'إتمام العديد من الطلاب لحفظ القرآن كاملاً'] },
  { id: 4, name: 'المعلم يوسف', avatar: 'https://placehold.co/100x100.png', specialty: 'قاعدة نورانية', followers: 40, sessions: 25, isFollowing: false, description: 'معلم متخصص في تأسيس الأطفال والمبتدئين على القراءة الصحيحة للحروف والكلمات القرآنية باستخدام القاعدة النورانية، بأسلوب ممتع وشيق.', achievements: ['شهادة معتمدة في تدريس القاعدة النورانية', 'خبرة في تعليم الصغار', 'مبتكر وسائل تعليمية مساعدة'] },
];

const teacherRecentSessions: Session[] = [
    { id: 1, title: 'تسميع سورة الكهف', date: '2024-05-20', listeners: 35, status: 'ended', teacher: { name: 'المعلمة فاطمة', avatar: '' } },
    { id: 2, title: 'مراجعة أحكام التجويد', date: '2024-05-19', listeners: 28, status: 'ended', teacher: { name: 'المعلمة فاطمة', avatar: '' } },
    { id: 3, title: 'شرح الآيات 1-20 من سورة الرحمن', date: '2024-05-18', listeners: 42, status: 'ended', teacher: { name: 'المعلمة فاطمة', avatar: '' } },
    { id: 4, title: 'حلقة مفتوحة للأسئلة', date: '2024-05-17', listeners: 15, status: 'ended', teacher: { name: 'المعلمة فاطمة', avatar: '' } },
    { id: 5, title: 'تسميع الجزء الثلاثون', date: '2024-05-16', listeners: 55, status: 'ended', teacher: { name: 'المعلمة فاطمة', avatar: '' } },
];

let currentUser: User | null = null;


// Data access functions
export const db = {
    getUsers: () => users,
    getCodes: () => codes,
    getNotifications: () => notifications,
    getStudentById: (id: number): User | undefined => {
        return users.find(u => u.type === 'student' && u.id === id)
    },
    getStudents: () => users.filter(u => u.type === 'student'),
    getRecentSessions: () => sessions,
    getTeachers: () => teachers,
    getTeacherById: (id: number): Teacher | undefined => {
        const teacherUser = users.find(u => u.type === 'teacher' && u.id === id);
        const teacherProfile = teachers.find(t => t.id === id); // assuming ids match
        if (teacherUser && teacherProfile) {
            return {
                ...teacherProfile,
                subscriptionEndDate: teacherUser.subscriptionEndDate,
            };
        }
        return undefined;
    },
    getTeacher: (id: number) => {
        return users.find(u => u.type === 'teacher' && u.id === id)
    },
    getTeacherRecentSessions: () => teacherRecentSessions,
    login: (emailOrPhone: string, password_param: string): User | undefined => {
        const user = users.find(u => (u.email === emailOrPhone || u.phone === emailOrPhone) && u.password === password_param);
        if (user) {
            currentUser = user;
        }
        return user;
    },
    registerUser: (userData: Omit<User, 'id' | 'status' | 'createdAt' | 'avatar'>): User | undefined => {
        const existingUser = users.find(u => u.email === userData.email || u.phone === userData.phone);
        if (existingUser) {
            return undefined; // User already exists
        }

        const newUser: User = {
            id: users.length + 1,
            ...userData,
            status: 'active',
            createdAt: new Date().toISOString().split('T')[0],
            avatar: 'https://placehold.co/100x100.png',
            subscriptionEndDate: new Date(Date.now() + 1 * 24 * 60 * 60 * 1000).toISOString(), // 1 day free trial
        };
        users.push(newUser);
        currentUser = newUser;
        return newUser;
    },
    logout: () => {
        currentUser = null;
    },
    getCurrentUser: (): User | null => {
        if (!currentUser) {
            // This is a fallback for development to ensure a user is always logged in.
            // In a real app, you might redirect to login.
            // Let's try to find the user from the last registration if possible.
             if (users.length > 0) {
               // currentUser = users[users.length - 1]; // This can be risky
             }
        }
        return currentUser;
    },
    updateUser: (updatedUser: User) => {
        const userIndex = users.findIndex(u => u.id === updatedUser.id);
        if (userIndex !== -1) {
            users[userIndex] = updatedUser;
            if (currentUser && currentUser.id === updatedUser.id) {
                currentUser = updatedUser;
            }
            return true;
        }
        return false;
    }
};
