
'use client';

import { useState } from 'react';
import { Card, CardHeader, CardTitle, CardContent, CardDescription, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Camera, CheckCircle, Clock, Palette, Paintbrush } from 'lucide-react';
import { Separator } from '@/components/ui/separator';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from '@/components/ui/dialog';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { cn } from '@/lib/utils';
import { useToast } from '@/hooks/use-toast';

const themes = [
  { name: 'افتراضي', primary: '#1E3A8A', accent: '#10B981', background: '#F8FAFC' },
  { name: 'محيط', primary: '#3B82F6', accent: '#06B6D4', background: '#EFF6FF' },
  { name: 'صحراء', primary: '#D97706', accent: '#F59E0B', background: '#FFFBEB' },
  { name: 'غابة', primary: '#16A34A', accent: '#4ADE80', background: '#F0FDF4' },
];

function hexToHsl(hex: string) {
  let r = parseInt(hex.substring(1, 3), 16) / 255;
  let g = parseInt(hex.substring(3, 5), 16) / 255;
  let b = parseInt(hex.substring(5, 7), 16) / 255;

  let max = Math.max(r, g, b), min = Math.min(r, g, b);
  let h = 0, s = 0, l = (max + min) / 2;

  if (max !== min) {
    let d = max - min;
    s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
    switch (max) {
      case r: h = (g - b) / d + (g < b ? 6 : 0); break;
      case g: h = (b - r) / d + 2; break;
      case b: h = (r - g) / d + 4; break;
    }
    h /= 6;
  }

  return `${Math.round(h * 360)} ${Math.round(s * 100)}% ${Math.round(l * 100)}%`;
}

