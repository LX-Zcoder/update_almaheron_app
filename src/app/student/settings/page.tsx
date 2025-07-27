
'use client';

import { Card, CardHeader, CardTitle, CardContent, CardDescription, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar';
import { Camera } from 'lucide-react';
import { Separator } from '@/components/ui/separator';

export default function StudentSettingsPage() {
    return (
        <div className="space-y-6 max-w-3xl mx-auto">
            <Card>
                <CardHeader>
                    <CardTitle>المعلومات الشخصية</CardTitle>
                    <CardDescription>قم بتحديث صورتك وبياناتك الشخصية هنا.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                    <div className="flex items-center gap-4">
                         <div className="relative">
                            <Avatar className="h-20 w-20">
                                <AvatarImage src="https://placehold.co/100x100.png" data-ai-hint="student avatar" />
                                <AvatarFallback>أم</AvatarFallback>
                            </Avatar>
                             <Button size="icon" className="absolute -bottom-2 -right-2 h-8 w-8 rounded-full">
                                <Camera className="h-4 w-4" />
                            </Button>
                        </div>
                         <div className="flex-1">
                            <h3 className="text-lg font-semibold">أحمد محمود</h3>
                            <p className="text-sm text-muted-foreground">ahmad.mahmoud@example.com</p>
                        </div>
                    </div>
                    <Separator />
                     <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="space-y-2">
                            <Label htmlFor="fullName">الاسم الكامل</Label>
                            <Input id="fullName" defaultValue="أحمد محمود" />
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="email">البريد الإلكتروني</Label>
                            <Input id="email" type="email" defaultValue="ahmad.mahmoud@example.com" />
                        </div>
                         <div className="space-y-2">
                            <Label htmlFor="phone">رقم الهاتف</Label>
                            <Input id="phone" type="tel" defaultValue="01012345678" />
                        </div>
                    </div>
                </CardContent>
                <CardFooter className="border-t px-6 py-4">
                    <Button>حفظ التغييرات</Button>
                </CardFooter>
            </Card>

            <Card>
                <CardHeader>
                    <CardTitle>إعدادات التطبيق</CardTitle>
                     <CardDescription>خصص تجربة استخدامك للتطبيق.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                    <div className="flex flex-row-reverse items-center justify-between rounded-lg border p-4">
                        <div>
                            <Label htmlFor="dark-mode" className="text-right block">الوضع الليلي</Label>
                            <p className="text-sm text-muted-foreground">
                                قم بتفعيل الوضع الليلي لراحة عينيك.
                            </p>
                        </div>
                        <Switch id="dark-mode" />
                    </div>
                     <div className="flex flex-row-reverse items-center justify-between rounded-lg border p-4">
                        <div>
                            <Label htmlFor="notifications" className="text-right block">الإشعارات</Label>
                            <p className="text-sm text-muted-foreground">
                                استقبل إشعارات بالحلقات الجديدة والرسائل الهامة.
                            </p>
                        </div>
                        <Switch id="notifications" defaultChecked />
                    </div>
                </CardContent>
            </Card>
            
            <Card>
                <CardHeader>
                    <CardTitle>الحساب</CardTitle>
                    <CardDescription>إدارة أمان حسابك.</CardDescription>
                </CardHeader>
                <CardContent className="grid gap-4">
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
