import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  LayoutDashboard,
  Workflow,
  Kanban,
  FileText,
  BarChart3,
  Bell,
  User,
  Settings,
  Shield,
  BookOpen,
  Users,
  Building2,
  GraduationCap,
  Target,
  TrendingUp,
  ClipboardList,
  MessageSquare,
  Calendar,
  Star,
  ChevronDown,
  ChevronRight,
  LogOut,
  Menu,
  X,
  Activity,
  UserPlus,
  MessageCircle,
  HeadphonesIcon
} from 'lucide-react';
import { Button } from './ui/button';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';
import { Badge } from './ui/badge';
import { Separator } from './ui/separator';
import { ScrollArea } from './ui/scroll-area';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from './ui/tooltip';
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from './ui/collapsible';
import { useAuth } from './AuthContext';
import { SidebarSearchWidget } from './SidebarSearchWidget';
import { toast } from "sonner@2.0.3";

interface NavigationItem {
  id: string;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
  allowedRoles: ('student' | 'teacher' | 'admin' | 'company')[];
  badge?: string | number;
  children?: NavigationItem[];
}

interface NavigationGroup {
  id: string;
  label: string;
  items: NavigationItem[];
  allowedRoles: ('student' | 'teacher' | 'admin' | 'company')[];
  defaultOpen?: boolean;
}

const navigationGroups: NavigationGroup[] = [
  {
    id: 'workspace',
    label: 'Không gian làm việc',
    allowedRoles: ['student', 'teacher', 'admin', 'company'],
    defaultOpen: true,
    items: [
      {
        id: 'dashboard',
        label: 'Tổng quan',
        icon: LayoutDashboard,
        allowedRoles: ['student', 'teacher', 'admin', 'company']
      },
      {
        id: 'workflow',
        label: 'Quy trình làm việc',
        icon: Workflow,
        allowedRoles: ['student', 'teacher', 'admin', 'company']
      }
    ]
  },
  {
    id: 'projects',
    label: 'Quản lý dự án',
    allowedRoles: ['student', 'teacher', 'admin', 'company'],
    items: [
      {
        id: 'topics',
        label: 'Đề tài',
        icon: BookOpen,
        allowedRoles: ['student', 'teacher', 'admin', 'company'],
        children: [
          {
            id: 'topic-registration',
            label: 'Đăng ký đề tài',
            icon: UserPlus,
            allowedRoles: ['student'],
            badge: 'Hot'
          },
          {
            id: 'my-topics',
            label: 'Đề tài của tôi',
            icon: User,
            allowedRoles: ['student', 'teacher', 'company']
          },
          {
            id: 'all-topics',
            label: 'Tất cả đề tài',
            icon: FileText,
            allowedRoles: ['admin', 'teacher']
          },
          {
            id: 'topic-approval',
            label: 'Duyệt đề tài',
            icon: Shield,
            allowedRoles: ['admin'],
            badge: 3
          }
        ]
      },
      {
        id: 'kanban',
        label: 'Bảng Kanban',
        icon: Kanban,
        allowedRoles: ['student', 'teacher', 'company']
      },
      {
        id: 'groups',
        label: 'Quản lý nhóm',
        icon: Users,
        allowedRoles: ['student', 'teacher', 'admin']
      }
    ]
  },
  {
    id: 'analytics',
    label: 'Báo cáo & Phân tích',
    allowedRoles: ['teacher', 'admin', 'company'],
    items: [
      {
        id: 'reports',
        label: 'Báo cáo',
        icon: BarChart3,
        allowedRoles: ['teacher', 'admin', 'company'],
        children: [
          {
            id: 'progress-reports',
            label: 'Báo cáo tiến độ',
            icon: TrendingUp,
            allowedRoles: ['teacher', 'admin', 'company']
          },
          {
            id: 'weekly-reports',
            label: 'Báo cáo tuần',
            icon: Calendar,
            allowedRoles: ['teacher', 'admin']
          },
          {
            id: 'statistics',
            label: 'Thống kê hệ thống',
            icon: Target,
            allowedRoles: ['admin']
          },
          {
            id: 'logs',
            label: 'Nhật ký hệ thống',
            icon: Activity,
            allowedRoles: ['admin'],
            badge: 'New'
          }
        ]
      },
      {
        id: 'evaluations',
        label: 'Đánh giá',
        icon: ClipboardList,
        allowedRoles: ['teacher', 'admin']
      }
    ]
  },
  {
    id: 'communication',
    label: 'Giao tiếp',
    allowedRoles: ['student', 'teacher', 'admin', 'company'],
    items: [
      {
        id: 'messages',
        label: 'Tin nhắn',
        icon: MessageSquare,
        allowedRoles: ['student', 'teacher', 'admin', 'company'],
        badge: 2
      },
      {
        id: 'feedback',
        label: 'Phản hồi & Hỗ trợ',
        icon: HeadphonesIcon,
        allowedRoles: ['student', 'teacher', 'company']
      }
    ]
  },
  {
    id: 'system',
    label: 'Hệ thống',
    allowedRoles: ['student', 'teacher', 'admin', 'company'],
    items: [
      {
        id: 'profile',
        label: 'Hồ sơ cá nhân',
        icon: User,
        allowedRoles: ['student', 'teacher', 'admin', 'company']
      },
      {
        id: 'permissions',
        label: 'Phân quyền',
        icon: Shield,
        allowedRoles: ['student', 'teacher', 'admin', 'company']
      },
      {
        id: 'settings',
        label: 'Cài đặt',
        icon: Settings,
        allowedRoles: ['student', 'teacher', 'admin', 'company']
      },
      {
        id: 'user-feedback',
        label: 'Quản lý phản hồi',
        icon: MessageCircle,
        allowedRoles: ['admin'],
        badge: 'New'
      }
    ]
  }
];