function ThemeCustomizerDialog({ open, onOpenChange }: { open: boolean, onOpenChange: (open: boolean) => void }) {
  const { toast } = useToast();
  const [currentThemeName, setCurrentThemeName] = useState(themes[0].name);
  const [colors, setColors] = useState({
      primary: themes[0].primary,
      accent: themes[0].accent,
      background: themes[0].background,
  });

  const selectTheme = (theme: typeof themes[0]) => {
    setCurrentThemeName(theme.name);
    setColors({
        primary: theme.primary,
        accent: theme.accent,
        background: theme.background,
    });
  }

  const applyCustomColors = () => {
    const root = document.documentElement;
    root.style.setProperty('--primary', hexToHsl(colors.primary));
    root.style.setProperty('--accent', hexToHsl(colors.accent));
    root.style.setProperty('--background', hexToHsl(colors.background));

    toast({
        title: "تم تطبيق المظهر بنجاح!",
        description: "تم تحديث ألوان التطبيق.",
        className: "bg-green-600 border-green-600 text-white",
    });

    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-4xl">
        <DialogHeader>
          <DialogTitle>تخصيص مظهر التطبيق</DialogTitle>
          <DialogDescription>
            اختر أحد الثيمات الجاهزة أو قم بتعيين الألوان بنفسك.
          </DialogDescription>
        </DialogHeader>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 py-4">
           <div className="md:col-span-1 space-y-4">
                <h3 className="text-lg font-medium">الثيمات الجاهزة</h3>
                <div className="flex flex-row md:flex-col gap-2">
                    {themes.map(theme => (
                        <div key={theme.name} className="cursor-pointer flex-1" onClick={() => selectTheme(theme)}>
                            <div className="p-1 border-2 rounded-lg" style={{ borderColor: currentThemeName === theme.name ? colors.primary : 'transparent' }}>
                                <div className="flex items-center justify-center h-12 rounded-md" style={{ backgroundColor: theme.background }}>
                                    <div className="flex gap-2">
                                        <div className="w-5 h-5 rounded-full" style={{ backgroundColor: theme.primary }}></div>
                                        <div className="w-5 h-5 rounded-full" style={{ backgroundColor: theme.accent }}></div>
                                    </div>
                                </div>
                            </div>
                            <p className="text-xs font-medium text-center mt-1">{theme.name}</p>
                        </div>
                    ))}
                </div>
            </div>
             <div className="md:col-span-3">
                 <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div className="space-y-2">
                        <Label htmlFor="primaryColor">اللون الرئيسي</Label>
                        <div className="flex items-center gap-2">
                            <Input type="color" id="primaryColor" value={colors.primary} onChange={(e) => setColors({...colors, primary: e.target.value})} className="p-1 h-10 w-14" />
                            <Input value={colors.primary.toUpperCase()} onChange={(e) => setColors({...colors, primary: e.target.value})} />
                        </div>
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="accentColor">اللون الثانوي (Accent)</Label>
                        <div className="flex items-center gap-2">
                            <Input type="color" id="accentColor" value={colors.accent} onChange={(e) => setColors({...colors, accent: e.target.value})} className="p-1 h-10 w-14" />
                            <Input value={colors.accent.toUpperCase()} onChange={(e) => setColors({...colors, accent: e.target.value})} />
                        </div>
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="backgroundColor">الخلفية</Label>
                        <div className="flex items-center gap-2">
                            <Input type="color" id="backgroundColor" value={colors.background} onChange={(e) => setColors({...colors, background: e.target.value})} className="p-1 h-10 w-14" />
                            <Input value={colors.background.toUpperCase()} onChange={(e) => setColors({...colors, background: e.target.value})} />
                        </div>
                    </div>
                </div>
             </div>
        </div>
        <DialogFooter className="flex-col-reverse sm:flex-row sm:justify-between sm:space-x-2 pt-4">
             <Button variant="ghost" onClick={() => onOpenChange(false)} className="w-full sm:w-auto">إلغاء</Button>
            <Button onClick={applyCustomColors} className="w-full sm:w-auto">
                <Paintbrush className="ml-2 h-4 w-4" />
                تطبيق التغييرات
            </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}


export default function TeacherProfilePage() {
    const [isCustomizerOpen, setCustomizerOpen] = useState(false);
    const descriptionStatus = 'approved' as 'approved' | 'pending' | 'rejected';
    
    const statusMap = {
        approved: { text: 'معتمد', icon: CheckCircle, className: 'text-green-600 bg-green-50 border-green-200' },
        pending: { text: 'في انتظار الموافقة', icon: Clock, className: 'text-yellow-600 bg-yellow-50 border-yellow-200' },
        rejected: { text: 'مرفوض', icon: Clock, className: 'text-red-600 bg-red-50 border-red-200' },
    }
    const statusInfo = statusMap[descriptionStatus];

    return (
        <div className="space-y-6">
             <Card>
                <Accordion type="single" collapsible defaultValue="profile">
                    <AccordionItem value="profile" className="border-b-0">
                        <AccordionTrigger className="p-6 hover:no-underline">
                            <div className="flex flex-col items-start">
                                <CardTitle>الملف الشخصي</CardTitle>
                                <CardDescription className="mt-1">قم بتحديث صورتك وبياناتك الشخصية والوصف المهني هنا.</CardDescription>
                            </div>
                        </AccordionTrigger>
                        <AccordionContent>
                             <CardContent className="space-y-6 pt-0">
                                <div className="flex flex-col md:flex-row items-center gap-6">
                                     <div className="relative">
                                        <Avatar className="h-24 w-24">
                                            <AvatarImage src="https://placehold.co/100x100.png" data-ai-hint="teacher avatar" />
                                            <AvatarFallback className="text-3xl">ف</AvatarFallback>
                                        </Avatar>
                                         <Button size="icon" className="absolute -bottom-2 -right-2 h-8 w-8 rounded-full">
                                            <Camera className="h-4 w-4" />
                                            <span className="sr-only">Change profile picture</span>
                                        </Button>
                                    </div>
                                     <div className="flex-1 w-full">
                                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                            <div className="space-y-2">
                                                <Label htmlFor="fullName">الاسم الكامل</Label>
                                                <Input id="fullName" defaultValue="المعلمة فاطمة" />
                                            </div>
                                            <div className="space-y-2">
                                                <Label htmlFor="email">البريد الإلكتروني</Label>
                                                <Input id="email" type="email" defaultValue="fatima.zahraa@example.com" />
                                            </div>
                                             <div className="space-y-2 sm:col-span-2">
                                                <Label htmlFor="phone">رقم الهاتف</Label>
                                                <Input id="phone" type="tel" defaultValue="01123456789" />
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                 <Separator />
                                 <div>
                                    <Label htmlFor="description" className="text-base font-medium">الوصف المهني</Label>
                                    <div className="flex items-center gap-2 text-sm mt-1 mb-2">
                                        <span>الحالة:</span>
                                         <Badge variant="outline" className={`gap-1 ${statusInfo.className}`}>
                                           <statusInfo.icon className="h-3 w-3" />
                                           {statusInfo.text}
                                        </Badge>
                                    </div>
                                    <Textarea 
                                        id="description" 
                                        placeholder="اكتب وصفاً عن تخصصك وخبرتك..." 
                                        rows={6}
                                        defaultValue="خبيرة في تعليم القرآن الكريم وتجويده للأطفال والكبار، حاصلة على إجازة في القراءات العشر."
                                    />
                                 </div>
                            </CardContent>
                            <CardFooter className="px-6 py-4 flex justify-between items-center">
                                <Button>حفظ التغييرات</Button>
                                <Button variant="secondary">طلب تحديث الوصف</Button>
                            </CardFooter>
                        </AccordionContent>
                    </AccordionItem>
                </Accordion>
            </Card>

            <Card>
                <CardHeader>
                    <CardTitle>إعدادات التطبيق</CardTitle>
                     <CardDescription>إدارة الإعدادات التي تؤثر على تجربتك.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                    <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between rounded-lg border p-4 gap-4">
                        <div className="flex items-center gap-3">
                            <Palette className="h-6 w-6 text-primary" />
                            <div>
                                <Label>تخصيص المظهر</Label>
                                <p className="text-sm text-muted-foreground">
                                    تغيير الألوان الرئيسية للتطبيق.
                                </p>
                            </div>
                        </div>
                        <Button variant="outline" onClick={() => setCustomizerOpen(true)} className="w-full sm:w-auto flex-shrink-0">تخصيص</Button>
                    </div>
                </CardContent>
            </Card>

            <Card>
                <CardHeader>
                    <CardTitle>الحساب</CardTitle>
                    <CardDescription>إدارة أمان حسابك.</CardDescription>
                </CardHeader>
                <CardContent className="grid gap-4 sm:grid-cols-2">
                    <Button variant="outline">تغيير كلمة المرور</Button>
                    <Button variant="ghost">تسجيل الخروج</Button>
                </CardContent>
                 <CardFooter className="border-t px-6 py-4">
                    <Button variant="destructive">حذف الحساب</Button>
                </CardFooter>
            </Card>
            <ThemeCustomizerDialog open={isCustomizerOpen} onOpenChange={setCustomizerOpen} />
        </div>
    );
}


    