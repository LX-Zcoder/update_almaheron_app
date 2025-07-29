
'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Search } from 'lucide-react';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { db, Teacher } from '@/lib/data';
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs';
import { Skeleton } from '@/components/ui/skeleton';

const TeacherList = ({ teachers, isLoading }: { teachers: Teacher[], isLoading: boolean }) => {
    if (isLoading) {
        return (
            <div className="space-y-4 p-4">
                <Skeleton className="h-16 w-full" />
                <Skeleton className="h-16 w-full" />
                <Skeleton className="h-16 w-full" />
            </div>
        )
    }

    if (teachers.length === 0) {
        return <p className="text-center text-muted-foreground py-8">لا يوجد معلمون لعرضهم.</p>;
    }

    return (
        <div className="space-y-0">
            {teachers.map((teacher, index) => (
                <Link key={teacher.id} href={`/student/teachers/${teacher.id}`} className="block">
                     <div>
                        <div className="flex items-center justify-between gap-4 p-3 hover:bg-muted/50 transition-colors">
                            <div className="flex flex-1 items-center gap-4 justify-end">
                                <div className="text-right">
                                    <h3 className="font-semibold">{teacher.name}</h3>
                                    <p className="text-sm text-muted-foreground">{teacher.specialty}</p>
                                </div>
                                <Avatar className="h-12 w-12">
                                    <AvatarImage src={teacher.avatar} alt={teacher.name} data-ai-hint="teacher avatar" />
                                    <AvatarFallback className="text-xl">{teacher.name.charAt(0)}</AvatarFallback>
                                </Avatar>
                            </div>
                        </div>
                        {index < teachers.length - 1 && <Separator />}
                    </div>
                </Link>
            ))}
        </div>
    );
};

export default function TeachersPage() {
    const [teacherList, setTeacherList] = useState<Teacher[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState('');
    const [activeTab, setActiveTab] = useState('all');

    useEffect(() => {
        const fetchTeachers = async () => {
            setIsLoading(true);
            const teachers = await db.getTeachers();
            setTeacherList(teachers);
            setIsLoading(false);
        };
        fetchTeachers();
    }, []);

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
                    <TabsTrigger value="not-following">غير المتابعين</TabsTrigger>
                </TabsList>
                <Card className="mt-4">
                    <CardContent className="p-0">
                         <TeacherList teachers={filteredTeachers} isLoading={isLoading} />
                    </CardContent>
                </Card>
            </Tabs>
        </div>
    )
}
