
'use client'

import { PlusCircle, FileDown, MoreHorizontal } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
    Card,
    CardContent,
    CardHeader,
    CardTitle,
    CardDescription,
} from '@/components/ui/card';
import {
    Table,
    TableHeader,
    TableRow,
    TableHead,
    TableBody,
    TableCell,
} from '@/components/ui/table';
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Badge } from '@/components/ui/badge';

const codes = [
  {
    code: 'XF3E89K1',
    type: 'student',
    validity: 30,
    usedBy: 'أحمد محمود',
    status: 'used',
    createdAt: '2023-10-20',
  },
  {
    code: 'PLM567N2',
    type: 'teacher',
    validity: 15,
    usedBy: null,
    status: 'active',
    createdAt: '2023-10-22',
  },
  {
    code: 'QWERTYUI',
    type: 'student',
    validity: 7,
    usedBy: null,
    status: 'expired',
    createdAt: '2023-09-15',
  },
  {
    code: 'ASDFGHJK',
    type: 'admin',
    validity: 999,
    usedBy: 'علي حسن',
    status: 'used',
    createdAt: '2023-01-01',
  },
  {
    code: 'ZXCVBNM0',
    type: 'student',
    validity: 30,
    usedBy: null,
    status: 'banned',
    createdAt: '2023-10-18',
  },
];

const statusMap = {
    used: { text: 'مستخدم', variant: 'secondary' as const, className: 'bg-gray-100 text-gray-800' },
    active: { text: 'نشط', variant: 'secondary' as const, className: 'bg-green-100 text-green-800' },
    expired: { text: 'منتهي الصلاحية', variant: 'destructive' as const, className: 'bg-yellow-100 text-yellow-800' },
    banned: { text: 'محظور', variant: 'destructive' as const, className: 'bg-red-100 text-red-800' },
};

const userTypeMap = {
    student: 'طالب',
    teacher: 'معلم',
    admin: 'أدمن',
};

export default function CodesPage() {
    return (
        <Card>
            <CardHeader>
                <div className="flex items-center justify-between">
                    <div>
                        <CardTitle>أكواد الدعوة</CardTitle>
                        <CardDescription>إدارة أكواد الدعوة للمستخدمين الجدد.</CardDescription>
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
                                إضافة كود جديد
                            </span>
                        </Button>
                    </div>
                </div>
            </CardHeader>
            <CardContent>
                <Table>
                    <TableHeader>
                        <TableRow>
                            <TableHead>الكود</TableHead>
                            <TableHead>النوع</TableHead>
                            <TableHead>الصلاحية (أيام)</TableHead>
                            <TableHead>المستخدم</TableHead>
                            <TableHead>الحالة</TableHead>
                            <TableHead>تاريخ الإنشاء</TableHead>
                            <TableHead><span className="sr-only">الإجراءات</span></TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {codes.map((item) => (
                            <TableRow key={item.code}>
                                <TableCell className="font-mono">{item.code}</TableCell>
                                <TableCell>{userTypeMap[item.type as keyof typeof userTypeMap]}</TableCell>
                                <TableCell>{item.validity}</TableCell>
                                <TableCell>{item.usedBy || 'غير مستخدم'}</TableCell>
                                <TableCell>
                                    <Badge variant={statusMap[item.status as keyof typeof statusMap].variant} className={statusMap[item.status as keyof typeof statusMap].className}>
                                        {statusMap[item.status as keyof typeof statusMap].text}
                                    </Badge>
                                </TableCell>
                                <TableCell>{item.createdAt}</TableCell>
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
                                            <DropdownMenuItem>نسخ الكود</DropdownMenuItem>
                                            <DropdownMenuItem>تعديل</DropdownMenuItem>
                                            <DropdownMenuItem>حظر</DropdownMenuItem>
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
}
