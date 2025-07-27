
'use client'

import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs';
import { Check, X, Eye } from 'lucide-react';
import { db, Notification } from '@/lib/data';

const allNotifications = db.getNotifications();

export default function NotificationsPage() {
    return (
        <Card>
            <CardHeader>
                <CardTitle>مركز الإشعارات</CardTitle>
                <CardDescription>عرض جميع الإشعارات والطلبات الواردة.</CardDescription>
            </CardHeader>
            <CardContent>
                <Tabs defaultValue="all">
                    <div className="flex flex-col sm:flex-row justify-between items-center mb-4 gap-4">
                        <TabsList className="w-full sm:w-auto">
                            <TabsTrigger value="all" className="flex-1">الكل</TabsTrigger>
                            <TabsTrigger value="unread" className="flex-1">غير المقروءة</TabsTrigger>
                            <TabsTrigger value="requests" className="flex-1">طلبات الموافقة</TabsTrigger>
                        </TabsList>
                         <Button variant="outline" size="sm" className="w-full sm:w-auto">تحديد الكل كمقروء</Button>
                    </div>

                    <TabsContent value="all">
                        <NotificationList notifications={allNotifications} />
                    </TabsContent>
                    <TabsContent value="unread">
                        <NotificationList notifications={allNotifications.filter(n => !n.isRead)} />
                    </TabsContent>
                    <TabsContent value="requests">
                         <NotificationList notifications={allNotifications.filter(n => n.type === 'approval_request')} />
                    </TabsContent>
                </Tabs>
            </CardContent>
        </Card>
    );
}


function NotificationList({ notifications }: { notifications: Notification[]}) {
    return (
        <div className="space-y-4">
            {notifications.length > 0 ? notifications.map(notification => (
                <NotificationCard key={notification.id} notification={notification} />
            )) : <p className="text-center text-muted-foreground py-8">لا توجد إشعارات لعرضها.</p>}
        </div>
    )
}

function NotificationCard({ notification }: { notification: Notification}) {
    return (
        <div className={`p-4 rounded-lg flex items-start gap-4 transition-colors ${!notification.isRead ? 'bg-primary/5' : 'bg-transparent hover:bg-muted/50'}`}>
            <Avatar className="h-12 w-12 border">
                <AvatarImage src={notification.sender.avatar} alt={notification.sender.name} data-ai-hint="sender avatar" />
                <AvatarFallback>{notification.sender.name.charAt(0)}</AvatarFallback>
            </Avatar>
            <div className="flex-1">
                <div className="flex justify-between items-start">
                    <p className="font-semibold">{notification.sender.name}</p>
                    <p className="text-xs text-muted-foreground whitespace-nowrap">{notification.time}</p>
                </div>
                <p className="text-sm font-medium text-primary mt-1">{notification.title}</p>
                <p className="text-sm text-muted-foreground mt-1">{notification.details}</p>
                {notification.type === 'approval_request' && (
                     <div className="flex flex-col sm:flex-row gap-2 mt-3">
                        <Button size="sm" variant="default" className="bg-green-600 hover:bg-green-700 text-white w-full sm:w-auto">
                            <Check className="ml-1 h-4 w-4" />
                            موافقة
                        </Button>
                         <Button size="sm" variant="destructive" className="w-full sm:w-auto">
                            <X className="ml-1 h-4 w-4" />
                            رفض
                        </Button>
                         <Button size="sm" variant="outline" className="w-full sm:w-auto">
                            <Eye className="ml-1 h-4 w-4" />
                            عرض التفاصيل
                        </Button>
                    </div>
                )}
            </div>
             {!notification.isRead && <div className="w-2.5 h-2.5 rounded-full bg-primary mt-2 flex-shrink-0"></div>}
        </div>
    )
}
