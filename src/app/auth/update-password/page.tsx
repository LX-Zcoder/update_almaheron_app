
'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Image from 'next/image';
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm, FormProvider, Controller } from "react-hook-form";
import * as z from "zod";
import { Button } from "@/components/ui/button";
import {
  Form,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Loader2, Eye, EyeOff } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { supabase } from '@/lib/data';

const updatePasswordSchema = z.object({
  newPassword: z.string().min(8, { message: "يجب أن تكون كلمة المرور 8 أحرف على الأقل" }).regex(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).+$/, { message: "يجب أن تحتوي كلمة المرور على حرف كبير وصغير ورقم" }),
  confirmPassword: z.string(),
}).refine((data) => data.newPassword === data.confirmPassword, {
  message: "كلمتا المرور غير متطابقتين.",
  path: ["confirmPassword"],
});


function PasswordField({ name, label, placeholder }: { name: "newPassword" | "confirmPassword", label: string, placeholder: string }) {
  const { control } = useForm<z.infer<typeof updatePasswordSchema>>();
  const [showPassword, setShowPassword] = useState(false);

  return (
    <div className="space-y-2">
      <label htmlFor={name} className="text-sm font-medium">{label}</label>
      <div className="relative">
        <Controller
          name={name}
          control={control}
          render={({ field, fieldState }) => (
            <>
              <Input
                id={name}
                type={showPassword ? "text" : "password"}
                placeholder={placeholder}
                {...field}
                className={fieldState.error ? 'border-destructive' : ''}
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute inset-y-0 left-0 flex items-center px-3 text-muted-foreground"
              >
                {showPassword ? <EyeOff /> : <Eye />}
              </button>
            </>
          )}
        />
      </div>
      <p className="text-sm font-medium text-destructive">
        {control.getFieldState(name).error?.message}
      </p>
    </div>
  );
}


export default function UpdatePasswordPage() {
  const router = useRouter();
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const form = useForm<z.infer<typeof updatePasswordSchema>>({
    resolver: zodResolver(updatePasswordSchema),
    defaultValues: {
      newPassword: "",
      confirmPassword: "",
    },
    mode: 'onBlur',
  });

  useEffect(() => {
    // This effect runs once on mount to handle the session fragment
    const { data: { subscription } } = supabase.auth.onAuthStateChange((event, session) => {
        if (event === 'PASSWORD_RECOVERY') {
            // The user has followed the password recovery link.
            // We don't need to do anything here as the session is now active.
        }
    });

    return () => {
        subscription.unsubscribe();
    };
}, []);


  async function onSubmit(values: z.infer<typeof updatePasswordSchema>) {
    setIsSubmitting(true);
    setError(null);

    const { error: updateError } = await supabase.auth.updateUser({
      password: values.newPassword,
    });

    if (updateError) {
      setError("لم نتمكن من تحديث كلمة المرور. قد تكون صلاحية الرابط قد انتهت. يرجى المحاولة مرة أخرى.");
      toast({
        title: "خطأ في التحديث",
        description: "لم نتمكن من تحديث كلمة المرور. قد تكون صلاحية الرابط قد انتهت. يرجى المحاولة مرة أخرى.",
        variant: "destructive",
      });
    } else {
      toast({
        title: "تم تحديث كلمة المرور بنجاح",
        description: "يمكنك الآن تسجيل الدخول بكلمة مرورك الجديدة.",
        className: "bg-green-600 border-green-600 text-white",
      });
      router.push('/auth');
    }

    setIsSubmitting(false);
  }

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-background p-4" style={{fontFamily: 'Cairo, sans-serif'}}>
      <div className="text-center mb-8">
        <Image src="https://i.ibb.co/1Hvm9Kj/logo-removebg-preview.png" alt="Academy logo" width={48} height={48} className="mx-auto" />
        <h1 className="text-3xl font-bold mt-2">أكاديمية الماهرون</h1>
      </div>

      <Card className="w-full max-w-md">
        <CardHeader>
          <CardTitle>تعيين كلمة مرور جديدة</CardTitle>
          <CardDescription>
            أدخل كلمة مرور قوية وجديدة لحسابك.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <FormProvider {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                <PasswordField name="newPassword" label="كلمة المرور الجديدة" placeholder="••••••••" />
                <PasswordField name="confirmPassword" label="تأكيد كلمة المرور الجديدة" placeholder="••••••••" />

                {error && <p className="text-sm font-medium text-destructive">{error}</p>}
              
                <Button type="submit" className="w-full" disabled={isSubmitting}>
                    {isSubmitting && <Loader2 className="ml-2 h-4 w-4 animate-spin" />}
                    {isSubmitting ? 'جاري التحديث...' : 'تحديث كلمة المرور'}
                </Button>
            </form>
          </FormProvider>
        </CardContent>
      </Card>
    </div>
  );
}
