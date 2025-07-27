
'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Search, Plus, Check, X } from 'lucide-react';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { db, Teacher } from '@/lib/data';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog"

export default function TeachersPage() {
    const [teacherList, setTeacherList] = useState(db.getTeachers());
    const [searchTerm, setSearchTerm] = useState('');
    const [selectedTeacher, setSelectedTeacher] = useState<Teacher | null>(null);
    const [isUnfollowHover, setIsUnfollowHover] = useState<number | null>(null);

    const handleFollow = (id: number) => {
        setTeacherList(prev => 
            prev.map(teacher => 
                teacher.id === id ? { ...teacher, isFollowing: true } : teacher
            )
        );
    };

    const handleConfirmUnfollow = () => {
        if (!selectedTeacher) return;
        setTeacherList(prev => 
            prev.map(teacher => 
                teacher.id === selectedTeacher.id ? { ...teacher, isFollowing: false } : teacher
            )
        );
        setSelectedTeacher(null);
    };

    const filteredTeachers = teacherList.filter(teacher => 
        teacher.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        teacher.specialty.toLowerCase().includes(searchTerm.toLowerCase())
    );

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

            <AlertDialog open={!!selectedTeacher} onOpenChange={() => setSelectedTeacher(null)}>
                <Card>
                    <CardContent className="p-0">
                        <div className="space-y-0">
                            {filteredTeachers.map((teacher, index) => (
                                <div key={teacher.id}>
                                    <div className="flex items-center gap-4 p-3">
                                        <Link href={`/student/teachers/${teacher.id}`} className="flex-1 flex items-center gap-4">
                                            <Avatar className="h-12 w-12">
                                                <AvatarImage src={teacher.avatar} alt={teacher.name} data-ai-hint="teacher avatar" />
                                                <AvatarFallback className="text-xl">{teacher.name.charAt(0)}</AvatarFallback>
                                            </Avatar>
                                            <div>
                                                <h3 className="font-semibold">{teacher.name}</h3>
                                                <p className="text-sm text-muted-foreground">{teacher.specialty}</p>
                                            </div>
                                        </Link>
                                        
                                        {teacher.isFollowing ? (
                                             <Button 
                                                variant="secondary" 
                                                size="sm"
                                                onClick={(e) => {
                                                    e.preventDefault();
                                                    setSelectedTeacher(teacher);
                                                }}
                                                onMouseEnter={() => setIsUnfollowHover(teacher.id)}
                                                onMouseLeave={() => setIsUnfollowHover(null)}
                                                className="w-[100px] bg-primary/10 text-primary hover:bg-red-100 hover:text-red-600 dark:hover:bg-red-900/50 dark:hover:text-red-500"
                                            >
                                                {isUnfollowHover === teacher.id ? <X className="ml-2 h-4 w-4" /> : <Check className="ml-2 h-4 w-4" />}
                                                {isUnfollowHover === teacher.id ? 'إلغاء' : 'تتابعه'}
                                            </Button>
                                        ) : (
                                            <Button 
                                                variant="outline" 
                                                size="sm"
                                                onClick={(e) => {
                                                    e.preventDefault();
                                                    handleFollow(teacher.id)
                                                }}
                                                className="w-[100px]"
                                            >
                                                <Plus className="ml-2 h-4 w-4" />
                                                متابعة
                                            </Button>
                                        )}
                                    </div>
                                    {index < filteredTeachers.length - 1 && <Separator />}
                                </div>
                            ))}
                        </div>
                    </CardContent>
                </Card>

                 <AlertDialogContent>
                    <AlertDialogHeader>
                    <AlertDialogTitle>إلغاء المتابعة</AlertDialogTitle>
                    <AlertDialogDescription>
                        هل أنت متأكد من رغبتك في إلغاء متابعة {selectedTeacher?.name}؟
                    </AlertDialogDescription>
                    </AlertDialogHeader>
                    <AlertDialogFooter>
                    <AlertDialogCancel>تراجع</AlertDialogCancel>
                    <AlertDialogAction onClick={handleConfirmUnfollow} className="bg-destructive text-destructive-foreground hover:bg-destructive/90">
                        تأكيد
                    </AlertDialogAction>
                    </AlertDialogFooter>
                </AlertDialogContent>
            </AlertDialog>
        </div>
    )
}
