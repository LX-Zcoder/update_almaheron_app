
'use client';

import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs';
import { db, Session } from '@/lib/data';

const SessionCard = ({ session }: { session: Session }) => {
    const isActive = session.status === 'active';
    return (
        <Card className={`transition-all ${isActive ? 'border-primary/50 bg-primary/5' : 'hover:bg-muted/50'}`}>
            <CardContent className="p-4 flex items-center gap-4">
                <Avatar className="h-12 w-12 border">
                    <AvatarImage src={session.teacher.avatar} alt={session.teacher.name} data-ai-hint="teacher avatar"/>
                    <AvatarFallback>{session.teacher.name.charAt(0)}</AvatarFallback>
                </Avatar>
                <div className="flex-1">
                    <div className="flex justify-between items-start">
                        <h3 className="font-semibold">{session.title}</h3>
                        {isActive ? (
                            <Badge variant="default" className="bg-destructive animate-pulse">مباشر الآن</Badge>
                        ) : (
                            <Badge variant="secondary">منتهية</Badge>
                        )}
                    </div>
                    <p className="text-sm text-muted-foreground mt-1">
                        بواسطة {session.teacher.name} &bull; {session.time}
                    </p>
                </div>
                <Button variant={isActive ? "default" : "outline"} disabled={!isActive} className="w-24">
                    {isActive ? "انضم الآن" : "انتهت"}
                </Button>
            </CardContent>
        </Card>
    );
};

export default function StudentSessionsPage() {
    const [allSessions] = useState(db.getRecentSessions());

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
                                <Badge className="mr-2 h-5">{activeSessions.length}</Badge>
                            </TabsTrigger>
                            <TabsTrigger value="ended">المنتهية</TabsTrigger>
                        </TabsList>
                        <TabsContent value="active" className="mt-4">
                             <div className="space-y-3">
                                {activeSessions.length > 0 ? (
                                    activeSessions.map(session => <SessionCard key={session.id} session={session} />)
                                ) : (
                                    <p className="text-center text-muted-foreground py-8">لا توجد حلقات نشطة حاليًا.</p>
                                )}
                            </div>
                        </TabsContent>
                        <TabsContent value="ended" className="mt-4">
                            <div className="space-y-3">
                                {endedSessions.length > 0 ? (
                                    endedSessions.map(session => <SessionCard key={session.id} session={session} />)
                                ) : (
                                    <p className="text-center text-muted-foreground py-8">لا توجد حلقات منتهية بعد.</p>
                                )}
                            </div>
                        </TabsContent>
                    </Tabs>
                </CardContent>
            </Card>
        </div>
    );
}
