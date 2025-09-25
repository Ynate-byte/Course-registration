import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Plus,
  FileText,
  Users,
  Calendar,
  Upload,
  MessageSquare,
  Target,
  BookOpen,
  Zap,
  X
} from 'lucide-react';
import { Button } from './ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { useAuth } from './AuthContext';
import { toast } from "sonner@2.0.3";

interface QuickAction {
  id: string;
  title: string;
  description: string;
  icon: React.ComponentType<{ className?: string }>;
  color: string;
  roles: ('student' | 'teacher' | 'admin' | 'company')[];
  action: () => void;
  badge?: string;
}

const quickActions: QuickAction[] = [
  {
    id: 'new-topic',
    title: 'Tạo đề tài mới',
    description: 'Đăng ký đề tài mới cho sinh viên',
    icon: BookOpen,
    color: 'bg-blue-500',
    roles: ['teacher', 'company'],
    action: () => toast.success('Mở form tạo đề tài mới')
  },
  {
    id: 'weekly-report',
    title: 'Báo cáo tuần',
    description: 'Nộp báo cáo tiến độ tuần này',
    icon: FileText,
    color: 'bg-green-500',
    roles: ['student'],
    action: () => toast.success('Mở form báo cáo tuần'),
    badge: 'Hạn cuối: 2 ngày'
  },
  {
    id: 'create-group',
    title: 'Tạo nhóm mới',
    description: 'Tạo nhóm làm việc cho dự án',
    icon: Users,
    color: 'bg-purple-500',
    roles: ['student', 'teacher'],
    action: () => toast.success('Mở form tạo nhóm mới')
  },
  {
    id: 'schedule-meeting',
    title: 'Đặt lịch họp',
    description: 'Lên lịch họp với giảng viên hướng dẫn',
    icon: Calendar,
    color: 'bg-orange-500',
    roles: ['student'],
    action: () => toast.success('Mở lịch đặt cuộc họp')
  },
  {
    id: 'upload-document',
    title: 'Upload tài liệu',
    description: 'Tải lên tài liệu dự án',
    icon: Upload,
    color: 'bg-teal-500',
    roles: ['student', 'teacher', 'company'],
    action: () => toast.success('Mở trình upload tài liệu')
  },
  {
    id: 'send-message',
    title: 'Gửi tin nhắn',
    description: 'Gửi tin nhắn cho thành viên',
    icon: MessageSquare,
    color: 'bg-pink-500',
    roles: ['student', 'teacher', 'admin', 'company'],
    action: () => toast.success('Mở trình soạn tin nhắn')
  },
  {
    id: 'set-milestone',
    title: 'Đặt mục tiêu',
    description: 'Thiết lập mục tiêu cho dự án',
    icon: Target,
    color: 'bg-indigo-500',
    roles: ['student', 'teacher'],
    action: () => toast.success('Mở form đặt mục tiêu')
  },
  {
    id: 'system-backup',
    title: 'Sao lưu hệ thống',
    description: 'Thực hiện sao lưu dữ liệu',
    icon: Zap,
    color: 'bg-red-500',
    roles: ['admin'],
    action: () => toast.success('Bắt đầu quá trình sao lưu')
  }
];

interface QuickActionPanelProps {
  isOpen: boolean;
  onClose: () => void;
}

export function QuickActionPanel({ isOpen, onClose }: QuickActionPanelProps) {
  const { user } = useAuth();

  const availableActions = quickActions.filter(action =>
    action.roles.includes(user?.role || 'student')
  );

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/50 z-50"
          />

          {/* Panel */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            className="fixed inset-4 lg:inset-8 bg-background rounded-xl shadow-2xl z-50 flex flex-col max-h-[90vh]"
          >
            {/* Header */}
            <div className="flex items-center justify-between p-6 border-b">
              <div>
                <h2 className="text-xl font-semibold">Hành động nhanh</h2>
                <p className="text-sm text-muted-foreground">
                  Thực hiện các tác vụ thường dùng một cách nhanh chóng
                </p>
              </div>
              <Button variant="ghost" size="sm" onClick={onClose}>
                <X className="size-4" />
              </Button>
            </div>

            {/* Content */}
            <div className="flex-1 overflow-auto p-6">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {availableActions.map((action, index) => {
                  const Icon = action.icon;
                  return (
                    <motion.div
                      key={action.id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.1 }}
                    >
                      <Card className="cursor-pointer hover:shadow-md transition-all duration-200 group">
                        <CardContent 
                          className="p-4"
                          onClick={() => {
                            action.action();
                            onClose();
                          }}
                        >
                          <div className="flex items-start space-x-4">
                            <div className={`${action.color} p-3 rounded-lg text-white group-hover:scale-110 transition-transform duration-200`}>
                              <Icon className="size-5" />
                            </div>
                            <div className="flex-1 min-w-0">
                              <div className="flex items-start justify-between">
                                <h3 className="font-medium text-sm group-hover:text-primary transition-colors">
                                  {action.title}
                                </h3>
                                {action.badge && (
                                  <Badge variant="secondary" className="text-xs ml-2">
                                    {action.badge}
                                  </Badge>
                                )}
                              </div>
                              <p className="text-xs text-muted-foreground mt-1 line-clamp-2">
                                {action.description}
                              </p>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    </motion.div>
                  );
                })}
              </div>

              {availableActions.length === 0 && (
                <div className="text-center py-12">
                  <div className="size-12 bg-muted rounded-full flex items-center justify-center mx-auto mb-4">
                    <Plus className="size-6 text-muted-foreground" />
                  </div>
                  <h3 className="text-lg font-medium mb-2">Không có hành động nào</h3>
                  <p className="text-muted-foreground">
                    Không có hành động nhanh nào khả dụng cho vai trò hiện tại của bạn.
                  </p>
                </div>
              )}
            </div>

            {/* Footer */}
            <div className="border-t p-6">
              <div className="flex items-center justify-between">
                <div className="text-sm text-muted-foreground">
                  {availableActions.length} hành động khả dụng
                </div>
                <Button variant="outline" onClick={onClose}>
                  Đóng
                </Button>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}