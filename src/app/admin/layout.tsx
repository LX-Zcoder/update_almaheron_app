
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
  User as UserIcon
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
  SidebarMenuBadge,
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
import { BookOpen } from 'lucide-react';

const menuItems = [
    { href: '/admin/dashboard', label: 'الرئيسية', icon: Home },
    { href: '/admin/users', label: 'المستخدمين', icon: Users },
    { href: '/admin/codes', label: 'الأكواد', icon: Ticket },
    { href: '/admin/notifications', label: 'الإشعارات', icon: Bell, badge: '5' },
];

const BottomNavItem = ({ href, label, icon: Icon, isActive }: { href: string; label: string; icon: React.ElementType; isActive: boolean; }) => (
    <Link href={href} className={`flex flex-col items-center gap-1 p-2 rounded-md ${isActive ? 'text-primary' : 'text-muted-foreground'}`}>
        <Icon className="h-6 w-6" />
        <span className="text-xs">{label}</span>
    </Link>
);

const BottomNavBar = ({ items }: { items: typeof menuItems }) => {
    const pathname = usePathname();
    return (
        <div className="md:hidden fixed bottom-0 left-0 right-0 bg-background border-t z-50">
            <div className="flex justify-around items-center h-16">
                {items.map(item => (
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


export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const [theme, setTheme] = React.useState('light');

  const toggleTheme = () => {
    const newTheme = theme === 'light' ? 'dark' : 'light';
    setTheme(newTheme);
    document.documentElement.classList.toggle('dark', newTheme === 'dark');
  };

  const admin = {
    name: 'الأدمن الرئيسي',
    avatarUrl: 'https://placehold.co/100x100.png',
  };

  const getPageTitle = () => {
      const currentItem = menuItems.find(item => item.href === pathname);
      return currentItem ? currentItem.label : 'لوحة تحكم الأدمن';
  }

  return (
    <SidebarProvider>
        <Sidebar side="right" collapsible="icon">
            <SidebarHeader>
                 <div className="flex items-center gap-2 p-2 justify-between">
                    <div className="flex items-center gap-2">
                        <Button variant="ghost" size="icon" className="group-data-[collapsible=icon]:hidden h-8 w-8">
                            <BookOpen className="h-5 w-5 text-primary" />
                        </Button>
                        <h1 className="text-lg font-bold group-data-[collapsible=icon]:hidden">أكاديمية الماهرون</h1>
                    </div>
                     <SidebarTrigger className="group-data-[collapsible=icon]:-rotate-180" />
                </div>
            </SidebarHeader>
            <SidebarContent>
                <SidebarMenu>
                    {menuItems.map(item => (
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
                                    {item.badge && <SidebarMenuBadge>{item.badge}</SidebarMenuBadge>}
                                </Link>
                            </SidebarMenuButton>
                        </SidebarMenuItem>
                    ))}
                </SidebarMenu>
            </SidebarContent>
            <SidebarFooter>
                <SidebarMenu>
                    <SidebarMenuItem>
                        <SidebarMenuButton asChild tooltip={{children: "الإعدادات", side: "left"}}>
                            <Link href="/settings">
                                <Settings />
                                <span className="group-data-[collapsible=icon]:hidden">الإعدادات</span>
                            </Link>
                        </SidebarMenuButton>
                    </SidebarMenuItem>
                </SidebarMenu>
            </SidebarFooter>
        </Sidebar>

        <SidebarInset>
            <header className="flex h-14 items-center justify-between gap-4 border-b bg-background px-4 sm:px-6">
                <div className="flex items-center gap-2">
                    <SidebarTrigger className="md:hidden" />
                    <h1 className="text-lg font-semibold">{getPageTitle()}</h1>
                </div>

                <div className="flex items-center gap-4">
                    <Button variant="ghost" size="icon">
                        <Bell className="h-5 w-5" />
                        <Badge className="absolute -top-1 -right-1 h-4 w-4 justify-center p-1 text-xs" variant="destructive">5</Badge>
                        <span className="sr-only">Notifications</span>
                    </Button>
                    <Button variant="ghost" size="icon" onClick={toggleTheme}>
                        {theme === 'light' ? <Moon className="h-5 w-5" /> : <Sun className="h-5 w-5" />}
                        <span className="sr-only">Toggle theme</span>
                    </Button>
                    <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                        <Button variant="ghost" className="relative h-10 w-10 rounded-full">
                            <Avatar className="h-10 w-10">
                            <AvatarImage src={admin.avatarUrl} alt={admin.name} data-ai-hint="admin avatar" />
                            <AvatarFallback>{admin.name.charAt(0)}</AvatarFallback>
                            </Avatar>
                        </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                            <DropdownMenuLabel>{admin.name}</DropdownMenuLabel>
                            <DropdownMenuSeparator />
                            <DropdownMenuItem>
                                <UserIcon className="ml-2 h-4 w-4" />
                                <span>الملف الشخصي</span>
                            </DropdownMenuItem>
                            <DropdownMenuItem>
                                <Settings className="ml-2 h-4 w-4" />
                                <span>الإعدادات</span>
                            </DropdownMenuItem>
                            <DropdownMenuSeparator />
                            <DropdownMenuItem>
                                <LogOut className="ml-2 h-4 w-4" />
                                <span>تسجيل الخروج</span>
                            </DropdownMenuItem>
                        </DropdownMenuContent>
                    </DropdownMenu>
                </div>
            </header>
            <main className="flex-1 overflow-auto p-4 sm:p-6 pb-20 md:pb-6">{children}</main>
            <BottomNavBar items={menuItems} />
        </SidebarInset>
    </SidebarProvider>
  );
}
