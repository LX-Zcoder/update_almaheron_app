
'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from '@/components/ui/sheet';
import {
  Menu,
  BookUser,
  PlaySquare,
  CalendarDays,
  TrendingUp,
  ShieldCheck,
  Globe,
  Star,
  Phone,
  Mail,
  MapPin,
  Download,
} from 'lucide-react';
import { useToast } from "@/hooks/use-toast";
import html2canvas from 'html2canvas';

const navLinks = [
  { href: '#features', label: 'المميزات' },
  { href: '#about', label: 'من نحن' },
  { href: '#contact', label: 'تواصل معنا' },
];

const features = [
  {
    icon: <BookUser className="w-12 h-12 text-primary" />,
    title: 'معلمون متخصصون',
    description: 'فريق من المعلمين والمعلمات المجازين في القراءات، لتقديم أفضل تجربة تعليمية.',
  },
  {
    icon: <PlaySquare className="w-12 h-12 text-primary" />,
    title: 'حصص مباشرة',
    description: 'دروس تفاعلية عبر الفيديو والصوت، تضمن التجويد الصحيح والتصحيح الفوري.',
  },
  {
    icon: <CalendarDays className="w-12 h-12 text-primary" />,
    title: 'مرونة في المواعيد',
    description: 'اختر الأوقات التي تناسبك من جدول حصص مرن، ليتناسب مع حياتك اليومية.',
  },
  {
    icon: <TrendingUp className="w-12 h-12 text-primary" />,
    title: 'متابعة التقدم',
    description: 'نظام متكامل لمتابعة تقدمك في الحفظ والمراجعة، مع تقارير دورية.',
  },
  {
    icon: <ShieldCheck className="w-12 h-12 text-primary" />,
    title: 'بيئة آمنة وداعمة',
    description: 'منصة مصممة لتوفير بيئة تعليمية إيجابية ومشجعة للجميع.',
  },
  {
    icon: <Globe className="w-12 h-12 text-primary" />,
    title: 'من أي مكان في العالم',
    description: 'خدماتنا متاحة لجميع الطلاب في جميع أنحاء العالم، كل ما تحتاجه هو اتصال بالإنترنت.',
  },
];

const Header = () => {
    const { toast } = useToast();

    const handleDownloadClick = () => {
        const element = document.documentElement;
        toast({
            title: "جاري إنشاء الصورة...",
            description: "قد تستغرق هذه العملية بضع لحظات.",
        });
        html2canvas(element, {
            useCORS: true, // Important for external images
            allowTaint: true,
            scrollY: -window.scrollY, // Capture the whole page
            windowWidth: document.documentElement.offsetWidth,
            windowHeight: document.documentElement.offsetHeight
        }).then(canvas => {
            const link = document.createElement('a');
            link.download = 'almaherun-landing-page.png';
            link.href = canvas.toDataURL('image/png');
            link.click();
             toast({
                title: "تم التحميل بنجاح!",
                description: "تم حفظ صورة التصميم في مجلد التنزيلات.",
                className: "bg-green-600 border-green-600 text-white",
            });
        }).catch(err => {
            console.error('oops, something went wrong!', err);
            toast({
                title: "حدث خطأ",
                description: "لم نتمكن من إنشاء الصورة. يرجى المحاولة مرة أخرى.",
                variant: "destructive",
            });
        });
    };

    return (
    <header className="bg-background/80 backdrop-blur-sm sticky top-0 z-50 border-b">
        <div className="container mx-auto flex items-center justify-between p-4">
            <Link href="/" className="flex items-center gap-2">
                <Image src="https://i.ibb.co/1Hvm9Kj/logo-removebg-preview.png" alt="Academy logo" width={32} height={32} />
                <span className="text-2xl font-bold text-primary">الماهرون</span>
            </Link>

            <nav className="hidden md:flex items-center gap-6">
                {navLinks.map((link) => (
                    <Link key={link.href} href={link.href} className="text-foreground/80 hover:text-primary transition-colors">
                        {link.label}
                    </Link>
                ))}
            </nav>

            <div className="hidden md:flex items-center gap-2">
                <Button onClick={handleDownloadClick} variant="outline">
                    <Download className="ml-2 h-4 w-4" />
                    تحميل التصميم
                </Button>
                <Button asChild variant="ghost">
                    <Link href="/auth">تسجيل الدخول</Link>
                </Button>
                <Button asChild>
                    <Link href="/auth">إنشاء حساب</Link>
                </Button>
            </div>

            <Sheet>
                <SheetTrigger asChild>
                    <Button variant="ghost" size="icon" className="md:hidden">
                        <Menu className="h-6 w-6" />
                        <span className="sr-only">Open menu</span>
                    </Button>
                </SheetTrigger>
                <SheetContent side="right" className="w-[300px] sm:w-[400px]">
                    <SheetHeader>
                      <SheetTitle className="sr-only">القائمة الرئيسية</SheetTitle>
                    </SheetHeader>
                    <nav className="flex flex-col gap-4 mt-8">
                        {navLinks.map((link) => (
                            <Link key={link.href} href={link.href} className="text-lg p-2 rounded-md hover:bg-muted">
                                {link.label}
                            </Link>
                        ))}
                         <Button onClick={handleDownloadClick} variant="outline" className="mt-4">
                            <Download className="ml-2 h-4 w-4" />
                            تحميل التصميم
                        </Button>
                    </nav>
                     <div className="absolute bottom-8 right-6 left-6 flex flex-col gap-2">
                         <Button asChild variant="outline">
                            <Link href="/auth">تسجيل الدخول</Link>
                        </Button>
                        <Button asChild>
                            <Link href="/auth">إنشاء حساب</Link>
                        </Button>
                    </div>
                </SheetContent>
            </Sheet>
        </div>
    </header>
    )
};

