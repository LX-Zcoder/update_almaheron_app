
'use client';

import { useState, ReactNode, useEffect } from 'react';
import { Card, CardHeader, CardTitle, CardContent, CardDescription, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar';
import { ChevronLeft, Camera, Loader2, Lock } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import Loading from '@/app/loading';
import { useUserData } from '@/hooks/useUser';
import { db, storage } from '@/lib/firebase';
import { doc, updateDoc, addDoc, collection, serverTimestamp } from 'firebase/firestore';
import { ref, uploadString, getDownloadURL } from 'firebase/storage';
import { User } from '@/lib/types';


const SettingsListItem = ({ label, value, onClick, disabled = false }: { label: string, value?: string, onClick: () => void, disabled?: boolean }) => (
    <button onClick={onClick} className="flex items-center justify-between w-full text-right p-4 border-b transition-colors hover:bg-muted/50 disabled:opacity-50 disabled:cursor-not-allowed" disabled={disabled}>
        <div>
            <p className="font-semibold">{label}</p>
            {value && <p className="text-sm text-muted-foreground">{value}</p>}
        </div>
        <ChevronLeft className="h-5 w-5 text-muted-foreground" />
    </button>
);


function EditableFieldView({ title, onSave, onCancel, children, isChangeRequest = false, isLoading = false }: { title: string, onSave: () => void, onCancel: () => void, children: ReactNode, isChangeRequest?: boolean, isLoading?: boolean }) {
    return (
        <div className="p-4">
            <div className="space-y-4">
               {children}
            </div>
             <div className="flex justify-end gap-2 mt-6">
                <Button variant="ghost" onClick={onCancel} disabled={isLoading}>إلغاء</Button>
                <Button onClick={onSave} disabled={isLoading}>
                    {isLoading && <Loader2 className="ml-2 h-4 w-4 animate-spin" />}
                    {isChangeRequest ? 'إرسال طلب التغيير' : 'حفظ التغييرات'}
                </Button>
            </div>
        </div>
    )
}

export default function TeacherProfilePage() {
    const { userData: teacher, loading: pageIsLoading } = useUserData();
    const [view, setView] = useState('main'); // 'main', 'personal', 'security'
    const [editingField, setEditingField] = useState<string | null>(null); // 'fullName', 'email', 'phone', 'description', 'password'
    
    const [tempData, setTempData] = useState<Partial<User>>({});
    const [newPassword, setNewPassword] = useState('');
    const [avatarPreview, setAvatarPreview] = useState<string | null>(null);
    const [avatarFile, setAvatarFile] = useState<File | null>(null);

    const [isLoading, setIsLoading] = useState(false);
    const { toast } = useToast();
    
     useEffect(() => {
        if (teacher) {
            setAvatarPreview(teacher.avatarUrl);
        }
    }, [teacher]);

    const handleSave = async (field: keyof User | 'password') => {
        if (!teacher) return;
        setIsLoading(true);

        try {
            if (field === 'password') {
                // Password change should be handled via Firebase Auth functions
                toast({ title: "ميزة تغيير كلمة المرور قيد التطوير", variant: "default" });
            } else {
                 const updatePayload: Partial<User> = { [field]: tempData[field] };
                 const userRef = doc(db, 'users', teacher.uid);
                 await updateDoc(userRef, updatePayload);
                 toast({ title: "تم حفظ التغييرات بنجاح!", className: "bg-green-600 text-white" });
            }
        } catch(e) {
            toast({ title: "حدث خطأ", description: "لم نتمكن من حفظ التغييرات.", variant: 'destructive' });
        } finally {
            setIsLoading(false);
            setEditingField(null);
            setTempData({});
            setNewPassword('');
        }
    };
    
    const handleAvatarChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            setAvatarFile(file);
            const reader = new FileReader();
            reader.onloadend = () => {
                setAvatarPreview(reader.result as string);
            };
            reader.readAsDataURL(file);
        }
    };
    
    const handleChangeRequest = async (field: 'description' | 'avatar') => {
        if (!teacher) return;
        setIsLoading(true);
        
        try {
            let payload: any = {
                type: field,
                teacherId: teacher.uid,
                oldData: {},
                newData: {},
            };
            let title = '';

            if (field === 'description') {
                payload.oldData = { description: teacher.description };
                payload.newData = { description: tempData.description };
                title = `طلب تحديث الوصف`;
                const userRef = doc(db, 'users', teacher.uid);
                await updateDoc(userRef, { descriptionStatus: 'pending' });

            } else { // avatar
                if(!avatarFile || !avatarPreview) {
                    toast({title: "خطأ", description: "الرجاء اختيار صورة.", variant: 'destructive'});
                    setIsLoading(false);
                    return;
                }
                const storageRef = ref(storage, `change-requests/${teacher.uid}/${Date.now()}_${avatarFile.name}`);
                await uploadString(storageRef, avatarPreview, 'data_url');
                const newAvatarUrl = await getDownloadURL(storageRef);
                
                payload.oldData = { avatarUrl: teacher.avatarUrl };
                payload.newData = { avatarUrl: newAvatarUrl };
                title = `طلب تحديث الصورة الشخصية`;
            }

            await addDoc(collection(db, 'notifications'), {
                sender: { uid: teacher.uid, name: teacher.name, avatar: teacher.avatarUrl },
                createdAt: serverTimestamp(),
                type: 'approval_request',
                title: title,
                details: `قام المعلم ${teacher.name} بطلب تحديث.`,
                isRead: false,
                payload: payload
            });

            toast({
                title: "تم إرسال طلب التغيير بنجاح",
                description: "طلبك قيد المراجعة من قبل الإدارة.",
                className: "bg-blue-600 border-blue-600 text-white",
            });

        } catch (e: any) {
            console.error("Change Request Error: ", e);
            toast({ title: "حدث خطأ", description: e.message, variant: 'destructive' });
        }
       
        setIsLoading(false);
        setEditingField(null);
        setTempData({});
        setAvatarFile(null);
    };

    const handleEditClick = (field: keyof User | 'password' | 'description') => {
        setEditingField(field);
        if (field !== 'password' && teacher) {
            setTempData({ [field]: teacher[field as keyof User] });
        }
    };

    if (pageIsLoading || !teacher) return <Loading />;

    const renderMainView = () => (
        <Card>
            <CardHeader>
                <CardTitle>الإعدادات والملف الشخصي</CardTitle>
                <CardDescription>إدارة ملفك الشخصي وإعدادات حسابك.</CardDescription>
            </CardHeader>
            <CardContent className="p-0">
                <div className="divide-y">
                     <SettingsListItem label="المعلومات الشخصية" onClick={() => setView('personal')} />
                     <SettingsListItem label="الأمان" onClick={() => setView('security')} />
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
            let title, fieldComponent, isChangeReq = false;
            let onSaveHandler: () => void = () => {};

            switch(editingField) {
                case 'name':
                    title = 'تعديل الاسم الكامل';
                    fieldComponent = <Input defaultValue={tempData.name || teacher.name} onChange={(e) => setTempData(p => ({...p, name: e.target.value}))} />;
                    onSaveHandler = () => handleSave('name');
                    break;
                case 'phone':
                     title = 'تعديل رقم الهاتف';
                    fieldComponent = <Input type="tel" defaultValue={tempData.phone || teacher.phone} onChange={(e) => setTempData(p => ({...p, phone: e.target.value}))} />;
                    onSaveHandler = () => handleSave('phone');
                    break;
                case 'description':
                     title = 'تعديل الوصف المهني';
                    fieldComponent = <Textarea rows={6} defaultValue={tempData.description || teacher.description} onChange={(e) => setTempData(p => ({...p, description: e.target.value}))} />;
                    isChangeReq = true;
                    onSaveHandler = () => handleChangeRequest('description');
                    break;
            }
            return (
                <Card>
                    {renderSubViewHeader(title || '', () => setEditingField(null))}
                     <CardContent>
                         <EditableFieldView 
                            title={title || ''}
                            onSave={onSaveHandler}
                            onCancel={() => setEditingField(null)}
                            isChangeRequest={isChangeReq}
                            isLoading={isLoading}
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
                                <AvatarImage src={avatarPreview || ''} alt={teacher.name} data-ai-hint="teacher avatar" />
                                <AvatarFallback className="text-3xl">{teacher.name.charAt(0)}</AvatarFallback>
                            </Avatar>
                            <Button asChild size="icon" className="absolute -bottom-2 -right-2 h-8 w-8 rounded-full cursor-pointer">
                                <label htmlFor="avatar-upload">
                                    <Camera className="h-4 w-4" />
                                    <span className="sr-only">تغيير الصورة</span>
                                </label>
                            </Button>
                            <Input id="avatar-upload" type="file" className="hidden" accept="image/*" onChange={handleAvatarChange} />
                        </div>
                        {avatarFile && (
                             <Button variant="outline" size="sm" onClick={() => handleChangeRequest('avatar')} disabled={isLoading}>
                                {isLoading ? <Loader2 className="h-4 w-4 animate-spin" /> : 'إرسال طلب تغيير الصورة'}
                             </Button>
                        )}
                    </div>
                    <div className="divide-y">
                        <SettingsListItem label="الاسم الكامل" value={teacher.name} onClick={() => handleEditClick('name')} />
                        <SettingsListItem label="البريد الإلكتروني" value={teacher.email} disabled={true} onClick={() => toast({title: "لا يمكن تغيير البريد الإلكتروني حاليًا.", variant: "default"})} />
                        <SettingsListItem label="رقم الهاتف" value={teacher.phone} onClick={() => handleEditClick('phone')} />
                        <SettingsListItem label="الوصف المهني" value="انقر للتعديل" onClick={() => handleEditClick('description')} />
                    </div>
                </CardContent>
            </Card>
        );
    }
    
     const renderSecurityView = () => (
         <Card>
            {renderSubViewHeader("الأمان", () => setView('main'))}
            <CardContent className="pt-6">
                {editingField === 'password' ? (
                    <EditableFieldView 
                        title="تغيير كلمة المرور"
                        onSave={() => handleSave('password')}
                        onCancel={() => setEditingField(null)}
                        isLoading={isLoading}
                    >
                         <Input type="password" placeholder="أدخل كلمة المرور الجديدة" value={newPassword} onChange={(e) => setNewPassword(e.target.value)} />
                    </EditableFieldView>
                ) : (
                    <>
                        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between rounded-lg border p-4 gap-4">
                            <div className="flex items-center gap-3">
                                <Lock className="h-6 w-6 text-primary" />
                                <div>
                                    <Label>كلمة المرور</Label>
                                    <p className="text-sm text-muted-foreground">
                                        يوصى بتغيير كلمة المرور بشكل دوري.
                                    </p>
                                </div>
                            </div>
                            <Button variant="outline" className="w-full sm:w-auto flex-shrink-0" onClick={() => handleEditClick('password')}>تغيير</Button>
                        </div>
                         <CardFooter className="border-t px-0 pt-4 mt-4">
                             <Button variant="destructive" onClick={() => toast({ title: "هذه الميزة قيد التطوير", variant: "default"})}>حذف الحساب</Button>
                         </CardFooter>
                    </>
                )}
            </CardContent>
        </Card>
     );

    const renderCurrentView = () => {
        switch (view) {
            case 'personal':
                return renderPersonalInfoView();
            case 'security':
                return renderSecurityView();
            case 'main':
            default:
                return renderMainView();
        }
    };

    return (
        <div className="space-y-6">
            {renderCurrentView()}
        </div>
    );
}

