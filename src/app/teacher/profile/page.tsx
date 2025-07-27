
'use client';

import { useState, ReactNode } from 'react';
import { Card, CardHeader, CardTitle, CardContent, CardDescription, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar';
import { ChevronLeft, User, Lock, Palette, Camera } from 'lucide-react';

// Mock data, in a real app this would come from state management or an API
const teacherData = {
    fullName: "المعلمة فاطمة",
    email: "fatima.zahraa@example.com",
    phone: "01123456789",
    avatar: "https://placehold.co/100x100.png",
    description: "خبيرة في تعليم القرآن الكريم وتجويده للأطفال والكبار، حاصلة على إجازة في القراءات العشر.",
    descriptionStatus: 'approved' as 'approved' | 'pending' | 'rejected'
};

const SettingsListItem = ({ label, value, onClick }: { label: string, value?: string, onClick: () => void }) => (
    <button onClick={onClick} className="flex items-center justify-between w-full text-right p-4 border-b hover:bg-muted/50 transition-colors">
        <div>
            <p className="font-semibold">{label}</p>
            {value && <p className="text-sm text-muted-foreground">{value}</p>}
        </div>
        <ChevronLeft className="h-5 w-5 text-muted-foreground" />
    </button>
);

function EditableFieldView({ title, value, onSave, onCancel, children }: { title: string, value: string, onSave: (newValue: string) => void, onCancel: () => void, children: ReactNode }) {
    const [currentValue, setCurrentValue] = useState(value);
    
    return (
        <div className="p-4">
            <div className="space-y-4">
               {children}
            </div>
             <div className="flex justify-end gap-2 mt-6">
                <Button variant="ghost" onClick={onCancel}>إلغاء</Button>
                <Button onClick={() => onSave(currentValue)}>حفظ التغييرات</Button>
            </div>
        </div>
    )
}

export default function TeacherProfilePage() {
    const [view, setView] = useState('main'); // 'main', 'personal', 'security', 'appearance'
    const [editingField, setEditingField] = useState<string | null>(null); // 'fullName', 'email', 'phone', 'description'
    const [teacher, setTeacher] = useState(teacherData);

    const handleSave = (field: string, value: string) => {
        setTeacher(prev => ({...prev, [field]: value}));
        setEditingField(null);
    }
    
    const renderMainView = () => (
        <Card>
            <CardHeader>
                <CardTitle>الإعدادات</CardTitle>
                <CardDescription>إدارة ملفك الشخصي وإعدادات حسابك.</CardDescription>
            </CardHeader>
            <CardContent className="p-0">
                <div className="divide-y">
                     <SettingsListItem label="المعلومات الشخصية" onClick={() => setView('personal')} />
                     <SettingsListItem label="الأمان" onClick={() => setView('security')} />
                     <SettingsListItem label="المظهر" onClick={() => setView('appearance')} />
                </div>
            </CardContent>
        </Card>
    );
    
    const renderSubViewHeader = (title: string, onBack: () => void) => (
         <div className="flex items-center p-2 border-b mb-2">
            <Button variant="ghost" size="icon" onClick={onBack}>
                <ChevronLeft className="h-5 w-5 rotate-180" />
            </Button>
            <h2 className="text-lg font-semibold">{title}</h2>
        </div>
    );
    
    const renderPersonalInfoView = () => {
        if (editingField) {
            let title = '';
            let value = '';
            let fieldComponent = null;

            switch(editingField) {
                case 'fullName':
                    title = 'تعديل الاسم الكامل';
                    value = teacher.fullName;
                    fieldComponent = <Input defaultValue={value} onChange={(e) => handleSave('fullName', e.target.value)} />;
                    break;
                case 'email':
                    title = 'تعديل البريد الإلكتروني';
                    value = teacher.email;
                    fieldComponent = <Input type="email" defaultValue={value} onChange={(e) => handleSave('email', e.target.value)} />;
                    break;
                case 'phone':
                     title = 'تعديل رقم الهاتف';
                    value = teacher.phone;
                    fieldComponent = <Input type="tel" defaultValue={value} onChange={(e) => handleSave('phone', e.target.value)} />;
                    break;
                case 'description':
                     title = 'تعديل الوصف المهني';
                    value = teacher.description;
                    fieldComponent = <Textarea rows={6} defaultValue={value} onChange={(e) => handleSave('description', e.target.value)} />;
                    break;
            }

            return (
                <Card>
                    {renderSubViewHeader(title, () => setEditingField(null))}
                     <CardContent>
                         <EditableFieldView 
                            title={title}
                            value={value}
                            onSave={(newValue) => handleSave(editingField, newValue)}
                            onCancel={() => setEditingField(null)}
                         >
                            {fieldComponent}
                         </EditableFieldView>
                     </CardContent>
                </Card>
            )
        }

        return (
            <Card>
                {renderSubViewHeader("المعلومات الشخصية", () => setView('main'))}
                <CardContent className="p-0">
                    <div className="p-4 flex flex-col items-center gap-4">
                        <div className="relative">
                            <Avatar className="w-24 h-24 border">
                                <AvatarImage src={teacher.avatar} alt={teacher.fullName} data-ai-hint="teacher avatar" />
                                <AvatarFallback className="text-3xl">{teacher.fullName.charAt(0)}</AvatarFallback>
                            </Avatar>
                            <Button size="icon" className="absolute -bottom-2 -right-2 h-8 w-8 rounded-full">
                                <Camera className="h-4 w-4" />
                            </Button>
                        </div>
                    </div>
                    <div className="divide-y">
                        <SettingsListItem label="الاسم الكامل" value={teacher.fullName} onClick={() => setEditingField('fullName')} />
                        <SettingsListItem label="البريد الإلكتروني" value={teacher.email} onClick={() => setEditingField('email')} />
                        <SettingsListItem label="رقم الهاتف" value={teacher.phone} onClick={() => setEditingField('phone')} />
                        <SettingsListItem label="الوصف المهني" value="انقر للتعديل" onClick={() => setEditingField('description')} />
                    </div>
                </CardContent>
            </Card>
        );
    }
    
     const renderSecurityView = () => (
         <Card>
            {renderSubViewHeader("الأمان", () => setView('main'))}
            <CardContent className="p-0">
                <div className="divide-y">
                    <SettingsListItem label="تغيير كلمة المرور" onClick={() => { /* Logic to change password */ }} />
                </div>
                 <div className="p-4 mt-4">
                     <Button variant="destructive" className="w-full">حذف الحساب</Button>
                </div>
            </CardContent>
        </Card>
     );

    const renderAppearanceView = () => (
         <Card>
            {renderSubViewHeader("المظهر", () => setView('main'))}
             <CardContent className="p-0">
                <div className="divide-y">
                    <SettingsListItem label="تخصيص الألوان" onClick={() => { /* Logic to open theme customizer */ }} />
                </div>
            </CardContent>
        </Card>
    );

    const renderCurrentView = () => {
        switch (view) {
            case 'personal':
                return renderPersonalInfoView();
            case 'security':
                return renderSecurityView();
            case 'appearance':
                return renderAppearanceView();
            case 'main':
            default:
                return renderMainView();
        }
    };

    return <div className="space-y-6">{renderCurrentView()}</div>;
}

