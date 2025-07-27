
'use client'

import { useState } from 'react';
import { MoreHorizontal, PlusCircle, Search, FileDown } from 'lucide-react';
import {
  Table,
  TableHeader,
  TableRow,
  TableHead,
  TableBody,
  TableCell,
} from '@/components/ui/table';
import { Button } from '@/components/ui/button';
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import {
    Card,
    CardContent,
    CardHeader,
    CardTitle,
    CardDescription,
} from '@/components/ui/card';
import {
    Tabs,
    TabsContent,
    TabsList,
    TabsTrigger,
} from '@/components/ui/tabs';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar';

const users = [
    {
        id: 1,
        name: 'أحمد محمود',
        email: 'ahmad.mahmoud@example.com',
        phone: '01012345678',
        type: 'student',
        status: 'active',
        createdAt: '2023-10-25',
        avatar: 'https://placehold.co/100x100.png',
    },
    {
        id: 2,
        name: 'فاطمة الزهراء',
        email: 'fatima.zahraa@example.com',
        phone: '01123456789',
        type: 'teacher',
        status: 'active',
        createdAt: '2023-10-24',
        avatar: 'https://placehold.co/100x100.png',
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
    },
    {
        id: 5,
        name: 'خالد عبد الله',
        email: 'khaled.abdullah@example.com',
        phone: '01098765432',
        type: 'admin',
        status: 'active',
        createdAt: '2023-10-21',
        avatar: 'https://placehold.co/100x100.png',
    },
];

const statusMap = {
    active: { text: 'نشط', className: 'bg-green-100 text-green-800' },
    pending: { text: 'قيد المراجعة', className: 'bg-yellow-100 text-yellow-800' },
    inactive: { text: 'غير نشط', className: 'bg-red-100 text-red-800' },
};

const userTypeMap = {
    student: 'طالب',
    teacher: 'معلم',
    admin: 'أدمن',
};

const UserTable = ({ users }: { users: any[] }) => (
    <Card>
        <CardContent className="pt-6">
            <Table>
                <TableHeader>
                    <TableRow>
                        <TableHead className="w-[80px]">الصورة</TableHead>
                        <TableHead>الاسم</TableHead>
                        <TableHead>النوع</TableHead>
                        <TableHead>الحالة</TableHead>
                        <TableHead className="hidden md:table-cell">البريد الإلكتروني</TableHead>
                        <TableHead className="hidden md:table-cell">رقم الهاتف</TableHead>
                        <TableHead className="hidden sm:table-cell">تاريخ التسجيل</TableHead>
                        <TableHead><span className="sr-only">الإجراءات</span></TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {users.map((user) => (
                        <TableRow key={user.id}>
                            <TableCell>
                                <Avatar className="w-10 h-10">
                                    <AvatarImage src={user.avatar} alt={user.name} data-ai-hint="user avatar" />
                                    <AvatarFallback>{user.name.charAt(0)}</AvatarFallback>
                                </Avatar>
                            </TableCell>
                            <TableCell className="font-medium">{user.name}</TableCell>
                            <TableCell>{userTypeMap[user.type as keyof typeof userTypeMap]}</TableCell>
                            <TableCell>
                                <Badge variant="secondary" className={statusMap[user.status as keyof typeof statusMap].className}>
                                    {statusMap[user.status as keyof typeof statusMap].text}
                                </Badge>
                            </TableCell>
                            <TableCell className="hidden md:table-cell">{user.email}</TableCell>
                            <TableCell className="hidden md:table-cell">{user.phone}</TableCell>
                            <TableCell className="hidden sm:table-cell">{user.createdAt}</TableCell>
                            <TableCell>
                                <DropdownMenu>
                                    <DropdownMenuTrigger asChild>
                                        <Button variant="ghost" className="h-8 w-8 p-0">
                                            <span className="sr-only">فتح القائمة</span>
                                            <MoreHorizontal className="h-4 w-4" />
                                        </Button>
                                    </DropdownMenuTrigger>
                                    <DropdownMenuContent align="end">
                                        <DropdownMenuLabel>الإجراءات</DropdownMenuLabel>
                                        <DropdownMenuItem>عرض</DropdownMenuItem>
                                        <DropdownMenuItem>تعديل</DropdownMenuItem>
                                        <DropdownMenuItem>تعطيل</DropdownMenuItem>
                                        <DropdownMenuItem className="text-red-600">حذف</DropdownMenuItem>
                                    </DropdownMenuContent>
                                </DropdownMenu>
                            </TableCell>
                        </TableRow>
                    ))}
                </TableBody>
            </Table>
        </CardContent>
    </Card>
);

export default function UsersPage() {
    const [activeTab, setActiveTab] = useState('all');

    const filteredUsers = users.filter(user => {
        if (activeTab === 'all') return true;
        if (activeTab === 'students') return user.type === 'student';
        if (activeTab === 'teachers') return user.type === 'teacher';
        if (activeTab === 'admins') return user.type === 'admin';
        return false;
    });

    return (
        <div className="space-y-6">
            <Card>
                <CardHeader>
                    <CardTitle>إدارة المستخدمين</CardTitle>
                    <CardDescription>عرض وإدارة جميع المستخدمين في النظام.</CardDescription>
                </CardHeader>
                <CardContent>
                     <div className="flex justify-between items-center">
                        <div className="relative">
                            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                            <Input placeholder="ابحث بالاسم أو البريد الإلكتروني..." className="pl-10 w-80" />
                        </div>
                        <div className="flex items-center gap-2">
                            <Button variant="outline" size="sm" className="h-8 gap-1">
                                <FileDown className="h-3.5 w-3.5" />
                                <span className="sr-only sm:not-sr-only sm:whitespace-nowrap">
                                تصدير
                                </span>
                            </Button>
                            <Button size="sm" className="h-8 gap-1">
                                <PlusCircle className="h-3.5 w-3.5" />
                                <span className="sr-only sm:not-sr-only sm:whitespace-nowrap">
                                إضافة مستخدم
                                </span>
                            </Button>
                        </div>
                    </div>
                </CardContent>
            </Card>

            <Tabs defaultValue="all" onValueChange={setActiveTab}>
                <TabsList className="grid w-full grid-cols-4">
                    <TabsTrigger value="all">الكل</TabsTrigger>
                    <TabsTrigger value="students">طلاب</TabsTrigger>
                    <TabsTrigger value="teachers">معلمين</TabsTrigger>
                    <TabsTrigger value="admins">أدمن</TabsTrigger>
                </TabsList>
                <TabsContent value="all"><UserTable users={users} /></TabsContent>
                <TabsContent value="students"><UserTable users={users.filter(u => u.type === 'student')} /></TabsContent>
                <TabsContent value="teachers"><UserTable users={users.filter(u => u.type === 'teacher')} /></TabsContent>
                <TabsContent value="admins"><UserTable users={users.filter(u => u.type === 'admin')} /></TabsContent>
            </Tabs>
        </div>
    );
}
