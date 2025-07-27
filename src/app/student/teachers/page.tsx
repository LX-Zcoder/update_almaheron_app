
'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Search, Plus, Check } from 'lucide-react';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { db } from '@/lib/data';

const initialTeachers = db.getTeachers();

export default function TeachersPage() {
    const [teacherList, setTeacherList] = useState(initialTeachers);
    const [searchTerm, setSearchTerm] = useState('');
    
    const handleFollowToggle = (id: number) => {
        setTeacherList(prev => 
            prev.map(teacher => 
                teacher.id === id ? { ...teacher, isFollowing: !teacher.isFollowing } : teacher
            )
        );
    }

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

            <Card>
                <CardContent className="p-0">
                    <div className="space-y-0">
                        {filteredTeachers.map((teacher, index) => (
                            <div key={teacher.id}>
                                <Link href={`/student/teachers/${teacher.id}`} className="block hover:bg-muted/50 transition-colors">
                                    <div className="flex items-center gap-4 p-3">
                                        <Avatar className="h-12 w-12">
                                            <AvatarImage src={teacher.avatar} alt={teacher.name} data-ai-hint="teacher avatar" />
                                            <AvatarFallback className="text-xl">{teacher.name.charAt(0)}</AvatarFallback>
                                        </Avatar>
                                        <div className="flex-1">
                                            <h3 className="font-semibold">{teacher.name}</h3>
                                            <p className="text-sm text-muted-foreground">{teacher.specialty}</p>
                                        </div>
                                        <Button 
                                            variant={teacher.isFollowing ? "default" : "outline"} 
                                            size="sm"
                                            onClick={(e) => {
                                                e.preventDefault();
                                                handleFollowToggle(teacher.id)
                                            }}
                                            className="w-[90px]"
                                        >
                                            {teacher.isFollowing ? <Check className="ml-2 h-4 w-4" /> : <Plus className="ml-2 h-4 w-4" />}
                                            {teacher.isFollowing ? 'تتابعه' : 'متابعة'}
                                        </Button>
                                    </div>
                                </Link>
                                {index < filteredTeachers.length - 1 && <Separator />}
                            </div>
                        ))}
                    </div>
                </CardContent>
            </Card>
        </div>
    )
}
