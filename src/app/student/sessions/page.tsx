
'use client';

import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs';
import { db, Session } from '@/lib/data';
import { Separator } from '@/components/ui/separator';
import { Skeleton } from '@/components/ui/skeleton';

const SessionCard = ({ session }: { session: Session }) => {
    const isActive = session.status === 'active';
    return (
        <div className="flex items-center gap-4 p-4">
             <Button asChild variant={isActive ? "default" : "outline"} disabled={!isActive} className="w-28">
                {isActive ? (
                    <a href={session.session_link} target="_blank" rel="noopener noreferrer" className={!session.session_link ? 'pointer-events-none' : ''}>
                       انضم الآن
                    </a>
                ) : (
                    <span>انتهت</span>
                )}
            </Button>
            <div className="flex-1 text-right">
                <h3 className="font-semibold">{session.title}</h3>
                <p className="text-sm text-muted-foreground mt-1">
                    بواسطة {session.teacher.name} &bull; {session.time}
                </p>
            </div>
            <Avatar className="h-12 w-12 border">
                <AvatarImage src={session.teacher.avatar} alt={session.teacher.name} data-ai-hint="teacher avatar"/>
                <AvatarFallback className="text-xl">{session.teacher.name.charAt(0)}</AvatarFallback>
            </Avatar>
        </div>
    );
};

const SessionList = ({ sessions, isLoading, noSessionsText }: { sessions: Session[], isLoading: boolean, noSessionsText: string }) => {
    if (isLoading) {
        return (
            <div className="space-y-4 p-4">
                <Skeleton className="h-16 w-full" />
                <Skeleton className="h-16 w-full" />
            </div>
        );
    }
    
    if (sessions.length === 0) {
        return <p className="text-center text-muted-foreground py-8">{noSessionsText}</p>;
    }
    
    return (
        <div className="divide-y divide-border rounded-md border">
            {sessions.map((session, index) => (
                <div key={session.id}>
                    <SessionCard session={session} />
                    {index < sessions.length - 1 && <Separator />}
                </div>
            ))}
        </div>
    );
}

export default function StudentSessionsPage() {
    const [allSessions, setAllSessions] = useState<Session[]>([]);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        const fetchSessions = async () => {
            setIsLoading(true);
            const sessions = await db.getRecentSessions();
            setAllSessions(sessions);
            setIsLoading(false);
        }
        fetchSessions();
    }, []);

    const activeSessions = allSessions.filter(s => s.status === 'active');
    const endedSessions = allSessions.filter(s => s.status === 'ended');

    return (
        <div className="space-y-4">
             <Card>
                <CardHeader>
                    <CardTitle>الحلقات</CardTitle>
                </CardHeader>
                 <CardContent>
                     <Tabs defaultValue="active">
                        <TabsList className="grid w-full grid-cols-2">
                            <TabsTrigger value="active">
                                النشطة حاليًا
                            </TabsTrigger>
                            <TabsTrigger value="ended">المنتهية</TabsTrigger>
                        </TabsList>
                        <TabsContent value="active" className="mt-4">
                             <SessionList 
                                sessions={activeSessions} 
                                isLoading={isLoading} 
                                noSessionsText="لا توجد حلقات نشطة حاليًا." 
                            />
                        </TabsContent>
                        <TabsContent value="ended" className="mt-4">
                            <SessionList 
                                sessions={endedSessions} 
                                isLoading={isLoading} 
                                noSessionsText="لا توجد حلقات منتهية بعد." 
                            />
                        </TabsContent>
                    </Tabs>
                </CardContent>
            </Card>
        </div>
    );
}
