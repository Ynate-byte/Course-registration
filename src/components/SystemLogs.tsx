import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  FileText, 
  Search, 
  Filter, 
  Calendar, 
  Download, 
  RefreshCw,
  Eye,
  AlertTriangle,
  CheckCircle,
  XCircle,
  Info,
  Plus,
  Edit,
  Trash2,
  LogIn,
  LogOut,
  Shield,
  User,
  Database,
  Server,
  Clock,
  MapPin,
  Monitor,
  Activity
} from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Badge } from './ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from './ui/table';
import { ScrollArea } from './ui/scroll-area';
import { Separator } from './ui/separator';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from './ui/dialog';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { toast } from "sonner@2.0.3";

interface LogEntry {
  id: string;
  timestamp: string;
  user: {
    id: string;
    name: string;
    email: string;
    role: 'student' | 'teacher' | 'admin' | 'company';
    avatar?: string;
  };
  action: 'CREATE' | 'UPDATE' | 'DELETE' | 'LOGIN' | 'LOGOUT' | 'VIEW' | 'DOWNLOAD' | 'APPROVE' | 'REJECT';
  resource: 'TOPIC' | 'USER' | 'GROUP' | 'REPORT' | 'SYSTEM' | 'AUTH' | 'FILE' | 'PERMISSION';
  resourceId?: string;
  resourceName?: string;
  details: string;
  changes?: {
    field: string;
    oldValue: any;
    newValue: any;
  }[];
  metadata: {
    ip: string;
    userAgent: string;
    location?: string;
    device?: string;
  };
  status: 'SUCCESS' | 'FAILED' | 'WARNING';
  severity: 'LOW' | 'MEDIUM' | 'HIGH' | 'CRITICAL';
}

const mockLogs: LogEntry[] = [
  {
    id: '1',
    timestamp: '2024-01-15T14:30:00Z',
    user: {
      id: 'admin-1',
      name: 'Nguyễn Văn Admin',
      email: 'admin@university.edu.vn',
      role: 'admin'
    },
    action: 'DELETE',
    resource: 'TOPIC',
    resourceId: 'topic-123',
    resourceName: 'Hệ thống AI Chatbot',
    details: 'Xóa đề tài do vi phạm quy định',
    changes: [
      { field: 'status', oldValue: 'ACTIVE', newValue: 'DELETED' },
      { field: 'deletedAt', oldValue: null, newValue: '2024-01-15T14:30:00Z' }
    ],
    metadata: {
      ip: '192.168.1.100',
      userAgent: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36',
      location: 'Hà Nội, Việt Nam',
      device: 'Desktop'
    },
    status: 'SUCCESS',
    severity: 'HIGH'
  },
  {
    id: '2',
    timestamp: '2024-01-15T14:25:00Z',
    user: {
      id: 'teacher-1',
      name: 'Trần Thị Minh',
      email: 'minh.tran@university.edu.vn',
      role: 'teacher'
    },
    action: 'CREATE',
    resource: 'TOPIC',
    resourceId: 'topic-124',
    resourceName: 'Ứng dụng IoT trong Smart City',
    details: 'Tạo đề tài mới cho sinh viên năm cuối',
    changes: [
      { field: 'title', oldValue: null, newValue: 'Ứng dụng IoT trong Smart City' },
      { field: 'status', oldValue: null, newValue: 'PENDING' },
      { field: 'createdBy', oldValue: null, newValue: 'teacher-1' }
    ],
    metadata: {
      ip: '192.168.1.101',
      userAgent: 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36',
      location: 'TP. Hồ Chí Minh, Việt Nam',
      device: 'MacBook Pro'
    },
    status: 'SUCCESS',
    severity: 'MEDIUM'
  },
  {
    id: '3',
    timestamp: '2024-01-15T14:20:00Z',
    user: {
      id: 'student-1',
      name: 'Lê Văn Sinh',
      email: 'sinh.le@student.edu.vn',
      role: 'student'
    },
    action: 'LOGIN',
    resource: 'AUTH',
    details: 'Đăng nhập vào hệ thống',
    metadata: {
      ip: '192.168.1.102',
      userAgent: 'Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15',
      location: 'Đà Nẵng, Việt Nam',
      device: 'iPhone 15 Pro'
    },
    status: 'SUCCESS',
    severity: 'LOW'
  },
  {
    id: '4',
    timestamp: '2024-01-15T14:15:00Z',
    user: {
      id: 'admin-1',
      name: 'Nguyễn Văn Admin',
      email: 'admin@university.edu.vn',
      role: 'admin'
    },
    action: 'UPDATE',
    resource: 'USER',
    resourceId: 'user-456',
    resourceName: 'Phạm Thị Hoa',
    details: 'Cập nhật thông tin người dùng',
    changes: [
      { field: 'role', oldValue: 'student', newValue: 'teacher' },
      { field: 'permissions', oldValue: ['read'], newValue: ['read', 'write', 'approve'] }
    ],
    metadata: {
      ip: '192.168.1.100',
      userAgent: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36',
      location: 'Hà Nội, Việt Nam',
      device: 'Desktop'
    },
    status: 'SUCCESS',
    severity: 'HIGH'
  },
  {
    id: '5',
    timestamp: '2024-01-15T14:10:00Z',
    user: {
      id: 'student-2',
      name: 'Nguyễn Thị Lan',
      email: 'lan.nguyen@student.edu.vn',
      role: 'student'
    },
    action: 'LOGIN',
    resource: 'AUTH',
    details: 'Thử đăng nhập với mật khẩu sai',
    metadata: {
      ip: '192.168.1.103',
      userAgent: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36',
      location: 'Cần Thơ, Việt Nam',
      device: 'Desktop'
    },
    status: 'FAILED',
    severity: 'MEDIUM'
  },
  {
    id: '6',
    timestamp: '2024-01-15T14:05:00Z',
    user: {
      id: 'company-1',
      name: 'Công ty ABC',
      email: 'contact@abc.com',
      role: 'company'
    },
    action: 'APPROVE',
    resource: 'TOPIC',
    resourceId: 'topic-125',
    resourceName: 'Hệ thống quản lý kho',
    details: 'Phê duyệt đề tài thực tập tại doanh nghiệp',
    changes: [
      { field: 'status', oldValue: 'PENDING', newValue: 'APPROVED' },
      { field: 'approvedBy', oldValue: null, newValue: 'company-1' }
    ],
    metadata: {
      ip: '203.162.4.190',
      userAgent: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36',
      location: 'Hà Nội, Việt Nam',
      device: 'Desktop'
    },
    status: 'SUCCESS',
    severity: 'MEDIUM'
  }
];

