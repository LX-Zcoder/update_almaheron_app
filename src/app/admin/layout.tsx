
'use client';

import * as React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  Home,
  Users,
  Ticket,
  Bell,
  Settings,
  Sun,
  Moon,
  LogOut,
  User as UserIcon,
  BookOpen,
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

const menuItems = [
    { href: '/admin/dashboard', label: 'الرئيسية', icon: Home },
    { href: '/admin/users', label: 'المستخدمين', icon: Users },
    { href: '/admin/codes', label: 'الأكواد', icon: Ticket },
    { href: '/admin/notifications', label: 'الإشعارات', icon: Bell },
];

const BottomNavItem = ({ href, label, icon: Icon, isActive }: { href: string; label: string; icon: React.ElementType; isActive: boolean; }) => (
    <Link href={href} className={`flex flex-col items-center justify-center gap-1 p-2 rounded-md text-xs w-full h-full ${isActive ? 'text-primary' : 'text-muted-foreground'}`}>
        <Icon className="h-5 w-5 mb-0.5" />
        <span>{label}</span>
    </Link>
);

const BottomNavBar = ({ items }: { items: { href: string; label: string; icon: React.ElementType; }[] }) => {
    const pathname = usePathname();
    const navItems = items.filter(item => item.href !== '/admin/settings');
    return (
        <div className="md:hidden fixed bottom-0 left-0 right-0 bg-background/95 backdrop-blur-sm border-t z-50">
            <div className="flex justify-around items-center h-16">
                {navItems.map(item => (
                    <BottomNavItem 
                        key={item.href}
                        href={item.href}
                        label={item.label}
                        icon={item.icon}
                        isActive={pathname === item.href}
                    />
                ))}
            </div>
        </div>
    );
};

function AdminLayoutContent({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const [theme, setTheme] = React.useState('light');
  const [isNotificationsOpen, setNotificationsOpen] = React.useState(false);

  const toggleTheme = () => {
    const newTheme = theme === 'light' ? 'dark' : 'light';
    setTheme(newTheme);
    document.documentElement.classList.toggle('dark', newTheme === 'dark');
  };

  const admin = {
    name: 'الأدمن الرئيسي',
    avatarUrl: 'https://placehold.co/100x100.png',
  };
  
  const allMenuItems = [
    ...menuItems,
    { href: '/admin/settings', label: 'الإعدادات', icon: Settings },
  ]

  const getPageTitle = () => {
      const currentItem = allMenuItems.find(item => item.href === pathname);
      return currentItem ? currentItem.label : 'لوحة تحكم الأدمن';
  }

  return (
    <SidebarProvider>
        <Sidebar side="right" collapsible="icon">
            <SidebarHeader className="p-2 justify-center">
                 <div className="flex items-center gap-2">
                    <Button variant="ghost" size="icon" className="group-data-[collapsible=icon]:hidden h-9 w-9">
                        <BookOpen className="h-6 w-6 text-primary" />
                    </Button>
                    <h1 className="text-xl font-bold group-data-[collapsible=icon]:hidden">أكاديمية</h1>
                </div>
                 <SidebarTrigger className="group-data-[collapsible=icon]:-rotate-180" />
            </SidebarHeader>
            <SidebarContent>
                <SidebarMenu>
                    {allMenuItems.map(item => (
                        <SidebarMenuItem key={item.href}>
                            <SidebarMenuButton 
                                asChild 
                                isActive={pathname === item.href}
                                tooltip={{
                                    children: item.label,
                                    side: "left"
                                }}
                            >
                                <Link href={item.href}>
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
                            <Link href="/">
                                <LogOut />
                                <span className="group-data-[collapsible=icon]:hidden">تسجيل الخروج</span>
                            </Link>
                        </SidebarMenuButton>
                    </SidebarMenuItem>
                </SidebarMenu>
            </SidebarFooter>
        </Sidebar>

        <SidebarInset>
            <header className="sticky top-0 z-40 flex h-16 items-center justify-between gap-4 border-b bg-background/95 backdrop-blur-sm px-4 sm:px-6">
                <div className="flex items-center gap-2">
                    <SidebarTrigger className="md:hidden" />
                    <h1 className="text-xl font-semibold md:text-2xl">{getPageTitle()}</h1>
                </div>

                <div className="flex items-center gap-1.5">
                    <Button variant="ghost" size="icon" onClick={() => setNotificationsOpen(true)}>
                        <Bell className="h-5 w-5" />
                        <span className="sr-only">Notifications</span>
                    </Button>
                    <Button variant="ghost" size="icon" onClick={toggleTheme}>
                        {theme === 'light' ? <Moon className="h-5 w-5" /> : <Sun className="h-5 w-5" />}
                        <span className="sr-only">Toggle theme</span>
                    </Button>
                    <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                        <Button variant="ghost" className="relative h-10 w-10 rounded-full">
                            <Avatar className="h-9 w-9">
                            <AvatarImage src={admin.avatarUrl} alt={admin.name} data-ai-hint="admin avatar" />
                            <AvatarFallback>{admin.name.charAt(0)}</AvatarFallback>
                            </Avatar>
                        </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end" className="w-56">
                            <DropdownMenuLabel>{admin.name}</DropdownMenuLabel>
                            <DropdownMenuSeparator />
                            <DropdownMenuItem asChild>
                                <Link href="/admin/settings">
                                    <Settings className="mr-2 h-4 w-4" />
                                    <span>الإعدادات</span>
                                </Link>
                            </DropdownMenuItem>
                            <DropdownMenuSeparator />
                            <DropdownMenuItem asChild>
                               <Link href="/">
                                <LogOut className="mr-2 h-4 w-4" />
                                <span>تسجيل الخروج</span>
                               </Link>
                            </DropdownMenuItem>
                        </DropdownMenuContent>
                    </DropdownMenu>
                </div>
            </header>
            <main className="flex-1 overflow-auto bg-muted/40 p-4 sm:p-6 pb-20 md:pb-6">{children}</main>
            <BottomNavBar items={menuItems} />
            <Sheet open={isNotificationsOpen} onOpenChange={setNotificationsOpen}>
              <SheetContent>
                <SheetHeader>
                  <SheetTitle>الإشعارات</SheetTitle>
                  <SheetDescription>
                    هنا يمكنك رؤية آخر التحديثات والطلبات.
                  </SheetDescription>
                </SheetHeader>
                {/* Notification content will go here */}
              </SheetContent>
            </Sheet>
        </SidebarInset>
    </SidebarProvider>
  );
}


export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <AdminLayoutContent>{children}</AdminLayoutContent>;
}
