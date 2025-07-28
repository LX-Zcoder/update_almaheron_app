
'use client';

import React, { useEffect, useState } from 'react';
import { Card, CardHeader, CardTitle, CardContent, CardDescription, CardFooter } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Users, BookCopy, BarChart3 } from 'lucide-react';
import { db, Session, User } from '@/lib/data';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip';
import Link from 'next/link';
import Loading from '@/app/loading';
import { Skeleton } from '@/components/ui/skeleton';

const stats = [
    { title: 'المعلمون المتابعون', value: '12', icon: Users, href: '/student/teachers' },
    { title: 'الحلقات هذا الأسبوع', value: '5', icon: BookCopy, href: '/student/sessions' },
    { title: 'المعدل اليومي', value: '1.2 حلقة', icon: BarChart3, href: '/student/sessions' },
];

function ValidityCircle({ subscriptionEndDate }: { subscriptionEndDate?: string }) {
    if (!subscriptionEndDate) {
        return null;
    }
    const endDate = new Date(subscriptionEndDate);
    const now = new Date();
    const totalDays = 30; // Assuming a 30-day subscription for the circle's fullness
    const daysRemaining = Math.max(0, Math.ceil((endDate.getTime() - now.getTime()) / (1000 * 60 * 60 * 24)));

    const percentage = (daysRemaining / totalDays) * 100;
    const circumference = 2 * Math.PI * 45; // 2 * pi * r
    const strokeDashoffset = circumference - (percentage / 100) * circumference;

    return (
         <TooltipProvider>
            <Tooltip>
                <TooltipTrigger asChild>
                    <div className="relative h-24 w-24">
                        <svg className="w-full h-full" viewBox="0 0 100 100">
                            {/* Background circle */}
                            <circle
                                className="text-gray-200 dark:text-gray-700"
                                strokeWidth="10"
                                stroke="currentColor"
                                fill="transparent"
                                r="45"
                                cx="50"
                                cy="50"
                            />
                            {/* Progress circle */}
                            <circle
                                className="text-primary"
                                strokeWidth="10"
                                strokeDasharray={circumference}
                                strokeDashoffset={strokeDashoffset}
                                strokeLinecap="round"
                                stroke="currentColor"
                                fill="transparent"
                                r="45"
                                cx="50"
                                cy="50"
                                style={{ transform: 'rotate(-90deg)', transformOrigin: '50% 50%' }}
                            />
                        </svg>
                        <div className="absolute inset-0 flex flex-col items-center justify-center">
                            <span className="text-2xl font-bold text-primary">{daysRemaining}</span>
                        </div>
                    </div>
                </TooltipTrigger>
                <TooltipContent>
                    <p>ينتهي الاشتراك في: {endDate.toLocaleDateString('ar-EG')}</p>
                </TooltipContent>
            </Tooltip>
        </TooltipProvider>
    );
}

export default function StudentDashboardPage() {
    const [student, setStudent] = useState<User | null>(null);
    const [recentSessions, setRecentSessions] = useState<Session[]>([]);
    const [isLoadingSessions, setIsLoadingSessions] = useState(true);

    useEffect(() => {
        const currentUser = db.getCurrentUser();
        if (currentUser && currentUser.type === 'student') {
            setStudent(currentUser);
        }

        const fetchSessions = async () => {
            setIsLoadingSessions(true);
            const sessions = await db.getRecentSessions();
            setRecentSessions(sessions.filter(s => s.status === 'active'));
            setIsLoadingSessions(false);
        };

        fetchSessions();
    }, []);


    if (!student) {
        return <Loading />;
    }
    
    return (
        <div className="space-y-4 md:space-y-6">
            <Card>
                <CardContent className="p-4 flex flex-col sm:flex-row items-center justify-between gap-4">
                    <div className="flex-1">
                        <h2 className="text-xl font-bold">مرحباً {student.name}</h2>
                    </div>
                     <div className="flex-shrink-0">
                        <ValidityCircle subscriptionEndDate={student.subscription_end_date} />
                    </div>
                </CardContent>
            </Card>

            <div className="grid gap-4 sm:grid-cols-3">
                {stats.map(stat => (
                     <Link href={stat.href} key={stat.title}>
                        <Card className="hover:bg-muted/50 transition-colors">
                            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                                <CardTitle className="text-sm font-medium">{stat.title}</CardTitle>
                                <stat.icon className="h-4 w-4 text-muted-foreground" />
                            </CardHeader>
                            <CardContent>
                                <div className="text-2xl font-bold">{stat.value}</div>
                            </CardContent>
                        </Card>
                    </Link>
                ))}
            </div>

            <Card>
                <CardHeader>
                    <CardTitle>حلقات نشطة الآن</CardTitle>
                </CardHeader>
                <CardContent>
                    {isLoadingSessions ? (
                        <div className="space-y-4">
                           <Skeleton className="h-16 w-full" />
                           <Skeleton className="h-16 w-full" />
                        </div>
                    ) : recentSessions.length > 0 ? (
                        <div className="space-y-2">
                            {recentSessions.map(session => (
                                <div key={session.id} className="flex items-center justify-between p-3 rounded-lg hover:bg-muted/50">
                                    <div className="flex items-center gap-3">
                                        <Avatar className="h-10 w-10 border">
                                            <AvatarImage src={session.teacher.avatar} alt={session.teacher.name} data-ai-hint="teacher avatar" />
                                            <AvatarFallback>{session.teacher.name.charAt(0)}</AvatarFallback>
                                        </Avatar>
                                        <div>
                                            <p className="font-semibold text-sm">{session.title}</p>
                                            <p className="text-xs text-muted-foreground">بواسطة {session.teacher.name} &bull; {session.time}</p>
                                        </div>
                                    </div>
                                    <Button asChild variant="default" size="sm" disabled={!session.session_link}>
                                        <a href={session.session_link} target="_blank" rel="noopener noreferrer">
                                            انضم الآن
                                        </a>
                                    </Button>
                                </div>
                            ))}
                        </div>
                    ) : (
                        <p className="text-center text-muted-foreground py-4">لا توجد حلقات نشطة حاليًا.</p>
                    )}
                </CardContent>
            </Card>
        </div>
    )
}
