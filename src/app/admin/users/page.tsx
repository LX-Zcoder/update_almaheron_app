
'use client'

import { useState } from 'react';
import { MoreHorizontal, PlusCircle, Search, FileDown, Loader2, Copy, Trash2, Ticket } from 'lucide-react';
import {
  Table,
  TableHeader,
  TableRow,
  TableHead,
  TableBody,
  TableCell,
} from '@/components/ui/table';
import { Button } from '@/components/ui/button';
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import {
    Card,
    CardContent
} from '@/components/ui/card';
import {
    Tabs,
    TabsContent,
    TabsList,
    TabsTrigger,
} from '@/components/ui/tabs';
import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
    DialogDescription,
    DialogFooter,
    DialogTrigger,
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar';
import { useToast } from '@/hooks/use-toast';
import { db, User, Code } from '@/lib/data';

const allUsers = db.getUsers();

const statusMap = {
    active: { text: 'نشط', className: 'bg-green-100 text-green-800' },
    pending: { text: 'قيد المراجعة', className: 'bg-yellow-100 text-yellow-800' },
    inactive: { text: 'غير نشط', className: 'bg-red-100 text-red-800' },
};

const userTypeMap = {
    student: 'طالب',
    teacher: 'معلم',
    admin: 'أدمن',
};

function generateCode() {
    return Math.random().toString(36).substring(2, 10).toUpperCase();
}

function AddCodeDialog() {
    const [open, setOpen] = useState(false);
    const [isLoading, setIsLoading] = useState(false);
    const [newCode, setNewCode] = useState<Partial<Code>>({
        code: generateCode(),
        type: 'student',
        validity: 30,
    });
    const { toast } = useToast();

    const handleAddCode = async () => {
        setIsLoading(true);
        // Simulate network delay
        await new Promise(res => setTimeout(res, 500));
        const result = db.addCode(newCode);
        if (result.error) {
            toast({ title: 'خطأ', description: 'لم يتم إضافة الكود.', variant: 'destructive' });
        } else {
            toast({ title: 'نجاح', description: 'تم إضافة الكود بنجاح.', className: 'bg-green-600 text-white' });
            setOpen(false);
        }
        setIsLoading(false);
    };
    
    return (
        <Dialog open={open} onOpenChange={(isOpen) => {
            setOpen(isOpen);
            if (isOpen) {
                setNewCode({
                    code: generateCode(),
                    type: 'student',
                    validity: 30,
                });
            }
        }}>
            <DialogTrigger asChild>
                <Button variant="outline" size="sm" className="h-9 gap-1 flex-1">
                    <Ticket className="h-3.5 w-3.5" />
                    <span className="sr-only sm:not-sr-only sm:whitespace-nowrap">
                        إضافة كود دعوة
                    </span>
                </Button>
            </DialogTrigger>
            <DialogContent>
                <DialogHeader>
                    <DialogTitle>إضافة كود دعوة جديد</DialogTitle>
                    <DialogDescription>
                        سيتم إنشاء كود جديد يمكن للمستخدمين استخدامه للانضمام.
                    </DialogDescription>
                </DialogHeader>
                <div className="grid gap-4 py-4">
                    <div className="space-y-2">
                        <Label htmlFor="code">الكود</Label>
                        <Input id="code" value={newCode.code} readOnly />
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="type">نوع المستخدم</Label>
                        <Select
                            value={newCode.type}
                            onValueChange={(value) => setNewCode({ ...newCode, type: value as Code['type'] })}
                        >
                            <SelectTrigger>
                                <SelectValue placeholder="اختر النوع" />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="student">طالب</SelectItem>
                                <SelectItem value="teacher">معلم</SelectItem>
                                <SelectItem value="admin">أدمن</SelectItem>
                            </SelectContent>
                        </Select>
                    </div>
                     <div className="space-y-2">
                        <Label htmlFor="validity">الصلاحية (بالأيام)</Label>
                        <Input
                            id="validity"
                            type="number"
                            value={newCode.validity}
                            onChange={(e) => setNewCode({ ...newCode, validity: parseInt(e.target.value, 10) })}
                        />
                    </div>
                </div>
                <DialogFooter>
                    <Button variant="outline" onClick={() => setOpen(false)}>إلغاء</Button>
                    <Button onClick={handleAddCode} disabled={isLoading}>
                        {isLoading && <Loader2 className="ml-2 h-4 w-4 animate-spin" />}
                        إضافة
                    </Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    );
}


