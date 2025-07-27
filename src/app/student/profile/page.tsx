
'use client';

import { useState } from 'react';
import { Card, CardHeader, CardTitle, CardContent, CardDescription, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar';
import { Camera } from 'lucide-react';
import { Separator } from '@/components/ui/separator';

const studentData = {
    fullName: "أحمد محمود",
    email: "ahmad.mahmoud@example.com",
    phone: "01012345678",
    avatar: "https://placehold.co/100x100.png",
};


export default function StudentProfilePage() {
    const [avatarPreview, setAvatarPreview] = useState(studentData.avatar);

    const handleAvatarChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            const reader = new FileReader();
            reader.onloadend = () => {
                setAvatarPreview(reader.result as string);
            };
            reader.readAsDataURL(file);
        }
    };

    return (
        <div className="space-y-6">
            <Card>
                <CardHeader>
                    <CardTitle>المعلومات الشخصية</CardTitle>
                    <CardDescription>قم بتحديث صورتك وبياناتك الشخصية هنا.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                    <div className="flex items-center gap-4">
                         <div className="relative">
                            <Avatar className="h-20 w-20">
                                <AvatarImage src={avatarPreview} data-ai-hint="student avatar" />
                                <AvatarFallback>أم</AvatarFallback>
                            </Avatar>
                             <Button asChild size="icon" className="absolute -bottom-2 -right-2 h-8 w-8 rounded-full cursor-pointer">
                                <label htmlFor="avatar-upload">
                                    <Camera className="h-4 w-4" />
                                     <span className="sr-only">تغيير الصورة</span>
                                </label>
                            </Button>
                            <Input id="avatar-upload" type="file" className="hidden" accept="image/*" onChange={handleAvatarChange} />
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
        </div>
    );
}
