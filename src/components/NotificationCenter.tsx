import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Bell,
  Check,
  X,
  Clock,
  AlertTriangle,
  Info,
  CheckCircle,
  Trash2,
  MoreHorizontal,
  Settings
} from 'lucide-react';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { ScrollArea } from './ui/scroll-area';
import { Separator } from './ui/separator';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger, DropdownMenuSeparator } from './ui/dropdown-menu';
import { useAuth } from './AuthContext';
import { toast } from "sonner@2.0.3";

interface Notification {
  id: string;
  type: 'info' | 'warning' | 'success' | 'error';
  title: string;
  message: string;
  timestamp: string;
  read: boolean;
  actionUrl?: string;
  actionText?: string;
  sender?: {
    name: string;
    avatar?: string;
    role: string;
  };
}

const mockNotifications: Record<string, Notification[]> = {
  student: [
    {
      id: '1',
      type: 'info',
      title: 'Đề tài mới được phê duyệt',
      message: 'Đề tài "Hệ thống AI Chatbot" đã được phê duyệt và mở đăng ký',
      timestamp: '2024-01-15T10:30:00Z',
      read: false,
      actionText: 'Xem chi tiết',
      actionUrl: '/topics'
    },
    {
      id: '2',
      type: 'warning',
      title: 'Nhắc nhở nộp báo cáo tuần',
      message: 'Báo cáo tuần 6 sẽ hết hạn vào 23:59 ngày mai',
      timestamp: '2024-01-14T15:45:00Z',
      read: false,
      sender: {
        name: 'Nguyễn Văn Nam',
        role: 'Giảng viên hướng dẫn'
      }
    },
    {
      id: '3',
      type: 'success',
      title: 'Báo cáo đã được phê duyệt',
      message: 'Báo cáo tuần 5 của bạn đã được duyệt với điểm 8.5/10',
      timestamp: '2024-01-13T14:20:00Z',
      read: true,
      sender: {
        name: 'Trần Thị Mai',
        role: 'Giảng viên'
      }
    },
    {
      id: '4',
      type: 'info',
      title: 'Lời mời tham gia nhóm',
      message: 'Bạn được mời tham gia nhóm "AI Research Team"',
      timestamp: '2024-01-12T09:15:00Z',
      read: true,
      actionText: 'Chấp nhận',
      sender: {
        name: 'Lê Văn Đức',
        role: 'Sinh viên'
      }
    }
  ],
  teacher: [
    {
      id: '1',
      type: 'info',
      title: 'Sinh viên mới đăng ký đề tài',
      message: 'Nguyễn Văn A đã đăng ký đề tài "Hệ thống quản lý thư viện"',
      timestamp: '2024-01-15T11:20:00Z',
      read: false,
      actionText: 'Duyệt đăng ký',
      sender: {
        name: 'Nguyễn Văn A',
        role: 'Sinh viên'
      }
    },
    {
      id: '2',
      type: 'warning',
      title: 'Báo cáo trễ hạn',
      message: 'Trần Thị B chưa nộp báo cáo tuần 5, trễ 2 ngày',
      timestamp: '2024-01-14T16:30:00Z',
      read: false,
      sender: {
        name: 'Trần Thị B',
        role: 'Sinh viên'
      }
    }
  ],
  admin: [
    {
      id: '1',
      type: 'error',
      title: 'Lỗi hệ thống',
      message: 'Phát hiện lỗi trong module đánh giá, cần kiểm tra ngay',
      timestamp: '2024-01-15T12:45:00Z',
      read: false,
      actionText: 'Kiểm tra log'
    },
    {
      id: '2',
      type: 'info',
      title: 'Đề tài chờ phê duyệt',
      message: '3 đề tài mới chờ phê duyệt từ giảng viên và doanh nghiệp',
      timestamp: '2024-01-15T09:30:00Z',
      read: false,
      actionText: 'Xem danh sách'
    }
  ],
  company: [
    {
      id: '1',
      type: 'success',
      title: 'Đề tài được phê duyệt',
      message: 'Đề tài "Ứng dụng IoT trong sản xuất" đã được admin phê duyệt',
      timestamp: '2024-01-15T08:15:00Z',
      read: false
    },
    {
      id: '2',
      type: 'info',
      title: 'Sinh viên quan tâm đề tài',
      message: '5 sinh viên đã xem và quan tâm đến đề tài của bạn',
      timestamp: '2024-01-14T17:20:00Z',
      read: false
    }
  ]
};

interface NotificationCenterProps {
  className?: string;
}

