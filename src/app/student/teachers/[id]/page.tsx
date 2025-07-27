
'use client';

import { useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { db, Teacher } from '@/lib/data';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ArrowRight, Check, Star, X } from 'lucide-react';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog"

export default function TeacherProfilePage() {
    const router = useRouter();
    const params = useParams();
    const teacherId = params.id ? parseInt(params.id as string) : -1;
    
    // In a real app, you'd fetch this from your DB and also manage follow state there.
    const [teacher, setTeacher] = useState<Teacher | undefined>(db.getTeacherById(teacherId));
    const [isHovering, setIsHovering] = useState(false);

    const handleFollowToggle = () => {
        setTeacher(prev => prev ? { ...prev, isFollowing: !prev.isFollowing } : undefined);
    };

    if (!teacher) {
        return <div className="text-center py-10">لم يتم العثور على المعلم.</div>;
    }

    return (
        <div className="space-y-6 pb-10">
            <div className="flex justify-start">
                 <Button variant="ghost" onClick={() => router.back()}>
                    <ArrowRight className="ml-2 h-4 w-4" />
                    العودة للمعلمين
                </Button>
            </div>
            
            <div className="flex flex-col items-center text-center space-y-4">
                <Avatar className="w-32 h-32 border-4 border-primary shadow-lg">
                    <AvatarImage src={teacher.avatar} alt={teacher.name} data-ai-hint="teacher avatar" />
                    <AvatarFallback className="text-5xl">{teacher.name.charAt(0)}</AvatarFallback>
                </Avatar>
                <div>
                    <h1 className="text-3xl font-bold">{teacher.name}</h1>
                    <p className="text-lg text-muted-foreground">{teacher.specialty}</p>
                </div>
                 
                 {teacher.isFollowing ? (
                     <AlertDialog>
                        <AlertDialogTrigger asChild>
                             <Button 
                                variant="secondary" 
                                className="w-40 bg-primary/10 text-primary hover:bg-red-100 hover:text-red-600 dark:hover:bg-red-900/50 dark:hover:text-red-500"
                                onMouseEnter={() => setIsHovering(true)}
                                onMouseLeave={() => setIsHovering(false)}
                            >
                                {isHovering ? <X className="ml-2 h-4 w-4" /> : <Check className="ml-2 h-4 w-4" />}
                                {isHovering ? 'إلغاء المتابعة' : 'تتابعه'}
                            </Button>
                        </AlertDialogTrigger>
                        <AlertDialogContent>
                            <AlertDialogHeader>
                            <AlertDialogTitle>إلغاء المتابعة</AlertDialogTitle>
                            <AlertDialogDescription>
                                هل أنت متأكد من رغبتك في إلغاء متابعة {teacher.name}؟
                            </AlertDialogDescription>
                            </AlertDialogHeader>
                            <AlertDialogFooter>
                            <AlertDialogCancel>تراجع</AlertDialogCancel>
                            <AlertDialogAction onClick={handleFollowToggle} className="bg-destructive text-destructive-foreground hover:bg-destructive/90">
                                تأكيد
                            </AlertDialogAction>
                            </AlertDialogFooter>
                        </AlertDialogContent>
                    </AlertDialog>
                 ) : (
                    <Button variant="default" className="w-40" onClick={handleFollowToggle}>
                        متابعة
                    </Button>
                 )}

            </div>

            <Card>
                <CardHeader>
                    <CardTitle>نبذة عن المعلم</CardTitle>
                </CardHeader>
                <CardContent>
                    <p className="text-muted-foreground leading-relaxed">
                        {teacher.description}
                    </p>
                </CardContent>
            </Card>

            <Card>
                <CardHeader>
                    <CardTitle>أبرز الإنجازات</CardTitle>
                </CardHeader>
                <CardContent>
                    <ul className="space-y-3">
                        {teacher.achievements.map((achievement, index) => (
                            <li key={index} className="flex items-start gap-3">
                                <Star className="h-5 w-5 text-yellow-500 mt-1 flex-shrink-0" />
                                <span className="text-muted-foreground">{achievement}</span>
                            </li>
                        ))}
                    </ul>
                </CardContent>
            </Card>
        </div>
    );
}
