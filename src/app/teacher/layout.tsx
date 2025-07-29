
'use client';

import * as React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname, useRouter } from 'next/navigation';
import {
  Home,
  PlusCircle,
  Settings,
  Sun,
  Moon,
  LogOut,
  User as UserIcon,
  Users,
  Radio,
  PanelLeft,
  Download,
} from 'lucide-react';
import {
  Sidebar,
  SidebarProvider,
  SidebarHeader,
  SidebarContent,
  SidebarFooter,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarInset,
  SidebarTrigger,
  useSidebar
} from '@/components/ui/sidebar';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetDescription } from '@/components/ui/sheet';
import { db, User } from '@/lib/data';
import { useToast } from "@/hooks/use-toast";
import html2canvas from 'html2canvas';


const menuItems = [
    { href: '/teacher/dashboard', label: 'الرئيسية', icon: Home },
    { href: '/teacher/sessions', label: 'الحلقات', icon: Radio },
    { href: '/teacher/students', label: 'الطلاب', icon: Users },
    { href: '/teacher/profile', label: 'الإعدادات', icon: Settings },
];

const BottomNavItem = ({ href, label, icon: Icon, isActive }: { href: string; label: string; icon: React.ElementType; isActive: boolean; }) => (
    <Link href={href} className={`flex flex-col items-center justify-center gap-1 p-2 rounded-md text-xs w-full h-full ${isActive ? 'text-primary' : 'text-muted-foreground'}`}>
        <Icon className="h-5 w-5 mb-0.5" />
        <span>{label}</span>
    </Link>
);

const BottomNavBar = ({ items }: { items: typeof menuItems }) => {
    const pathname = usePathname();
    return (
        <div className="md:hidden fixed bottom-0 left-0 right-0 bg-background/95 backdrop-blur-sm border-t z-50">
            <div className="flex justify-around items-center h-16">
                {items.map(item => (
                    <BottomNavItem 
                        key={item.href}
                        href={item.href}
                        label={item.label}
                        icon={item.icon}
                        isActive={pathname.startsWith(item.href)}
                    />
                ))}
            </div>
        </div>
    );
};


