
'use client';

import { useState } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Search, Plus, Check } from 'lucide-react';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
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
        teacher.name.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <div className="space-y-6">
            <Card>
                <CardContent className="pt-6">
                    <div className="relative">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                        <Input 
                            placeholder="ابحث عن معلم..." 
                            className="pl-10" 
                            value={searchTerm}
                            onChange={e => setSearchTerm(e.target.value)}
                        />
                    </div>
                </CardContent>
            </Card>

            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                {filteredTeachers.map(teacher => (
                    <Card key={teacher.id}>
                        <CardContent className="pt-6 flex flex-col items-center text-center">
                            <Avatar className="h-24 w-24 mb-4">
                                <AvatarImage src={teacher.avatar} alt={teacher.name} data-ai-hint="teacher avatar" />
                                <AvatarFallback className="text-3xl">{teacher.name.charAt(0)}</AvatarFallback>
                            </Avatar>
                            <h3 className="text-lg font-semibold">{teacher.name}</h3>
                            <p className="text-sm text-primary mb-3">{teacher.specialty}</p>
                            <div className="flex gap-4 text-sm text-muted-foreground mb-4">
                                <span>{teacher.followers} متابع</span>
                                <span>&bull;</span>
                                <span>{teacher.sessions} حلقة</span>
                            </div>
                            <Button 
                                variant={teacher.isFollowing ? "default" : "outline"} 
                                className="w-full"
                                onClick={() => handleFollowToggle(teacher.id)}
                            >
                                {teacher.isFollowing ? <Check className="ml-2 h-4 w-4" /> : <Plus className="ml-2 h-4 w-4" />}
                                {teacher.isFollowing ? 'تتابعه' : 'متابعة'}
                            </Button>
                        </CardContent>
                    </Card>
                ))}
            </div>
        </div>
    )
}