interface ProfessionalSidebarProps {
  currentPage: string;
  onPageChange: (page: string) => void;
  collapsed?: boolean;
  onToggle?: () => void;
}

export function ProfessionalSidebar({ 
  currentPage, 
  onPageChange, 
  collapsed = false, 
  onToggle 
}: ProfessionalSidebarProps) {
  const { user, logout } = useAuth();
  const [openGroups, setOpenGroups] = useState<string[]>(['workspace']);
  const [openItems, setOpenItems] = useState<string[]>([]);

  const roleIcons = {
    student: GraduationCap,
    teacher: BookOpen,
    admin: Shield,
    company: Building2
  };

  const roleLabels = {
    student: 'Sinh viên',
    teacher: 'Giảng viên',
    admin: 'Quản trị viên',
    company: 'Doanh nghiệp'
  };

  const roleColors = {
    student: 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200',
    teacher: 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200',
    admin: 'bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200',
    company: 'bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-200'
  };

  const toggleGroup = (groupId: string) => {
    setOpenGroups(prev => 
      prev.includes(groupId)
        ? prev.filter(id => id !== groupId)
        : [...prev, groupId]
    );
  };

  const toggleItem = (itemId: string) => {
    setOpenItems(prev => 
      prev.includes(itemId)
        ? prev.filter(id => id !== itemId)
        : [...prev, itemId]
    );
  };

  const handleNavigation = (pageId: string) => {
    onPageChange(pageId);
    if (collapsed && onToggle) {
      onToggle();
    }
  };

  const renderNavigationItem = (item: NavigationItem, level: number = 0) => {
    if (!item.allowedRoles.includes(user?.role || 'student')) {
      return null;
    }

    const Icon = item.icon;
    const isActive = currentPage === item.id;
    const hasChildren = item.children && item.children.length > 0;
    const isOpen = openItems.includes(item.id);

    const itemContent = (
      <div className="flex items-center space-x-3 flex-1 min-w-0">
        <div className={`flex-shrink-0 ${level > 0 ? 'ml-4' : ''}`}>
          <Icon className={`size-4 ${isActive ? 'text-sidebar-primary' : 'text-sidebar-foreground/70'}`} />
        </div>
        {!collapsed && (
          <>
            <span className={`truncate ${isActive ? 'text-sidebar-primary font-medium' : 'text-sidebar-foreground'}`}>
              {item.label}
            </span>
            {item.badge && (
              <Badge variant="secondary" className="text-xs ml-auto">
                {item.badge}
              </Badge>
            )}
            {hasChildren && (
              <div className="ml-auto">
                {isOpen ? (
                  <ChevronDown className="size-4 text-sidebar-foreground/50" />
                ) : (
                  <ChevronRight className="size-4 text-sidebar-foreground/50" />
                )}
              </div>
            )}
          </>
        )}
      </div>
    );

    if (hasChildren) {
      return (
        <div key={item.id}>
          <Collapsible open={isOpen} onOpenChange={() => toggleItem(item.id)}>
            <CollapsibleTrigger asChild>
              <motion.button
                whileHover={{ x: collapsed ? 0 : 4 }}
                whileTap={{ scale: 0.98 }}
                className={`w-full flex items-center space-x-3 rounded-lg px-3 py-2.5 text-sm transition-all duration-200 ${
                  isActive 
                    ? 'bg-sidebar-accent text-sidebar-primary' 
                    : 'hover:bg-sidebar-accent/50 hover:text-sidebar-accent-foreground'
                }`}
              >
                {itemContent}
              </motion.button>
            </CollapsibleTrigger>
            {!collapsed && (
              <CollapsibleContent className="space-y-1">
                <div className="ml-4 space-y-1">
                  {item.children?.map(child => renderNavigationItem(child, level + 1))}
                </div>
              </CollapsibleContent>
            )}
          </Collapsible>
        </div>
      );
    }

    const button = (
      <motion.button
        key={item.id}
        whileHover={{ x: collapsed ? 0 : 4 }}
        whileTap={{ scale: 0.98 }}
        onClick={() => handleNavigation(item.id)}
        className={`w-full flex items-center space-x-3 rounded-lg px-3 py-2.5 text-sm transition-all duration-200 ${
          isActive 
            ? 'bg-sidebar-accent text-sidebar-primary' 
            : 'hover:bg-sidebar-accent/50 hover:text-sidebar-accent-foreground'
        }`}
      >
        {itemContent}
      </motion.button>
    );

    if (collapsed && item.badge) {
      return (
        <TooltipProvider key={item.id}>
          <Tooltip>
            <TooltipTrigger asChild>
              {button}
            </TooltipTrigger>
            <TooltipContent side="right">
              <div className="flex items-center space-x-2">
                <span>{item.label}</span>
                <Badge variant="secondary" className="text-xs">
                  {item.badge}
                </Badge>
              </div>
            </TooltipContent>
          </Tooltip>
        </TooltipProvider>
      );
    }

    if (collapsed) {
      return (
        <TooltipProvider key={item.id}>
          <Tooltip>
            <TooltipTrigger asChild>
              {button}
            </TooltipTrigger>
            <TooltipContent side="right">
              {item.label}
            </TooltipContent>
          </Tooltip>
        </TooltipProvider>
      );
    }

    return button;
  };

  const renderNavigationGroup = (group: NavigationGroup) => {
    if (!group.allowedRoles.includes(user?.role || 'student')) {
      return null;
    }

    const hasVisibleItems = group.items.some(item => 
      item.allowedRoles.includes(user?.role || 'student')
    );

    if (!hasVisibleItems) {
      return null;
    }

    const isOpen = openGroups.includes(group.id);

    if (collapsed) {
      return (
        <div key={group.id} className="space-y-1">
          <div className="px-2 py-1">
            <Separator />
          </div>
          {group.items.map(item => renderNavigationItem(item))}
        </div>
      );
    }

    return (
      <div key={group.id} className="space-y-2">
        <Collapsible open={isOpen} onOpenChange={() => toggleGroup(group.id)}>
          <CollapsibleTrigger asChild>
            <button className="flex items-center justify-between w-full px-3 py-1.5 text-xs font-medium text-sidebar-foreground/60 hover:text-sidebar-foreground/80 transition-colors">
              <span className="uppercase tracking-wider">{group.label}</span>
              {isOpen ? (
                <ChevronDown className="size-3" />
              ) : (
                <ChevronRight className="size-3" />
              )}
            </button>
          </CollapsibleTrigger>
          <CollapsibleContent className="space-y-1">
            {group.items.map(item => renderNavigationItem(item))}
          </CollapsibleContent>
        </Collapsible>
      </div>
    );
  };

  const RoleIcon = user ? roleIcons[user.role] : User;

  return (
    <div className={`flex flex-col h-full bg-sidebar border-r border-sidebar-border transition-all duration-300 ${
      collapsed ? 'w-16' : 'w-80'
    }`}>
      {/* Header */}
      <div className={`flex items-center ${collapsed ? 'justify-center' : 'justify-between'} h-16 px-4 border-b border-sidebar-border`}>
        <div className={`flex items-center space-x-3 ${collapsed ? 'justify-center' : ''}`}>
          <div className="size-8 bg-sidebar-primary rounded-lg flex items-center justify-center">
            <BookOpen className="size-5 text-sidebar-primary-foreground" />
          </div>
          {!collapsed && (
            <div>
              <h1 className="text-lg font-semibold text-sidebar-foreground">ThesisManager</h1>
              <p className="text-xs text-sidebar-foreground/60">Hệ thống quản lý đồ án</p>
            </div>
          )}
        </div>
        {!collapsed && onToggle && (
          <Button variant="ghost" size="sm" onClick={onToggle}>
            <X className="size-4" />
          </Button>
        )}
      </div>

      {/* User Profile */}
      <div className={`p-4 border-b border-sidebar-border ${collapsed ? 'px-2' : ''}`}>
        <div className={`flex items-center space-x-3 ${collapsed ? 'justify-center' : ''}`}>
          <Avatar className="size-10">
            <AvatarImage src={user?.avatar} alt={user?.name} />
            <AvatarFallback>
              <RoleIcon className="size-5" />
            </AvatarFallback>
          </Avatar>
          {!collapsed && (
            <div className="flex-1 min-w-0">
              <div className="flex items-center space-x-2">
                <p className="text-sm font-medium text-sidebar-foreground truncate">
                  {user?.name || 'Người dùng'}
                </p>
                <Star className="size-3 text-yellow-500" />
              </div>
              <Badge className={`text-xs ${user ? roleColors[user.role] : ''}`}>
                {user ? roleLabels[user.role] : 'Unknown'}
              </Badge>
            </div>
          )}
        </div>
      </div>

      {/* Search Widget */}
      <SidebarSearchWidget collapsed={collapsed} />

      {/* Navigation */}
      <ScrollArea className="flex-1 px-4 py-4">
        <div className="space-y-6">
          {navigationGroups.map(renderNavigationGroup)}
        </div>
      </ScrollArea>

      {/* Footer Actions */}
      <div className="p-4 border-t border-sidebar-border">
        <div className="space-y-2">
          {!collapsed ? (
            <>
              <Button
                variant="ghost"
                size="sm"
                className="w-full justify-start"
                onClick={() => handleNavigation('settings')}
              >
                <Settings className="size-4 mr-3" />
                Cài đặt
              </Button>
              <Button
                variant="ghost"
                size="sm"
                className="w-full justify-start text-destructive hover:text-destructive hover:bg-destructive/10"
                onClick={() => {
                  logout();
                  toast.success("Đã đăng xuất thành công");
                }}
              >
                <LogOut className="size-4 mr-3" />
                Đăng xuất
              </Button>
            </>
          ) : (
            <div className="space-y-1">
              <TooltipProvider>
                <Tooltip>
                  <TooltipTrigger asChild>
                    <Button
                      variant="ghost"
                      size="sm"
                      className="w-full p-2"
                      onClick={() => handleNavigation('settings')}
                    >
                      <Settings className="size-4" />
                    </Button>
                  </TooltipTrigger>
                  <TooltipContent side="right">
                    Cài đặt
                  </TooltipContent>
                </Tooltip>
              </TooltipProvider>
              <TooltipProvider>
                <Tooltip>
                  <TooltipTrigger asChild>
                    <Button
                      variant="ghost"
                      size="sm"
                      className="w-full p-2 text-destructive hover:text-destructive hover:bg-destructive/10"
                      onClick={() => {
                        logout();
                        toast.success("Đã đăng xuất thành công");
                      }}
                    >
                      <LogOut className="size-4" />
                    </Button>
                  </TooltipTrigger>
                  <TooltipContent side="right">
                    Đăng xuất
                  </TooltipContent>
                </Tooltip>
              </TooltipProvider>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}