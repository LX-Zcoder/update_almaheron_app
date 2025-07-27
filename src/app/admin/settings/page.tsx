
'use client';

import { Card, CardHeader, CardTitle, CardContent, CardDescription, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar';
import { Camera, Palette, Bell, Lock } from 'lucide-react';
import { Separator } from '@/components/ui/separator';

export default function AdminSettingsPage() {
    return (
        <div className="space-y-6 max-w-4xl mx-auto">
            <Card>
                <CardHeader>
                    <CardTitle>الملف الشخصي للمدير</CardTitle>
                    <CardDescription>تحديث بيانات حساب المدير.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                    <div className="flex items-center gap-4">
                         <div className="relative">
                            <Avatar className="h-20 w-20">
                                <AvatarImage src="https://placehold.co/100x100.png" data-ai-hint="admin avatar" />
                                <AvatarFallback>أ</AvatarFallback>
                            </Avatar>
                             <Button size="icon" className="absolute -bottom-2 -right-2 h-8 w-8 rounded-full">
                                <Camera className="h-4 w-4" />
                                <span className="sr-only">تغيير الصورة</span>
                            </Button>
                        </div>
                         <div className="flex-1">
                            <h3 className="text-lg font-semibold">الأدمن الرئيسي</h3>
                            <p className="text-sm text-muted-foreground">admin@example.com</p>
                        </div>
                    </div>
                    <Separator />
                     <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="space-y-2">
                            <Label htmlFor="fullName">الاسم الكامل</Label>
                            <Input id="fullName" defaultValue="الأدمن الرئيسي" />
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="email">البريد الإلكتروني</Label>
                            <Input id="email" type="email" defaultValue="admin@example.com" />
                        </div>
                    </div>
                </CardContent>
                <CardFooter className="border-t px-6 py-4">
                    <Button>حفظ التغييرات</Button>
                </CardFooter>
            </Card>

            <Card>
                <CardHeader>
                    <CardTitle>إعدادات التطبيق العامة</CardTitle>
                     <CardDescription>إدارة الإعدادات التي تؤثر على جميع المستخدمين.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                    <div className="flex items-center justify-between rounded-lg border p-4">
                        <div className="flex items-center gap-3">
                            <Palette className="h-6 w-6 text-primary" />
                            <div>
                                <Label>تخصيص المظهر</Label>
                                <p className="text-sm text-muted-foreground">
                                    تغيير الألوان الرئيسية للتطبيق.
                                </p>
                            </div>
                        </div>
                        <Button variant="outline">تخصيص</Button>
                    </div>
                     <div className="flex items-center justify-between rounded-lg border p-4">
                        <div className="flex items-center gap-3">
                            <Bell className="h-6 w-6 text-primary" />
                            <div>
                                <Label>إشعارات النظام</Label>
                                <p className="text-sm text-muted-foreground">
                                    إرسال إشعارات لجميع المستخدمين.
                                </p>
                            </div>
                        </div>
                        <Button variant="outline">إرسال إشعار</Button>
                    </div>
                </CardContent>
            </Card>
            
            <Card>
                <CardHeader>
                    <CardTitle>الأمان</CardTitle>
                    <CardDescription>إدارة أمان حسابك.</CardDescription>
                </CardHeader>
                <CardContent className="grid gap-4">
                    <div className="flex items-center justify-between rounded-lg border p-4">
                        <div className="flex items-center gap-3">
                            <Lock className="h-6 w-6 text-primary" />
                            <div>
                                <Label>كلمة المرور</Label>
                                <p className="text-sm text-muted-foreground">
                                    تغيير كلمة المرور الخاصة بحساب المدير.
                                </p>
                            </div>
                        </div>
                        <Button variant="outline">تغيير</Button>
                    </div>
                </CardContent>
            </Card>
        </div>
    );
}