const HeroSection = () => (
    <section id="hero" className="relative h-[60vh] min-h-[500px] flex items-center justify-center text-white">
        <div className="absolute inset-0 bg-black/60 z-10" />
        <Image
            src="https://placehold.co/1600x900.png"
            alt="Quran book"
            fill
            style={{ objectFit: 'cover' }}
            className="z-0"
            data-ai-hint="quran book"
            crossOrigin="anonymous"
        />
        <div className="relative z-20 text-center container mx-auto px-4">
            <h1 className="text-4xl md:text-6xl font-headline font-bold mb-4">
                منصة الماهرون لتحفيظ القرآن الكريم أونلاين
            </h1>
            <p className="text-lg md:text-xl max-w-3xl mx-auto">
                انضم إلينا لتبدأ رحلتك في حفظ وتجويد القرآن الكريم على يد معلمين متخصصين، في أي وقت ومن أي مكان.
            </p>
            <div className="mt-8 flex justify-center gap-4">
                <Button asChild size="lg">
                    <Link href="/auth">ابدأ الآن مجاناً</Link>
                </Button>
                <Button asChild size="lg" variant="secondary">
                     <Link href="/auth">تسجيل الدخول</Link>
                </Button>
            </div>
        </div>
    </section>
);

const FeaturesSection = () => (
    <section id="features" className="py-20 bg-muted/50">
        <div className="container mx-auto px-4">
            <div className="text-center mb-12">
                <h2 className="text-3xl md:text-4xl font-bold text-primary">مميزات منصة الماهرون</h2>
                <p className="text-muted-foreground mt-2 max-w-2xl mx-auto">
                    نقدم لكم مجموعة من أفضل الأدوات والميزات لتسهيل رحلتكم في تعلم القرآن الكريم.
                </p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                {features.map((feature, index) => (
                    <Card key={index} className="text-center p-6 shadow-md hover:shadow-xl hover:-translate-y-2 transition-transform duration-300">
                        <div className="flex justify-center mb-4">{feature.icon}</div>
                        <h3 className="text-xl font-bold mb-2">{feature.title}</h3>
                        <p className="text-muted-foreground">{feature.description}</p>
                    </Card>
                ))}
            </div>
        </div>
    </section>
);

const AboutSection = () => (
  <section id="about" className="py-20">
    <div className="container mx-auto px-4">
      <div className="text-center mb-12">
        <h2 className="text-3xl md:text-4xl font-bold text-primary">من نحن</h2>
      </div>
      <div className="grid md:grid-cols-2 gap-12 items-center">
        <div className="space-y-4 text-lg text-muted-foreground">
          <p>
            في منصة الماهرون، نؤمن بأن تعلم القرآن الكريم يجب أن يكون متاحاً للجميع، بغض النظر عن موقعهم الجغرافي أو جدولهم الزمني. لذلك، قمنا ببناء هذه المنصة لتوفير تجربة تعليمية فريدة وميسرة لتحفيظ وتجويد كتاب الله.
          </p>
          <p>
            نحن نجمع بين أحدث التقنيات وأفضل الممارسات التعليمية لضمان جودة التعليم. فريقنا من المعلمين المجازين ملتزم بتوجيه كل طالب في رحلته الروحانية.
          </p>
           <p>
            هدفنا هو تمكينك من الارتباط بالقرآن الكريم، فهمه، وتطبيقه في حياتك اليومية.
          </p>
        </div>
        <div>
          <Image
            src="https://placehold.co/600x400.png"
            alt="Muslim student"
            width={600}
            height={400}
            className="rounded-lg shadow-lg"
            data-ai-hint="muslim student"
            crossOrigin="anonymous"
          />
        </div>
      </div>
    </div>
  </section>
);

