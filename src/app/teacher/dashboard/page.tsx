
'use client';

import { Card, CardHeader, CardTitle, CardContent, CardDescription, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Users, BookCopy, BarChart3, Clock, CheckCircle, Pencil } from 'lucide-react';
import {
    Table,
    TableHeader,
    TableRow,
    TableHead,
    TableBody,
    TableCell,
} from '@/components/ui/table';

const teacher = {
    name: 'المعلمة فاطمة',
    descriptionStatus: 'approved' as 'approved' | 'pending' | 'rejected',
};

const stats = [
    { title: 'عدد المتابعين', value: '250', icon: Users, change: '+20 هذا الشهر' },
    { title: 'الحلقات هذا الأسبوع', value: '5', icon: BookCopy, change: '-2 عن الأسبوع الماضي' },
    { title: 'إجمالي الحلقات', value: '112', icon: BarChart3, change: '' },
];

const recentSessions = [
    { id: 1, title: 'تسميع سورة الكهف', date: '2024-05-20', listeners: 35, status: 'ended' },
    { id: 2, title: 'مراجعة أحكام التجويد', date: '2024-05-19', listeners: 28, status: 'ended' },
    { id: 3, title: 'شرح الآيات 1-20 من سورة الرحمن', date: '2024-05-18', listeners: 42, status: 'ended' },
    { id: 4, title: 'حلقة مفتوحة للأسئلة', date: '2024-05-17', listeners: 15, status: 'ended' },
    { id: 5, title: 'تسميع الجزء الثلاثون', date: '2024-05-16', listeners: 55, status: 'ended' },
];

const statusMap = {
    approved: { text: 'معتمد', icon: CheckCircle, className: 'text-green-600' },
    pending: { text: 'في انتظار الموافقة', icon: Clock, className: 'text-yellow-600' },
    rejected: { text: 'مرفوض', icon: Pencil, className: 'text-red-600' },
}

export default function TeacherDashboardPage() {
    const statusInfo = statusMap[teacher.descriptionStatus];

    return (
        <div className="space-y-6">
            <Card>
                 <CardHeader>
                    <CardTitle>مرحباً {teacher.name}</CardTitle>
                    <CardDescription className="flex items-center gap-2">
                        <span>حالة الوصف:</span>
                        <Badge variant="outline" className={`gap-1 ${statusInfo.className}`}>
                           <statusInfo.icon className="h-3 w-3" />
                           {statusInfo.text}
                        </Badge>
                    </CardDescription>
                </CardHeader>
            </Card>

             <div className="grid gap-4 md:grid-cols-3">
                {stats.map(stat => (
                    <Card key={stat.title}>
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-medium">{stat.title}</CardTitle>
                            <stat.icon className="h-4 w-4 text-muted-foreground" />
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold">{stat.value}</div>
                            {stat.change && <p className="text-xs text-muted-foreground">{stat.change}</p>}
                        </CardContent>
                    </Card>
                ))}
            </div>

            <Card>
                <CardHeader>
                    <CardTitle>آخر الحلقات</CardTitle>
                     <CardDescription>عرض لآخر 5 حلقات قمت بإنشائها.</CardDescription>
                </CardHeader>
                <CardContent>
                   <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>عنوان الحلقة</TableHead>
                                <TableHead>تاريخ الرفع</TableHead>
                                <TableHead>عدد المستمعين</TableHead>
                                <TableHead>الحالة</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {recentSessions.map((session) => (
                                <TableRow key={session.id}>
                                    <TableCell className="font-medium">{session.title}</TableCell>
                                    <TableCell>{session.date}</TableCell>
                                    <TableCell>{session.listeners}</TableCell>
                                    <TableCell>
                                        <Badge variant="secondary">منتهية</Badge>
                                    </TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </CardContent>
            </Card>
        </div>
    )
}
