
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
import { db } from '@/lib/data';

const codes = db.getCodes();

const statusMap = {
    used: { text: 'مستخدم', className: 'bg-gray-100 text-gray-800' },
    active: { text: 'نشط', className: 'bg-green-100 text-green-800' },
    expired: { text: 'منتهي الصلاحية', className: 'bg-yellow-100 text-yellow-800' },
    banned: { text: 'محظور', className: 'bg-red-100 text-red-800' },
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
                <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                    <div>
                        <CardTitle>أكواد الدعوة</CardTitle>
                        <CardDescription>إدارة أكواد الدعوة للمستخدمين الجدد.</CardDescription>
                    </div>
                    <div className="flex items-center gap-2 w-full sm:w-auto">
                         <Button variant="outline" size="sm" className="h-9 gap-1 w-1/2 sm:w-auto">
                            <FileDown className="h-3.5 w-3.5" />
                            <span className="sr-only sm:not-sr-only sm:whitespace-nowrap">
                            تصدير
                            </span>
                        </Button>
                        <Button size="sm" className="h-9 gap-1 w-1/2 sm:w-auto">
                            <PlusCircle className="h-3.5 w-3.5" />
                            <span className="sr-only sm:not-sr-only sm:whitespace-nowrap">
                                إضافة كود
                            </span>
                        </Button>
                    </div>
                </div>
            </CardHeader>
            <CardContent>
                <div className="overflow-x-auto">
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>الكود</TableHead>
                                <TableHead>النوع</TableHead>
                                <TableHead className="hidden sm:table-cell">الصلاحية (أيام)</TableHead>
                                <TableHead>الحالة</TableHead>
                                <TableHead className="hidden md:table-cell">تاريخ الإنشاء</TableHead>
                                <TableHead><span className="sr-only">الإجراءات</span></TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {codes.map((item) => (
                                <TableRow key={item.code}>
                                    <TableCell className="font-mono">{item.code}</TableCell>
                                    <TableCell>{userTypeMap[item.type as keyof typeof userTypeMap]}</TableCell>
                                    <TableCell className="hidden sm:table-cell">{item.validity}</TableCell>
                                    <TableCell>
                                        <Badge variant="secondary" className={`status-badge ${statusMap[item.status as keyof typeof statusMap].className}`}>
                                            {statusMap[item.status as keyof typeof statusMap].text}
                                        </Badge>
                                    </TableCell>
                                    <TableCell className="hidden md:table-cell">{item.createdAt}</TableCell>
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
                </div>
            </CardContent>
        </Card>
    );
}
