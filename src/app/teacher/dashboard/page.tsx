
'use client';

import React, { useEffect, useState } from 'react';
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
import { db, Session, User } from '@/lib/data';
import Loading from '@/app/loading';
import { Skeleton } from '@/components/ui/skeleton';

const teacherData = {
    descriptionStatus: 'approved' as 'approved' | 'pending' | 'rejected',
};

const stats = [
    { title: 'عدد المتابعين', value: '250', icon: Users, change: '+20 هذا الشهر' },
    { title: 'الحلقات هذا الأسبوع', value: '5', icon: BookCopy, change: '-2 عن الأسبوع الماضي' },
    { title: 'إجمالي الحلقات', value: '112', icon: BarChart3, change: '' },
];

const statusMap = {
    approved: { text: 'معتمد', icon: CheckCircle, className: 'text-green-600' },
    pending: { text: 'في انتظار الموافقة', icon: Clock, className: 'text-yellow-600' },
    rejected: { text: 'مرفوض', icon: Pencil, className: 'text-red-600' },
}

export default function TeacherDashboardPage({ teacher }: { teacher?: User }) {
    const [recentSessions, setRecentSessions] = useState<Session[]>([]);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        const fetchSessions = async () => {
            setIsLoading(true);
            const sessions = await db.getTeacherRecentSessions();
            setRecentSessions(sessions);
            setIsLoading(false);
        };
        fetchSessions();
    }, []);

    if (!teacher) {
        return <Loading />
    }

    const statusInfo = statusMap[teacherData.descriptionStatus];

    return (
        <div className="space-y-4 md:space-y-6">
            <Card>
                 <CardHeader>
                    <CardTitle>مرحباً {teacher.name}</CardTitle>
                    <div className="text-sm text-muted-foreground flex items-center gap-2 pt-1">
                        <span>حالة الوصف:</span>
                        <Badge variant="outline" className={`gap-1 border-dashed ${statusInfo.className}`}>
                           <statusInfo.icon className="h-3 w-3" />
                           {statusInfo.text}
                        </Badge>
                    </div>
                </CardHeader>
            </Card>

             <div className="grid gap-4 sm:grid-cols-3">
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
                   <div className="overflow-x-auto">
                       {isLoading ? (
                           <div className="space-y-2">
                               <Skeleton className="h-12 w-full" />
                               <Skeleton className="h-12 w-full" />
                               <Skeleton className="h-12 w-full" />
                           </div>
                       ) : (
                            <Table>
                                <TableHeader>
                                    <TableRow>
                                        <TableHead>عنوان الحلقة</TableHead>
                                        <TableHead className="hidden sm:table-cell">تاريخ الرفع</TableHead>
                                        <TableHead>المستمعون</TableHead>
                                        <TableHead>الحالة</TableHead>
                                    </TableRow>
                                </TableHeader>
                                <TableBody>
                                    {recentSessions.map((session) => (
                                        <TableRow key={session.id}>
                                            <TableCell className="font-medium">{session.title}</TableCell>
                                            <TableCell className="hidden sm:table-cell">{session.date}</TableCell>
                                            <TableCell>{session.listeners}</TableCell>
                                            <TableCell>
                                                <Badge variant="secondary">منتهية</Badge>
                                            </TableCell>
                                        </TableRow>
                                    ))}
                                </TableBody>
                            </Table>
                       )}
                   </div>
                </CardContent>
            </Card>
        </div>
    )
}
