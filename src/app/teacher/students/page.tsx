
'use client';

import { useState } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Search, Check, UserPlus } from 'lucide-react';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { db, User } from '@/lib/data';
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs';

const StudentList = ({ students, onFollowToggle }: { students: User[], onFollowToggle: (id: number) => void }) => {
    if (students.length === 0) {
        return <p className="text-center text-muted-foreground py-8">لا يوجد طلاب لعرضهم.</p>;
    }

    return (
        <div className="divide-y divide-border rounded-md border">
            {students.map((student, index) => (
                <div key={student.id}>
                    <div className="flex items-center justify-between gap-4 p-3">
                        <div className="flex items-center gap-4">
                            <Avatar className="h-12 w-12">
                                <AvatarImage src={student.avatar} alt={student.name} data-ai-hint="student avatar" />
                                <AvatarFallback className="text-xl">{student.name.charAt(0)}</AvatarFallback>
                            </Avatar>
                             <div>
                                <h3 className="font-semibold">{student.name}</h3>
                                <p className="text-sm text-muted-foreground">{student.email}</p>
                            </div>
                        </div>
                        
                         {student.isFollower ? (
                            <Button 
                                variant="secondary" 
                                size="sm"
                                onClick={() => onFollowToggle(student.id)}
                                className="w-[100px]"
                            >
                                <Check className="ml-2 h-4 w-4" />
                                متابع
                            </Button>
                        ) : (
                            <Button 
                                variant="outline" 
                                size="sm"
                                onClick={() => onFollowToggle(student.id)}
                                className="w-[100px]"
                            >
                                <UserPlus className="ml-2 h-4 w-4" />
                                متابعة
                            </Button>
                        )}
                    </div>
                </div>
            ))}
        </div>
    );
};

export default function TeacherStudentsPage() {
    const [studentList, setStudentList] = useState(db.getStudents());
    const [searchTerm, setSearchTerm] = useState('');
    const [activeTab, setActiveTab] = useState('all');

    const handleFollowToggle = (id: number) => {
        setStudentList(prev => 
            prev.map(student => 
                student.id === id ? { ...student, isFollower: !student.isFollower } : student
            )
        );
    };

    const filteredStudents = studentList.filter(student => {
        const matchesSearch = student.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                              student.email.toLowerCase().includes(searchTerm.toLowerCase());

        const matchesTab = 
            activeTab === 'all' ||
            (activeTab === 'followers' && student.isFollower) ||
            (activeTab === 'not-followers' && !student.isFollower);

        return matchesSearch && matchesTab;
    });

    return (
        <div className="space-y-4">
            <div className="relative">
                <Search className="absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input 
                    placeholder="ابحث عن طالب بالاسم أو البريد..." 
                    className="pr-10" 
                    value={searchTerm}
                    onChange={e => setSearchTerm(e.target.value)}
                />
            </div>
             <Tabs value={activeTab} onValueChange={setActiveTab}>
                <TabsList className="grid w-full grid-cols-3">
                    <TabsTrigger value="all">الكل</TabsTrigger>
                    <TabsTrigger value="followers">المتابعون</TabsTrigger>
                    <TabsTrigger value="not-followers">غير المتابعين</TabsTrigger>
                </TabsList>
                <Card className="mt-4">
                    <CardContent className="p-0">
                         <StudentList students={filteredStudents} onFollowToggle={handleFollowToggle} />
                    </CardContent>
                </Card>
            </Tabs>
        </div>
    )
}