export function NotificationCenter({ className }: NotificationCenterProps) {
  const { user } = useAuth();
  const [notifications, setNotifications] = useState<Notification[]>(
    mockNotifications[user?.role || 'student'] || []
  );

  const unreadCount = notifications.filter(n => !n.read).length;
  const recentNotifications = notifications.slice(0, 5); // Show only recent 5

  const getNotificationIcon = (type: string) => {
    switch (type) {
      case 'success': return <CheckCircle className="size-4 text-green-600" />;
      case 'warning': return <AlertTriangle className="size-4 text-yellow-600" />;
      case 'error': return <X className="size-4 text-red-600" />;
      default: return <Info className="size-4 text-blue-600" />;
    }
  };

  const formatTime = (timestamp: string) => {
    const date = new Date(timestamp);
    const now = new Date();
    const diffInHours = (now.getTime() - date.getTime()) / (1000 * 60 * 60);

    if (diffInHours < 1) {
      return 'Vừa xong';
    } else if (diffInHours < 24) {
      return `${Math.floor(diffInHours)} giờ trước`;
    } else {
      return `${Math.floor(diffInHours / 24)} ngày trước`;
    }
  };

  const markAsRead = (id: string) => {
    setNotifications(prev => 
      prev.map(n => n.id === id ? { ...n, read: true } : n)
    );
  };

  const markAllAsRead = () => {
    setNotifications(prev => 
      prev.map(n => ({ ...n, read: true }))
    );
    toast.success("Đã đánh dấu tất cả thông báo là đã đọc");
  };

  const deleteNotification = (id: string) => {
    setNotifications(prev => prev.filter(n => n.id !== id));
    toast.success("Đã xóa thông báo");
  };

  const handleAction = (notification: Notification) => {
    markAsRead(notification.id);
    toast.success(`Đã thực hiện: ${notification.actionText}`);
  };

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" size="sm" className={`relative ${className}`}>
          <Bell className="size-5" />
          {unreadCount > 0 && (
            <Badge 
              className="absolute -top-1 -right-1 size-5 text-xs p-0 flex items-center justify-center min-w-[20px]" 
              variant="destructive"
            >
              {unreadCount > 9 ? '9+' : unreadCount}
            </Badge>
          )}
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-80">
        <div className="p-3">
          <div className="flex items-center justify-between mb-2">
            <h4 className="font-semibold">Thông báo</h4>
            {unreadCount > 0 && (
              <Button variant="ghost" size="sm" onClick={markAllAsRead}>
                <Check className="size-4 mr-1" />
                Đọc tất cả
              </Button>
            )}
          </div>
          
          {recentNotifications.length === 0 ? (
            <div className="text-center py-8 text-muted-foreground">
              <Bell className="size-8 mx-auto mb-2" />
              <p className="text-sm">Không có thông báo</p>
            </div>
          ) : (
            <ScrollArea className="max-h-96">
              <div className="space-y-2">
                {recentNotifications.map((notification, index) => (
                  <div key={notification.id}>
                    <div className={`p-3 rounded-lg hover:bg-muted/50 cursor-pointer transition-colors ${
                      !notification.read ? 'bg-primary/5 border border-primary/20' : ''
                    }`}>
                      <div className="flex items-start gap-3">
                        <div className="flex-shrink-0 mt-0.5">
                          {getNotificationIcon(notification.type)}
                        </div>
                        
                        <div className="flex-1 min-w-0">
                          <div className="flex items-start justify-between gap-2">
                            <div className="flex-1">
                              <h5 className={`text-sm font-medium line-clamp-1 ${!notification.read ? 'text-primary' : ''}`}>
                                {notification.title}
                              </h5>
                              <p className="text-xs text-muted-foreground line-clamp-2 mt-1">
                                {notification.message}
                              </p>
                            </div>

                            <DropdownMenu>
                              <DropdownMenuTrigger asChild>
                                <Button variant="ghost" size="sm" className="size-6 p-0">
                                  <MoreHorizontal className="size-3" />
                                </Button>
                              </DropdownMenuTrigger>
                              <DropdownMenuContent align="end">
                                {!notification.read && (
                                  <DropdownMenuItem onClick={() => markAsRead(notification.id)}>
                                    <Check className="size-4 mr-2" />
                                    Đánh dấu đã đọc
                                  </DropdownMenuItem>
                                )}
                                <DropdownMenuItem 
                                  onClick={() => deleteNotification(notification.id)}
                                  className="text-destructive"
                                >
                                  <Trash2 className="size-4 mr-2" />
                                  Xóa thông báo
                                </DropdownMenuItem>
                              </DropdownMenuContent>
                            </DropdownMenu>
                          </div>

                          {notification.sender && (
                            <div className="flex items-center gap-2 mt-2">
                              <Avatar className="size-4">
                                <AvatarImage src={notification.sender.avatar} />
                                <AvatarFallback className="text-xs">
                                  {notification.sender.name.charAt(0)}
                                </AvatarFallback>
                              </Avatar>
                              <div className="text-xs text-muted-foreground">
                                <span className="font-medium">{notification.sender.name}</span>
                                <span className="mx-1">•</span>
                                <span>{notification.sender.role}</span>
                              </div>
                            </div>
                          )}

                          <div className="flex items-center justify-between mt-2">
                            <div className="flex items-center text-xs text-muted-foreground">
                              <Clock className="size-3 mr-1" />
                              {formatTime(notification.timestamp)}
                            </div>

                            {notification.actionText && (
                              <Button
                                size="sm"
                                variant="outline"
                                onClick={() => handleAction(notification)}
                                className="text-xs h-6 px-2"
                              >
                                {notification.actionText}
                              </Button>
                            )}
                          </div>
                        </div>
                      </div>
                    </div>
                    {index < recentNotifications.length - 1 && <Separator className="my-1" />}
                  </div>
                ))}
              </div>
            </ScrollArea>
          )}
        </div>
        
        <DropdownMenuSeparator />
        <DropdownMenuItem className="justify-center">
          <Settings className="size-4 mr-2" />
          Cài đặt thông báo
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}