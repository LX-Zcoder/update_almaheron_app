
'use client';

import React, { useEffect, useState } from 'react';
import { Card, CardHeader, CardTitle, CardContent, CardDescription, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Mic, X, PlusCircle } from 'lucide-react';
import {
    Table,
    TableHeader,
    TableRow,
    TableHead,
    TableBody,
    TableCell,
} from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { db, Session } from '@/lib/data';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
  DialogTrigger,
} from '@/components/ui/dialog';
import { Skeleton } from '@/components/ui/skeleton';

function CreateSessionForm({ onSessionStart, setOpen }: { onSessionStart: () => void, setOpen: (open: boolean) => void }) {
    return (
        <DialogContent className="sm:max-w-[525px]">
            <DialogHeader>
                <DialogTitle>بدء حلقة جديدة</DialogTitle>
                <DialogDescription>
                    املأ التفاصيل أدناه لبدء حلقة جديدة مع طلابك.
                </DialogDescription>
            </DialogHeader>
            <div className="grid gap-6 py-4">
                <div className="space-y-2">
                    <Label htmlFor="title">عنوان الحلقة</Label>
                    <Input id="title" placeholder="مثال: تسميع سورة البقرة - الآيات 1-50" />
                </div>
                <div className="space-y-2">
                    <Label htmlFor="description">وصف الحلقة</Label>
                    <Textarea id="description" placeholder="وصف مختصر للحلقة وما تحتويه" />
                </div>
                 <div className="space-y-2">
                    <Label htmlFor="sessionLink">رابط الجلسة</Label>
                    <Input id="sessionLink" placeholder="https://meet.google.com/..." />
                </div>
                <div className="space-y-3">
                    <Label>نوع الحلقة</Label>
                    <RadioGroup defaultValue="recitation" className="flex gap-4">
                        <Label className="flex items-center gap-2 border rounded-md p-3 hover:bg-accent has-[[data-state=checked]]:bg-primary has-[[data-state=checked]]:text-primary-foreground has-[[data-state=checked]]:border-primary cursor-pointer flex-1">
                            <RadioGroupItem value="recitation" id="r1" />
                            تسميع
                        </Label>
                        <Label className="flex items-center gap-2 border rounded-md p-3 hover:bg-accent has-[[data-state=checked]]:bg-primary has-[[data-state=checked]]:text-primary-foreground has-[[data-state=checked]]:border-primary cursor-pointer flex-1">
                            <RadioGroupItem value="explanation" id="r2" />
                            شرح
                        </Label>
                        <Label className="flex items-center gap-2 border rounded-md p-3 hover:bg-accent has-[[data-state=checked]]:bg-primary has-[[data-state=checked]]:text-primary-foreground has-[[data-state=checked]]:border-primary cursor-pointer flex-1">
                            <RadioGroupItem value="review" id="r3" />
                            مراجعة
                        </Label>
                    </RadioGroup>
                </div>
            </div>
            <DialogFooter>
                <Button size="lg" onClick={() => { onSessionStart(); setOpen(false); }}>بدء الحلقة</Button>
            </DialogFooter>
        </DialogContent>
    );
}

