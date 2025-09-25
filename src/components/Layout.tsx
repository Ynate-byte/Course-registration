import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  BookOpen, 
  Users, 
  FileText, 
  BarChart3, 
  Settings, 
  Bell, 
  Search,
  Menu,
  X,
  User,
  LogOut,
  Sun,
  Moon
} from 'lucide-react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from './ui/dropdown-menu';
import { Badge } from './ui/badge';
import { useAuth } from './AuthContext';
import { HeaderActionButtons } from './HeaderActionButtons';

interface LayoutProps {
  children: React.ReactNode;
  onNavigate?: (page: string) => void;
}

const sidebarItems = {
  student: [
    { icon: BookOpen, label: 'Đồ án của tôi', path: '/my-projects' },
    { icon: FileText, label: 'Danh sách đề tài', path: '/topics' },
    { icon: Users, label: 'Quản lý nhóm', path: '/groups' },
    { icon: BarChart3, label: 'Báo cáo tiến độ', path: '/progress' },
  ],
  teacher: [
    { icon: BookOpen, label: 'Đề tài của tôi', path: '/my-topics' },
    { icon: Users, label: 'Sinh viên hướng dẫn', path: '/students' },
    { icon: FileText, label: 'Duyệt đăng ký', path: '/approvals' },
    { icon: BarChart3, label: 'Dashboard', path: '/dashboard' },
  ],
  admin: [
    { icon: FileText, label: 'Duyệt đề tài', path: '/topic-approval' },
    { icon: Users, label: 'Quản lý người dùng', path: '/users' },
    { icon: BarChart3, label: 'Thống kê', path: '/statistics' },
    { icon: Settings, label: 'Cài đặt hệ thống', path: '/settings' },
  ],
  company: [
    { icon: FileText, label: 'Đề tài của tôi', path: '/company-topics' },
    { icon: Users, label: 'Sinh viên tham gia', path: '/participants' },
    { icon: BarChart3, label: 'Báo cáo', path: '/reports' },
  ]
};

export function Layout({ children, onNavigate }: LayoutProps) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [darkMode, setDarkMode] = useState(false);
  const { user, logout } = useAuth();

  const toggleDarkMode = () => {
    setDarkMode(!darkMode);
    document.documentElement.classList.toggle('dark', !darkMode);
  };

  const handleLogout = () => {
    logout();
  };

  const roleLabels = {
    student: 'Sinh viên',
    teacher: 'Giảng viên', 
    admin: 'Quản trị viên',
    company: 'Doanh nghiệp'
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Sidebar */}
      <AnimatePresence>
        {sidebarOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/50 lg:hidden"
            onClick={() => setSidebarOpen(false)}
          />
        )}
      </AnimatePresence>

      <motion.aside
        initial={false}
        animate={{
          x: sidebarOpen ? 0 : -320,
        }}
        className="fixed left-0 top-0 z-50 h-full w-80 bg-sidebar border-r border-sidebar-border lg:translate-x-0 lg:static lg:z-auto"
      >
        <div className="flex h-full flex-col">
          {/* Logo */}
          <div className="flex h-16 items-center justify-between px-6 border-b border-sidebar-border">
            <div className="flex items-center space-x-2">
              <div className="size-8 bg-primary rounded-md flex items-center justify-center">
                <BookOpen className="size-5 text-primary-foreground" />
              </div>
              <span className="font-semibold text-sidebar-foreground">ThesisManager</span>
            </div>
            <Button
              variant="ghost"
              size="sm"
              className="lg:hidden"
              onClick={() => setSidebarOpen(false)}
            >
              <X className="size-4" />
            </Button>
          </div>

          {/* User Info */}
          <div className="p-4 border-b border-sidebar-border">
            <div className="flex items-center space-x-3">
              <Avatar className="h-10 w-10">
                <AvatarImage src={user?.avatar} alt={user?.name} />
                <AvatarFallback>{user?.name?.charAt(0)}</AvatarFallback>
              </Avatar>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-sidebar-foreground truncate">
                  {user?.name}
                </p>
                <p className="text-xs text-sidebar-foreground/70">
                  {roleLabels[user?.role as keyof typeof roleLabels]}
                </p>
              </div>
            </div>
          </div>

          {/* Navigation */}
          <nav className="flex-1 px-4 py-4">
            <div className="space-y-1">
              {sidebarItems[user?.role as keyof typeof sidebarItems]?.map((item) => {
                const Icon = item.icon;
                return (
                  <motion.button
                    key={item.path}
                    whileHover={{ x: 4 }}
                    whileTap={{ scale: 0.98 }}
                    className="flex w-full items-center space-x-3 rounded-lg px-3 py-2 text-sm text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground transition-colors"
                  >
                    <Icon className="size-4" />
                    <span>{item.label}</span>
                  </motion.button>
                );
              })}
            </div>
            
            {/* Quick Access */}
            <div className="mt-6 pt-4 border-t border-sidebar-border">
              <p className="text-xs text-sidebar-foreground/60 mb-2 px-3">TRUY CẬP NHANH</p>
              <div className="space-y-1">
                <motion.button
                  whileHover={{ x: 4 }}
                  whileTap={{ scale: 0.98 }}
                  className="flex w-full items-center space-x-3 rounded-lg px-3 py-2 text-sm text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground transition-colors"
                >
                  <Settings className="size-4" />
                  <span>Cài đặt</span>
                </motion.button>
              </div>
            </div>
          </nav>
        </div>
      </motion.aside>

      {/* Main Content */}
      <div className="lg:ml-80">
        {/* Header */}
        <header className="h-16 bg-card border-b border-border flex items-center justify-between px-6">
          <div className="flex items-center space-x-4">
            <Button
              variant="ghost"
              size="sm"
              className="lg:hidden"
              onClick={() => setSidebarOpen(true)}
            >
              <Menu className="size-4" />
            </Button>
            
            {/* Search */}
            <div className="relative hidden md:block">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 size-4 text-muted-foreground" />
              <Input
                placeholder="Tìm kiếm..."
                className="w-80 pl-10"
              />
            </div>
          </div>

          <HeaderActionButtons onNavigate={onNavigate || (() => {})} />
        </header>

        {/* Page Content */}
        <main className="p-6">
          {children}
        </main>
      </div>
    </div>
  );
}