const UserTable = ({ users }: { users: User[] }) => (
    <div className="overflow-hidden">
        <div className="overflow-x-auto">
            <Table>
                <TableHeader>
                    <TableRow>
                        <TableHead className="w-[80px]">الصورة</TableHead>
                        <TableHead>الاسم</TableHead>
                        <TableHead className="hidden sm:table-cell">النوع</TableHead>
                        <TableHead>الحالة</TableHead>
                        <TableHead className="hidden md:table-cell">البريد الإلكتروني</TableHead>
                        <TableHead className="hidden lg:table-cell">تاريخ التسجيل</TableHead>
                        <TableHead><span className="sr-only">الإجراءات</span></TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {users.map((user) => (
                        <TableRow key={user.id}>
                            <TableCell>
                                <Avatar className="w-10 h-10 border">
                                    <AvatarImage src={user.avatar_url} alt={user.name} data-ai-hint="user avatar" />
                                    <AvatarFallback>{user.name.charAt(0)}</AvatarFallback>
                                </Avatar>
                            </TableCell>
                            <TableCell className="font-medium">{user.name}</TableCell>
                            <TableCell className="hidden sm:table-cell">{userTypeMap[user.type as keyof typeof userTypeMap]}</TableCell>
                            <TableCell>
                                <Badge variant="secondary" className={`status-badge ${statusMap[user.status as keyof typeof statusMap].className}`}>
                                    {statusMap[user.status as keyof typeof statusMap].text}
                                </Badge>
                            </TableCell>
                            <TableCell className="hidden md:table-cell">{user.email}</TableCell>
                            <TableCell className="hidden lg:table-cell">{new Date(user.created_at).toLocaleDateString('ar-EG')}</TableCell>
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
                                        <DropdownMenuItem>عرض</DropdownMenuItem>
                                        <DropdownMenuItem>تعديل</DropdownMenuItem>
                                        <DropdownMenuItem>تعطيل</DropdownMenuItem>
                                        <DropdownMenuItem className="text-red-600">حذف</DropdownMenuItem>
                                    </DropdownMenuContent>
                                </DropdownMenu>
                            </TableCell>
                        </TableRow>
                    ))}
                </TableBody>
            </Table>
        </div>
    </div>
);

export default function UsersPage() {
    const [activeTab, setActiveTab] = useState('all');
    const [searchTerm, setSearchTerm] = useState('');

    const filteredUsers = allUsers.filter(user => {
        const byType = 
            activeTab === 'all' ||
            (activeTab === 'students' && user.type === 'student') ||
            (activeTab === 'teachers' && user.type === 'teacher');

        const bySearch = user.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                         user.email.toLowerCase().includes(searchTerm.toLowerCase());

        return byType && bySearch;
    });

    return (
        <div className="space-y-4">
             <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
                <div className="relative w-full sm:flex-1">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Input 
                        placeholder="ابحث بالاسم أو البريد الإلكتروني..." 
                        className="pl-10 w-full" 
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />
                </div>
                <div className="flex items-center gap-2 w-full sm:w-auto">
                    <AddCodeDialog />
                    <Button size="sm" className="h-9 gap-1 flex-1">
                        <PlusCircle className="h-3.5 w-3.5" />
                        <span className="sr-only sm:not-sr-only sm:whitespace-nowrap">
                        إضافة مستخدم
                        </span>
                    </Button>
                </div>
            </div>

            <Tabs value={activeTab} onValueChange={setActiveTab}>
                <TabsList className="hidden sm:grid w-full grid-cols-3">
                    <TabsTrigger value="all">الكل</TabsTrigger>
                    <TabsTrigger value="students">الطلاب</TabsTrigger>
                    <TabsTrigger value="teachers">المعلمين</TabsTrigger>
                </TabsList>
                <Card className="mt-4">
                    <CardContent className="p-0">
                        <TabsContent value="all" className="m-0"><UserTable users={filteredUsers} /></TabsContent>
                        <TabsContent value="students" className="m-0"><UserTable users={filteredUsers} /></TabsContent>
                        <TabsContent value="teachers" className="m-0"><UserTable users={filteredUsers} /></TabsContent>
                    </CardContent>
                </Card>
            </Tabs>
        </div>
    );
}