const CtaSection = () => (
    <section id="cta" className="py-20 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4 text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">هل أنت مستعد لبدء رحلتك القرآنية؟</h2>
            <p className="text-lg md:text-xl max-w-3xl mx-auto mb-8">
                انضم إلى آلاف الطلاب الذين بدؤوا رحلتهم معنا. سجل الآن وابدأ في تحفيظ القرآن الكريم.
            </p>
            <Button asChild size="lg" variant="secondary">
                <Link href="/auth">سجل مجاناً</Link>
            </Button>
        </div>
    </section>
);

const ContactSection = () => (
  <section id="contact" className="py-20 bg-muted/50">
    <div className="container mx-auto px-4">
      <div className="text-center mb-12">
        <h2 className="text-3xl md:text-4xl font-bold text-primary">تواصل معنا</h2>
        <p className="text-muted-foreground mt-2">نحن هنا للإجابة على جميع استفساراتكم.</p>
      </div>
      <div className="grid md:grid-cols-2 gap-8">
         <Card className="p-6">
            <h3 className="text-xl font-bold mb-4">معلومات الاتصال</h3>
            <ul className="space-y-4 text-muted-foreground">
              <li className="flex items-center gap-3">
                <MapPin className="w-5 h-5 text-primary" />
                <span>القاهرة، مصر</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-primary" />
                <a href="tel:+201234567890" className="hover:text-primary">+20 123 456 7890</a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-primary" />
                <a href="mailto:info@almahirun.com" className="hover:text-primary">info@almahirun.com</a>
              </li>
            </ul>
        </Card>
         <Card className="p-6">
            <h3 className="text-xl font-bold mb-4">أرسل لنا رسالة</h3>
            <form className="space-y-4">
                <Input placeholder="الاسم الكامل" />
                <Input type="email" placeholder="البريد الإلكتروني" />
                <Textarea placeholder="رسالتك" rows={5} />
                <Button type="submit" className="w-full">إرسال الرسالة</Button>
            </form>
        </Card>
      </div>
    </div>
  </section>
);

const Footer = () => (
  <footer className="bg-foreground text-background">
    <div className="container mx-auto px-4 py-12">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
        <div>
          <h3 className="text-lg font-bold mb-4">الماهرون</h3>
          <p className="text-sm text-background/70">
            منصة تعليمية متخصصة في تحفيظ وتجويد القرآن الكريم عبر الإنترنت.
          </p>
        </div>
        <div>
          <h3 className="text-lg font-bold mb-4">روابط سريعة</h3>
          <ul className="space-y-2">
            {navLinks.map(link => (
              <li key={link.href}>
                <Link href={link.href} className="text-sm text-background/70 hover:text-background">{link.label}</Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
           <h3 className="text-lg font-bold mb-4">قانوني</h3>
           <ul className="space-y-2">
              <li><Link href="#" className="text-sm text-background/70 hover:text-background">سياسة الخصوصية</Link></li>
              <li><Link href="#" className="text-sm text-background/70 hover:text-background">شروط الاستخدام</Link></li>
           </ul>
        </div>
         <div>
          <h3 className="text-lg font-bold mb-4">تابعنا</h3>
           <div className="flex gap-4">
              {/* Add social links here */}
           </div>
        </div>
      </div>
      <div className="border-t border-background/20 pt-8 text-center text-sm text-background/60">
        <p>جميع الحقوق محفوظة © {new Date().getFullYear()} منصة الماهرون</p>
      </div>
    </div>
  </footer>
);


export default function LandingPage() {
    return (
        <div className="bg-background text-foreground">
            <Header />
            <main>
                <HeroSection />
                <FeaturesSection />
                <AboutSection />
                <CtaSection />
                <ContactSection />
            </main>
            <Footer />
        </div>
    );
}
