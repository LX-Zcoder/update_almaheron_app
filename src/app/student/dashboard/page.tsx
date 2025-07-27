
'use client';

import { Card, CardHeader, CardTitle, CardContent, CardDescription } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { Users, BookCopy, BarChart3 } from 'lucide-react';

const student = {
  name: 'أحمد محمود',
  avatarUrl: 'https://placehold.co/100x100.png',
  invitationCode: 'STUDENT01',
  daysRemaining: 25,
  validityPercentage: (25/30) * 100,
};

const stats = [
    { title: 'المعلمون المتابعون', value: '12', icon: Users },
    { title: 'الحلقات هذا الأسبوع', value: '8', icon: BookCopy },
    { title: 'المعدل اليومي', value: '1.2 حلقة', icon: BarChart3 },
];

const recentSessions = [
    { id: 1, teacher: { name: 'المعلمة فاطمة', avatar: 'https://placehold.co/100x100.png' }, title: 'تسميع سورة الكهف', time: 'منذ ساعتين' },
    { id: 2, teacher: { name: 'المعلم خالد', avatar: 'https://placehold.co/100x100.png' }, title: 'مراجعة أحكام التجويد', time: 'منذ يوم' },
    { id: 3, teacher: { name: 'المعلمة عائشة', avatar: 'https://placehold.co/100x100.png' }, title: 'شرح الآيات 1-20 من سورة الرحمن', time: 'منذ 3 أيام' },
];

export default function StudentDashboardPage() {
    return (
        <div className="space-y-6">
            <Card>
                <CardHeader>
                    <div className="flex items-center gap-4">
                        <Avatar className="h-16 w-16">
                            <AvatarImage src={student.avatarUrl} alt={student.name} data-ai-hint="student avatar" />
                            <AvatarFallback className="text-2xl">{student.name.charAt(0)}</AvatarFallback>
                        </Avatar>
                        <div>
                            <CardTitle className="text-2xl">مرحباً {student.name}</CardTitle>
                            <CardDescription>كود الدعوة الخاص بك: <span className="font-mono text-primary">{student.invitationCode}</span></CardDescription>
                        </div>
                    </div>
                </CardHeader>
                <CardContent>
                    <div className="space-y-2">
                        <div className="flex justify-between items-center text-sm">
                            <span className="text-muted-foreground">صلاحية الكود</span>
                            <span>{student.daysRemaining} يوم متبقي</span>
                        </div>
                        <Progress value={student.validityPercentage} />
                    </div>
                </CardContent>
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
                        </CardContent>
                    </Card>
                ))}
            </div>

            <Card>
                <CardHeader>
                    <CardTitle>آخر الحلقات من معلميك</CardTitle>
                </CardHeader>
                <CardContent>
                    <div className="space-y-4">
                        {recentSessions.map(session => (
                            <div key={session.id} className="flex items-center justify-between p-2 rounded-lg hover:bg-muted/50">
                                <div className="flex items-center gap-4">
                                     <Avatar className="h-10 w-10">
                                        <AvatarImage src={session.teacher.avatar} alt={session.teacher.name} data-ai-hint="teacher avatar" />
                                        <AvatarFallback>{session.teacher.name.charAt(0)}</AvatarFallback>
                                    </Avatar>
                                    <div>
                                        <p className="font-semibold">{session.title}</p>
                                        <p className="text-sm text-muted-foreground">بواسطة {session.teacher.name} &bull; {session.time}</p>
                                    </div>
                                </div>
                                <Button variant="outline" size="sm">
                                    استمع الآن
                                </Button>
                            </div>
                        ))}
                    </div>
                </CardContent>
            </Card>
        </div>
    )
}
