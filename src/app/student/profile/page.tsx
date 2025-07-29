
'use client';

import { useState, useEffect } from 'react';
import { Card, CardHeader, CardTitle, CardContent, CardDescription, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar';
import { Camera, Loader2 } from 'lucide-react';
import { Separator } from '@/components/ui/separator';
import { useToast } from '@/hooks/use-toast';
import { db, User } from '@/lib/data';
import Loading from '@/app/loading';

export default function StudentProfilePage() {
    const { toast } = useToast();
    const [studentData, setStudentData] = useState<User | null>(null);
    const [avatarPreview, setAvatarPreview] = useState<string | null>(null);
    const [isLoading, setIsLoading] = useState(false);

    useEffect(() => {
        const fetchUser = async () => {
            const currentUser = await db.getCurrentUser();
            if (currentUser && currentUser.type === 'student') {
                setStudentData(currentUser);
                setAvatarPreview(currentUser.avatar_url);
            }
        };
        fetchUser();
    }, []);

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (!studentData) return;
        const { id, value } = e.target;
        setStudentData(prev => prev ? { ...prev, [id]: value } : null);
    };

    const handleAvatarChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (!studentData) return;
        const file = e.target.files?.[0];
        if (file) {
            const reader = new FileReader();
            reader.onloadend = () => {
                const newAvatarUrl = reader.result as string;
                setAvatarPreview(newAvatarUrl);
                // Note: a real app would upload this file to storage and get a URL
                setStudentData(prev => prev ? { ...prev, avatar_url: newAvatarUrl } : null);
            };
            reader.readAsDataURL(file);
        }
    };
    
    const handleSaveChanges = async () => {
        if (studentData) {
            setIsLoading(true);
            await db.updateUser({
                id: studentData.id,
                name: studentData.name,
                phone: studentData.phone,
                avatar_url: avatarPreview || studentData.avatar_url,
            });
            // Update email separately as it's a sensitive action
            if (studentData.email !== (await db.getCurrentUser())?.email) {
                 await db.updateAuthUser({ email: studentData.email });
            }
            toast({
                title: "تم حفظ التغييرات بنجاح!",
                className: "bg-green-600 border-green-600 text-white",
            });
            setIsLoading(false);
        }
    };

    if (!studentData) {
        return <Loading />;
    }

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
                                <AvatarImage src={avatarPreview || ''} data-ai-hint="student avatar" />
                                <AvatarFallback>{studentData.name.charAt(0)}</AvatarFallback>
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
                            <h3 className="text-lg font-semibold">{studentData.name}</h3>
                            <p className="text-sm text-muted-foreground">{studentData.email}</p>
                        </div>
                    </div>
                    <Separator />
                     <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="space-y-2">
                            <Label htmlFor="name">الاسم الكامل</Label>
                            <Input id="name" value={studentData.name} onChange={handleInputChange} />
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
                    <Button onClick={handleSaveChanges} disabled={isLoading}>
                         {isLoading && <Loader2 className="ml-2 h-4 w-4 animate-spin" />}
                        حفظ التغييرات
                    </Button>
                </CardFooter>
            </Card>
        </div>
    );
}
