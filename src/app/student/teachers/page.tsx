
'use client';

import { useState, useEffect, useCallback } from 'react';
import Link from 'next/link';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Search, Plus, Check, Loader2 } from 'lucide-react';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { db, Teacher, User } from '@/lib/data';
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs';
import { Skeleton } from '@/components/ui/skeleton';
import { useToast } from '@/hooks/use-toast';


const TeacherList = ({ teachers, isLoading, onFollowToggle, studentId, followingInProgress }: { teachers: Teacher[], isLoading: boolean, onFollowToggle: (teacherId: string) => void, studentId: string | null, followingInProgress: string | null }) => {
    if (isLoading) {
        return (
            <div className="space-y-4 p-4">
                <Skeleton className="h-20 w-full" />
                <Skeleton className="h-20 w-full" />
                <Skeleton className="h-20 w-full" />
            </div>
        )
    }

    if (teachers.length === 0) {
        return <p className="text-center text-muted-foreground py-8">لا يوجد معلمون لعرضهم.</p>;
    }
    
    const handleFollowClick = (e: React.MouseEvent, teacherId: string) => {
        e.preventDefault();
        e.stopPropagation();
        onFollowToggle(teacherId);
    }

    return (
        <div className="space-y-0">
            {teachers.map((teacher, index) => (
                <div key={teacher.id}>
                    <div className="flex items-center justify-between gap-4 p-3 hover:bg-muted/50 transition-colors">
                        <Button 
                            variant={teacher.isFollowing ? "secondary" : "default"} 
                            size="sm"
                            onClick={(e) => handleFollowClick(e, teacher.id)}
                            disabled={followingInProgress === teacher.id}
                        >
                            {followingInProgress === teacher.id ? (
                                <Loader2 className="h-4 w-4 animate-spin" />
                            ) : teacher.isFollowing ? (
                                <Check className="ml-1 h-4 w-4" />
                            ) : (
                                <Plus className="ml-1 h-4 w-4" />
                            )}
                            {teacher.isFollowing ? 'تتابعه' : 'متابعة'}
                        </Button>
                        <Link href={`/student/teachers/${teacher.id}`} className="flex flex-1 items-center gap-4 justify-end text-right">
                            <div>
                                <h3 className="font-semibold">{teacher.name}</h3>
                                <p className="text-sm text-muted-foreground">{teacher.specialty}</p>
                            </div>
                            <Avatar className="h-12 w-12">
                                <AvatarImage src={teacher.avatar} alt={teacher.name} data-ai-hint="teacher avatar" />
                                <AvatarFallback className="text-xl">{teacher.name.charAt(0)}</AvatarFallback>
                            </Avatar>
                        </Link>
                    </div>
                    {index < teachers.length - 1 && <Separator />}
                </div>
            ))}
        </div>
    );
};

export default function TeachersPage() {
    const [teacherList, setTeacherList] = useState<Teacher[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState('');
    const [activeTab, setActiveTab] = useState('all');
    const [currentUser, setCurrentUser] = useState<User | null>(null);
    const [followingInProgress, setFollowingInProgress] = useState<string | null>(null);
    const { toast } = useToast();

    const fetchTeachers = useCallback(() => {
        setIsLoading(true);
        const user = db.getCurrentUser();
        if (user && user.type === 'student') {
            setCurrentUser(user);
            const teachers = db.getTeachers(user.id);
            setTeacherList(teachers);
        }
        setIsLoading(false);
    }, []);

    useEffect(() => {
        fetchTeachers();
    }, [fetchTeachers]);
    
    const handleFollowToggle = (teacherId: string) => {
        if (!currentUser) return;
        setFollowingInProgress(teacherId);
        
        setTimeout(() => {
            const isCurrentlyFollowing = teacherList.find(t => t.id === teacherId)?.isFollowing;
            db.toggleFollowTeacher(currentUser.id, teacherId);
            
            toast({
                title: isCurrentlyFollowing ? 'تم إلغاء المتابعة' : 'تمت المتابعة بنجاح!',
            });

            // Re-fetch to get updated follow status
            const updatedTeachers = db.getTeachers(currentUser.id);
            setTeacherList(updatedTeachers);
            setFollowingInProgress(null);
        }, 500);
    };

    const filteredTeachers = teacherList.filter(teacher => {
        const matchesSearch = teacher.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                              teacher.specialty.toLowerCase().includes(searchTerm.toLowerCase());

        const matchesTab = 
            activeTab === 'all' ||
            (activeTab === 'following' && teacher.isFollowing) ||
            (activeTab === 'not-following' && !teacher.isFollowing);

        return matchesSearch && matchesTab;
    });

    return (
        <div className="space-y-4">
            <div className="relative">
                <Search className="absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input 
                    placeholder="ابحث عن معلم بالاسم أو التخصص..." 
                    className="pr-10" 
                    value={searchTerm}
                    onChange={e => setSearchTerm(e.target.value)}
                />
            </div>
             <Tabs value={activeTab} onValueChange={setActiveTab}>
                <TabsList className="grid w-full grid-cols-3">
                    <TabsTrigger value="all">الكل</TabsTrigger>
                    <TabsTrigger value="following">المتابعون</TabsTrigger>
                    <TabsTrigger value="not-following">استكشاف</TabsTrigger>
                </TabsList>
                <Card className="mt-4">
                    <CardContent className="p-0">
                         <TeacherList 
                            teachers={filteredTeachers} 
                            isLoading={isLoading} 
                            onFollowToggle={handleFollowToggle}
                            studentId={currentUser?.id || null}
                            followingInProgress={followingInProgress}
                         />
                    </CardContent>
                </Card>
            </Tabs>
        </div>
    )
}
