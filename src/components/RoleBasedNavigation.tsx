import React from 'react';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { useAuth } from './AuthContext';
import { 
  LayoutDashboard,
  Workflow,
  Kanban,
  FileText,
  BarChart3,
  Info,
  Bell,
  User,
  Settings
} from 'lucide-react';

interface NavigationProps {
  currentPage: string;
  onPageChange: (page: string) => void;
}

interface NavItem {
  id: string;
  label: string;
  icon: React.ComponentType<any>;
  allowedRoles: ('student' | 'teacher' | 'admin' | 'company')[];
  description: string;
}

const navigationItems: NavItem[] = [
  {
    id: 'dashboard',
    label: 'Dashboard',
    icon: LayoutDashboard,
    allowedRoles: ['student', 'teacher', 'admin', 'company'],
    description: 'Trang tổng quan cá nhân'
  },
  {
    id: 'workflow',
    label: 'Quy trình làm việc',
    icon: Workflow,
    allowedRoles: ['student', 'teacher', 'admin', 'company'],
    description: 'Workflow chuyên biệt theo vai trò'
  },
  {
    id: 'kanban',
    label: 'Kanban Board',
    icon: Kanban,
    allowedRoles: ['student', 'teacher', 'company'],
    description: 'Quản lý công việc theo mô hình Kanban'
  },
  {
    id: 'topics',
    label: 'Quản lý đề tài',
    icon: FileText,
    allowedRoles: ['student', 'teacher', 'admin', 'company'],
    description: 'Danh sách và quản lý đề tài'
  },
  {
    id: 'reports',
    label: 'Báo cáo & Thống kê',
    icon: BarChart3,
    allowedRoles: ['teacher', 'admin', 'company'],
    description: 'Báo cáo và phân tích dữ liệu'
  },
  {
    id: 'permissions',
    label: 'Phân quyền',
    icon: Info,
    allowedRoles: ['student', 'teacher', 'admin', 'company'],
    description: 'Xem thông tin phân quyền hệ thống'
  },
  {
    id: 'notifications',
    label: 'Thông báo',
    icon: Bell,
    allowedRoles: ['student', 'teacher', 'admin', 'company'],
    description: 'Quản lý thông báo và cập nhật'
  },
  {
    id: 'profile',
    label: 'Hồ sơ',
    icon: User,
    allowedRoles: ['student', 'teacher', 'admin', 'company'],
    description: 'Xem và chỉnh sửa thông tin cá nhân'
  },
  {
    id: 'settings',
    label: 'Cài đặt',
    icon: Settings,
    allowedRoles: ['student', 'teacher', 'admin', 'company'],
    description: 'Cấu hình tùy chỉnh hệ thống'
  }
];

export function RoleBasedNavigation({ currentPage, onPageChange }: NavigationProps) {
  const { user } = useAuth();

  if (!user) return null;

  // Filter navigation items based on user role
  const availableItems = navigationItems.filter(item => 
    item.allowedRoles.includes(user.role)
  );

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

  return (
    <div className="bg-card rounded-lg border p-4 mb-6">
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
        {/* User Info */}
        <div className="flex items-center space-x-3">
          <div>
            <h3 className="font-medium">Chào mừng, {user.name}</h3>
            <div className="flex items-center space-x-2">
              <Badge className={roleColors[user.role]}>
                {roleLabels[user.role]}
              </Badge>
              <span className="text-sm text-muted-foreground">
                {user.email}
              </span>
            </div>
          </div>
        </div>

        {/* Navigation */}
        <div className="flex flex-wrap gap-2">
          {availableItems.map((item) => {
            const IconComponent = item.icon;
            const isActive = currentPage === item.id;
            
            return (
              <Button
                key={item.id}
                variant={isActive ? "default" : "secondary"}
                size="sm"
                onClick={() => onPageChange(item.id)}
                className="flex items-center space-x-2"
                title={item.description}
              >
                <IconComponent className="size-4" />
                <span className="hidden sm:inline">{item.label}</span>
                <span className="sm:hidden">{item.label.split(' ')[0]}</span>
              </Button>
            );
          })}
        </div>
      </div>

      {/* Page Description */}
      <div className="mt-3 pt-3 border-t">
        <p className="text-sm text-muted-foreground">
          {navigationItems.find(item => item.id === currentPage)?.description || 'Chọn một trang để xem mô tả'}
        </p>
      </div>
    </div>
  );
}