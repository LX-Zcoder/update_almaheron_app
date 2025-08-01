
'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm, FormProvider, useFormContext } from "react-hook-form";
import * as z from "zod";
import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Input } from "@/components/ui/input";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Camera, Eye, EyeOff, Loader2 } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { useRouter } from 'next/navigation';
import { auth, db, storage } from '@/lib/firebase';
import { createUserWithEmailAndPassword, signInWithEmailAndPassword } from 'firebase/auth';
import { doc, setDoc, serverTimestamp, getDoc } from 'firebase/firestore';
import { ref, uploadString, getDownloadURL } from 'firebase/storage';
import Loading from '@/app/loading';
import { UserRole } from '@/lib/types';

// Schemas remain the same as they validate form input
const loginSchema = z.object({
  email: z.string().email({ message: "البريد الإلكتروني المدخل غير صحيح." }),
  password: z.string().min(1, { message: "كلمة المرور مطلوبة" }),
});

const registerSchema = z.object({
  profileImage: z.any().optional(),
  fullName: z.string().min(3, { message: "يجب أن يكون الاسم 3 أحرف على الأقل" }).max(50, { message: "يجب أن يكون الاسم 50 حرفًا على الأكثر" }),
  phoneNumber: z.string().regex(/^01[0-9]{9}$/, { message: "رقم الهاتف غير صحيح" }),
  email: z.string().email({ message: "البريد الإلكتروني غير صحيح" }),
  password: z.string().min(8, { message: "يجب أن تكون كلمة المرور 8 أحرف على الأقل" }).regex(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).+$/, { message: "يجب أن تحتوي كلمة المرور على حرف كبير وصغير ورقم" }),
  gender: z.enum(["male", "female"], { required_error: "الجنس مطلوب" }),
  userType: z.enum(["student", "teacher"], { required_error: "نوع المستخدم مطلوب" }),
}).refine(data => data.profileImage, {
    message: "صورة البروفايل مطلوبة.",
    path: ["profileImage"],
});

export default function AuthPage() {
  const [isLogin, setIsLogin] = useState(true);

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-background p-4" style={{fontFamily: 'Cairo, sans-serif'}}>
      <div className="text-center mb-8">
        <Image src="/image/logo.png" alt="Academy logo" width={48} height={48} className="mx-auto" />
        <h1 className="text-3xl font-bold mt-2">أكاديمية الماهرون</h1>
      </div>
      
      {isLogin ? <LoginForm setIsLogin={setIsLogin} /> : <RegisterForm setIsLogin={setIsLogin} />}
    </div>
  );
}

function LoginForm({ setIsLogin }: { setIsLogin: (value: boolean) => void }) {
  const { toast } = useToast();
  const router = useRouter();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const form = useForm<z.infer<typeof loginSchema>>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: "",
      password: "",
    },
    mode: 'onBlur',
  });

  async function onSubmit(values: z.infer<typeof loginSchema>) {
    setIsSubmitting(true);
    try {
      const userCredential = await signInWithEmailAndPassword(auth, values.email, values.password);
      const user = userCredential.user;

      // Get user role from Firestore
      const userDoc = await getDoc(doc(db, 'users', user.uid));
      if (!userDoc.exists()) {
        throw new Error("لم يتم العثور على بيانات المستخدم.");
      }
      const userData = userDoc.data();
      
      toast({
        title: `مرحباً بعودتك، ${userData.name}!`,
        className: 'bg-green-600 text-white',
      });
    
      // Redirect based on role
      switch (userData.type) {
        case 'admin':
          router.push('/admin/dashboard');
          break;
        case 'teacher':
          router.push('/teacher/dashboard');
          break;
        case 'student':
          router.push('/student/dashboard');
          break;
        default:
          router.push('/');
      }
    } catch (error: any) {
      console.error("Login Error:", error);
      toast({
        title: "خطأ في تسجيل الدخول",
        description: "البريد الإلكتروني أو كلمة المرور غير صحيحة.",
        variant: "destructive",
      });
      setIsSubmitting(false);
    }
  }

  function PasswordField({ name, label, placeholder }: { name: "password", label: string, placeholder: string }) {
    const { control } = useFormContext();
    const [showPassword, setShowPassword] = useState(false);

    return (
        <FormField
        control={control}
        name={name}
        render={({ field }) => (
            <FormItem>
            <FormLabel>{label}</FormLabel>
            <FormControl>
                <div className="relative">
                <Input
                    type={showPassword ? "text" : "password"}
                    placeholder={placeholder}
                    {...field}
                />
                <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute inset-y-0 left-0 flex items-center px-3 text-muted-foreground"
                >
                    {showPassword ? <EyeOff /> : <Eye />}
                </button>
                </div>
            </FormControl>
            <FormMessage />
            </FormItem>
        )}
        />
    );
  }

  return (
    <Card className="w-full max-w-md">
      <CardHeader>
        <CardTitle>تسجيل الدخول</CardTitle>
      </CardHeader>
      <CardContent>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
            <FormField
              control={form.control}
              name="email"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>البريد الإلكتروني</FormLabel>
                  <FormControl>
                    <Input placeholder="example@email.com" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <PasswordField name="password" label="كلمة المرور" placeholder="••••••••" />
            
            <Button type="submit" className="w-full h-12 text-lg" style={{backgroundColor: '#1E3A8A'}} disabled={isSubmitting}>
              {isSubmitting && <Loader2 className="ml-2 h-5 w-5 animate-spin" />}
              {isSubmitting ? 'جاري التحقق...' : 'تسجيل الدخول'}
            </Button>
          </form>
        </Form>
        <div className="mt-4 text-center">
          <Link href="/auth/forgot-password" className="text-sm text-primary hover:underline">
            نسيت كلمة المرور؟
          </Link>
          <p className="mt-2 text-sm">
            ليس لديك حساب؟{' '}
            <button onClick={() => setIsLogin(false)} className="text-primary hover:underline font-semibold">
              إنشاء حساب جديد
            </button>
          </p>
        </div>
      </CardContent>
    </Card>
  );
}