function TeacherLayoutContent({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const router = useRouter();
  const [theme, setTheme] = React.useState('light');
  const [isNotificationsOpen, setNotificationsOpen] = React.useState(false);
  const [teacher, setTeacher] = React.useState<User | null>(null);
  const { isMobile, setOpenMobile, toggleSidebar } = useSidebar();
  const { toast } = useToast();

  const handleDownloadClick = () => {
    const element = document.documentElement;
    toast({
        title: "جاري إنشاء الصورة...",
        description: "قد تستغرق هذه العملية بضع لحظات.",
    });
    html2canvas(element, {
        useCORS: true,
        allowTaint: true,
        scrollY: -window.scrollY,
        windowWidth: document.documentElement.offsetWidth,
        windowHeight: document.documentElement.offsetHeight,
    }).then(canvas => {
        const link = document.createElement('a');
        const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
        link.download = `teacher-design-${timestamp}.png`;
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

  React.useEffect(() => {
    const currentUser = db.getCurrentUser();
    if (currentUser && currentUser.type === 'teacher') {
        setTeacher(currentUser);
        if (currentUser.subscriptionEndDate && new Date(currentUser.subscriptionEndDate) < new Date()) {
          router.push('/subscription/expired');
        }
    } else {
        router.push('/');
    }
  }, [router, pathname]);


  const toggleTheme = () => {
    const newTheme = theme === 'light' ? 'dark' : 'light';
    setTheme(newTheme);
    document.documentElement.classList.toggle('dark', newTheme === 'dark');
  };

  const sidebarMenuItems = [
      { href: '/teacher/dashboard', label: 'الرئيسية', icon: Home },
      { href: '/teacher/sessions', label: 'الحلقات', icon: Radio },
      { href: '/teacher/students', label: 'الطلاب', icon: Users },
      { href: '/teacher/profile', label: 'الإعدادات', icon: Settings },
  ];

    const getPageTitle = () => {
      const currentItem = sidebarMenuItems.find(item => pathname.startsWith(item.href));
       if (pathname.startsWith('/teacher/profile')) return 'الملف الشخصي والإعدادات';
      return currentItem ? currentItem.label : 'لوحة تحكم المعلم';
  }

  const handleLinkClick = () => {
    if (isMobile) {
      setOpenMobile(false);
    }
  }

   if (!teacher) {
    // Or a loading spinner
    return null;
  }

  return (
    <>
        <Sidebar side="right" collapsible="icon">
            <SidebarHeader className="p-2 justify-center">
                 <div className="flex items-center gap-2">
                    <Button variant="ghost" size="icon" className="group-data-[collapsible=icon]:hidden h-9 w-9">
                        <Image src="https://i.ibb.co/1Hvm9Kj/logo-removebg-preview.png" alt="Academy logo" width={24} height={24} className="text-primary dark:invert" />
                    </Button>
                    <h1 className="text-xl font-bold group-data-[collapsible=icon]:hidden">أكاديمية</h1>
                </div>
            </SidebarHeader>
            <SidebarContent>
                <SidebarMenu>
                    {sidebarMenuItems.map(item => (
                        <SidebarMenuItem key={item.href}>
                            <SidebarMenuButton asChild isActive={pathname.startsWith(item.href)} tooltip={{ children: item.label, side: "left"}}>
                                <Link href={item.href} onClick={handleLinkClick}>
                                    <item.icon />
                                    <span>{item.label}</span>
                                </Link>
                            </SidebarMenuButton>
                        </SidebarMenuItem>
                    ))}
                </SidebarMenu>
            </SidebarContent>
            <SidebarFooter>
                <SidebarMenu>
                    <SidebarMenuItem>
                        <SidebarMenuButton asChild tooltip={{children: "تسجيل الخروج", side: "left"}}>
                             <Link href="/" onClick={() => db.logout()}>
                                <LogOut />
                                <span className="group-data-[collapsible=icon]:hidden">تسجيل الخروج</span>
                            </Link>
                        </SidebarMenuButton>
                    </SidebarMenuItem>
                </SidebarMenu>
            </SidebarFooter>
        </Sidebar>

        <SidebarInset>
            <header className="sticky top-0 z-40 flex h-14 items-center justify-between gap-4 border-b bg-background/95 backdrop-blur-sm px-4 sm:px-6">
                 <div className="flex items-center gap-2">
                    <Button variant="ghost" size="icon" onClick={toggleSidebar} className="flex">
                        <PanelLeft className="h-5 w-5" />
                        <span className="sr-only">Toggle Sidebar</span>
                    </Button>
                    <h1 className="text-lg font-semibold md:text-xl">{getPageTitle()}</h1>
                </div>

                <div className="flex items-center gap-1.5">
                    <Button variant="ghost" size="icon" onClick={handleDownloadClick} aria-label="تحميل التصميم">
                        <Download className="h-5 w-5" />
                    </Button>
                    <Button variant="ghost" size="icon" onClick={toggleTheme}>
                        {theme === 'light' ? <Moon className="h-5 w-5" /> : <Sun className="h-5 w-5" />}
                        <span className="sr-only">Toggle theme</span>
                    </Button>
                    <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                        <Button variant="ghost" className="relative h-10 w-10 rounded-full">
                            <Avatar className="h-9 w-9">
                            <AvatarImage src={teacher.avatar} alt={teacher.name} data-ai-hint="teacher avatar" />
                            <AvatarFallback>{teacher.name.charAt(0)}</AvatarFallback>
                            </Avatar>
                        </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end" className="w-56">
                            <DropdownMenuLabel>{teacher.name}</DropdownMenuLabel>
                            <DropdownMenuSeparator />
                             <DropdownMenuItem asChild>
                                <Link href="/teacher/profile">
                                    <Settings className="mr-2 h-4 w-4" />
                                    <span>الإعدادات</span>
                                </Link>
                            </DropdownMenuItem>
                            <DropdownMenuSeparator />
                            <DropdownMenuItem asChild>
                                 <Link href="/" onClick={() => db.logout()}>
                                    <LogOut className="mr-2 h-4 w-4" />
                                    <span>تسجيل الخروج</span>
                                </Link>
                            </DropdownMenuItem>
                        </DropdownMenuContent>
                    </DropdownMenu>
                </div>
            </header>
            <main className="flex-1 overflow-auto p-4 sm:p-6 pb-20 md:pb-6">{React.cloneElement(children as React.ReactElement, { teacher })}</main>
            <BottomNavBar items={menuItems} />
            <Sheet open={isNotificationsOpen} onOpenChange={setNotificationsOpen}>
              <SheetContent>
                <SheetHeader>
                  <SheetTitle>الإشعارات</SheetTitle>
                  <SheetDescription>
                    هنا يمكنك رؤية آخر التحديثات من طلابك والإدارة.
                  </SheetDescription>
                </SheetHeader>
                {/* Notification content will go here */}
              </SheetContent>
            </Sheet>
        </SidebarInset>
    </>
  );
}


export default function TeacherLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <SidebarProvider><TeacherLayoutContent>{children}</TeacherLayoutContent></SidebarProvider>;
}
