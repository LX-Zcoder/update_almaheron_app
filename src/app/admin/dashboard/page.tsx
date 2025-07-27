
'use client';

import { Card, CardHeader, CardTitle, CardContent, CardDescription, CardFooter } from '@/components/ui/card';
import { Users, Ticket, User, UserCheck } from 'lucide-react';
import { Line, LineChart, Pie, PieChart, XAxis, YAxis, Tooltip, Legend, ResponsiveContainer, Cell, CartesianGrid } from 'recharts';
import { ChartContainer, ChartTooltip, ChartTooltipContent } from '@/components/ui/chart';

const monthlyRegistrations = [
  { month: 'يناير', students: 30, teachers: 5 },
  { month: 'فبراير', students: 45, teachers: 7 },
  { month: 'مارس', students: 60, teachers: 10 },
  { month: 'أبريل', students: 50, teachers: 8 },
  { month: 'مايو', students: 70, teachers: 12 },
  { month: 'يونيو', students: 85, teachers: 15 },
];

const userDistribution = [
  { name: 'طلاب', value: 980, fill: 'hsl(var(--chart-1))' },
  { name: 'معلمين', value: 230, fill: 'hsl(var(--chart-2))' },
  { name: 'أدمن', value: 40, fill: 'hsl(var(--chart-3))' },
];

const stats = [
    { title: 'إجمالي المستخدمين', value: '1,250', icon: Users, color: 'text-blue-500', bgColor: 'bg-blue-100' },
    { title: 'أكواد الدعوة', value: '340', icon: Ticket, color: 'text-green-500', bgColor: 'bg-green-100' },
    { title: 'الطلاب', value: '980', icon: User, color: 'text-orange-500', bgColor: 'bg-orange-100' },
    { title: 'المعلمين', value: '230', icon: UserCheck, color: 'text-purple-500', bgColor: 'bg-purple-100' },
];

export default function AdminDashboardPage() {
    return (
        <div className="flex flex-col gap-6">
            <div className="grid grid-cols-2 gap-4">
                {stats.map((stat) => (
                    <Card key={stat.title}>
                        <CardContent className="p-4 flex flex-col items-center justify-center gap-2">
                             <div className={`p-3 rounded-full ${stat.bgColor}`}>
                                <stat.icon className={`h-6 w-6 ${stat.color}`} />
                            </div>
                            <div className="text-2xl font-bold">{stat.value}</div>
                            <p className="text-xs text-muted-foreground text-center">{stat.title}</p>
                        </CardContent>
                    </Card>
                ))}
            </div>
            
            <div className="grid gap-6 md:grid-cols-2">
                <Card>
                    <CardHeader>
                        <CardTitle>التسجيلات الشهرية</CardTitle>
                        <CardDescription>آخر 6 أشهر</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <ChartContainer config={{}} className="h-[250px] w-full">
                            <LineChart data={monthlyRegistrations} margin={{ top: 5, right: 20, left: -10, bottom: 5 }}>
                                <CartesianGrid strokeDasharray="3 3" />
                                <XAxis dataKey="month" tick={{ fontSize: 12 }} />
                                <YAxis tick={{ fontSize: 12 }} />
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
                    <CardContent className="flex items-center justify-center">
                        <ChartContainer config={{}} className="h-[250px] w-full">
                           <PieChart>
                                <Tooltip content={<ChartTooltipContent nameKey="name" />} />
                                <Pie data={userDistribution} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={80} label>
                                    {userDistribution.map((entry, index) => (
                                        <Cell key={`cell-${index}`} fill={entry.fill} />
                                    ))}
                                </Pie>
                                <Legend wrapperStyle={{fontSize: "14px"}} />
                            </PieChart>
                        </ChartContainer>
                    </CardContent>
                </Card>
            </div>
        </div>
    )
}
