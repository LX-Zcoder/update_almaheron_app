
'use client';

import { useState } from 'react';
import { Card, CardHeader, CardTitle, CardContent, CardDescription, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar';
import { Camera } from 'lucide-react';
import { Separator } from '@/components/ui/separator';
import { useToast } from '@/hooks/use-toast';

const initialStudentData = {
    fullName: "أحمد محمود",
    email: "ahmad.mahmoud@example.com",
    phone: "01012345678",
    avatar: "https://placehold.co/100x100.png",
};


export default function StudentProfilePage() {
    const { toast } = useToast();
    const [studentData, setStudentData] = useState(initialStudentData);
    const [avatarPreview, setAvatarPreview] = useState(studentData.avatar);

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { id, value } = e.target;
        setStudentData(prev => ({ ...prev, [id]: value }));
    };

    const handleAvatarChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            const reader = new FileReader();
            reader.onloadend = () => {
                setAvatarPreview(reader.result as string);
                // In a real app, you would upload this file and get a URL
                setStudentData(prev => ({ ...prev, avatar: reader.result as string }));
            };
            reader.readAsDataURL(file);
        }
    };
    
    const handleSaveChanges = () => {
        // In a real app, you'd send this data to your backend API
        console.log("Saving data:", studentData);
        toast({
            title: "تم حفظ التغييرات بنجاح!",
            className: "bg-green-600 border-green-600 text-white",
        });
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
                            <h3 className="text-lg font-semibold">{studentData.fullName}</h3>
                            <p className="text-sm text-muted-foreground">{studentData.email}</p>
                        </div>
                    </div>
                    <Separator />
                     <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="space-y-2">
                            <Label htmlFor="fullName">الاسم الكامل</Label>
                            <Input id="fullName" value={studentData.fullName} onChange={handleInputChange} />
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="email">البريد الإلكتروني</Label>
                            <Input id="email" type="email" value={studentData.email} onChange={handleInputChange} />
                        </div>
                         <div className="space-y-2">
                            <Label htmlFor="phone">رقم الهاتف</Label>
                            <Input id="phone" type="tel" value={studentData.phone} onChange={handleInputChange} />
                        </div>
                    </div>
                </CardContent>
                <CardFooter className="border-t px-6 py-4">
                    <Button onClick={handleSaveChanges}>حفظ التغييرات</Button>
                </CardFooter>
            </Card>
        </div>
    );
}
