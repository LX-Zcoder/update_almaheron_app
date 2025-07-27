
'use client';

import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Users, Ticket, User, UserCheck } from 'lucide-react';

export default function AdminDashboardPage() {
    const stats = [
        { title: 'إجمالي المستخدمين', value: '1,250', icon: Users, color: 'text-blue-500', borderColor: 'border-blue-500' },
        { title: 'أكواد الدعوة', value: '340', icon: Ticket, color: 'text-green-500', borderColor: 'border-green-500' },
        { title: 'الطلاب', value: '980', icon: User, color: 'text-orange-500', borderColor: 'border-orange-500' },
        { title: 'المعلمين', value: '230', icon: UserCheck, color: 'text-red-500', borderColor: 'border-red-500' },
    ];

    return (
        <div className="flex flex-col gap-6">
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                {stats.map((stat) => (
                    <Card key={stat.title} className={`border-l-4 ${stat.borderColor}`}>
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-medium">{stat.title}</CardTitle>
                            <stat.icon className={`h-5 w-5 ${stat.color}`} />
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold">{stat.value}</div>
                        </CardContent>
                    </Card>
                ))}
            </div>
            {/* Charts and recent activities will go here */}
        </div>
    )
}
