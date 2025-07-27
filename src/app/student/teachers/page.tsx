
'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Search, Plus, Check } from 'lucide-react';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { db, Teacher } from '@/lib/data';
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs';

const TeacherList = ({ teachers, onFollowToggle }: { teachers: Teacher[], onFollowToggle: (id: number) => void }) => {
    if (teachers.length === 0) {
        return <p className="text-center text-muted-foreground py-8">لا يوجد معلمون لعرضهم.</p>;
    }

    return (
        <div className="space-y-0">
            {teachers.map((teacher, index) => (
                <div key={teacher.id}>
                    <div className="flex items-center gap-4 p-3">
                         <div className="flex-1">
                             <Link href={`/student/teachers/${teacher.id}`} className="flex items-center gap-4 text-right justify-end">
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
                        {teacher.isFollowing ? (
                                <Button 
                                variant="secondary" 
                                size="sm"
                                onClick={() => onFollowToggle(teacher.id)}
                                className="w-[100px]"
                            >
                                <Check className="ml-2 h-4 w-4" />
                                تتابعه
                            </Button>
                        ) : (
                            <Button 
                                variant="outline" 
                                size="sm"
                                onClick={() => onFollowToggle(teacher.id)}
                                className="w-[100px]"
                            >
                                <Plus className="ml-2 h-4 w-4" />
                                متابعة
                            </Button>
                        )}
                    </div>
                    {index < teachers.length - 1 && <Separator />}
                </div>
            ))}
        </div>
    );
};

export default function TeachersPage() {
    const [teacherList, setTeacherList] = useState(db.getTeachers());
    const [searchTerm, setSearchTerm] = useState('');
    const [activeTab, setActiveTab] = useState('all');

    const handleFollowToggle = (id: number) => {
        setTeacherList(prev => 
            prev.map(teacher => 
                teacher.id === id ? { ...teacher, isFollowing: !teacher.isFollowing } : teacher
            )
        );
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
                    <TabsTrigger value="not-following">غير المتابعين</TabsTrigger>
                </TabsList>
                <Card className="mt-4">
                    <CardContent className="p-0">
                         <TeacherList teachers={filteredTeachers} onFollowToggle={handleFollowToggle} />
                    </CardContent>
                </Card>
            </Tabs>
        </div>
    )
}
