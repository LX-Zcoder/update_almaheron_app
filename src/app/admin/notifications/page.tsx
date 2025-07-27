
'use client'

import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs';
import { Check, X, Eye } from 'lucide-react';

const notifications = [
    {
        id: 1,
        sender: { name: 'المعلمة فاطمة', avatar: 'https://placehold.co/100x100.png' },
        time: 'منذ 5 دقائق',
        type: 'approval_request',
        title: 'طلب موافقة على تحديث الوصف',
        details: 'الرجاء مراجعة الوصف المهني الجديد والموافقة عليه.',
        isRead: false
    },
    {
        id: 2,
        sender: { name: 'الطالب علي حسن', avatar: 'https://placehold.co/100x100.png' },
        time: 'منذ ساعة',
        type: 'new_registration',
        title: 'تسجيل مستخدم جديد',
        details: 'انضم الطالب علي حسن إلى الأكاديمية.',
        isRead: false
    },
    {
        id: 3,
        sender: { name: 'الإدارة', avatar: 'https://placehold.co/100x100.png' },
        time: 'منذ يومين',
        type: 'general',
        title: 'تحديث جديد في التطبيق',
        details: 'تم إضافة ميزات جديدة لتحسين تجربة المستخدم.',
        isRead: true
    },
    {
        id: 4,
        sender: { name: 'المعلم خالد', avatar: 'https://placehold.co/100x100.png' },
        time: 'منذ 3 أيام',
        type: 'approval_request',
        title: 'طلب موافقة على تحديث الوصف',
        details: 'قمت بتحديث خبراتي الرجاء المراجعة.',
        isRead: true
    }
];

export default function NotificationsPage() {
    return (
        <Card>
            <CardHeader>
                <CardTitle>مركز الإشعارات</CardTitle>
                <CardDescription>عرض جميع الإشعارات والطلبات الواردة.</CardDescription>
            </CardHeader>
            <CardContent>
                <Tabs defaultValue="all">
                    <div className="flex justify-between items-center mb-4">
                        <TabsList>
                            <TabsTrigger value="all">الكل</TabsTrigger>
                            <TabsTrigger value="unread">غير المقروءة</TabsTrigger>
                            <TabsTrigger value="requests">طلبات الموافقة</TabsTrigger>
                        </TabsList>
                         <Button variant="outline" size="sm">تحديد الكل كمقروء</Button>
                    </div>

                    <TabsContent value="all">
                        <NotificationList notifications={notifications} />
                    </TabsContent>
                    <TabsContent value="unread">
                        <NotificationList notifications={notifications.filter(n => !n.isRead)} />
                    </TabsContent>
                    <TabsContent value="requests">
                         <NotificationList notifications={notifications.filter(n => n.type === 'approval_request')} />
                    </TabsContent>
                </Tabs>
            </CardContent>
        </Card>
    );
}


function NotificationList({ notifications }: { notifications: typeof notifications}) {
    return (
        <div className="space-y-4">
            {notifications.length > 0 ? notifications.map(notification => (
                <NotificationCard key={notification.id} notification={notification} />
            )) : <p className="text-center text-muted-foreground py-8">لا توجد إشعارات لعرضها.</p>}
        </div>
    )
}

function NotificationCard({ notification }: { notification: typeof notifications[0]}) {
    return (
        <div className={`p-4 rounded-lg flex items-start gap-4 transition-colors ${!notification.isRead ? 'bg-primary/5' : 'bg-transparent hover:bg-muted/50'}`}>
            <Avatar className="h-12 w-12 border">
                <AvatarImage src={notification.sender.avatar} alt={notification.sender.name} data-ai-hint="sender avatar" />
                <AvatarFallback>{notification.sender.name.charAt(0)}</AvatarFallback>
            </Avatar>
            <div className="flex-1">
                <div className="flex justify-between items-center">
                    <p className="font-semibold">{notification.sender.name}</p>
                    <p className="text-xs text-muted-foreground">{notification.time}</p>
                </div>
                <p className="text-sm font-medium text-primary">{notification.title}</p>
                <p className="text-sm text-muted-foreground mt-1">{notification.details}</p>
                {notification.type === 'approval_request' && (
                     <div className="flex gap-2 mt-3">
                        <Button size="sm" variant="default" className="bg-green-600 hover:bg-green-700 text-white">
                            <Check className="ml-1 h-4 w-4" />
                            موافقة
                        </Button>
                         <Button size="sm" variant="destructive">
                            <X className="ml-1 h-4 w-4" />
                            رفض
                        </Button>
                         <Button size="sm" variant="outline">
                            <Eye className="ml-1 h-4 w-4" />
                            عرض التفاصيل
                        </Button>
                    </div>
                )}
            </div>
             {!notification.isRead && <div className="w-2.5 h-2.5 rounded-full bg-primary mt-2"></div>}
        </div>
    )
}
