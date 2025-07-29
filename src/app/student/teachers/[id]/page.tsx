
'use client';

import { useState, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { db, Teacher } from '@/lib/data';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ArrowRight, Check, Star, Plus, Loader2 } from 'lucide-react';
import Loading from '@/app/loading';
import { useToast } from '@/hooks/use-toast';

export default function TeacherProfilePage() {
    const router = useRouter();
    const params = useParams();
    const teacherId = params.id as string;
    
    const [teacher, setTeacher] = useState<Teacher | undefined | null>(null);
    const [isFollowing, setIsFollowing] = useState(false);
    const [isFollowLoading, setIsFollowLoading] = useState(false);
    const { toast } = useToast();

    useEffect(() => {
        if (!teacherId) return;
        const fetchTeacher = async () => {
            const fetchedTeacher = await db.getTeacherById(teacherId);
            setTeacher(fetchedTeacher);
            if (fetchedTeacher) {
                setIsFollowing(fetchedTeacher.isFollowing);
            }
        }
        fetchTeacher();
    }, [teacherId]);


    const handleFollowToggle = async () => {
        setIsFollowLoading(true);
        // In a real app, this would be an API call to follow/unfollow
        await new Promise(res => setTimeout(res, 500));
        setIsFollowing(!isFollowing);
        toast({
            title: isFollowing ? 'تم إلغاء المتابعة' : 'تمت المتابعة بنجاح!',
            className: isFollowing ? '' : 'bg-green-600 text-white',
        });
        setIsFollowLoading(false);
    };

    if (teacher === null) {
        return <Loading />
    }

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
                 
                 {isFollowing ? (
                     <Button 
                        variant="secondary" 
                        className="w-40"
                        onClick={handleFollowToggle}
                        disabled={isFollowLoading}
                    >
                        {isFollowLoading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Check className="ml-2 h-4 w-4" />}
                        تتابعه
                    </Button>
                 ) : (
                    <Button variant="default" className="w-40" onClick={handleFollowToggle} disabled={isFollowLoading}>
                        {isFollowLoading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Plus className="ml-2 h-4 w-4" />}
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
