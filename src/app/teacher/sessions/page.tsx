
'use client';

import * as React from 'react';
import { Card, CardHeader, CardTitle, CardContent, CardDescription, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { Mic } from 'lucide-react';

export default function TeacherSessionsPage() {
    const [isSessionActive, setIsSessionActive] = React.useState(false);
    const [elapsedTime, setElapsedTime] = React.useState(0);

    React.useEffect(() => {
        let timer: NodeJS.Timeout;
        if (isSessionActive) {
            timer = setInterval(() => {
                setElapsedTime(prevTime => prevTime + 1);
            }, 1000);
        }
        return () => clearInterval(timer);
    }, [isSessionActive]);

    const formatTime = (seconds: number) => {
        const h = Math.floor(seconds / 3600).toString().padStart(2, '0');
        const m = Math.floor((seconds % 3600) / 60).toString().padStart(2, '0');
        const s = (seconds % 60).toString().padStart(2, '0');
        return `${h}:${m}:${s}`;
    }

    if (isSessionActive) {
        return (
             <Card className="max-w-2xl mx-auto">
                <CardHeader>
                    <Alert variant="destructive" className="flex items-center gap-4">
                         <div className="relative flex h-12 w-12 items-center justify-center rounded-full bg-red-500 text-white">
                            <Mic className="h-6 w-6" />
                            <div className="absolute inset-0 rounded-full bg-red-500 animate-ping"></div>
                        </div>
                        <div>
                            <AlertTitle className="text-lg font-bold">الحلقة نشطة الآن</AlertTitle>
                            <AlertDescription>
                                عنوان الحلقة: تسميع سورة البقرة - الآيات 1-50
                            </AlertDescription>
                        </div>
                    </Alert>
                </CardHeader>
                <CardContent className="text-center space-y-4">
                    <div className="text-4xl font-bold font-mono">{formatTime(elapsedTime)}</div>
                    <div className="text-muted-foreground">المدة</div>
                    <div className="text-2xl font-bold">25</div>
                    <div className="text-muted-foreground">عدد المستمعين</div>
                </CardContent>
                <CardFooter>
                    <Button variant="destructive" size="lg" className="w-full" onClick={() => {setIsSessionActive(false); setElapsedTime(0);}}>
                        إنهاء الحلقة
                    </Button>
                </CardFooter>
            </Card>
        )
    }

    return (
        <Card className="max-w-2xl mx-auto">
            <CardHeader>
                <CardTitle>إنشاء حلقة جديدة</CardTitle>
                <CardDescription>املأ التفاصيل أدناه لبدء حلقة جديدة مع طلابك.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
                <div className="space-y-2">
                    <Label htmlFor="title">عنوان الحلقة</Label>
                    <Input id="title" placeholder="مثال: تسميع سورة البقرة - الآيات 1-50" />
                </div>
                <div className="space-y-2">
                    <Label htmlFor="description">وصف الحلقة</Label>
                    <Textarea id="description" placeholder="وصف مختصر للحلقة وما تحتويه" />
                </div>
                <div className="space-y-2">
                    <Label>نوع الحلقة</Label>
                    <RadioGroup defaultValue="recitation" className="flex gap-4">
                        <Label className="flex items-center gap-2 border rounded-md p-3 hover:bg-accent has-[[data-state=checked]]:bg-primary has-[[data-state=checked]]:text-primary-foreground has-[[data-state=checked]]:border-primary cursor-pointer">
                            <RadioGroupItem value="recitation" id="r1" />
                            تسميع
                        </Label>
                        <Label className="flex items-center gap-2 border rounded-md p-3 hover:bg-accent has-[[data-state=checked]]:bg-primary has-[[data-state=checked]]:text-primary-foreground has-[[data-state=checked]]:border-primary cursor-pointer">
                            <RadioGroupItem value="explanation" id="r2" />
                            شرح
                        </Label>
                        <Label className="flex items-center gap-2 border rounded-md p-3 hover:bg-accent has-[[data-state=checked]]:bg-primary has-[[data-state=checked]]:text-primary-foreground has-[[data-state=checked]]:border-primary cursor-pointer">
                            <RadioGroupItem value="review" id="r3" />
                            مراجعة
                        </Label>
                    </RadioGroup>
                </div>
            </CardContent>
            <CardFooter className="flex justify-between">
                <Button variant="ghost">حفظ كمسودة</Button>
                <Button size="lg" onClick={() => setIsSessionActive(true)}>بدء الحلقة</Button>
            </CardFooter>
        </Card>
    );
}
