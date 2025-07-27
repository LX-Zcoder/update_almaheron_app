
'use client';

import { Card, CardHeader, CardTitle, CardContent, CardDescription } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Users, BookCopy, BarChart3 } from 'lucide-react';
import { db } from '@/lib/data';
import { PieChart, Pie, Cell, ResponsiveContainer } from 'recharts';
import { ChartContainer } from '@/components/ui/chart';

const student = {
  name: 'أحمد محمود',
  avatarUrl: 'https://placehold.co/100x100.png',
  invitationCode: 'STUDENT01',
  daysRemaining: 25,
  totalDays: 30,
};

const validityPercentage = (student.daysRemaining / student.totalDays) * 100;
const chartData = [
  { name: 'Remaining', value: student.daysRemaining, fill: 'hsl(var(--primary))' },
  { name: 'Elapsed', value: student.totalDays - student.daysRemaining, fill: 'hsl(var(--muted))' },
];


const stats = [
    { title: 'المعلمون المتابعون', value: '12', icon: Users },
    { title: 'الحلقات هذا الأسبوع', value: '8', icon: BookCopy },
    { title: 'المعدل اليومي', value: '1.2 حلقة', icon: BarChart3 },
];

const recentSessions = db.getRecentSessions();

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
                    <div className="relative h-28 w-28 shrink-0">
                        <ChartContainer config={{}} className="absolute inset-0">
                             <ResponsiveContainer width="100%" height="100%">
                                <PieChart>
                                    <Pie 
                                        data={chartData} 
                                        dataKey="value" 
                                        nameKey="name" 
                                        cx="50%" 
                                        cy="50%" 
                                        innerRadius={35} 
                                        outerRadius={45}
                                        startAngle={90}
                                        endAngle={-270}
                                        paddingAngle={0}
                                        stroke="none"
                                    >
                                        {chartData.map((entry, index) => (
                                            <Cell key={`cell-${index}`} fill={entry.fill} />
                                        ))}
                                    </Pie>
                                </PieChart>
                            </ResponsiveContainer>
                        </ChartContainer>
                        <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
                            <span className="text-2xl font-bold text-primary">{student.daysRemaining}</span>
                            <span className="text-xs text-muted-foreground">يوم متبقي</span>
                        </div>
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
                                <Button variant="outline" size="sm">
                                    استمع
                                </Button>
                            </div>
                        ))}
                    </div>
                </CardContent>
            </Card>
        </div>
    )
}
