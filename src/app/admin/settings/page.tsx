
'use client';

import { useState, useEffect } from 'react';
import { Card, CardHeader, CardTitle, CardContent, CardDescription, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar';
import { Camera, Palette, Bell, Lock, Paintbrush } from 'lucide-react';
import { Separator } from '@/components/ui/separator';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from '@/components/ui/dialog';
import { cn } from '@/lib/utils';
import { useToast } from '@/hooks/use-toast';

const themes = [
  {
    name: 'افتراضي',
    light: { primary: '#1E3A8A', accent: '#10B981', background: '#F8FAFC' },
    dark: { primary: '#7DD3FC', accent: '#34D399', background: '#020617' }
  },
  {
    name: 'محيط',
    light: { primary: '#3B82F6', accent: '#06B6D4', background: '#EFF6FF' },
    dark: { primary: '#60A5FA', accent: '#22D3EE', background: '#1E293B' }
  },
  {
    name: 'صحراء',
    light: { primary: '#D97706', accent: '#F59E0B', background: '#FFFBEB' },
    dark: { primary: '#FBBF24', accent: '#FB923C', background: '#422006' }
  },
  {
    name: 'غابة',
    light: { primary: '#16A34A', accent: '#4ADE80', background: '#F0FDF4' },
    dark: { primary: '#4ADE80', accent: '#86EFAC', background: '#14532D' }
  },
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

  const [lightColors, setLightColors] = useState(themes[0].light);
  const [darkColors, setDarkColors] = useState(themes[0].dark);


  const selectTheme = (theme: typeof themes[0]) => {
    setCurrentThemeName(theme.name);
    setLightColors(theme.light);
    setDarkColors(theme.dark);
  }

  const applyCustomColors = () => {
    const root = document.documentElement;
    
    // Apply light theme colors
    root.style.setProperty('--primary', hexToHsl(lightColors.primary));
    root.style.setProperty('--accent', hexToHsl(lightColors.accent));
    root.style.setProperty('--background', hexToHsl(lightColors.background));

    // Apply dark theme colors
    // We create a temporary style element to inject the dark theme variables
    const style = document.createElement('style');
    style.innerHTML = `
      .dark {
        --primary: ${hexToHsl(darkColors.primary)};
        --accent: ${hexToHsl(darkColors.accent)};
        --background: ${hexToHsl(darkColors.background)};
      }
    `;
    document.head.appendChild(style);

    toast({
        title: "تم تطبيق المظهر بنجاح!",
        description: "تم تحديث ألوان التطبيق للوضعين الفاتح والداكن.",
        className: "bg-green-600 border-green-600 text-white",
    });

    onOpenChange(false);

    // Optional: remove the style element after a short delay
    setTimeout(() => document.head.removeChild(style), 100);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-4xl">
        <DialogHeader>
          <DialogTitle>تخصيص مظهر التطبيق</DialogTitle>
          <DialogDescription>
            اختر أحد الثيمات الجاهزة أو قم بتعيين الألوان بنفسك لكلا الوضعين الفاتح والداكن.
          </DialogDescription>
        </DialogHeader>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 py-4">
           <div className="md:col-span-1 space-y-4">
                <h3 className="text-lg font-medium">الثيمات الجاهزة</h3>
                <div className="flex flex-row md:flex-col gap-2">
                    {themes.map(theme => (
                        <div key={theme.name} className="cursor-pointer flex-1" onClick={() => selectTheme(theme)}>
                            <div className="p-1 border-2 rounded-lg" style={{ borderColor: currentThemeName === theme.name ? lightColors.primary : 'transparent' }}>
                                <div className="flex items-center justify-center h-12 rounded-md" style={{ backgroundColor: theme.light.background }}>
                                    <div className="flex gap-2">
                                        <div className="w-5 h-5 rounded-full" style={{ backgroundColor: theme.light.primary }}></div>
                                        <div className="w-5 h-5 rounded-full" style={{ backgroundColor: theme.light.accent }}></div>
                                    </div>
                                </div>
                            </div>
                            <p className="text-xs font-medium text-center mt-1">{theme.name}</p>
                        </div>
                    ))}
                </div>
            </div>
             <div className="md:col-span-3">
                <Tabs defaultValue="light">
                    <TabsList className="grid w-full grid-cols-2">
                        <TabsTrigger value="light">الوضع الفاتح (Light)</TabsTrigger>
                        <TabsTrigger value="dark">الوضع الداكن (Dark)</TabsTrigger>
                    </TabsList>
                    <TabsContent value="light" className="pt-4">
                         <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                            <div className="space-y-2">
                                <Label htmlFor="lightPrimary">اللون الرئيسي</Label>
                                <div className="flex items-center gap-2">
                                <Input type="color" id="lightPrimary" value={lightColors.primary} onChange={(e) => setLightColors({...lightColors, primary: e.target.value})} className="p-1 h-10 w-14" />
                                <Input value={lightColors.primary.toUpperCase()} onChange={(e) => setLightColors({...lightColors, primary: e.target.value})} />
                                </div>
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="lightAccent">اللون الثانوي (Accent)</Label>
                                <div className="flex items-center gap-2">
                                    <Input type="color" id="lightAccent" value={lightColors.accent} onChange={(e) => setLightColors({...lightColors, accent: e.target.value})} className="p-1 h-10 w-14" />
                                    <Input value={lightColors.accent.toUpperCase()} onChange={(e) => setLightColors({...lightColors, accent: e.target.value})} />
                                </div>
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="lightBackground">الخلفية</Label>
                                <div className="flex items-center gap-2">
                                    <Input type="color" id="lightBackground" value={lightColors.background} onChange={(e) => setLightColors({...lightColors, background: e.target.value})} className="p-1 h-10 w-14" />
                                    <Input value={lightColors.background.toUpperCase()} onChange={(e) => setLightColors({...lightColors, background: e.target.value})} />
                                </div>
                            </div>
                        </div>
                    </TabsContent>
                    <TabsContent value="dark" className="pt-4">
                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                             <div className="space-y-2">
                                <Label htmlFor="darkPrimary">اللون الرئيسي</Label>
                                <div className="flex items-center gap-2">
                                <Input type="color" id="darkPrimary" value={darkColors.primary} onChange={(e) => setDarkColors({...darkColors, primary: e.target.value})} className="p-1 h-10 w-14" />
                                <Input value={darkColors.primary.toUpperCase()} onChange={(e) => setDarkColors({...darkColors, primary: e.target.value})} />
                                </div>
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="darkAccent">اللون الثانوي (Accent)</Label>
                                <div className="flex items-center gap-2">
                                    <Input type="color" id="darkAccent" value={darkColors.accent} onChange={(e) => setDarkColors({...darkColors, accent: e.target.value})} className="p-1 h-10 w-14" />
                                    <Input value={darkColors.accent.toUpperCase()} onChange={(e) => setDarkColors({...darkColors, accent: e.target.value})} />
                                </div>
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="darkBackground">الخلفية</Label>
                                <div className="flex items-center gap-2">
                                    <Input type="color" id="darkBackground" value={darkColors.background} onChange={(e) => setDarkColors({...darkColors, background: e.target.value})} className="p-1 h-10 w-14" />
                                    <Input value={darkColors.background.toUpperCase()} onChange={(e) => setDarkColors({...darkColors, background: e.target.value})} />
                                </div>
                            </div>
                        </div>
                    </TabsContent>
                </Tabs>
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
