
'use client';

import { useState, useEffect } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Search } from 'lucide-react';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { db, User } from '@/lib/data';
import { Skeleton } from '@/components/ui/skeleton';
import Loading from '@/app/loading';

const StudentList = ({ students, isLoading }: { students: User[], isLoading: boolean }) => {
    if (isLoading) {
        return (
            <div className="space-y-4 p-4">
                <Skeleton className="h-16 w-full" />
                <Skeleton className="h-16 w-full" />
                <Skeleton className="h-16 w-full" />
            </div>
        )
    }

    if (students.length === 0) {
        return <p className="text-center text-muted-foreground py-8">لا يوجد طلاب لعرضهم.</p>;
    }

    return (
        <div className="divide-y divide-border rounded-md border">
            {students.map((student) => (
                <div key={student.id}>
                    <div className="flex items-center justify-between gap-4 p-3">
                         {student.isFollower ? (
                            <Badge variant="secondary" className="bg-blue-100 text-blue-800">متابع</Badge>
                        ) : (
                            <Badge variant="outline">غير متابع</Badge>
                        )}

                        <div className="flex items-center gap-4 flex-1 justify-end">
                             <div className="text-right">
                                <h3 className="font-semibold">{student.name}</h3>
                                <p className="text-sm text-muted-foreground">{student.email}</p>
                            </div>
                            <Avatar className="h-12 w-12">
                                <AvatarImage src={student.avatar_url} alt={student.name} data-ai-hint="student avatar" />
                                <AvatarFallback className="text-xl">{student.name.charAt(0)}</AvatarFallback>
                            </Avatar>
                        </div>
                    </div>
                </div>
            ))}
        </div>
    );
};

export default function TeacherStudentsPage() {
    const [teacher, setTeacher] = useState<User | null>(null);
    const [studentList, setStudentList] = useState<User[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState('');

    useEffect(() => {
        const fetchTeacherAndStudents = () => {
            setIsLoading(true);
            const currentUser = db.getCurrentUser();
            if (currentUser && currentUser.type === 'teacher') {
                setTeacher(currentUser);
                const students = db.getStudents(currentUser.id);
                setStudentList(students);
            }
            setIsLoading(false);
        }
        // Simulate fetch
        setTimeout(fetchTeacherAndStudents, 300);
    }, []);

    const filteredStudents = studentList.filter(student => {
        return student.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
               student.email.toLowerCase().includes(searchTerm.toLowerCase());
    });

    if (isLoading || !teacher) {
        return <Loading />;
    }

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
            <Card className="mt-4">
                <CardContent className="p-0">
                    <StudentList students={filteredStudents} isLoading={isLoading} />
                </CardContent>
            </Card>
        </div>
    )
}
