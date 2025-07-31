
'use client';

import React, { useEffect, useState } from 'react';
import { Card, CardHeader, CardTitle, CardContent, CardDescription } from '@/components/ui/card';
import { Users, Ticket, User, UserCheck } from 'lucide-react';
import { LineChart, XAxis, YAxis, Tooltip, Legend, ResponsiveContainer, CartesianGrid, PieChart, Pie, Cell, Line } from 'recharts';
import { ChartContainer, ChartTooltipContent } from '@/components/ui/chart';
import { db } from '@/lib/data';
import { Skeleton } from '@/components/ui/skeleton';

type DashboardStats = {
    totalUsers: number;
    totalCodes: number;
    totalStudents: number;
    totalTeachers: number;
    monthlyRegistrations: { month: string; students: number; teachers: number }[];
    userDistribution: { name: string; value: number; fill: string }[];
}

export default function AdminDashboardPage() {
    const [stats, setStats] = useState<DashboardStats | null>(null);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        const fetchStats = () => {
            setIsLoading(true);
            // Simulate network delay
            setTimeout(() => {
                const data = db.getAdminDashboardStats();
                setStats(data);
                setIsLoading(false);
            }, 300);
        };
        fetchStats();
    }, []);

    const statCards = [
        { title: 'إجمالي المستخدمين', value: stats?.totalUsers, icon: Users, color: 'text-blue-500', bgColor: 'bg-blue-100 dark:bg-blue-900/50' },
        { title: 'أكواد الدعوة', value: stats?.totalCodes, icon: Ticket, color: 'text-green-500', bgColor: 'bg-green-100 dark:bg-green-900/50' },
        { title: 'الطلاب', value: stats?.totalStudents, icon: User, color: 'text-orange-500', bgColor: 'bg-orange-100 dark:bg-orange-900/50' },
        { title: 'المعلمين', value: stats?.totalTeachers, icon: UserCheck, color: 'text-purple-500', bgColor: 'bg-purple-100 dark:bg-purple-900/50' },
    ];

    if (isLoading) {
        return (
            <div className="flex flex-col gap-4">
                 <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-4 gap-4">
                    {[...Array(4)].map((_, i) => (
                        <Card key={i}>
                            <CardContent className="p-3 sm:p-4 flex flex-col items-center justify-center gap-2 text-center">
                                <Skeleton className="h-8 w-8 rounded-full" />
                                <Skeleton className="h-6 w-12" />
                                <Skeleton className="h-4 w-20" />
                            </CardContent>
                        </Card>
                    ))}
                </div>
                 <div className="grid gap-4 md:grid-cols-2">
                    <Card><CardContent className="p-4"><Skeleton className="h-[250px] w-full" /></CardContent></Card>
                    <Card><CardContent className="p-4"><Skeleton className="h-[250px] w-full" /></CardContent></Card>
                </div>
            </div>
        )
    }

    if (!stats) {
        return <div>لا توجد بيانات لعرضها.</div>
    }

    return (
        <div className="flex flex-col gap-4">
            <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-4 gap-4">
                {statCards.map((stat) => (
                    <Card key={stat.title}>
                        <CardContent className="p-3 sm:p-4 flex flex-col items-center justify-center gap-1 sm:gap-2 text-center">
                             <div className={`p-2 sm:p-3 rounded-full ${stat.bgColor}`}>
                                <stat.icon className={`h-5 w-5 sm:h-6 sm:w-6 ${stat.color}`} />
                            </div>
                            <div className="text-xl sm:text-2xl font-bold">{stat.value}</div>
                            <p className="text-xs text-muted-foreground">{stat.title}</p>
                        </CardContent>
                    </Card>
                ))}
            </div>
            
            <div className="grid gap-4 md:grid-cols-2">
                <Card>
                    <CardHeader>
                        <CardTitle>التسجيلات الشهرية</CardTitle>
                        <CardDescription>آخر 6 أشهر</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <ChartContainer config={{}} className="h-[250px] w-full">
                            <LineChart data={stats.monthlyRegistrations} margin={{ top: 5, right: 20, left: -10, bottom: 5 }}>
                                <CartesianGrid strokeDasharray="3 3" />
                                <XAxis dataKey="month" tick={{ fontSize: 12 }} />
                                <YAxis tick={{ fontSize: 12 }} allowDecimals={false} />
                                <Tooltip content={<ChartTooltipContent />} />
                                <Legend wrapperStyle={{fontSize: "14px"}} />
                                <Line type="monotone" dataKey="students" name="الطلاب" stroke="hsl(var(--chart-1))" strokeWidth={2} />
                                <Line type="monotone" dataKey="teachers" name="المعلمين" stroke="hsl(var(--chart-2))" strokeWidth={2} />
                            </LineChart>
                        </ChartContainer>
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader>
                        <CardTitle>توزيع المستخدمين</CardTitle>
                        <CardDescription>توزيع أنواع المستخدمين في النظام</CardDescription>
                    </CardHeader>
                    <CardContent className="flex items-center justify-center p-0">
                         <ChartContainer config={{}} className="h-[250px] w-full">
                             <ResponsiveContainer width="100%" height={250}>
                                <PieChart>
                                    <Tooltip content={<ChartTooltipContent nameKey="name" />} />
                                    <Legend wrapperStyle={{fontSize: "14px"}} />
                                    <Pie data={stats.userDistribution} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={80} label>
                                        {stats.userDistribution.map((entry, index) => (
                                            <Cell key={`cell-${index}`} fill={entry.fill} />
                                        ))}
                                    </Pie>
                                </PieChart>
                            </ResponsiveContainer>
                        </ChartContainer>
                    </CardContent>
                </Card>
            </div>
        </div>
    )
}
