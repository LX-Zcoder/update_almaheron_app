
'use client';

import { Card, CardHeader, CardTitle, CardContent, CardDescription, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Camera, CheckCircle, Clock } from 'lucide-react';
import { Separator } from '@/components/ui/separator';

export default function TeacherProfilePage() {
    const descriptionStatus = 'approved' as 'approved' | 'pending' | 'rejected';
    
    const statusMap = {
        approved: { text: 'معتمد', icon: CheckCircle, className: 'text-green-600 bg-green-50 border-green-200' },
        pending: { text: 'في انتظار الموافقة', icon: Clock, className: 'text-yellow-600 bg-yellow-50 border-yellow-200' },
        rejected: { text: 'مرفوض', icon: Clock, className: 'text-red-600 bg-red-50 border-red-200' },
    }
    const statusInfo = statusMap[descriptionStatus];

    return (
        <div className="space-y-6 max-w-4xl mx-auto">
             <Card>
                <CardHeader>
                    <CardTitle>الملف الشخصي</CardTitle>
                    <CardDescription>قم بتحديث صورتك وبياناتك الشخصية والوصف المهني هنا.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                    <div className="flex flex-col md:flex-row items-center gap-6">
                         <div className="relative">
                            <Avatar className="h-24 w-24">
                                <AvatarImage src="https://placehold.co/100x100.png" data-ai-hint="teacher avatar" />
                                <AvatarFallback className="text-3xl">ف</AvatarFallback>
                            </Avatar>
                             <Button size="icon" className="absolute -bottom-2 -right-2 h-8 w-8 rounded-full">
                                <Camera className="h-4 w-4" />
                                <span className="sr-only">Change profile picture</span>
                            </Button>
                        </div>
                         <div className="flex-1 w-full">
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                <div className="space-y-2">
                                    <Label htmlFor="fullName">الاسم الكامل</Label>
                                    <Input id="fullName" defaultValue="المعلمة فاطمة" />
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="email">البريد الإلكتروني</Label>
                                    <Input id="email" type="email" defaultValue="fatima.zahraa@example.com" />
                                </div>
                                 <div className="space-y-2 sm:col-span-2">
                                    <Label htmlFor="phone">رقم الهاتف</Label>
                                    <Input id="phone" type="tel" defaultValue="01123456789" />
                                </div>
                            </div>
                        </div>
                    </div>
                     <Separator />
                     <div>
                        <Label htmlFor="description" className="text-base font-medium">الوصف المهني</Label>
                        <div className="flex items-center gap-2 text-sm mt-1 mb-2">
                            <span>الحالة:</span>
                             <Badge variant="outline" className={`gap-1 ${statusInfo.className}`}>
                               <statusInfo.icon className="h-3 w-3" />
                               {statusInfo.text}
                            </Badge>
                        </div>
                        <Textarea 
                            id="description" 
                            placeholder="اكتب وصفاً عن تخصصك وخبرتك..." 
                            rows={6}
                            defaultValue="خبيرة في تعليم القرآن الكريم وتجويده للأطفال والكبار، حاصلة على إجازة في القراءات العشر."
                        />
                     </div>
                </CardContent>
                <CardFooter className="border-t px-6 py-4 flex justify-between items-center">
                    <Button>حفظ التغييرات</Button>
                    <Button variant="secondary">طلب تحديث الوصف</Button>
                </CardFooter>
            </Card>

            <Card>
                <CardHeader>
                    <CardTitle>الحساب</CardTitle>
                    <CardDescription>إدارة أمان حسابك.</CardDescription>
                </CardHeader>
                <CardContent className="grid gap-4 sm:grid-cols-2">
                    <Button variant="outline">تغيير كلمة المرور</Button>
                    <Button variant="ghost">تسجيل الخروج</Button>
                </CardContent>
                 <CardFooter className="border-t px-6 py-4">
                    <Button variant="destructive">حذف الحساب</Button>
                </CardFooter>
            </Card>
        </div>
    );
}
