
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
import { db, storage } from '@/lib/firebase';
import { User } from '@/lib/types';
import Loading from '@/app/loading';
import { useUserData } from '@/hooks/useUser';
import { doc, updateDoc } from 'firebase/firestore';
import { ref, uploadString, getDownloadURL } from 'firebase/storage';

export default function StudentProfilePage() {
    const { userData, loading: userLoading } = useUserData();
    const { toast } = useToast();
    
    const [studentData, setStudentData] = useState<User | null>(null);
    const [avatarFile, setAvatarFile] = useState<File | null>(null);
    const [avatarPreview, setAvatarPreview] = useState<string | null>(null);
    const [isLoading, setIsLoading] = useState(false);

    useEffect(() => {
        if (userData) {
            setStudentData(userData);
            setAvatarPreview(userData.avatarUrl);
        }
    }, [userData]);

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (!studentData) return;
        const { id, value } = e.target;
        setStudentData(prev => prev ? { ...prev, [id]: value } : null);
    };

    const handleAvatarChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            setAvatarFile(file);
            const reader = new FileReader();
            reader.onloadend = () => {
                setAvatarPreview(reader.result as string);
            };
            reader.readAsDataURL(file);
        }
    };
    
    const handleSaveChanges = async () => {
        if (!studentData || !userData) return;

        setIsLoading(true);
        try {
            let newAvatarUrl = userData.avatarUrl;
            if (avatarFile && avatarPreview) {
                const storageRef = ref(storage, `avatars/${userData.uid}/profile.jpg`);
                await uploadString(storageRef, avatarPreview, 'data_url');
                newAvatarUrl = await getDownloadURL(storageRef);
            }

            const userRef = doc(db, 'users', userData.uid);
            await updateDoc(userRef, {
                name: studentData.name,
                phone: studentData.phone,
                avatarUrl: newAvatarUrl,
            });

            toast({
                title: "تم حفظ التغييرات بنجاح!",
                className: "bg-green-600 border-green-600 text-white",
            });
        } catch (error) {
            console.error("Error saving profile: ", error);
            toast({ title: "خطأ", description: "لم نتمكن من حفظ التغييرات", variant: "destructive" });
        } finally {
            setIsLoading(false);
            setAvatarFile(null);
        }
    };

    if (userLoading || !studentData) {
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
                            <Input id="email" type="email" value={studentData.email} disabled />
                             <p className="text-xs text-muted-foreground">لا يمكن تغيير البريد الإلكتروني.</p>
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