export function SystemLogs() {
  const [logs, setLogs] = useState<LogEntry[]>(mockLogs);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterAction, setFilterAction] = useState<string>('all');
  const [filterResource, setFilterResource] = useState<string>('all');
  const [filterStatus, setFilterStatus] = useState<string>('all');
  const [filterSeverity, setFilterSeverity] = useState<string>('all');
  const [selectedLog, setSelectedLog] = useState<LogEntry | null>(null);
  const [isRefreshing, setIsRefreshing] = useState(false);

  const getActionIcon = (action: string) => {
    switch (action) {
      case 'CREATE': return <Plus className="size-4 text-green-600" />;
      case 'UPDATE': return <Edit className="size-4 text-blue-600" />;
      case 'DELETE': return <Trash2 className="size-4 text-red-600" />;
      case 'LOGIN': return <LogIn className="size-4 text-green-600" />;
      case 'LOGOUT': return <LogOut className="size-4 text-gray-600" />;
      case 'VIEW': return <Eye className="size-4 text-blue-600" />;
      case 'DOWNLOAD': return <Download className="size-4 text-purple-600" />;
      case 'APPROVE': return <CheckCircle className="size-4 text-green-600" />;
      case 'REJECT': return <XCircle className="size-4 text-red-600" />;
      default: return <Activity className="size-4 text-gray-600" />;
    }
  };

  const getResourceIcon = (resource: string) => {
    switch (resource) {
      case 'TOPIC': return <FileText className="size-4" />;
      case 'USER': return <User className="size-4" />;
      case 'GROUP': return <Shield className="size-4" />;
      case 'SYSTEM': return <Server className="size-4" />;
      case 'AUTH': return <Shield className="size-4" />;
      case 'FILE': return <Database className="size-4" />;
      default: return <Activity className="size-4" />;
    }
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'SUCCESS': return <Badge className="bg-green-100 text-green-800 hover:bg-green-100">Thành công</Badge>;
      case 'FAILED': return <Badge className="bg-red-100 text-red-800 hover:bg-red-100">Thất bại</Badge>;
      case 'WARNING': return <Badge className="bg-yellow-100 text-yellow-800 hover:bg-yellow-100">Cảnh báo</Badge>;
      default: return <Badge variant="secondary">{status}</Badge>;
    }
  };

  const getSeverityBadge = (severity: string) => {
    switch (severity) {
      case 'LOW': return <Badge variant="outline" className="text-green-600 border-green-600">Thấp</Badge>;
      case 'MEDIUM': return <Badge variant="outline" className="text-yellow-600 border-yellow-600">Trung bình</Badge>;
      case 'HIGH': return <Badge variant="outline" className="text-orange-600 border-orange-600">Cao</Badge>;
      case 'CRITICAL': return <Badge variant="outline" className="text-red-600 border-red-600">Nghiêm trọng</Badge>;
      default: return <Badge variant="outline">{severity}</Badge>;
    }
  };

  const formatTimestamp = (timestamp: string) => {
    const date = new Date(timestamp);
    return {
      date: date.toLocaleDateString('vi-VN'),
      time: date.toLocaleTimeString('vi-VN'),
      relative: getRelativeTime(timestamp)
    };
  };

  const getRelativeTime = (timestamp: string) => {
    const now = new Date();
    const date = new Date(timestamp);
    const diffInHours = (now.getTime() - date.getTime()) / (1000 * 60 * 60);

    if (diffInHours < 1) {
      return 'Vừa xong';
    } else if (diffInHours < 24) {
      return `${Math.floor(diffInHours)} giờ trước`;
    } else {
      return `${Math.floor(diffInHours / 24)} ngày trước`;
    }
  };

  const filteredLogs = logs.filter(log => {
    const matchesSearch = 
      log.user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      log.details.toLowerCase().includes(searchTerm.toLowerCase()) ||
      log.resourceName?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      log.metadata.ip.includes(searchTerm);

    const matchesAction = filterAction === 'all' || log.action === filterAction;
    const matchesResource = filterResource === 'all' || log.resource === filterResource;
    const matchesStatus = filterStatus === 'all' || log.status === filterStatus;
    const matchesSeverity = filterSeverity === 'all' || log.severity === filterSeverity;

    return matchesSearch && matchesAction && matchesResource && matchesStatus && matchesSeverity;
  });

  const handleRefresh = async () => {
    setIsRefreshing(true);
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000));
    setIsRefreshing(false);
    toast.success("Đã cập nhật logs mới nhất");
  };

  const handleExport = () => {
    const csvContent = [
      ['Thời gian', 'Người dùng', 'Hành động', 'Tài nguyên', 'Chi tiết', 'Trạng thái', 'Mức độ', 'IP'],
      ...filteredLogs.map(log => [
        formatTimestamp(log.timestamp).date + ' ' + formatTimestamp(log.timestamp).time,
        log.user.name,
        log.action,
        log.resource,
        log.details,
        log.status,
        log.severity,
        log.metadata.ip
      ])
    ].map(row => row.join(',')).join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = `system_logs_${new Date().toISOString().split('T')[0]}.csv`;
    link.click();
    toast.success("Đã xuất file logs thành công");
  };

  const stats = {
    total: logs.length,
    today: logs.filter(log => {
      const today = new Date();
      const logDate = new Date(log.timestamp);
      return logDate.toDateString() === today.toDateString();
    }).length,
    failed: logs.filter(log => log.status === 'FAILED').length,
    critical: logs.filter(log => log.severity === 'CRITICAL').length
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold flex items-center gap-3">
            <FileText className="size-6" />
            Nhật ký hệ thống
          </h1>
          <p className="text-muted-foreground">
            Theo dõi và quản lý tất cả hoạt động trong hệ thống
          </p>
        </div>

        <div className="flex items-center gap-2">
          <Button variant="outline" onClick={handleRefresh} disabled={isRefreshing}>
            <RefreshCw className={`size-4 mr-2 ${isRefreshing ? 'animate-spin' : ''}`} />
            Làm mới
          </Button>
          <Button onClick={handleExport}>
            <Download className="size-4 mr-2" />
            Xuất file
          </Button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Tổng số logs</p>
                <p className="text-2xl font-bold">{stats.total}</p>
              </div>
              <Activity className="size-8 text-muted-foreground" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Hôm nay</p>
                <p className="text-2xl font-bold text-blue-600">{stats.today}</p>
              </div>
              <Clock className="size-8 text-blue-600" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Thất bại</p>
                <p className="text-2xl font-bold text-red-600">{stats.failed}</p>
              </div>
              <XCircle className="size-8 text-red-600" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Nghiêm trọng</p>
                <p className="text-2xl font-bold text-orange-600">{stats.critical}</p>
              </div>
              <AlertTriangle className="size-8 text-orange-600" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Filters */}
      <Card>
        <CardContent className="p-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-4">
            <div className="relative lg:col-span-2">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 size-4 text-muted-foreground" />
              <Input
                placeholder="Tìm kiếm logs..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>

            <Select value={filterAction} onValueChange={setFilterAction}>
              <SelectTrigger>
                <SelectValue placeholder="Hành động" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Tất cả hành động</SelectItem>
                <SelectItem value="CREATE">Tạo mới</SelectItem>
                <SelectItem value="UPDATE">Cập nhật</SelectItem>
                <SelectItem value="DELETE">Xóa</SelectItem>
                <SelectItem value="LOGIN">Đăng nhập</SelectItem>
                <SelectItem value="LOGOUT">Đăng xuất</SelectItem>
                <SelectItem value="APPROVE">Phê duyệt</SelectItem>
                <SelectItem value="REJECT">Từ chối</SelectItem>
              </SelectContent>
            </Select>

            <Select value={filterResource} onValueChange={setFilterResource}>
              <SelectTrigger>
                <SelectValue placeholder="Tài nguyên" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Tất cả tài nguyên</SelectItem>
                <SelectItem value="TOPIC">Đề tài</SelectItem>
                <SelectItem value="USER">Người dùng</SelectItem>
                <SelectItem value="GROUP">Nhóm</SelectItem>
                <SelectItem value="AUTH">Xác thực</SelectItem>
                <SelectItem value="SYSTEM">Hệ thống</SelectItem>
              </SelectContent>
            </Select>

            <Select value={filterStatus} onValueChange={setFilterStatus}>
              <SelectTrigger>
                <SelectValue placeholder="Trạng thái" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Tất cả trạng thái</SelectItem>
                <SelectItem value="SUCCESS">Thành công</SelectItem>
                <SelectItem value="FAILED">Thất bại</SelectItem>
                <SelectItem value="WARNING">Cảnh báo</SelectItem>
              </SelectContent>
            </Select>

            <Select value={filterSeverity} onValueChange={setFilterSeverity}>
              <SelectTrigger>
                <SelectValue placeholder="Mức độ" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Tất cả mức độ</SelectItem>
                <SelectItem value="LOW">Thấp</SelectItem>
                <SelectItem value="MEDIUM">Trung bình</SelectItem>
                <SelectItem value="HIGH">Cao</SelectItem>
                <SelectItem value="CRITICAL">Nghiêm trọng</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Logs Table */}
      <Card>
        <CardHeader>
          <CardTitle>Danh sách logs ({filteredLogs.length} bản ghi)</CardTitle>
          <CardDescription>
            Nhấp vào một bản ghi để xem chi tiết
          </CardDescription>
        </CardHeader>
        <CardContent>
          <ScrollArea className="h-[600px]">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="w-[180px]">Thời gian</TableHead>
                  <TableHead className="w-[200px]">Người dùng</TableHead>
                  <TableHead className="w-[120px]">Hành động</TableHead>
                  <TableHead className="w-[120px]">Tài nguyên</TableHead>
                  <TableHead>Chi tiết</TableHead>
                  <TableHead className="w-[100px]">Trạng thái</TableHead>
                  <TableHead className="w-[100px]">Mức độ</TableHead>
                  <TableHead className="w-[120px]">IP</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                <AnimatePresence>
                  {filteredLogs.map((log, index) => {
                    const timeData = formatTimestamp(log.timestamp);
                    
                    return (
                      <motion.tr
                        key={log.id}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, x: -100 }}
                        transition={{ delay: index * 0.05 }}
                        className="cursor-pointer hover:bg-muted/50 transition-colors"
                        onClick={() => setSelectedLog(log)}
                      >
                        <TableCell>
                          <div className="space-y-1">
                            <div className="font-medium text-sm">{timeData.date}</div>
                            <div className="text-xs text-muted-foreground">{timeData.time}</div>
                            <div className="text-xs text-blue-600">{timeData.relative}</div>
                          </div>
                        </TableCell>
                        <TableCell>
                          <div className="flex items-center gap-2">
                            <Avatar className="size-8">
                              <AvatarImage src={log.user.avatar} />
                              <AvatarFallback className="text-xs">
                                {log.user.name.charAt(0)}
                              </AvatarFallback>
                            </Avatar>
                            <div>
                              <div className="font-medium text-sm">{log.user.name}</div>
                              <div className="text-xs text-muted-foreground capitalize">
                                {log.user.role}
                              </div>
                            </div>
                          </div>
                        </TableCell>
                        <TableCell>
                          <div className="flex items-center gap-2">
                            {getActionIcon(log.action)}
                            <span className="text-sm font-medium">{log.action}</span>
                          </div>
                        </TableCell>
                        <TableCell>
                          <div className="flex items-center gap-2">
                            {getResourceIcon(log.resource)}
                            <span className="text-sm">{log.resource}</span>
                          </div>
                        </TableCell>
                        <TableCell>
                          <div className="max-w-[300px]">
                            <p className="text-sm truncate">{log.details}</p>
                            {log.resourceName && (
                              <p className="text-xs text-muted-foreground truncate">
                                {log.resourceName}
                              </p>
                            )}
                          </div>
                        </TableCell>
                        <TableCell>
                          {getStatusBadge(log.status)}
                        </TableCell>
                        <TableCell>
                          {getSeverityBadge(log.severity)}
                        </TableCell>
                        <TableCell>
                          <div className="text-sm font-mono">{log.metadata.ip}</div>
                          <div className="text-xs text-muted-foreground">
                            {log.metadata.location}
                          </div>
                        </TableCell>
                      </motion.tr>
                    );
                  })}
                </AnimatePresence>
              </TableBody>
            </Table>
          </ScrollArea>
        </CardContent>
      </Card>

      {/* Log Detail Dialog */}
      <Dialog open={!!selectedLog} onOpenChange={(open) => !open && setSelectedLog(null)}>
        <DialogContent className="max-w-4xl max-h-[80vh] overflow-y-auto">
          {selectedLog && (
            <>
              <DialogHeader>
                <DialogTitle className="flex items-center gap-2">
                  {getActionIcon(selectedLog.action)}
                  Chi tiết log - {selectedLog.action} {selectedLog.resource}
                </DialogTitle>
                <DialogDescription>
                  {formatTimestamp(selectedLog.timestamp).date} lúc {formatTimestamp(selectedLog.timestamp).time}
                </DialogDescription>
              </DialogHeader>

              <Tabs defaultValue="overview" className="w-full">
                <TabsList className="grid w-full grid-cols-4">
                  <TabsTrigger value="overview">Tổng quan</TabsTrigger>
                  <TabsTrigger value="changes">Thay đổi</TabsTrigger>
                  <TabsTrigger value="metadata">Metadata</TabsTrigger>
                  <TabsTrigger value="context">Ngữ cảnh</TabsTrigger>
                </TabsList>

                <TabsContent value="overview" className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <Card>
                      <CardHeader className="pb-3">
                        <CardTitle className="text-sm">Thông tin người dùng</CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-2">
                        <div className="flex items-center gap-2">
                          <Avatar className="size-10">
                            <AvatarImage src={selectedLog.user.avatar} />
                            <AvatarFallback>{selectedLog.user.name.charAt(0)}</AvatarFallback>
                          </Avatar>
                          <div>
                            <p className="font-medium">{selectedLog.user.name}</p>
                            <p className="text-sm text-muted-foreground">{selectedLog.user.email}</p>
                            <Badge variant="outline" className="text-xs capitalize">
                              {selectedLog.user.role}
                            </Badge>
                          </div>
                        </div>
                      </CardContent>
                    </Card>

                    <Card>
                      <CardHeader className="pb-3">
                        <CardTitle className="text-sm">Thông tin hành động</CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-2">
                        <div className="flex items-center gap-2">
                          {getActionIcon(selectedLog.action)}
                          <span className="font-medium">{selectedLog.action}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          {getResourceIcon(selectedLog.resource)}
                          <span>{selectedLog.resource}</span>
                        </div>
                        {selectedLog.resourceName && (
                          <p className="text-sm text-muted-foreground">
                            Tên: {selectedLog.resourceName}
                          </p>
                        )}
                        {selectedLog.resourceId && (
                          <p className="text-sm text-muted-foreground">
                            ID: {selectedLog.resourceId}
                          </p>
                        )}
                      </CardContent>
                    </Card>
                  </div>

                  <Card>
                    <CardHeader className="pb-3">
                      <CardTitle className="text-sm">Chi tiết</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-sm">{selectedLog.details}</p>
                      <div className="flex items-center gap-4 mt-4">
                        {getStatusBadge(selectedLog.status)}
                        {getSeverityBadge(selectedLog.severity)}
                      </div>
                    </CardContent>
                  </Card>
                </TabsContent>

                <TabsContent value="changes" className="space-y-4">
                  {selectedLog.changes && selectedLog.changes.length > 0 ? (
                    <Card>
                      <CardHeader>
                        <CardTitle className="text-sm">Lịch sử thay đổi</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="space-y-3">
                          {selectedLog.changes.map((change, index) => (
                            <div key={index} className="border rounded-lg p-3">
                              <div className="font-medium text-sm mb-2">
                                Trường: <code className="bg-muted px-1 rounded">{change.field}</code>
                              </div>
                              <div className="grid grid-cols-2 gap-4 text-sm">
                                <div>
                                  <p className="text-muted-foreground mb-1">Giá trị cũ:</p>
                                  <code className="bg-red-50 border border-red-200 text-red-800 px-2 py-1 rounded text-xs block">
                                    {change.oldValue === null ? 'null' : JSON.stringify(change.oldValue)}
                                  </code>
                                </div>
                                <div>
                                  <p className="text-muted-foreground mb-1">Giá trị mới:</p>
                                  <code className="bg-green-50 border border-green-200 text-green-800 px-2 py-1 rounded text-xs block">
                                    {change.newValue === null ? 'null' : JSON.stringify(change.newValue)}
                                  </code>
                                </div>
                              </div>
                            </div>
                          ))}
                        </div>
                      </CardContent>
                    </Card>
                  ) : (
                    <Card>
                      <CardContent className="text-center py-8">
                        <Info className="size-12 text-muted-foreground mx-auto mb-4" />
                        <p className="text-muted-foreground">Không có thông tin thay đổi</p>
                      </CardContent>
                    </Card>
                  )}
                </TabsContent>

                <TabsContent value="metadata" className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <Card>
                      <CardHeader className="pb-3">
                        <CardTitle className="text-sm flex items-center gap-2">
                          <MapPin className="size-4" />
                          Thông tin kết nối
                        </CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-2">
                        <div>
                          <p className="text-xs text-muted-foreground">Địa chỉ IP</p>
                          <p className="font-mono text-sm">{selectedLog.metadata.ip}</p>
                        </div>
                        {selectedLog.metadata.location && (
                          <div>
                            <p className="text-xs text-muted-foreground">Vị trí</p>
                            <p className="text-sm">{selectedLog.metadata.location}</p>
                          </div>
                        )}
                        {selectedLog.metadata.device && (
                          <div>
                            <p className="text-xs text-muted-foreground">Thiết bị</p>
                            <p className="text-sm">{selectedLog.metadata.device}</p>
                          </div>
                        )}
                      </CardContent>
                    </Card>

                    <Card>
                      <CardHeader className="pb-3">
                        <CardTitle className="text-sm flex items-center gap-2">
                          <Monitor className="size-4" />
                          User Agent
                        </CardTitle>
                      </CardHeader>
                      <CardContent>
                        <p className="text-xs font-mono break-all text-muted-foreground">
                          {selectedLog.metadata.userAgent}
                        </p>
                      </CardContent>
                    </Card>
                  </div>
                </TabsContent>

                <TabsContent value="context" className="space-y-4">
                  <Card>
                    <CardHeader>
                      <CardTitle className="text-sm">Ngữ cảnh hành động</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div>
                        <p className="text-sm text-muted-foreground mb-2">Thời gian thực hiện:</p>
                        <p className="text-sm">
                          {formatTimestamp(selectedLog.timestamp).date} lúc {formatTimestamp(selectedLog.timestamp).time}
                          <span className="text-muted-foreground ml-2">
                            ({formatTimestamp(selectedLog.timestamp).relative})
                          </span>
                        </p>
                      </div>
                      
                      <Separator />
                      
                      <div>
                        <p className="text-sm text-muted-foreground mb-2">Mô tả chi tiết:</p>
                        <p className="text-sm">{selectedLog.details}</p>
                      </div>

                      <Separator />

                      <div className="flex items-center justify-between">
                        <div>
                          <p className="text-sm text-muted-foreground">Trạng thái:</p>
                          {getStatusBadge(selectedLog.status)}
                        </div>
                        <div>
                          <p className="text-sm text-muted-foreground">Mức độ:</p>
                          {getSeverityBadge(selectedLog.severity)}
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </TabsContent>
              </Tabs>
            </>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}