function RegisterForm({ setIsLogin }: { setIsLogin: (value: boolean) => void }) {
  const { toast } = useToast();
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();

  const form = useForm<z.infer<typeof registerSchema>>({
    resolver: zodResolver(registerSchema),
    defaultValues: {
        fullName: "",
        phoneNumber: "",
        email: "",
        password: "",
    },
    mode: 'onBlur',
  });

  const [preview, setPreview] = useState<string | null>(null);

  async function onSubmit(values: z.infer<typeof registerSchema>) {
    setIsLoading(true);
    
    try {
        // 1. Create user in Firebase Auth
        const userCredential = await createUserWithEmailAndPassword(auth, values.email, values.password);
        const user = userCredential.user;

        // 2. Upload profile image to Firebase Storage
        const storageRef = ref(storage, `avatars/${user.uid}/profile.jpg`);
        await uploadString(storageRef, preview!, 'data_url');
        const avatarUrl = await getDownloadURL(storageRef);
        
        // 3. Create user document in Firestore
        const userDocRef = doc(db, 'users', user.uid);
        await setDoc(userDocRef, {
            name: values.fullName,
            email: values.email,
            phone: values.phoneNumber,
            type: values.userType,
            avatarUrl: avatarUrl,
            gender: values.gender,
            status: 'active',
            createdAt: serverTimestamp(),
            // Add other fields based on user type
            ...(values.userType === 'student' && {
                subscriptionEndDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000)
            }),
            ...(values.userType === 'teacher' && {
                description: 'مدرس جديد، في انتظار تحديث الوصف.',
                specialty: 'تجويد وقراءات',
                achievements: ['حاصل على شهادات متعددة'],
                descriptionStatus: 'approved',
            })
        });

        toast({
            title: "تم إنشاء الحساب بنجاح!",
            description: "جاري توجيهك إلى لوحة التحكم...",
            className: "bg-green-600 border-green-600 text-white",
        });

        // 4. Redirect user
        switch (values.userType) {
            case 'student':
                router.push('/student/dashboard');
                break;
            case 'teacher':
                router.push('/teacher/dashboard');
                break;
            default:
                router.push('/');
        }
    } catch (error: any) {
        console.error("Registration Error:", error);
        toast({
            title: "خطأ في التسجيل",
            description: error.code === 'auth/email-already-in-use' ? 'هذا البريد الإلكتروني مستخدم بالفعل.' : 'حدث خطأ غير متوقع.',
            variant: "destructive",
        });
        setIsLoading(false);
    }
  }
  
  if (isLoading) {
    return <Loading />;
  }
  
  function PasswordField({ name, label, placeholder }: { name: "password", label: string, placeholder: string }) {
    const { control } = useFormContext();
    const [showPassword, setShowPassword] = useState(false);

    return (
        <FormField
        control={control}
        name={name}
        render={({ field }) => (
            <FormItem>
            <FormLabel>{label}</FormLabel>
            <FormControl>
                <div className="relative">
                <Input
                    type={showPassword ? "text" : "password"}
                    placeholder={placeholder}
                    {...field}
                />
                <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute inset-y-0 left-0 flex items-center px-3 text-muted-foreground"
                >
                    {showPassword ? <EyeOff /> : <Eye />}
                </button>
                </div>
            </FormControl>
            <FormMessage />
            </FormItem>
        )}
        />
    );
  }

  return (
    <Card className="w-full max-w-md">
      <CardHeader>
        <CardTitle>إنشاء حساب جديد</CardTitle>
      </CardHeader>
      <CardContent>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
            <FormField
              control={form.control}
              name="profileImage"
              render={({ field }) => (
                <FormItem className="flex flex-col items-center">
                   <FormControl>
                    <div className="relative">
                      <Avatar className="w-32 h-32 border-2 border-muted">
                        <AvatarImage src={preview || ''} alt="Profile Preview" />
                        <AvatarFallback>
                          <Camera className="w-12 h-12 text-muted-foreground" />
                        </AvatarFallback>
                      </Avatar>
                      <label htmlFor="profileImageInput" className="absolute bottom-1 right-1 bg-primary text-primary-foreground p-2 rounded-full cursor-pointer hover:bg-primary/90">
                         <Camera className="w-4 h-4" />
                      </label>
                      <input
                        id="profileImageInput"
                        type="file"
                        accept="image/*"
                        className="hidden"
                        onChange={(e) => {
                           const file = e.target.files?.[0];
                           if (file) {
                               field.onChange(file);
                               const reader = new FileReader();
                               reader.onloadend = () => {
                                   setPreview(reader.result as string);
                               };
                               reader.readAsDataURL(file);
                           }
                        }}
                       />
                    </div>
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            
            <FormField
              control={form.control}
              name="fullName"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>الاسم الكامل</FormLabel>
                  <FormControl>
                    <Input placeholder="أدخل اسمك الكامل" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="phoneNumber"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>رقم الهاتف</FormLabel>
                  <FormControl>
                    <Input type="tel" placeholder="01xxxxxxxxx" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="email"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>البريد الإلكتروني</FormLabel>
                  <FormControl>
                    <Input type="email" placeholder="example@email.com" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            
            <PasswordField name="password" label="كلمة المرور" placeholder="كلمة مرور قوية" />

            <FormField
              control={form.control}
              name="gender"
              render={({ field }) => (
                <FormItem className="space-y-3">
                  <FormLabel>الجنس</FormLabel>
                  <FormControl>
                    <RadioGroup
                      onValueChange={field.onChange}
                      defaultValue={field.value}
                      className="flex space-x-4"
                    >
                      <FormItem className="flex items-center space-x-2 space-x-reverse">
                        <FormControl>
                          <RadioGroupItem value="male" />
                        </FormControl>
                        <FormLabel className="font-normal">ذكر</FormLabel>
                      </FormItem>
                      <FormItem className="flex items-center space-x-2 space-x-reverse">
                        <FormControl>
                          <RadioGroupItem value="female" />
                        </FormControl>
                        <FormLabel className="font-normal">أنثى</FormLabel>
                      </FormItem>
                    </RadioGroup>
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="userType"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>أنا أسجل كـ</FormLabel>
                  <Select onValueChange={field.onChange} defaultValue={field.value}>
                    <FormControl>
                      <SelectTrigger>
                        <SelectValue placeholder="اختر نوع المستخدم" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      <SelectItem value="student">طالب</SelectItem>
                      <SelectItem value="teacher">معلم</SelectItem>
                    </SelectContent>
                  </Select>
                  <FormMessage />
                </FormItem>
              )}
            />
            
            <Button type="submit" className="w-full h-12 text-lg" style={{backgroundColor: '#1E3A8A'}} disabled={isLoading}>
                {isLoading && <Loader2 className="ml-2 h-5 w-5 animate-spin" />}
                {isLoading ? 'جاري إنشاء الحساب...' : 'إنشاء حساب'}
            </Button>
          </form>
        </Form>
        <div className="mt-4 text-center">
            <p className="mt-2 text-sm">
                لديك حساب بالفعل؟{' '}
                <button onClick={() => setIsLogin(true)} className="text-primary hover:underline font-semibold">
                سجل دخول
                </button>
            </p>
        </div>
      </CardContent>
    </Card>
  );
}
