
'use client';

import { Card, CardHeader, CardTitle, CardContent, CardDescription } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Users, BookCopy, BarChart3 } from 'lucide-react';
import { db } from '@/lib/data';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip';

const student = {
  name: 'أحمد محمود',
  avatarUrl: 'https://placehold.co/100x100.png',
  invitationCode: 'STUDENT01',
  daysRemaining: 25,
  totalDays: 30,
};

const stats = [
    { title: 'المعلمون المتابعون', value: '12', icon: Users },
    { title: 'الحلقات هذا الأسبوع', value: '8', icon: BookCopy },
    { title: 'المعدل اليومي', value: '1.2 حلقة', icon: BarChart3 },
];

const recentSessions = db.getRecentSessions();

function ValidityCircle({ daysRemaining, totalDays }: { daysRemaining: number, totalDays: number }) {
    const percentage = (daysRemaining / totalDays) * 100;
    const circumference = 2 * Math.PI * 45; // 2 * pi * r
    const strokeDashoffset = circumference - (percentage / 100) * circumference;

    return (
         <TooltipProvider>
            <Tooltip>
                <TooltipTrigger asChild>
                    <div className="relative h-32 w-32">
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
                            <span className="text-3xl font-bold text-primary">{daysRemaining}</span>
                        </div>
                    </div>
                </TooltipTrigger>
                <TooltipContent>
                    <p>ينتهي الاشتراك في: {new Date(Date.now() + daysRemaining * 24 * 60 * 60 * 1000).toLocaleDateString('ar-EG')}</p>
                </TooltipContent>
            </Tooltip>
        </TooltipProvider>
    );
}

export default function StudentDashboardPage() {
    return (
        <div className="space-y-4 md:space-y-6">
            <Card>
                <CardContent className="p-4 flex flex-col sm:flex-row items-center gap-4">
                    <div className="flex flex-1 items-center gap-4">
                        <Avatar className="h-16 w-16 border">
                            <AvatarImage src={student.avatarUrl} alt={student.name} data-ai-hint="student avatar" />
                            <AvatarFallback className="text-2xl">{student.name.charAt(0)}</AvatarFallback>
                        </Avatar>
                        <div>
                            <h2 className="text-xl font-bold">مرحباً {student.name}</h2>
                            <p className="text-sm text-muted-foreground">كود الدعوة: <span className="font-mono text-primary">{student.invitationCode}</span></p>
                        </div>
                    </div>
                     <div className="flex-shrink-0">
                        <ValidityCircle daysRemaining={student.daysRemaining} totalDays={student.totalDays} />
                    </div>
                </CardContent>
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
                        </CardContent>
                    </Card>
                ))}
            </div>

            <Card>
                <CardHeader>
                    <CardTitle>آخر الحلقات من معلميك</CardTitle>
                </CardHeader>
                <CardContent>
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
                                 <Button variant="outline" size="sm" disabled>
                                    انتهت الحلقة
                                </Button>
                            </div>
                        ))}
                    </div>
                </CardContent>
            </Card>
        </div>
    )
}