function ActiveSessionView({ onSessionEnd }: { onSessionEnd: () => void }) {
    const [elapsedTime, setElapsedTime] = React.useState(0);

    React.useEffect(() => {
        const timer = setInterval(() => {
            setElapsedTime(prevTime => prevTime + 1);
        }, 1000);
        return () => clearInterval(timer);
    }, []);

    const formatTime = (seconds: number) => {
        const h = Math.floor(seconds / 3600).toString().padStart(2, '0');
        const m = Math.floor((seconds % 3600) / 60).toString().padStart(2, '0');
        const s = (seconds % 60).toString().padStart(2, '0');
        return `${h}:${m}:${s}`;
    }

    return (
        <Card className="max-w-2xl mx-auto overflow-hidden border-destructive/50 shadow-lg shadow-destructive/10">
            <div className="p-8 bg-gradient-to-br from-background to-destructive/10 text-center space-y-6">
                <div className="relative inline-flex items-center justify-center">
                    <div className="absolute h-40 w-40 rounded-full bg-destructive/20 animate-ping -z-0"></div>
                    <div className="relative flex h-32 w-32 items-center justify-center rounded-full bg-destructive text-destructive-foreground">
                        <Mic className="h-16 w-16" />
                    </div>
                </div>
                
                <h2 className="text-2xl font-bold">الحلقة نشطة الآن</h2>
                <p className="text-muted-foreground">عنوان الحلقة: تسميع سورة البقرة - الآيات 1-50</p>

                <div className="grid grid-cols-2 gap-4 pt-4">
                    <div className="p-4 rounded-lg bg-background/50">
                        <div className="text-4xl font-bold font-mono text-destructive">{formatTime(elapsedTime)}</div>
                        <div className="text-sm text-muted-foreground mt-1">المدة</div>
                    </div>
                    <div className="p-4 rounded-lg bg-background/50">
                        <div className="text-4xl font-bold font-mono text-destructive">25</div>
                        <div className="text-sm text-muted-foreground mt-1">المستمعون</div>
                    </div>
                </div>
            </div>
            <CardFooter className="p-4 bg-background">
                <Button variant="destructive" size="lg" className="w-full text-lg" onClick={onSessionEnd}>
                    <X className="ml-2 h-5 w-5" />
                    إنهاء الحلقة
                </Button>
            </CardFooter>
        </Card>
    );
}

export default function TeacherSessionsPage() {
    const [isSessionActive, setIsSessionActive] = React.useState(false);
    const [isDialogOpen, setDialogOpen] = React.useState(false);
    const [recentSessions, setRecentSessions] = useState<Session[]>([]);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        const fetchSessions = async () => {
            setIsLoading(true);
            const sessions = await db.getTeacherRecentSessions();
            setRecentSessions(sessions);
            setIsLoading(false);
        };
        fetchSessions();
    }, []);

    if (isSessionActive) {
        return <ActiveSessionView onSessionEnd={() => setIsSessionActive(false)} />;
    }

    return (
        <Dialog open={isDialogOpen} onOpenChange={setDialogOpen}>
            <div className="space-y-4">
                <Card className="w-full max-w-lg mx-auto">
                    <CardHeader className="text-center">
                        <CardTitle>بدء حلقة جديدة</CardTitle>
                        <CardDescription>انقر على الزر أدناه لبدء حلقة مباشرة مع طلابك.</CardDescription>
                    </CardHeader>
                    <CardContent className="flex justify-center">
                        <DialogTrigger asChild>
                            <Button size="lg">
                                <PlusCircle className="ml-2 h-4 w-4" />
                                بدء حلقة جديدة
                            </Button>
                        </DialogTrigger>
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader>
                        <CardTitle>سجل الحلقات</CardTitle>
                        <CardDescription>عرض لجميع الحلقات التي قمت بإنشائها.</CardDescription>
                    </CardHeader>
                    <CardContent>
                       <div className="overflow-x-auto">
                           {isLoading ? (
                               <div className="space-y-2">
                                   <Skeleton className="h-12 w-full" />
                                   <Skeleton className="h-12 w-full" />
                                   <Skeleton className="h-12 w-full" />
                               </div>
                           ) : (
                                <Table>
                                    <TableHeader>
                                        <TableRow>
                                            <TableHead>عنوان الحلقة</TableHead>
                                            <TableHead className="hidden sm:table-cell">تاريخ الرفع</TableHead>
                                            <TableHead>المستمعون</TableHead>
                                            <TableHead>الحالة</TableHead>
                                        </TableRow>
                                    </TableHeader>
                                    <TableBody>
                                        {recentSessions.map((session) => (
                                            <TableRow key={session.id}>
                                                <TableCell className="font-medium">{session.title}</TableCell>
                                                <TableCell className="hidden sm:table-cell">{session.date}</TableCell>
                                                <TableCell>{session.listeners}</TableCell>
                                                <TableCell>
                                                    <Badge variant="secondary">منتهية</Badge>
                                                </TableCell>
                                            </TableRow>
                                        ))}
                                    </TableBody>
                                </Table>
                           )}
                       </div>
                    </CardContent>
                </Card>
            </div>
            <CreateSessionForm onSessionStart={() => setIsSessionActive(true)} setOpen={setDialogOpen} />
        </Dialog>
    );
}
