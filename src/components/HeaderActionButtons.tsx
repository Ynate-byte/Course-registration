import React, { useState } from 'react';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { 
  Bell, 
  Search, 
  Sun, 
  Moon, 
  User, 
  Settings, 
  LogOut,
  Plus,
  MessageSquare,
  HelpCircle
} from 'lucide-react';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';
import { Input } from './ui/input';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from './ui/dropdown-menu';
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from './ui/popover';
import { useAuth } from './AuthContext';
import { toast } from "sonner@2.0.3";
import { QuickActionPanel } from './QuickActionPanel';
import { NotificationCenter } from './NotificationCenter';

interface HeaderActionButtonsProps {
  onNavigate: (page: string) => void;
}

export function HeaderActionButtons({ onNavigate }: HeaderActionButtonsProps) {
  const { user, logout } = useAuth();
  const [darkMode, setDarkMode] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [quickActionOpen, setQuickActionOpen] = useState(false);

  const roleLabels = {
    student: 'Sinh viên',
    teacher: 'Giảng viên', 
    admin: 'Quản trị viên',
    company: 'Doanh nghiệp'
  };

  const roleColors = {
    student: 'bg-blue-100 text-blue-800',
    teacher: 'bg-green-100 text-green-800',
    admin: 'bg-purple-100 text-purple-800',
    company: 'bg-orange-100 text-orange-800'
  };

  const toggleDarkMode = () => {
    setDarkMode(!darkMode);
    document.documentElement.classList.toggle('dark', !darkMode);
    toast.success(`Đã chuyển sang chế độ ${!darkMode ? 'tối' : 'sáng'}`);
  };

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      toast.success(`Tìm kiếm: "${searchQuery}"`);
      // Implement search functionality
    }
  };



  const quickActions = [
    {
      label: 'Tạo đề tài mới',
      icon: Plus,
      onClick: () => toast.success('Chuyển đến trang tạo đề tài'),
      roles: ['teacher', 'company']
    },
    {
      label: 'Báo cáo tuần',
      icon: MessageSquare, 
      onClick: () => toast.success('Mở form báo cáo tuần'),
      roles: ['student']
    },
    {
      label: 'Trợ giúp',
      icon: HelpCircle,
      onClick: () => toast.info('Mở trung tâm trợ giúp'),
      roles: ['student', 'teacher', 'admin', 'company']
    }
  ];

  const availableActions = quickActions.filter(action => 
    action.roles.includes(user?.role || 'student')
  );

  return (
    <>
      <div className="flex items-center space-x-4">
      {/* Search */}
      <div className="hidden md:block">
        <Popover>
          <PopoverTrigger asChild>
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 size-4 text-muted-foreground" />
              <Input
                placeholder="Tìm kiếm..."
                className="w-80 pl-10"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleSearch(e as any)}
              />
            </div>
          </PopoverTrigger>
          <PopoverContent className="w-80 p-3" align="start">
            <div className="space-y-2">
              <div className="text-sm font-medium">Tìm kiếm nhanh</div>
              <div className="space-y-1">
                <div className="text-xs text-muted-foreground">Đề xuất:</div>
                {['đề tài AI', 'báo cáo tuần', 'sinh viên', 'thống kê'].map((suggestion) => (
                  <Button
                    key={suggestion}
                    variant="ghost"
                    size="sm"
                    className="h-8 w-full justify-start text-xs"
                    onClick={() => {
                      setSearchQuery(suggestion);
                      handleSearch({ preventDefault: () => {} } as any);
                    }}
                  >
                    <Search className="size-3 mr-2" />
                    {suggestion}
                  </Button>
                ))}
              </div>
            </div>
          </PopoverContent>
        </Popover>
      </div>

      {/* Quick Actions */}
      <Button 
        variant="outline" 
        size="sm"
        onClick={() => setQuickActionOpen(true)}
      >
        <Plus className="size-4 mr-2" />
        <span className="hidden sm:inline">Hành động nhanh</span>
      </Button>

      {/* Role Badge */}
      <Badge className={user ? roleColors[user.role] : ''}>
        {user ? roleLabels[user.role] : 'Unknown'}
      </Badge>

      {/* Dark Mode Toggle */}
      <Button variant="ghost" size="sm" onClick={toggleDarkMode}>
        {darkMode ? <Sun className="size-4" /> : <Moon className="size-4" />}
      </Button>

      {/* Notifications */}
      <NotificationCenter />

      {/* User Menu */}
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button variant="ghost" className="relative h-8 w-8 rounded-full">
            <Avatar className="h-8 w-8">
              <AvatarImage src={user?.avatar} alt={user?.name} />
              <AvatarFallback>{user?.name?.charAt(0) || 'U'}</AvatarFallback>
            </Avatar>
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent className="w-56" align="end">
          <DropdownMenuLabel>
            <div className="flex flex-col space-y-1">
              <p className="text-sm font-medium">{user?.name || 'Người dùng'}</p>
              <p className="text-xs text-muted-foreground">
                {user ? roleLabels[user.role] : 'Unknown'}
              </p>
              {user?.email && (
                <p className="text-xs text-muted-foreground">{user.email}</p>
              )}
            </div>
          </DropdownMenuLabel>
          <DropdownMenuSeparator />
          <DropdownMenuItem onClick={() => onNavigate('profile')}>
            <User className="mr-2 h-4 w-4" />
            <span>Hồ sơ cá nhân</span>
          </DropdownMenuItem>
          <DropdownMenuItem onClick={() => onNavigate('settings')}>
            <Settings className="mr-2 h-4 w-4" />
            <span>Cài đặt</span>
          </DropdownMenuItem>
          <DropdownMenuSeparator />
          <DropdownMenuItem onClick={logout}>
            <LogOut className="mr-2 h-4 w-4" />
            <span>Đăng xuất</span>
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </div>

    {/* Quick Action Panel */}
    <QuickActionPanel 
      isOpen={quickActionOpen}
      onClose={() => setQuickActionOpen(false)}
    />
  </>
  );
}