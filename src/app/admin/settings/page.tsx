
'use client';

import { useState, useEffect } from 'react';
import { Card, CardHeader, CardTitle, CardContent, CardDescription, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar';
import { Camera, Palette, Bell, Lock, Paintbrush, Check } from 'lucide-react';
import { Separator } from '@/components/ui/separator';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from '@/components/ui/dialog';
import { cn } from '@/lib/utils';

const themes = [
  { name: 'افتراضي', primary: '222 68% 32%', accent: '158 81% 42%', background: '210 20% 98%' },
  { name: 'محيط', primary: '217 91% 60%', accent: '190 81% 48%', background: '204 100% 97%' },
  { name: 'صحراء', primary: '30 81% 50%', accent: '47 91% 58%', background: '40 50% 95%' },
  { name: 'غابة', primary: '142 76% 36%', accent: '80 60% 45%', background: '120 10% 96%' },
];

function ThemeCustomizerDialog({ open, onOpenChange }: { open: boolean, onOpenChange: (open: boolean) => void }) {
  const [currentTheme, setCurrentTheme] = useState(themes[0]);
  const [primaryColor, setPrimaryColor] = useState(themes[0].primary);
  const [accentColor, setAccentColor] = useState(themes[0].accent);

  useEffect(() => {
    // This effect can be expanded to load the saved theme from localStorage or a backend
    const root = document.documentElement;
    root.style.setProperty('--primary', currentTheme.primary);
    root.style.setProperty('--accent', currentTheme.accent);
    root.style.setProperty('--background', currentTheme.background);
    setPrimaryColor(currentTheme.primary);
    setAccentColor(currentTheme.accent);
  }, [currentTheme]);

  const applyCustomColors = () => {
    const root = document.documentElement;
    root.style.setProperty('--primary', primaryColor);
    root.style.setProperty('--accent', accentColor);
    // Find a theme that matches these colors or create a new "custom" one
    const matchingTheme = themes.find(t => t.primary === primaryColor && t.accent === accentColor);
    if (!matchingTheme) {
        // Handle custom theme logic if needed
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl">
        <DialogHeader>
          <DialogTitle>تخصيص مظهر التطبيق</DialogTitle>
          <DialogDescription>
            اختر أحد الثيمات الجاهزة أو قم بتعيين الألوان بنفسك.
          </DialogDescription>
        </DialogHeader>
        <div className="space-y-6 py-4">
            <div>
                <h3 className="text-lg font-medium mb-4">الثيمات الجاهزة</h3>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    {themes.map(theme => (
                        <div key={theme.name} className="cursor-pointer" onClick={() => setCurrentTheme(theme)}>
                            <div className="p-2 border-2 rounded-lg" style={{ borderColor: currentTheme.name === theme.name ? `hsl(${theme.primary})` : 'transparent' }}>
                                <div className="flex items-center justify-center h-16 rounded-md" style={{ backgroundColor: `hsl(${theme.background})` }}>
                                    <div className="flex gap-2">
                                        <div className="w-6 h-6 rounded-full" style={{ backgroundColor: `hsl(${theme.primary})` }}></div>
                                        <div className="w-6 h-6 rounded-full" style={{ backgroundColor: `hsl(${theme.accent})` }}></div>
                                    </div>
                                </div>
                            </div>
                            <p className="text-sm font-medium text-center mt-2">{theme.name}</p>
                        </div>
                    ))}
                </div>
            </div>
             <Separator />
            <div>
                <h3 className="text-lg font-medium mb-4">تخصيص متقدم</h3>
                 <p className="text-sm text-muted-foreground mb-4">أدخل قيم الألوان بصيغة HSL (e.g., 222 68% 32%).</p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                        <Label htmlFor="primaryColor">اللون الرئيسي</Label>
                        <Input id="primaryColor" value={primaryColor} onChange={(e) => setPrimaryColor(e.target.value)} />
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="accentColor">اللون الثانوي (Accent)</Label>
                        <Input id="accentColor" value={accentColor} onChange={(e) => setAccentColor(e.target.value)} />
                    </div>
                </div>
            </div>
        </div>
        <DialogFooter>
          <Button variant="outline" onClick={() => onOpenChange(false)}>إلغاء</Button>
          <Button onClick={applyCustomColors}>
            <Paintbrush className="ml-2 h-4 w-4" />
            تطبيق التغييرات
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}


export default function AdminSettingsPage() {
    const [isCustomizerOpen, setCustomizerOpen] = useState(false);

    return (
        <div className="space-y-6 max-w-4xl mx-auto">
            <Card>
                <CardHeader>
                    <CardTitle>الملف الشخصي للمدير</CardTitle>
                    <CardDescription>تحديث بيانات حساب المدير.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                    <div className="flex items-center gap-4">
                         <div className="relative">
                            <Avatar className="h-20 w-20">
                                <AvatarImage src="https://placehold.co/100x100.png" data-ai-hint="admin avatar" />
                                <AvatarFallback>أ</AvatarFallback>
                            </Avatar>
                             <Button size="icon" className="absolute -bottom-2 -right-2 h-8 w-8 rounded-full">
                                <Camera className="h-4 w-4" />
                                <span className="sr-only">تغيير الصورة</span>
                            </Button>
                        </div>
                         <div className="flex-1">
                            <h3 className="text-lg font-semibold">الأدمن الرئيسي</h3>
                            <p className="text-sm text-muted-foreground">admin@example.com</p>
                        </div>
                    </div>
                    <Separator />
                     <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="space-y-2">
                            <Label htmlFor="fullName">الاسم الكامل</Label>
                            <Input id="fullName" defaultValue="الأدمن الرئيسي" />
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="email">البريد الإلكتروني</Label>
                            <Input id="email" type="email" defaultValue="admin@example.com" />
                        </div>
                    </div>
                </CardContent>
                <CardFooter className="border-t px-6 py-4">
                    <Button>حفظ التغييرات</Button>
                </CardFooter>
            </Card>

            <Card>
                <CardHeader>
                    <CardTitle>إعدادات التطبيق العامة</CardTitle>
                     <CardDescription>إدارة الإعدادات التي تؤثر على جميع المستخدمين.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                    <div className="flex items-center justify-between rounded-lg border p-4">
                        <div className="flex items-center gap-3">
                            <Palette className="h-6 w-6 text-primary" />
                            <div>
                                <Label>تخصيص المظهر</Label>
                                <p className="text-sm text-muted-foreground">
                                    تغيير الألوان الرئيسية للتطبيق.
                                </p>
                            </div>
                        </div>
                        <Button variant="outline" onClick={() => setCustomizerOpen(true)}>تخصيص</Button>
                    </div>
                     <div className="flex items-center justify-between rounded-lg border p-4">
                        <div className="flex items-center gap-3">
                            <Bell className="h-6 w-6 text-primary" />
                            <div>
                                <Label>إشعارات النظام</Label>
                                <p className="text-sm text-muted-foreground">
                                    إرسال إشعارات لجميع المستخدمين.
                                </p>
                            </div>
                        </div>
                        <Button variant="outline">إرسال إشعار</Button>
                    </div>
                </CardContent>
            </Card>
            
            <Card>
                <CardHeader>
                    <CardTitle>الأمان</CardTitle>
                    <CardDescription>إدارة أمان حسابك.</CardDescription>
                </CardHeader>
                <CardContent className="grid gap-4">
                    <div className="flex items-center justify-between rounded-lg border p-4">
                        <div className="flex items-center gap-3">
                            <Lock className="h-6 w-6 text-primary" />
                            <div>
                                <Label>كلمة المرور</Label>
                                <p className="text-sm text-muted-foreground">
                                    تغيير كلمة المرور الخاصة بحساب المدير.
                                </p>
                            </div>
                        </div>
                        <Button variant="outline">تغيير</Button>
                    </div>
                </CardContent>
            </Card>
            <ThemeCustomizerDialog open={isCustomizerOpen} onOpenChange={setCustomizerOpen} />
        </div>
    );
}
