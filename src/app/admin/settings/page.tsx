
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
  { name: 'افتراضي', primary: '#1E3A8A', accent: '#10B981', background: '#F8FAFC' },
  { name: 'محيط', primary: '#3B82F6', accent: '#06B6D4', background: '#EFF6FF' },
  { name: 'صحراء', primary: '#D97706', accent: '#F59E0B', background: '#FFFBEB' },
  { name: 'غابة', primary: '#16A34A', accent: '#4ADE80', background: '#F0FDF4' },
];

function hslStringToHex(hsl: string) {
    const hslValues = hsl.match(/(\d+(\.\d+)?)/g);
    if (!hslValues || hslValues.length < 3) return "#000000";
    let h = parseFloat(hslValues[0]);
    let s = parseFloat(hslValues[1]) / 100;
    let l = parseFloat(hslValues[2]) / 100;
    let c = (1 - Math.abs(2 * l - 1)) * s,
        x = c * (1 - Math.abs(((h / 60) % 2) - 1)),
        m = l - c / 2,
        r = 0,
        g = 0,
        b = 0;
    if (0 <= h && h < 60) {
        r = c; g = x; b = 0;
    } else if (60 <= h && h < 120) {
        r = x; g = c; b = 0;
    } else if (120 <= h && h < 180) {
        r = 0; g = c; b = x;
    } else if (180 <= h && h < 240) {
        r = 0; g = x; b = c;
    } else if (240 <= h && h < 300) {
        r = x; g = 0; b = c;
    } else if (300 <= h && h < 360) {
        r = c; g = 0; b = x;
    }
    r = Math.round((r + m) * 255);
    g = Math.round((g + m) * 255);
    b = Math.round((b + m) * 255);
    return `#${r.toString(16).padStart(2, '0')}${g.toString(16).padStart(2, '0')}${b.toString(16).padStart(2, '0')}`;
}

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
  const [currentTheme, setCurrentTheme] = useState(themes[0]);
  const [primaryColor, setPrimaryColor] = useState(themes[0].primary);
  const [accentColor, setAccentColor] = useState(themes[0].accent);

  useEffect(() => {
    // This effect can be expanded to load the saved theme from localStorage or a backend
    const root = document.documentElement;
    root.style.setProperty('--primary', hexToHsl(currentTheme.primary));
    root.style.setProperty('--accent', hexToHsl(currentTheme.accent));
    document.body.style.backgroundColor = currentTheme.background;
    setPrimaryColor(currentTheme.primary);
    setAccentColor(currentTheme.accent);
  }, [currentTheme]);

  const applyCustomColors = () => {
    const root = document.documentElement;
    root.style.setProperty('--primary', hexToHsl(primaryColor));
    root.style.setProperty('--accent', hexToHsl(accentColor));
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
                            <div className="p-2 border-2 rounded-lg" style={{ borderColor: currentTheme.name === theme.name ? theme.primary : 'transparent' }}>
                                <div className="flex items-center justify-center h-16 rounded-md" style={{ backgroundColor: theme.background }}>
                                    <div className="flex gap-2">
                                        <div className="w-6 h-6 rounded-full" style={{ backgroundColor: theme.primary }}></div>
                                        <div className="w-6 h-6 rounded-full" style={{ backgroundColor: theme.accent }}></div>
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
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                        <Label htmlFor="primaryColor">اللون الرئيسي</Label>
                        <div className="flex items-center gap-2">
                           <Input type="color" id="primaryColor" value={primaryColor} onChange={(e) => setPrimaryColor(e.target.value)} className="p-1 h-10 w-14" />
                           <Input value={primaryColor.toUpperCase()} onChange={(e) => setPrimaryColor(e.target.value)} />
                        </div>
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="accentColor">اللون الثانوي (Accent)</Label>
                        <div className="flex items-center gap-2">
                            <Input type="color" id="accentColor" value={accentColor} onChange={(e) => setAccentColor(e.target.value)} className="p-1 h-10 w-14" />
                            <Input value={accentColor.toUpperCase()} onChange={(e) => setAccentColor(e.target.value)} />
                        </div>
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

    